# Microdatos INEC Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reproducible INEC microdata aggregation layer alongside official tabulated datasets.

**Architecture:** Add one focused script that inventories raw CSV microdata, detects common survey variables, computes weighted aggregates where possible, and writes processed CSV plus JSON coverage logs. Existing official tabulated outputs remain unchanged as canonical dashboard inputs.

**Tech Stack:** Python, pandas, pathlib, JSON logs, existing `data/raw`, `data/processed`, and `data/logs` folders.

---

### Task 1: Explore Microdata Columns

**Files:**
- Read: `data/raw/inec_tic/**/**/*.csv`
- Read: `data/raw/inec_socioeconomico/**/**/*.csv`

- [ ] Inspect representative TIC and ENEMDU CSV column names.
- [ ] Identify factor, province, area, sex, age, and indicator columns.
- [ ] Record flexible aliases in the implementation instead of hard-coding one year.

### Task 2: Add Microdata Aggregation Script

**Files:**
- Create: `data/scripts/build_microdata_aggregates.py`

- [ ] Create file discovery for TIC person, TIC household, ENEMDU person, and ENEMDU household CSVs.
- [ ] Create `read_micro_csv(path)` with encoding and separator fallback.
- [ ] Create alias-based column detection.
- [ ] Create weighted share and weighted mean helpers.
- [ ] Create inventory rows for every discovered microdata CSV.
- [ ] Create TIC aggregates for detected binary/categorical TIC columns.
- [ ] Create employment aggregates for detected employment condition columns.
- [ ] Write processed CSVs and `microdatos_cobertura.json`.

### Task 3: Run Microdata Pipeline

**Files:**
- Generate: `data/processed/inventario_microdatos.csv`
- Generate: `data/processed/inec_tic_micro_agregados.csv`
- Generate: `data/processed/inec_empleo_micro_agregados.csv`
- Generate: `data/logs/microdatos_cobertura.json`

- [ ] Run `python data/scripts/build_microdata_aggregates.py`.
- [ ] Confirm outputs have rows and readable coverage logs.
- [ ] Re-run `python data/scripts/validate_data_completeness.py`.

### Task 4: Update Documentation

**Files:**
- Modify: `data/metadata/PROCESO_RECOLECCION.md`
- Modify: `data/metadata/PROCESO_LIMPIEZA.md`
- Modify: `data/metadata/FUENTES.md`

- [ ] Document the microdata layer as supplemental analytics.
- [ ] Document that tabulados remain canonical for national headline values.
- [ ] Document current employment coverage through May 2026.

### Task 5: Verify

**Files:**
- Read: `backend/tests`

- [ ] Run `.venv/Scripts/python.exe -m pytest backend/tests`.
- [ ] Summarize generated microdata coverage and remaining caveats.
