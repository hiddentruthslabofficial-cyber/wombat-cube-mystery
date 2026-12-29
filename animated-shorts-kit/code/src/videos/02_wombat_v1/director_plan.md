# Director plan — 02_wombat_v1
Status: current six-beat lost-phone story. The script and stage/take modules define the story action; narration timing must come from the final WAV.

## Story intent
A woman unknowingly drops her phone while walking along a sidewalk. A passerby notices it, follows it as it slides across the pavement, retrieves it, and calls her back. She recognizes the missing phone and returns to collect it. This is an everyday honesty story, not a traffic rescue.

## Beat-by-beat visual direction
1. HOOK — the loss: establish the woman continuing along the sidewalk while the phone is left behind. Frame the phone clearly, then reveal the young man noticing it.
2. SETUP — pursuit: keep the woman visibly walking away along the sidewalk while the young man changes from a walk to a purposeful run toward the phone. Both root positions must travel over the pavement; show foot contact and changing ground position, never run in place.
3. PRESSURE — the phone moves: track low enough to read the phone's momentum-driven slide across the pavement, then include the young man's reach as he passes one stationary shopper. Do not show a wind gust or extra shopper; neither is staged in this version.
4. RETRIEVAL — the catch: show the hand reaching the phone, then a distinct recovered-phone hold. The prop must stop moving when caught and remain visibly presented by the young man.
5. REVEAL — recognition: the young man calls out and raises the phone. Reframe to the woman's worried recognition and her glance toward the empty pocket; she turns and starts moving back toward him, then land on a readable two-shot.
6. PAYOFF — relief: show the woman physically hurrying back into the young man's space, then a clear phone handoff with the phone visibly transferring from his hand to hers. Her expression changes from worry to relief; she holds the phone close while he gives a modest wave and exits. Use distinct reverse angles and a moving pull-back, not repeated storefront views or a static pose.

## Acting and camera rules
- Young man: distinct noticing glance, grounded acceleration, reach only when close enough, clear phone presentation, calm exit.
- Woman: remain unaware while walking away; turn on hearing the call, check the empty pocket, return and visibly accept the phone.
- Shopper: remain a background passerby/obstacle and do not perform a walking cycle while its world position is fixed.
- Phone: remain legible whenever narration refers to it. Motion must be continuous and plausible, with no teleporting.
- Camera: preserve screen direction, prop geography, foot contact and readable expressions. Use low tracking for the phone, motivated reframing for reactions, and a smooth pull-back at the end.
- Captions and word timing must be generated from the same final narration WAV. The provisional seven-word timeline is never publishable.

## Audio direction
Use the generated natural male narration as the timing master. Keep restrained sidewalk ambience beneath speech; add a subtle phone scrape/slide and pickup cue only if those sounds match the render. Music remains optional until a suitable licensed/original bed is configured; AUDIO.bed is currently null.

## Release blockers
timeline.ts currently contains placeholder words until generate_voice.py runs successfully with the required Kokoro model files. Then run typecheck and cinematic gates, render a fresh MP4, inspect the full video and listen to the complete audio, and verify every spoken phone action is visible and synchronized. Confirm 35–58 second duration and no stale/duplicate story before any manual release. A successful render or geometry gate alone is not editorial approval.
