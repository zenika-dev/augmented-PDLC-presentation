// Render scale while the drawing moves: the line-art composite costs about 40 texture reads a pixel, so a GPU
// that cannot keep up draws its moving frames on fewer pixels and the frame at rest at the full scale.
// Moves and ambient motion (a spin, a running part) are measured apart: each has its own pace to keep.
//   frame(now, kind) → the scale (0–1 of the full drawing buffer) to draw this frame at
//   kind: "move" (every display frame) or "ambient" (AMBIENT_MS apart); null when the loop draws nothing
const LEVELS = [1, 0.8, 0.65, 0.5];
const WINDOW = 12; // frames judged together
const SLOW = 7; // slow frames in a window that step the scale down
const CALM = 180; // frames in a row on pace that step it back up

export function createQuality() {
  // The display's frame interval: the shortest gap seen between two animation frames, re-learnt slowly
  // (a 120 Hz screen, or the window moved to a 60 Hz projector)
  let refresh = 1000 / 60;
  let lastFrame = 0;
  const lane = () => ({ level: 0, last: 0, seen: 0, slow: 0, calm: 0 });
  const lanes = { move: lane(), ambient: lane() };
  let floor = 0.5; // the lowest scale: never fewer pixels than the page's CSS pixels

  function judge(L, gap, pace) {
    L.seen++;
    if (gap > pace * 1.5) {
      L.slow++;
      L.calm = 0;
    } else if (gap < pace * 1.2) L.calm++;
    if (L.seen >= WINDOW) {
      if (L.slow >= SLOW && L.level < LEVELS.length - 1) L.level++;
      L.seen = 0;
      L.slow = 0;
    }
    if (L.calm >= CALM && L.level > 0) {
      L.level--;
      L.calm = 0;
    }
  }

  return {
    // full: the drawing buffer's scale over CSS pixels (1–2): the floor keeps at least one pixel per CSS pixel
    setFull(full) {
      floor = Math.min(1, 1 / full);
    },
    // Every animation frame, drawn or not
    tick(now) {
      if (lastFrame) {
        const gap = now - lastFrame;
        if (gap > 4) refresh = Math.min(gap, refresh + (gap - refresh) * 0.002);
      }
      lastFrame = now;
    },
    // A frame about to be drawn: kind "move" or "ambient", pace the ambient frames' interval
    frame(now, kind, ambientMs) {
      const L = lanes[kind];
      // Only gaps between frames of the same kind drawn back to back say anything about the GPU
      if (L.last && now - L.last < 250) judge(L, now - L.last, kind === "move" ? refresh : Math.max(refresh, ambientMs));
      L.last = now;
      const other = lanes[kind === "move" ? "ambient" : "move"];
      other.last = 0;
      return Math.max(floor, LEVELS[L.level]);
    },
    // The loop stopped: the next frame of either kind starts a fresh gap
    rest() {
      lanes.move.last = 0;
      lanes.ambient.last = 0;
    },
    get levels() {
      return { move: LEVELS[lanes.move.level], ambient: LEVELS[lanes.ambient.level], refresh };
    },
  };
}
