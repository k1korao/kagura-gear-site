import * as THREE from "three";
import type { DialControls } from "@/lib/artist-editions";

const radians = THREE.MathUtils.degToRad;
const clamp = THREE.MathUtils.clamp;

// A stationary camera, a four-stop dial, and a single visible glass plate.
// The next print takes over when only the bevel faces the viewer.
export function createArtistDial(host: HTMLElement, pads: THREE.Group[], initial: number) {
  const pivot = new THREE.Group();
  const carrier = new THREE.Group();
  pivot.add(carrier);
  carrier.rotation.x = Math.PI / 2;
  for (const pad of pads) {
    pad.position.set(0, 0, 0);
    carrier.add(pad);
  }

  const sheen = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { phase: { value: 0 }, intensity: { value: 0 } },
    vertexShader: `
      varying vec2 tex;
      void main() {
        tex = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 tex;
      uniform float phase;
      uniform float intensity;
      void main() {
        float d = abs(tex.x + 0.46 * tex.y - phase);
        float shine = 0.16 * (1.0 - smoothstep(0.0, 0.18, d))
                    + 0.30 * (1.0 - smoothstep(0.0, 0.008, d));
        gl_FragColor = vec4(0.90, 0.97, 1.0, shine * intensity);
      }`,
  });
  const surface = pads[0].getObjectByName("print") as THREE.Mesh;
  const glint = new THREE.Mesh(surface.geometry, sheen);
  glint.position.y = surface.position.y + 0.002;
  carrier.add(glint);

  let position = initial;
  let velocity = 0;
  let lift = 0;
  let pitch = 0;
  let turn = 0;
  let roll = 0;
  let flip = 0;
  let first = true;
  const aim = new THREE.Vector2();
  const target = new THREE.Vector2();
  const corner = new THREE.Vector3();
  surface.geometry.computeBoundingBox();
  const half = surface.geometry.boundingBox!.max;

  function update(camera: THREE.PerspectiveCamera, index: number, top: boolean, controls: DialControls,
    drag: number | undefined, dt: number, reduced: boolean) {
    const { inspect, angle, back } = controls;
    const goal = reduced ? index : drag ?? index;
    const instant = first || reduced;
    if (instant || drag !== undefined) {
      position = goal;
      velocity = 0;
    } else {
      // Exact damped spring integration keeps the brake consistent across frame rates.
      const offset = position - goal;
      const decay = Math.exp(-8 * dt);
      const a = Math.cos(8.5 * dt);
      const b = Math.sin(8.5 * dt) / 8.5;
      position = goal + decay * (offset * a + (velocity + 8 * offset) * b);
      velocity = decay * (velocity * a - (8 * velocity + 136.25 * offset) * b);
    }
    const settled = Math.abs(position - goal) < .0004 && Math.abs(velocity) < .005;
    if (settled) { position = goal; velocity = 0; }
    const selected = clamp(Math.round(position), 0, pads.length - 1);
    const phase = position - selected;
    const energy = Math.sin(Math.abs(phase) * Math.PI);
    const mix = instant ? 1 : 1 - Math.exp(-13 * dt);
    const follow = (v: number, next: number) => THREE.MathUtils.lerp(v, next, mix);
    const targetLift = inspect ? 1 : 0;
    const targetFlip = inspect && back ? Math.PI : 0;
    const tilt = inspect ? angle.x : top ? 0 : 27;
    const yaw = inspect ? angle.y : top ? 0 : -17;
    const bank = inspect ? angle.z : top ? 0 : -11;
    if (!inspect || reduced) target.set(0, 0);
    aim.lerp(target, mix);
    lift = follow(lift, targetLift);
    pitch = follow(pitch, tilt);
    turn = follow(turn, yaw);
    roll = follow(roll, bank);
    flip = follow(flip, targetFlip);
    first = false;

    pads.forEach((pad, i) => { pad.visible = i === selected; });
    pivot.rotation.set(
      radians(pitch - 13 * aim.y) * (1 - energy),
      radians(turn + 18 * aim.x) * (1 - energy) - phase * Math.PI + flip,
      radians(roll - energy * 16), "ZXY",
    );
    pivot.position.y = .015 + energy * .12;
    pivot.scale.setScalar((1 - .15 * energy) * (1 + lift * .075));
    const vertical = 2 * Math.tan(radians(camera.fov / 2));
    // Keep the nearest corner clear of the viewport, even at combined tilt and yaw.
    let distance = Math.max(5.78, 6.31 / camera.aspect) / vertical;
    pivot.updateMatrix();
    for (const x of [-half.x, half.x]) {
      for (const y of [-half.z, half.z]) {
        corner.set(x, y, .04).applyMatrix4(pivot.matrix);
        const radius = Math.max(Math.abs(corner.x) / camera.aspect, Math.abs(corner.y));
        distance = Math.max(distance, corner.z + radius * 2.16 / vertical);
      }
    }
    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);
    sheen.uniforms.phase.value = .91 + (turn + 18 * aim.x) / 52 + (pitch - 13 * aim.y) / 112 + phase * 2;
    sheen.uniforms.intensity.value = pads[selected].userData.printed ? .20 + .46 * lift + .7 * energy : 0;
    host.style.setProperty("--dial-angle", `${-position * 360 / pads.length}deg`);
    host.style.setProperty("--kick", String(energy));
    return !settled || Math.abs(pitch - tilt) + Math.abs(turn - yaw) + Math.abs(roll - bank) > .02
      || Math.abs(lift - targetLift) + Math.abs(flip - targetFlip) + aim.distanceTo(target) > .001;
  }

  return { pivot, target, update, dispose: () => sheen.dispose() };
}
