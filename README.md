# H000015 ANT

Browser implementation of the Attention Network Test.
The bundled recording is decoded before registration. Press space after 32 s to start. Each of four blocks contains 96 trials, 24 per cue type. Spatial cues are valid on half of their trials. Fixation remains visible during the 100 ms no-cue interval. Press F for a leftward middle arrow or J for a rightward middle arrow within one second. Timeouts count against accuracy and have no RT. Use space after each block and at the end.

The 384 reduced rows include condition, spatial validity, response, RT in seconds and outcome. Countdown and wait screens are excluded. Cue marker 10 denotes maintained fixation. Response marker 203 denotes timeout. Browser markers are software metadata.

## Layout

- `main.ts`: task orchestration
- `config/config.yaml`: declarative config
- `src/run_trial.ts`: trial logic
- `src/utils.ts`: block accuracy summary helper

## Run

From the shared psyflow-web runner directory:\xhmhc\TaskBeacon\psyflow-web`:

```powershell
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:4173/?task=H000015-ant
```
