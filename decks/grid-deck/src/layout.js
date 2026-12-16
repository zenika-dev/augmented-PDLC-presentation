// The grid's world layout: where each part stands and where the parts meet, so modules built apart connect.
// docs/model.md is the model; this file only places it. Units are symbolic (about a metre), y is up, the grid
// runs left to right along +x, +z faces the audience's side of the table. Every builder works in world
// coordinates from these numbers: a module never guesses another module's points.
import * as THREE from "three";

export const v = (x, y, z) => new THREE.Vector3(x, y, z);

// Three phases of a medium-voltage run sit side by side along z at these offsets from their centre line
export const PHASES = [-1.1, 0, 1.1];

export const LAYOUT = {
  // The nuclear plant at the back edge, at reduced scale (accepted simplification 3); its switchyard sends one
  // three-phase circuit towards the substation
  nuclear: { at: v(-24, 0, -66), scale: 0.6, out: v(-16, 9, -56) }, // behind the substation, on the horizon

  // Transmission line: two lattice pylons from the plant's switchyard to the substation's incoming gantry
  transmission: { pylons: [v(-19, 0, -38), v(-22, 0, -20)], top: 16, into: v(-13, 9, -5.5) }, // the last span fixes the landing

  // The turbine and its buried feed cable into the substation's turbine bay (ground level at the slab edge)
  turbine: { at: v(-38, 0, -4), hub: 20, blade: 9, cableTo: v(-16, 0.4, -1) },

  // Six tilted panels, the inverter beside them, its cable into the solar bay
  solar: { at: v(-34, 0, 13), inverter: v(-24, 0, 10), cableTo: v(-16, 0.4, 4) },

  // The source substation: a slab x -16..4, z -8..8, top at y 0.4
  substation: {
    slab: { min: v(-16, 0, -8), max: v(4, 0.4, 8) },
    top: 0.4,
    transformer: v(-5, 0.4, -2), // its own HV/MV power transformer (unnamed): HV in from the incoming gantry, MV out to the nuclear breaker
    // The regulator kiosk (s07): the tap changer's voltage regulator and the switching programme, door open, front
    // towards +z (accepted simplification 8: drawn outdoors)
    regulator: v(-6, 0.4, 4.72), // back clear of the solar cable (z 4), the open door clear of the fence (z 7.7)
    // The relay cabinet (s09 beat 2): the extensions rack on its mounting plate, front towards +z, in the front-left
    // floor between the solar cable (z 4) and the fence (z 7.7), left of the regulator kiosk; its door opens clear of both
    relay: v(-9.2, 0.4, 5.6),
    // Topology (accurate for a source substation): the transmission line lands on the incoming gantry and feeds
    // the transformer's HV side; the transformer's MV side and the local generators (turbine, solar) each reach
    // their own breaker; the three breakers sit under the MV busbar, which feeds the outgoing gantry (s08 run)
    breakers: v(-1.5, 0.4, 2.4), // the MV switchgear cabinet holding the three breakers (s10), front facing +z
    // Where each supply comes up into the cabinet floor, under its breaker (left to right: nuclear, turbine, solar)
    glands: { nuclear: v(-1.765, 0.6, 2.245), turbine: v(-1.5, 0.6, 2.245), solar: v(-1.235, 0.6, 2.245) },
    // The busbar leaves the cabinet through three roof bushings (one per phase), then runs to the outgoing gantry
    busbarOut: [v(-1.95, 2.7, 2.4), v(-1.5, 2.7, 2.4), v(-1.05, 2.7, 2.4)],
    conductors: { from: v(-1.5, 2.7, 2.4), to: v(2, 9, 0) }, // MV busbar to outgoing gantry: three conductors
    // The MV capacitor bank (s08): three steps side by side along +x on one plinth between the turbine cable (laid
    // at z 1.5) and the solar cable (z 4), fronts towards +z; its feed cable lands on the breakers' cabinet's
    // left wall at busbar height (the cabinet spans x -2.15..-0.85, z 2.05..2.75, busbar underside y 2.18)
    capacitors: { at: v(-11.3, 0.4, 2.9), pitch: 1.75, feedTo: v(-2.15, 2.25, 2.4) },
    outGantry: v(2, 0.4, 0), // the outgoing gantry; its three terminals at y 9, z = PHASES
    outTerminal: 9,
    // Incoming bays on the slab's left edge, one per generator: where each generator's supply lands
    bays: { nuclear: v(-13, 9, -5.5), turbine: v(-16, 0.4, -1), solar: v(-16, 0.4, 4) },
  },

  // Fence round the slab edge, inset 0.3, 2.2 high; the gate on the front side (z = +7.7), x -4..-1
  fence: { inset: 0.3, height: 2.2, gate: { x0: -4, x1: -1 } },

  // The test bench at the outlet, inside the fence, its face towards +z; a short red lead sampled from the
  // outgoing bay crosses its face between these two points (accepted simplification 2)
  bench: { at: v(0.2, 0.4, 5.2), lead: { from: v(-1.6, 1.3, 5.75), to: v(2.2, 1.6, 5.75) } },

  // The one outgoing line: four poles from the gantry to the pad-mounted transformer, crossarm at y 9
  line: { poles: [v(11, 0, 0), v(20, 0, 0), v(29, 0, 0), v(38, 0, 0)], arm: 9, from: v(2, 9, 0), to: v(45, 3.2, 0) },

  // The pad-mounted transformer at the line's end (s16 queue), its MV bushings at the top
  transformer: { at: v(45, 0, 0), inMV: v(45, 3.2, 0), outLV: v(46.6, 2.4, 0.8) },

  // The street: six houses in two rows, a low-voltage line on small poles fed from the transformer
  street: {
    houses: [v(53, 0, -6), v(60, 0, -7), v(67, 0, -6), v(53, 0, 6), v(60, 0, 7), v(67, 0, 6)],
    meterHouse: 3, // the house whose wall meter the s02/s18 close shot shows (front row, nearest the transformer)
    lvPoles: [v(50, 0, 0.5), v(57, 0, 0.5), v(64, 0, 0.5), v(71, 0, 0.5)],
    lvHeight: 6,
    windows: 12, // lit-able windows in the street, two on each house's front; the state counts them
    // The standby generator set (s17 beat 2) on the far front house's right, its long side along z; the transfer
    // switch on that house's right wall
    standby: { at: v(71.7, 0, 6.6), house: 5 },
  },

  // The control desk: in front of the generators, facing them (owner 2026-12-14), at the table's left edge
  // On its own platform in front of the substation, outside the fence, facing the generators (owner's canvas
  // comments 2026-12-14); scaled up symbolically so it reads in the wide shots
  desk: { at: v(-12, 0, 15), facing: v(-36, 0, 4), scale: 2.5 },
};

// What every stop can set (src/scene.js reads data-* into it; each module's apply() reads its own keys).
// Plain numbers, blended between stops by the framework.
export const defaultState = () => ({
  gen: { nuclear: 1, turbine: 1, solar: 1 }, // 0–1: each generator rises into place (s03)
  run: { nuclear: 1, turbine: 1, solar: 1 }, // 0–1: each generator running (the turbine's spin, s01, s03 beat 2)
  sag: 0, // 0 normal, 1 overloaded: deeper sag, conductors swell and glow (s04, s15)
  sparks: 0, // 0–1: small sparks on the line (s05)
  queue: 0, // 0–1: waiting pulses before the transformer (s16)
  plan: 0, // 0–1: the regulator kiosk's switching programme lights, every step ticked (s07 beat 2)
  bank: 1, // 1–3: capacitor steps switched in, left to right; all three in, the bank's busbar glows (s08)
  fence: 1, // 0–1: the fence rises (s09)
  gate: 1, // 0 open, 1 closed (s09)
  trip: 0, // 0–1: the faulty breaker's lever snaps down, the red drains from its wire (s10)
  bench: 0, // 0–1: the test bench reads: probes on, lamps lit, needles up (s11)
  windows: 12, // 0–12: how many windows are lit, in their lighting order (s01 one, s17 none, s18 one by one, s20 all)
  flicker: 0, // 0–1: one window flickers (s05)
  backup: 0, // 0–1: the standby generator runs and its house's two windows light, whatever `windows` says (s17 beat 2)
  needle: 0.35, // 0–1: the wall meter's needle, what you feel (s02 high)
  selector: 2, // 0–4: the selector's position: human, assisted, executed, autonomous, never delegated (s14)
  pulse: -1, // -1 hidden, 0–1: one pulse along the path from the turbine through the substation and the line to the street (s06, s07)
  screens: { term: 0, map: 0 }, // 0–1: the desk's left screen replays the session (s12); right shows the grid map (s13 on, s17 off)
});
