# Director plan — 02_wombat_v1
Status: creative/shot plan only. Do not treat these timings as generated voice timings; final timeline must be generated from the approved narration WAV.

## Creative target
Original cinematic stickman short, approximately 35–42 seconds depending on natural male narration. Build suspense through a clear misunderstanding, escalating physical danger, a readable rescue, and a quiet emotional payoff. Keep the camera language dynamic but never sacrifice geography or action readability.

## Beat-by-beat visual direction
1. HOOK — accusation (opening 0–4s, provisional)
   - Start in motion, not on a static wide shot: low tracking angle as the young man runs toward camera with the basket.
   - Foreground pedestrians turn and point; their gestures frame him without hiding his face.
   - Fast push-in / brief reaction cut to the accusing crowd. Expression: alarm and urgency, not smugness.
   - Caption emphasis: “THIEF!” as the crowd's accusation; keep words synchronized to the final voice file.

2. SETUP — what the crowd missed (4–10s, provisional)
   - Insert close-up of the snapped basket handle bouncing on pavement, then rack/pan to the old woman losing balance at the curb.
   - Brief over-shoulder view establishes basket rolling away and the young man noticing it.
   - Warm daylight with readable sidewalk shadows; preserve screen direction and street geography.

3. PRESSURE — chase and danger (10–20s, provisional)
   - Side-tracking shot follows the basket rolling toward the road; the young man accelerates behind it.
   - Use two purposeful cuts: crowd pointing in foreground, then approaching car entering frame. Avoid random shake.
   - Keep the basket, runner, curb and car positions spatially consistent. Crowd reactions should be secondary and must not obscure the chase.

4. ESCALATION / RESCUE — physical payoff (20–29s, provisional)
   - Lower camera close to pavement as he lunges; animate a clear reach, catch, slide and settling stop with readable anticipation and follow-through.
   - Cut to a tight insert of fruit scattering, then a wider composition showing basket safely stopped before the car.
   - Car movement must stop/clear safely; no character or prop intersections. Use a short impact sound and let the action breathe for a fraction of a second.

5. REVEAL / PAYOFF — truth and emotion (29–40s, provisional)
   - Close-up of broken handle in his hand; his gaze moves from the handle to the woman.
   - Medium two-shot as he returns the basket. Her expression changes from fear to gratitude.
   - Hold a clean reaction shot of the crowd falling silent; phones lower, pointing hands relax.
   - End on the young man and woman in a calm composition. Avoid a preachy final pose; let the visual reversal land.

## Acting and camera rules
- Young man: urgent focused gaze during chase; forward lean and purposeful arm reach; relief after catch; gentle handoff.
- Older woman: startled stumble, anxious reach, then visible relief and gratitude.
- Crowd: accusation first, uncertainty after the rescue, embarrassed silence at the end.
- Use close-ups only for story information (broken handle, catch, reaction). Use wide shots to re-establish geography.
- Transitions should follow movement or reveal; no decorative whip/flash unless motivated.
- Maintain consistent character scale, prop continuity, ground contact, shadows and screen direction.

## Audio / edit direction
- Narration: warm, confident, expressive natural male voice; human cadence, clear pronunciation, moderate brisk pace, no robotic monotone. Keep emotional pauses at the catch and final realization.
- Add restrained street ambience, rolling basket/fruit sounds, a brief tire/engine swell, soft catch impact, then reduce ambience for the silent crowd reaction.
- Music should build tension without masking speech; resolve gently after the reveal.
- Generate word timings and captions from the final narration audio. Never hand-invent final word timestamps.

## Production blockers to resolve before render
- Create/approve the final male narration WAV using a free, supported voice path.
- Generate timeline.ts from the real WAV and this script; replace placeholder WORDS/SHOT_REAL only through the timeline generator.
- Expand stage.ts and takes.ts with validated frame ranges and rig actions; then add/animate the basket and broken-handle/rolling/chase/catch interactions.
- Run typecheck, scene/camera gates, contact-sheet review and MP4 analysis. Do not publish until the rendered MP4 and audio have been inspected.
