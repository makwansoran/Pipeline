# IRIS Fire & Smoke Detection

Detection module for **Spectr IRIS** — local fire and smoke vision on plant cameras (NVIDIA Jetson AGX Orin), integrated into IRIS alerts, tasks, and production logging.

## Status

Planning. See **[PROJECT_PLAN.md](./PROJECT_PLAN.md)** for the full integration and detection plan.

## Scope

- YOLO-based fire + smoke detection
- Temporal confirmation (dwell / cooldown) to cut false alarms
- IRIS skill contract: shared frames in → stable events out
- Datasets: FASDD_CV (primary), D-Fire (secondary), plus plant hard negatives

## Not in this slice

Operator UI redesign, Echo radio packaging, thermal cameras.
