# Story development brief — The Runner Who Took a Ride
Status: research and storyboard brief only. Not yet wired into the Remotion scene stage; do not render or publish this draft.

## Verified historical premise
At the 1904 St. Louis Olympic marathon, American runner Fred Lorz withdrew after cramps, rode part of the course in an accompanying automobile, then resumed running and crossed the finish line first. Officials discovered the ride and disqualified him. Thomas Hicks was the official winner. Lorz later returned to competition and won the 1905 Boston Marathon.

Sources:
- International Olympic Committee: https://www.olympics.com/ioc/news/the-strange-case-of-the-st-louis-1904-marathon
- Smithsonian Magazine (updated 2024-06-27): https://www.smithsonianmag.com/history/how-the-1904-marathon-became-one-of-the-weirdest-olympic-events-of-all-time-14910747/
- Olympic Museum profile: https://artsandculture.google.com/story/frederick-lorz-the-olympic-museum/sgUxAm5ib1H85A

Editorial cautions:
- Do not portray the car ride as the whole race; Lorz did run part of the course before withdrawing and resumed near the finish.
- Do not invent dialogue, facial reactions, exact route geography, or a precise ride distance in narration.
- Do not glamorize the deception. The twist is that the apparent winner had not completed the course on foot.
- The later 1905 Boston win is a short final button, not a claim that the disqualification never happened.

## Draft narration (target 42–48 seconds; timing must be generated from final approved WAV)
[hook] The first man to cross the Olympic marathon finish line… hadn't run the whole race.
[setup] St. Louis, 1904. Fred Lorz was racing in a brutal marathon when cramps forced him to stop.
[pressure] Then he climbed into an accompanying car. For miles, the race passed by from the passenger seat.
[escalation] When the car broke down, Lorz got out and started running again—straight toward the stadium.
[reveal] He crossed the finish line first. The crowd celebrated, until officials learned about the ride.
[payoff] Lorz was disqualified. Thomas Hicks became the champion. And one year later, Lorz won the Boston Marathon for real.

## Scene-by-scene visual requirements
1. HOOK (0–5s): Extreme low-angle tracking shot of period running shoes hitting dusty road; whip-pan reveals the 1904 stadium finish banner and a runner entering frame. Avoid showing the car reveal too early.
2. SETUP (5–12s): Wide establishing shot of a period-correct St. Louis race route; isolate Lorz among runners, then close-up on a cramping leg and his decision to stop. No modern road markings, phones, or contemporary cars.
3. PRESSURE (12–20s): Side-tracking shot of a period automobile moving along the dusty course; Lorz is clearly a passenger, while runners remain visible in the deep background. Maintain consistent screen direction and relative speed.
4. ESCALATION (20–28s): Car slows and stops; Lorz exits and resumes running. Show foot contact and several distinct strides with changing ground position; no treadmill-style running in place.
5. REVEAL (28–38s): Stadium gate and finish tape in one continuous geography; Lorz crosses, crowd cheers, then officials approach. Use a motivated push-in to the officials' questioning gesture; no fabricated text placards.
6. PAYOFF (38–48s): Match cut from the disqualification gesture to a clean 1905 Boston race finish; Lorz runs across under a distinct year/location cue. End on a brief pull-back, not a static pose.

## Character, camera, lighting, audio
- Cast: Fred Lorz, Thomas Hicks, race officials, period spectators, accompanying automobile driver; keep faces and costume silhouettes consistent across shots.
- Acting: Lorz shifts from fatigue to opportunistic confidence to awkward realization; officials are firm, not caricatured; Hicks' win is shown as earned.
- Camera: every shot has a motivated track, dolly, pan, or controlled orbit; preserve course geography and screen direction. Transitions should be motivated by runner movement, wheel movement, or the stadium gate.
- Look: dusty late-summer daylight with warm highlights, cooler shadow fill, visible atmospheric depth and restrained film grain; avoid flat saturated toy-like lighting.
- Sound: natural male narration; dusty footfalls, crowd bed, engine pass, engine sputter, sudden crowd hush, finish-line swell. Keep effects below speech and captions timed from the same final narration WAV.
- Captions: generated from native word timings; never use guessed timestamps.

## Engineering blockers before this can replace 02_wombat_v1
- Current stage.ts is explicitly a street-crossing rescue with a woman, young man, crowd, and red car. It cannot truthfully illustrate this marathon story.
- Current timeline.ts contains test placeholder words and provisional shot clocks.
- Current look.ts has a single daytime state and MOOD=0.
- Current camera takes are keyed to rescue characters and six rescue beats.
- Required next implementation: add period-race character/vehicle staging and path-based runner locomotion; define new camera targets and shot keys; generate approved male narration and native timings; then typecheck, run cinematic gates, render, inspect sampled frames and full audio/visual sync. No upload is authorized by this brief.
