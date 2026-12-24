# Apollo 12 — fact-checked original story treatment

Status: research/treatment only. This does not replace the active production script or authorize a render.

## Editorial target

- Runtime target: 42–50 seconds at a natural male narration pace.
- Six visual beats; every spoken event has a matching visible action or readable graphic.
- Original stick-figure characters and original staging only. Do not reproduce NASA archival artwork, Ricks Clips assets, or real-person likenesses.
- Use restrained, legible Mission Control and capsule sets; keep the SCE/AUX control visually identifiable without inventing a complex interface.
- Historical names are used only where needed: flight controller John Aaron and astronaut Alan Bean.

## Narration draft (six aligned beats)

[hook] November 14, 1969. Apollo 12 climbs into a rainy sky—and lightning hits the rocket.

[setup] Thirty-six and a half seconds after liftoff, electrical readings suddenly become chaotic. A second disturbance follows at fifty-two seconds.

[pressure] Inside Mission Control, the team can no longer trust important spacecraft telemetry. One young controller, John Aaron, recognizes a pattern he remembers from an earlier test.

[decision] He calls for one unusual change: “SCE to AUX.” The instruction reaches astronaut Alan Bean at the spacecraft controls.

[action] Bean moves the Signal Conditioning Electronics switch from NORMAL to AUXILIARY. The telemetry becomes readable again, and the crew continues the mission.

[payoff] Apollo 12 goes on to reach the Moon. A remembered test—and one precise instruction—helped turn a frightening launch into a mission that could continue.

## Scene-to-narration staging

1. HOOK — Wide low-angle launch silhouette in rain; a brief lightning flash clearly connects cloud and rocket. No prolonged disaster spectacle.
2. SETUP — Insert clock/elapsed-time graphic at 00:36.5; show cockpit indicators changing from stable to scrambled. The second disturbance gets a distinct second flash/indicator beat labelled 00:52.
3. PRESSURE — Mission Control over-shoulder: telemetry display becomes unreadable; Aaron studies it, then recognition registers in his face and posture.
4. DECISION — Tight insert on Aaron speaking into the loop; cut to Bean listening. Display the exact short callout “SCE TO AUX” as a caption/graphic, not fabricated dialogue beyond the documented instruction.
5. ACTION — Close insert of the clearly labelled SCE switch moving NORMAL → AUX; telemetry readout stabilizes. Do not depict the entire spacecraft losing all power or the rocket shutting down.
6. PAYOFF — Return to launch/spacecraft continuing on course, then a calm Mission Control reaction. End on forward motion, not a static victory pose.

## Fact-check notes

- Apollo 12 launched on 14 November 1969 from Kennedy Space Center.
- NASA describes a lightning strike at 36.5 seconds and another electrical disturbance at 52 seconds.
- John Aaron recognized the unusual telemetry pattern and recommended switching the Signal Conditioning Electronics (SCE) to its auxiliary setting.
- Alan Bean operated the switch; NASA's history says the spacecraft systems were restored and the ascent continued.
- Avoid simplifying the incident to “all power permanently failed” or saying the AUX switch repaired the rocket. The documented action restored readable spacecraft telemetry/system indications; the launch vehicle continued firing.

## Production gates before this becomes the active story

- Build a dedicated Apollo-era control-room/capsule/launch set and props; do not reuse the sidewalk phone, shopper, cars, or bookstore staging.
- Create new character blocking for Aaron and Bean; use generic original stick-figure designs, not likenesses.
- Generate the final approved male narration WAV first; derive every word timestamp and caption from that exact WAV. Never hand-author placeholder timings.
- Check the rendered 35–58 second duration, dialogue-to-shot alignment, readable SCE/NORMAL/AUX labels, camera clearance, grounded movement, and audio mix.
- Run TypeScript, scene-only gates, production gates, and full render analysis. A green CI result is not editorial approval: inspect the entire MP4 and listen to the complete audio before release.
- Do not upload or publish automatically.
