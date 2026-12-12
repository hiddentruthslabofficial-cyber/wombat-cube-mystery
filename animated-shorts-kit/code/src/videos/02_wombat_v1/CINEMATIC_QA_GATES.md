# Cinematic quality acceptance gates — 02_wombat_v1
These are release-blocking requirements for every original Stickman Cinematic Short. A story brief or a successful TypeScript build is not proof of a finished video.

## 1. Story and visual logic
- Every narrated action must be visible in the same beat or clearly bridged by a motivated transition.
- Props must exist before use and remain spatially continuous; no unexplained phone, car, bag, person, or object appearing/disappearing.
- Character identity, clothing silhouette, scale, screen direction, and location must remain consistent between adjacent shots.
- Cause must precede effect. No reaction before the event that causes it.
- The story must have a distinct hook, setup, escalation, reveal, and earned payoff; never recycle the old street-crossing rescue plot.
- Historical/factual claims must be source-checked; do not invent dialogue, dates, distances, or actions.

## 2. Character animation
- Walking/running must translate through world space with foot contact; reject treadmill running, foot sliding, teleporting, clipping, or passing through props.
- Gestures and facial/body acting must communicate the narrated emotion and change at the correct beat.
- Hands must visibly contact objects when carrying, pointing, opening, or handing them over.
- No character or vehicle may intersect the ground, another character, or a solid prop.
- Crowd motion must be varied and purposeful; avoid cloned/static rows when the narration implies a reaction.

## 3. Camera and editing
- Every shot must have a motivated composition and camera move; no accidental locked camera for the whole scene.
- Preserve screen direction and geography across cuts. Establish a location before close-ups.
- Transitions must be motivated by subject movement, object movement, occlusion, or a deliberate visual match.
- No abrupt camera jumps, subject cropping, focus/framing loss, or cuts that break action continuity.
- Use varied shot scale (wide, medium, close-up) to guide attention; do not make every shot a push-in.

## 4. Look, lighting, and sound
- Use cinematic depth, controlled contrast, motivated highlights/shadows, and coherent color across adjacent shots.
- Avoid flat toy-like lighting/materials and overly saturated placeholder aesthetics.
- Natural, expressive male narration; no robotic cadence, clipping, distortion, or excessive silence.
- Captions must use native timings from the exact final narration WAV and remain readable within safe margins.
- Sound effects and music must support action without masking speech; every important event should have an intentional sound cue.

## 5. Automated and human QA
- Run TypeScript typecheck and cinematic gates; record exact results and commit SHA.
- Render the full 35–58 second short from the final source.
- Inspect the full video, not only a contact sheet: review frames at every action/transition and listen to the complete audio.
- Check narration-to-image alignment, character continuity, foot sliding, collision/clipping, camera continuity, captions, loudness, and ending.
- Fix each observed defect, rerender, and repeat inspection. Do not call a render approved while any critical defect remains.
- Keep the render private as QA. Publishing requires a separate explicit decision and is not part of this development branch.

## Current known blockers (from source inspection)
- stage.ts still contains the old street-crossing rescue staging and characters.
- takes.ts camera targets still reference the rescue cast and rescue beat names.
- timeline.ts still contains placeholder words ("This is a test. Watch him wave.") and a provisional 40-second clock.
- look.ts has one daytime state and zero mood variation.
- set.tsx has no music bed configured.
- generate_voice.py maps the six narration beats to hard-coded rescue scene positions; changing the story alone will not produce correct visuals.
- Therefore the 1904 marathon story brief is not yet an animatable or render-approved video. Stage, camera, set dressing, lighting, narration timing, and audio must be rebuilt together before rendering.
