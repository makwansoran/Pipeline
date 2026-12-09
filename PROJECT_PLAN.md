# IRIS Fire & Smoke Detection — Project Plan

**Product:** Spectr IRIS (plant-floor agent on NVIDIA Jetson AGX Orin)  
**Scope:** Detection process only — model, inference loop, temporal logic, and the IRIS integration surface that turns detections into plant events.  
**Out of scope for this plan:** Operator UI redesign, full Echo radio packaging, multi-plant fleet management, thermal/IR cameras.

---

## 1. Goal

Ship a **local** fire and smoke detector that:

1. Consumes frames from cameras IRIS already watches.
2. Detects **fire** and **smoke** with bounding boxes in real time on Jetson AGX Orin.
3. Emits stable **events** (not raw frame spam) into IRIS’s existing alert / task / production-log path.
4. Runs fully on-site — no cloud round-trip required for detection or first alert.

Success looks like: a plant camera sees real smoke or flame → IRIS raises a clear fire/smoke event with location + crop → operators (and optionally Echo) get an actionable alert within seconds of persistence, with acceptable false-alarm rate for industrial scenes.

---

## 2. How it fits IRIS

IRIS already positions itself as watching for fire, smoke, security, jams, production activity, and stops. This work implements the **fire/smoke vision skill** as a first-class detector module beside other CV skills.

```text
Plant cameras (RTSP / ONVIF)
        │
        ▼
┌───────────────────────────────────────────┐
│ IRIS Edge runtime (Jetson AGX Orin)       │
│  ┌─────────────┐   ┌───────────────────┐  │
│  │ Frame hub   │──▶│ Fire/Smoke skill  │  │
│  │ (shared)    │   │ YOLO + temporal   │  │
│  └─────────────┘   └─────────┬─────────┘  │
│                              │ events     │
│  ┌─────────────┐   ┌─────────▼─────────┐  │
│  │ Sensor fuse │   │ Event bus / rules │  │
│  └─────────────┘   └─────────┬─────────┘  │
│                              ▼            │
│           Alerts · Tasks · Production log │
└───────────────────────────────────────────┘
                    │
                    ▼ (optional)
                  Echo radios
```

### Integration contract (what this module must expose)

| Interface | Direction | Contract |
|---|---|---|
| Frame input | IRIS → detector | Shared decoded frame (RGB), camera_id, timestamp, optional ROI |
| Detection output | Detector → IRIS | `FireSmokeEvent` (see schema below) |
| Health | Detector → IRIS | Model loaded, FPS, GPU mem, last inference latency |
| Config | IRIS → detector | Per-camera enable, ROI, sensitivity, dwell, cooldown, class filters |
| Snapshot | Detector → IRIS | Annotated crop / full frame for the event (for task + log) |

### Proposed event schema

```json
{
  "type": "vision.fire_smoke",
  "camera_id": "cam-bay-03",
  "classes": ["smoke"],
  "confidence": 0.87,
  "bbox_norm": [0.12, 0.08, 0.41, 0.55],
  "area_coverage": 0.18,
  "started_at": "2026-12-09T18:01:02Z",
  "confirmed_at": "2026-12-09T18:01:14Z",
  "dwell_ms": 12000,
  "frame_id": "…",
  "snapshot_ref": "local://events/…/crop.jpg"
}
```

IRIS maps this into its existing alert + task templates (“Smoke detected — Bay 03 — evacuate / verify”) and the continuous production log.

---

## 3. Detection process (what we build)

### Pipeline

1. **Ingest** — Use IRIS’s existing camera connection; do not open a second RTSP client per camera.
2. **Sample** — Default **1 frame / 2–4 s** per camera (tunable). Fire/smoke do not need 30 FPS inference.
3. **Preprocess** — Letterbox resize to model input (640 default), RGB, color-only guard (skip / flag when camera is in IR night mode / near-grayscale).
4. **Detect** — Single YOLO detector, classes: `fire`, `smoke`.
5. **ROI filter** — Keep boxes overlapping the configured plant zone (exclude known chimneys, flares, steam vents via mask or negative ROI).
6. **Temporal confirm** — Raise event only when class is present in **≥80% of checks over dwell window**, and the latest check is positive. Defaults: dwell **15–30 s**, cooldown **10× dwell** for the same camera+class.
7. **Emit** — One `FireSmokeEvent` + snapshot into IRIS event bus; write production-log line.

### Model choice

| Choice | Decision |
|---|---|
| Architecture | YOLO (Ultralytics family: YOLOv8/v11 nano/small → TensorRT) |
| Why | Real-time boxes on Orin, mature export path, two-class detection |
| Runtime | TensorRT engine on Jetson (FP16); ONNX Runtime as fallback |
| Not primary | Whole-image classifiers only; classical color heuristics as main detector |

### Hardware budget (Orin)

- Target: **≤15% Orin GPU** for fire/smoke across a typical plant camera set when sampling at 0.25–0.5 Hz per stream.
- Prefer **one shared TensorRT engine**; batch or round-robin cameras.
- Measure: cameras concurrent, sampling interval, engine size (n/s), p95 latency.

---

## 4. Data strategy (proven datasets)

### Primary train / benchmark

| Dataset | Role | Why |
|---|---|---|
| **[FASDD](https://doi.org/10.5194/essd-2022-394)** (use **FASDD_CV**) | Main training + public benchmark | Large (~100k-level), fire+smoke, indoor/outdoor, day/night, YOLO-ready labels |
| **[D-Fire](https://github.com/gaiasd/DFireDataset)** | Secondary train + transfer check | ~21.5k images, YOLO boxes, fire/smoke/both + negatives; widely used |

### Domain adaptation (required for plants)

| Source | Role |
|---|---|
| Spectr plant footage (Veolia / pilot sites) | Fine-tune + acceptance set |
| Hard negatives from site | Steam, dust, welding sparks, sun glare, red machinery, LED indicators, exhaust, fog |
| Controlled tests | Smoke machines / training flares used only as **stress tests**, not as sole train truth (synthetic smoke under-scores vs real smoke) |

### Split policy

1. Train on FASDD_CV (+ optional D-Fire mix).
2. Hold out FASDD test for public comparability.
3. Keep a **frozen site acceptance set** (real plant clips + labeled events) that never trains the model used for that site’s go-live.
4. Re-train only when site acceptance improves; track regression on previous sites.

---

## 5. Workstreams & phases

Phases are ordered by dependency. Size work by engineering depth, not calendar estimates.

### Phase 0 — IRIS integration design freeze

- Confirm frame-hub API (how skills subscribe to frames).
- Confirm event-bus schema and alert/task templates for fire vs smoke.
- Confirm per-camera config storage (ROI, dwell, sensitivity, cooldown).
- Confirm snapshot storage path for production log / Echo handoff.
- **Exit:** written integration contract signed off by IRIS runtime owner.

### Phase 1 — Offline detector (no IRIS yet)

- Dataset ingest scripts (FASDD_CV, D-Fire), YOLO label verify, train/val/test splits.
- Train baseline YOLO (`fire`, `smoke`), export ONNX → TensorRT for Orin.
- Offline eval: mAP@0.5 per class, smoke recall priority, latency on Orin.
- **Exit:** TensorRT engine + eval report beating agreed thresholds on public holdout.

### Phase 2 — Temporal policy + false-alarm kit

- Implement sampling, dwell (≥80% rule), cooldown, ROI masks, color/IR guard.
- Hard-negative mining loop from plant clips.
- Event-level metrics: time-to-alert, false alarms / camera-day, missed incidents.
- **Exit:** policy config documented; synthetic vs real-smoke behavior noted.

### Phase 3 — IRIS skill wiring

- Package as IRIS vision skill / service on Orin.
- Subscribe to shared frames; publish `FireSmokeEvent`; health metrics.
- Wire alerts, tasks, production-log entries; optional Echo payload.
- Multi-camera load test on target Orin image.
- **Exit:** end-to-end: camera → detection → IRIS alert/task/log on pilot hardware.

### Phase 4 — Pilot hardening

- Site-specific fine-tune or threshold calibration.
- Operator playbooks (what to do on smoke vs fire).
- Failure modes: model unload, GPU OOM, camera IR switch, anonymization if enabled.
- **Exit:** pilot acceptance checklist green; rollback path documented.

### Phase 5 — Productize

- License / feature flag if IRIS packages detectors separately.
- Model update path (signed engine drop without full IRIS reinstall).
- Monitoring: detection rate, FA rate, GPU budget dashboards.
- **Exit:** repeatable deploy for next plant.

---

## 6. Acceptance criteria

### Detection quality (lab / public)

- Smoke recall prioritized over fire precision on holdout (missed smoke is worse).
- Report mAP@0.5 for `fire` and `smoke` on FASDD_CV test and D-Fire test.
- Orin p95 inference **well under sampling interval** (e.g. ≪ 2 s at chosen input size).

### Detection quality (pilot plant)

- Catches agreed staged incidents (real or approved test protocol) within dwell + 1 sample.
- False-alarm budget agreed per site (e.g. actionable FA / camera / week) after ROI + threshold tune.
- No alerts when camera is in IR/night grayscale mode (explicit “unavailable” health instead).

### IRIS integration

- Events appear in the same operator path as other IRIS detections.
- Production log records start/confirm/clear (or cooldown) for each incident.
- Skill can be enabled/disabled per camera without restarting unrelated skills.
- GPU/CPU budget stays within Orin envelope with other IRIS skills running.

---

## 7. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Domain shift (public datasets ≠ plant) | Mandatory site fine-tune / thresholding; frozen site acceptance set |
| Steam / dust / welding false smoke | Hard negatives + ROI exclusions + longer dwell |
| Camera switches to IR at night | Color/IR guard; document night coverage gap or add separate thermal track later |
| GPU contention with jam/security models | Low sample rate, small TensorRT engine, shared frame hub, priority policy |
| Synthetic smoke tests under-detect | Document expected behavior; tune sensitivity only for demos, not production defaults |
| Sustained fire becomes “background” | Periodic reference refresh rules; don’t over-aggressively adapt calm scene |

---

## 8. Deliverables checklist

- [ ] Integration contract (frame in / event out / config / health)
- [ ] Dataset pipeline + license notes (FASDD, D-Fire)
- [ ] Trained weights + TensorRT engines (n/s variants)
- [ ] Offline eval report
- [ ] Temporal policy module + config schema
- [ ] IRIS fire/smoke skill package
- [ ] Pilot acceptance pack (clips, thresholds, runbook)
- [ ] Model update / rollback procedure

---

## 9. Immediate next actions

1. Freeze the IRIS frame-hub and event-bus contract (Phase 0).
2. Stand up dataset download + YOLO training repo layout for FASDD_CV + D-Fire.
3. Benchmark YOLOv8n/s → TensorRT on a Jetson AGX Orin with a fixed 640 input.
4. Collect first plant hard-negative reel (steam, dust, lights) before pilot thresholds are set.

---

## 10. Assumptions

- IRIS remains the host process on Jetson AGX Orin; this detector is a skill/module, not a separate appliance.
- Cameras used for fire/smoke are **color optical** (product constraint for this slice).
- Echo integration is a thin event consumer; radio UX is out of scope until events are stable.
- Existing IRIS codebase / APIs will be provided or mirrored when implementation starts; this plan defines the seam.
