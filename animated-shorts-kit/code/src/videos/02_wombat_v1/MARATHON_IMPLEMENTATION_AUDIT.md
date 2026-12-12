# Marathon scene implementation audit

Status: source inspection complete; implementation is blocked on period-correct environment and cast assets. This is an engineering audit, not a completed video.

## Verified engine capabilities

- `PersonP` supports deterministic world positions, `run`, `walk`, `tired`, `tiredWalk`, `stumble`, `cheer`, `point`, `wave`, gaze targets, and an `inCar` flag.
- The side-view run cycle is generated from local frame time. To avoid treadmill motion, the runner's world position must also advance continuously along a path; changing only the action/pace is insufficient.
- Camera `Take` keys support tracked subjects and continuous `arc`, `pullpush`, `pan`, `dolly`, and `whip` moves.
- The scene clock derives its total duration and shot boundaries from the generated narration timeline. `timeline.ts` explicitly contains test words and provisional 40-second timing, so it must not be used for a final render.

## Verified incompatibilities

1. **Wrong cast wardrobe:** the current `Who` catalogue is built around 1930s archetypes. Existing runners would inherit modern/1930s silhouettes and hats; they are not period-correct 1904 Olympic athletes.
2. **Wrong vehicle:** `Car` is explicitly a 1930s sedan. It cannot represent an accompanying automobile in 1904 without a new period-specific model.
3. **Wrong environment:** `Town` and `StreetClock` are a modernized 1930s downtown street kit, including storefronts, road markings, hydrants, lamps and a street clock. Reusing it would visibly contradict St. Louis in 1904 and the marathon course.
4. **Wrong story staging:** current `stage.ts`, `takes.ts`, and `script.txt` still describe a street-crossing rescue. They must be replaced as a coordinated set; changing narration alone would create a narration/visual mismatch.
5. **No publishable timings:** `timeline.ts` contains seven placeholder words and provisional shot positions. New word timings and shot boundaries must be generated from the final narration WAV using the repository's timeline tool.
6. **Audio gap:** `set.tsx` currently configures `bed: null`; the final scene needs a designed ambience/effects/music mix, not just narration.

## Safe implementation order

1. Add period-specific runner looks and a period-correct 1904 automobile/driver asset. Do not relabel the existing sedan as a 1904 car.
2. Add a dedicated marathon course/stadium environment instead of rendering the downtown kit.
3. Implement runner world-space path interpolation with stride cadence matched to actual displacement; verify foot contact and screen-direction continuity.
4. Replace the six rescue beats with marathon beats and update every camera target to existing, consistently named staged subjects.
5. Finalize narration, generate the voice WAV and native word timings, then regenerate `timeline.ts`.
6. Add race ambience, footsteps, engine pass/sputter, crowd response and a restrained music bed, ducked under narration.
7. Run typecheck and cinematic gates, render the complete 35–58 second video, inspect the full sequence and listen to the complete mix. Fix and rerender every mismatch.
8. Keep the QA render private. No upload is authorized by this project brief.

## Release blockers

- Period-correct cast, automobile, and course/stadium assets do not yet exist in the inspected scene.
- Existing story, camera targets, and placeholder timeline remain unchanged.
- No typecheck, gate run, render, frame inspection, or audio review has been performed on this branch during this audit.

A code-only partial rewrite before these dependencies exist would make the scene look more complete in source while producing another visibly incorrect video.