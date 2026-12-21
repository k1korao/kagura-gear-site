"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createArtistDial } from "./artistDial";
import { rotatePad, type DialControls } from "@/lib/artist-editions";
import styles from "./GlassExplorer.module.css";
import { coverEditions } from "@/lib/product-copy";

type GlassPrint = { id: string; color: string; image?: string };
type GlassExplorerProps = {
  editions?: readonly GlassPrint[];
  dial?: DialControls;
  active: number;
  topView: boolean;
  onSelect: (index: number) => void;
};

type SceneControls = {
  update: () => void;
  aim: (x: number, y: number) => void;
  hit: (clientX: number, clientY: number) => number | undefined;
};
type DragState = {
  id: number;
  x: number;
  y: number;
  start: number;
  position: number;
  step: number;
  lastX: number;
  lastTime: number;
  velocity: number;
  hit: number | undefined;
  origin?: DialControls["angle"];
  intent: "pending" | "horizontal" | "vertical" | "tilt";
};

const WIDTH = 4.9;
const DEPTH = 4.2;
const SPACING = 5.85;
const coverPrints = coverEditions.map(edition => ({ ...edition, image: "/brand/kikora-cover-mark.svg" }));
const clampPosition = (position: number, count: number) => Math.max(0, Math.min(count - 1, position));

function outline(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function printCanvas(edition: GlassPrint, image?: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = image ? 1400 : 1;
  canvas.height = image ? 1200 : 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = edition.color;
  ctx.fillRect(0, 0, w, h);
  if (image) {
    const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const iw = image.naturalWidth * scale;
    const ih = image.naturalHeight * scale;
    ctx.drawImage(image, (w - iw) / 2, (h - ih) / 2, iw, ih);
  }
  return canvas;
}

/** A visual product stage. Navigation and product descriptions live in the parent. */
export function GlassExplorer({ active, topView, onSelect, editions = coverPrints, dial }: GlassExplorerProps) {
  const hasMultipleEditions = editions.length > 1;
  const activeIndex = Math.round(clampPosition(active, editions.length));
  const hostRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<SceneControls | null>(null);
  const propsRef = useRef({ active: activeIndex, topView, onSelect, dial });
  propsRef.current = { active: activeIndex, topView, onSelect, dial };
  const dragRef = useRef<DragState | null>(null);
  const isDial = Boolean(dial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    let disposed = false;
    let failed = false;
    let visible = true;
    let raf = 0;
    let lastTime = 0;
    let dirty = true;
    const pendingImages: HTMLImageElement[] = [];
    let rendered = false;
    let loadedPrints = 0;
    let revealed = false;
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let bounds = { width: 1, height: 1 };
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(22, 1, 0.05, 150);
    const rail = new THREE.Group();
    scene.add(rail);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isDial;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const canvas = renderer.domElement;
    canvas.className = styles.canvas;
    canvas.setAttribute("aria-hidden", "true");
    canvas.tabIndex = -1;
    host.appendChild(canvas);

    const geometry = <T extends THREE.BufferGeometry>(value: T): T => { geometries.add(value); return value; };
    const material = <T extends THREE.Material>(value: T): T => { materials.add(value); return value; };
    const texture = (value: THREE.Texture) => {
      value.colorSpace = THREE.SRGBColorSpace;
      value.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      textures.add(value);
      return value;
    };

    let environment: THREE.WebGLRenderTarget | null = null;
    try {
      const room = new RoomEnvironment();
      const pmrem = new THREE.PMREMGenerator(renderer);
      environment = pmrem.fromScene(room, 0.045);
      scene.environment = environment.texture;
      scene.environmentIntensity = 0.48;
      room.dispose();
      pmrem.dispose();
    } catch {
      // Direct lighting still gives the stage a complete appearance without an environment map.
    }

    scene.add(new THREE.HemisphereLight(0xffffff, 0x9ba2a6, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-3, 10, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -9;
    key.shadow.camera.right = 9;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -10;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 40;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = 4;
    scene.add(key);
    scene.add(key.target);
    const fill = new THREE.DirectionalLight(0xc9d8e4, 0.9);
    fill.position.set(6, 4, -7);
    scene.add(fill);

    const floor = new THREE.Mesh(
      geometry(new THREE.PlaneGeometry(70, 55)),
      material(new THREE.ShadowMaterial({ color: 0x38414b, opacity: 0.13 })),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(6, -0.001, -2);
    floor.receiveShadow = true;
    if (!isDial) scene.add(floor);

    const padShape = outline(WIDTH, DEPTH, 0.115);
    const glassGeometry = geometry(new THREE.ExtrudeGeometry(padShape, {
      depth: isDial ? 0.035 : 0.018, bevelEnabled: true, bevelSegments: 3,
      steps: 1, bevelSize: 0.009, bevelThickness: 0.002, curveSegments: 10,
    }));
    glassGeometry.rotateX(-Math.PI / 2);
    const baseGeometry = geometry(new THREE.ExtrudeGeometry(outline(WIDTH - 0.018, DEPTH - 0.018, 0.11), {
      depth: isDial ? 0.022 : 0.008, bevelEnabled: false, curveSegments: 10,
    }));
    baseGeometry.rotateX(-Math.PI / 2);
    const surfaceGeometry = geometry(new THREE.ShapeGeometry(padShape, 20));
    const position = surfaceGeometry.attributes.position;
    const uv = surfaceGeometry.attributes.uv;
    for (let i = 0; i < position.count; i += 1) {
      uv.setXY(i, position.getX(i) / WIDTH + 0.5, position.getY(i) / DEPTH + 0.5);
    }
    uv.needsUpdate = true;
    surfaceGeometry.rotateX(-Math.PI / 2);
    const edgeGeometry = geometry(new THREE.EdgesGeometry(glassGeometry, 42));
    const baseMaterial = material(new THREE.MeshStandardMaterial({ color: 0x20262a, roughness: 0.92 }));
    const glassMaterial = material(new THREE.MeshPhysicalMaterial({
      color: 0xd1e2e4, roughness: 0.19, metalness: 0.04,
      clearcoat: 1, clearcoatRoughness: 0.1, transmission: isDial ? 0 : 0.25,
      thickness: 0.022, ior: 1.5, envMapIntensity: 0.8,
    }));
    const edgeMaterial = material(new THREE.LineBasicMaterial({ color: 0xe5edef, transparent: true, opacity: 0.42 }));
    const pads: THREE.Group[] = [];
    const prints = editions.map(edition => texture(new THREE.CanvasTexture(printCanvas(edition))));
    const surfaceMaterials = prints.map((map, index) => material(new THREE.MeshPhysicalMaterial({
      map, roughness: 0.61, metalness: 0, clearcoat: 0.22,
      clearcoatRoughness: 0.56, envMapIntensity: 0.45,
      ...(isDial && editions[index].image && { color: 0x646464, clearcoat: 0.055, emissive: 0xffffff, emissiveIntensity: 0.76, emissiveMap: map, toneMapped: false }),
    })));
    const selectable: THREE.Object3D[] = [];
    for (let i = 0; i < editions.length; i += 1) {
      const pad = new THREE.Group();
      if (!isDial) pad.position.x = i * SPACING;
      pad.userData.index = i;
      pad.userData.printed = Boolean(editions[i].image);
      const base = new THREE.Mesh(baseGeometry, baseMaterial);
      if (isDial) base.position.y = -.022;
      base.castShadow = true;
      const glass = new THREE.Mesh(glassGeometry, glassMaterial);
      glass.position.y = isDial ? 0 : 0.01;
      glass.castShadow = true;
      const print = new THREE.Mesh(surfaceGeometry, surfaceMaterials[i]);
      print.position.y = isDial ? .039 : .031;
      print.name = "print";
      const edge = new THREE.LineSegments(edgeGeometry, edgeMaterial);
      edge.position.y = glass.position.y;
      pad.add(base, glass, print, edge);
      selectable.push(print, glass, base);
      pads.push(pad);
      if (!isDial) rail.add(pad);
    }

    const rotor = isDial ? createArtistDial(host, pads, propsRef.current.active) : null;
    if (rotor) scene.add(rotor.pivot);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const lookCurrent = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();
    const cameraCurrent = new THREE.Vector3();
    const cameraTarget = new THREE.Vector3();
    let yaw = propsRef.current.topView ? 0 : Math.PI / 7.2;
    let viewMix = propsRef.current.topView ? 1 : 0;
    let positioned = false;
    function loadPrints() {
      editions.forEach((edition, index) => {
        if (!edition.image) {
          loadedPrints += 1;
          return;
        }
        const image = new Image();
        image.decoding = "async";
        pendingImages.push(image);
        image.onload = () => {
          if (disposed) return;
          const nextMap = texture(new THREE.CanvasTexture(printCanvas(edition, image)));
          loadedPrints += 1;
          const previous = surfaceMaterials[index].map;
          surfaceMaterials[index].map = nextMap;
          if (surfaceMaterials[index].emissiveMap) surfaceMaterials[index].emissiveMap = nextMap;
          surfaceMaterials[index].needsUpdate = true;
          if (previous) { previous.dispose(); textures.delete(previous); }
          dirty = true;
          start();
        };
        image.onerror = () => {
          // Keep the CSS emblem visible if the 3D print cannot load.
          if (!disposed) { dirty = true; start(); }
        };
        image.src = edition.image;
      });
    }

    function updateCover(delta: number) {
      const alpha = reducedMotion ? 1 : 1 - Math.exp(-4.5 * delta);
      const targetMix = propsRef.current.topView ? 1 : 0;
      const targetYaw = propsRef.current.topView ? 0 : Math.PI / 7.2;
      yaw += (targetYaw - yaw) * alpha;
      viewMix += (targetMix - viewMix) * alpha;
      const activeIndex = dragRef.current?.intent === "horizontal"
        ? dragRef.current.position : propsRef.current.active;
      const mobile = bounds.width <= 749;
      const x = Math.cos(yaw) * activeIndex * SPACING;
      const z = -Math.sin(yaw) * activeIndex * SPACING;
      const aspect = bounds.width / bounds.height;
      const viewWidth = WIDTH / (mobile ? 0.68 : 0.42);
      const fovScale = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const angle = THREE.MathUtils.lerp(0.55, 1.565, viewMix);
      const distance = Math.max(9, viewWidth / aspect / fovScale);
      const offset = mobile ? 0 : 0.18;
      const lift = mobile ? 0 : fovScale * distance * 0.105;
      lookTarget.set(x + offset, -Math.cos(angle) * lift, z + Math.sin(angle) * lift);
      cameraTarget.set(lookTarget.x, lookTarget.y + Math.sin(angle) * distance, lookTarget.z + Math.cos(angle) * distance);
      rail.rotation.y = yaw;
      if (!positioned || reducedMotion || dragRef.current?.intent === "horizontal") {
        cameraCurrent.copy(cameraTarget);
        lookCurrent.copy(lookTarget);
        positioned = true;
      }
      cameraCurrent.lerp(cameraTarget, alpha);
      lookCurrent.lerp(lookTarget, alpha);
      camera.position.copy(cameraCurrent);
      camera.lookAt(lookCurrent);
      key.position.set(lookCurrent.x - 3, 10, lookCurrent.z + 7);
      key.target.position.set(lookCurrent.x, 0, lookCurrent.z);
      return cameraCurrent.distanceToSquared(cameraTarget) > 0.000001
        || Math.abs(viewMix - targetMix) > 0.0001 || Math.abs(yaw - targetYaw) > 0.0001;
    }

    function tick(time: number) {
      raf = 0;
      if (disposed || failed || !visible || document.hidden) return;
      const delta = Math.min(lastTime ? (time - lastTime) / 1000 : 1 / 60, 0.05);
      lastTime = time;
      const { active, topView, dial } = propsRef.current;
      const drag = dragRef.current;
      const moving = rotor && dial
        ? rotor.update(camera, active, topView, dial, drag?.intent === "horizontal" ? drag.position : undefined, delta, reducedMotion)
        : updateCover(delta);
      if (dirty || moving || !rendered || rotor) {
        try { renderer.render(scene, camera); }
        catch { failed = true; setReady(false); return; }
        dirty = false;
        rendered = true;
        if (!revealed && loadedPrints === editions.length) { revealed = true; setReady(true); }
      }
      if (moving) raf = requestAnimationFrame(tick);
    }

    function start() {
      if (!raf && !disposed && !failed && visible && !document.hidden) {
        lastTime = 0;
        raf = requestAnimationFrame(tick);
      }
    }

    function resize() {
      const rect = host!.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      bounds = { width: rect.width, height: rect.height };
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      dirty = true;
      start();
    }

    function hit(clientX: number, clientY: number) {
      const rect = canvas.getBoundingClientRect();
      pointer.set((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const object = raycaster.intersectObjects(selectable, false).find(hit => hit.object.parent?.visible)?.object;
      return object?.parent?.userData.index as number | undefined;
    }

    function onMotionChange(event: MediaQueryListEvent) {
      reducedMotion = event.matches;
      dirty = true;
      start();
    }
    function onVisibilityChange() {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else { dirty = true; start(); }
    }
    function onContextLost(event: Event) {
      event.preventDefault();
      failed = true;
      cancelAnimationFrame(raf);
      raf = 0;
      setReady(false);
    }

    canvas.addEventListener("webglcontextlost", onContextLost);
    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) { dirty = true; start(); }
      else { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0 });
    intersectionObserver.observe(host);
    controlsRef.current = {
      update: () => { dirty = true; start(); }, hit,
      aim: (x, y) => {
        if (!rotor || reducedMotion || (rotor.target.x === x && rotor.target.y === y)) return;
        rotor.target.set(x, y);
        start();
      },
    };
    loadPrints();
    resize();

    return () => {
      disposed = true;
      controlsRef.current = null;
      cancelAnimationFrame(raf);
      pendingImages.forEach((image) => { image.onload = null; image.onerror = null; image.src = ""; });
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      scene.environment = null;
      geometries.forEach((item) => item.dispose());
      materials.forEach((item) => item.dispose());
      textures.forEach((item) => item.dispose());
      rotor?.dispose();
      environment?.dispose();
      key.shadow.map?.dispose();
      renderer.renderLists.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      scene.clear();
    };
  }, [editions, isDial]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !hasMultipleEditions) return;
    let travel = 0;
    let lastTime = 0;
    let snapped = false;
    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || dragRef.current || propsRef.current.dial?.inspect) return;
      const horizontal = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (!horizontal || (!event.shiftKey && Math.abs(horizontal) < Math.abs(event.deltaY))) return;
      event.preventDefault();
      // Ignore the momentum tail of a trackpad swipe. Vertical scrolling stays native.
      if (event.timeStamp - lastTime > 160 || horizontal * travel < 0) {
        travel = 0;
        snapped = false;
      }
      lastTime = event.timeStamp;
      travel += horizontal * (event.deltaMode === 0 ? 1 : 32);
      if (snapped || Math.abs(travel) < 36) return;
      snapped = true;
      const { active, onSelect } = propsRef.current;
      const next = clampPosition(active + Math.sign(travel), editions.length);
      if (next !== active) onSelect(next);
    }
    host.addEventListener("wheel", onWheel, { passive: false });
    return () => host.removeEventListener("wheel", onWheel);
  }, [editions, hasMultipleEditions]);

  useEffect(() => {
    if (!dial?.inspect) {
      hostRef.current?.style.removeProperty("--lean-x");
      hostRef.current?.style.removeProperty("--lean-y");
    }
    controlsRef.current?.update();
  }, [active, topView, dial]);
  const fallbackRailRef = useRef<HTMLDivElement>(null);
  function aim(x: number, y: number) {
    controlsRef.current?.aim(x, y);
    if (!ready) {
      hostRef.current?.style.setProperty("--lean-x", `${-y * 13}deg`);
      hostRef.current?.style.setProperty("--lean-y", `${x * 18}deg`);
    }
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!hasMultipleEditions || event.button !== 0 || !event.isPrimary || dragRef.current) return;
    const width = event.currentTarget.clientWidth;
    const step = isDial ? Math.min(520, width * .69)
      : Math.max(160, width * (width <= 749 ? .68 : .42) * SPACING / WIDTH * (topView ? 1 : Math.cos(Math.PI / 7.2)));
    const tile = (event.target as Element).closest<HTMLElement>("[data-edition]");
    const hit = ready ? controlsRef.current?.hit(event.clientX, event.clientY) : tile ? Number(tile.dataset.edition) : undefined;
    if (dial?.inspect && event.pointerType !== "mouse") aim(0, 0);
    dragRef.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      lastX: event.clientX, lastTime: event.timeStamp, velocity: 0,
      start: activeIndex, position: activeIndex, step, intent: "pending",
      hit, origin: dial?.inspect ? dial.angle : undefined,
    };
    // Capture on the host immediately so a touch on a fallback child never changes owners mid-swipe.
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) {
      if (dial?.inspect && event.pointerType === "mouse") {
        const bounds = event.currentTarget.getBoundingClientRect();
        const half = Math.min(bounds.width, bounds.height) / 2;
        aim(THREE.MathUtils.clamp((event.clientX - bounds.left - bounds.width / 2) / half, -1, 1),
          THREE.MathUtils.clamp((event.clientY - bounds.top - bounds.height / 2) / half, -1, 1));
      }
      return;
    }
    if (drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (drag.intent === "pending") {
      if (Math.hypot(dx, dy) < 8) return;
      drag.intent = drag.origin ? "tilt" : Math.abs(dx) > Math.abs(dy) * 1.2 ? "horizontal" : "vertical";
    }
    if (drag.intent === "tilt" && drag.origin) {
      const sensitivity = event.pointerType === "touch" ? .29 : .16;
      dial?.rotate(rotatePad(drag.origin, dx * sensitivity, dy * sensitivity));
      return;
    }
    if (drag.intent !== "horizontal") return;
    const elapsed = event.timeStamp - drag.lastTime;
    if (elapsed > 0) drag.velocity = (drag.lastX - event.clientX) / elapsed;
    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
    const travel = -dx / drag.step;
    const raw = drag.start + (isDial ? THREE.MathUtils.clamp(travel, -1, 1) : travel);
    const bounded = clampPosition(raw, editions.length);
    drag.position = bounded + Math.tanh(raw - bounded) * 0.14;
    event.currentTarget.dataset.dragging = "true";
    if (!ready && isDial) {
      event.currentTarget.style.setProperty("--dial-angle", `${-drag.position * 360 / editions.length}deg`);
      event.currentTarget.style.setProperty("--peek", `${(drag.position - drag.start) * -46}deg`);
    }
    fallbackRailRef.current?.style.setProperty("--position", String(drag.position));
    controlsRef.current?.update();
  }

  function finishPointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.type === "lostpointercapture" && event.target !== event.currentTarget) return;
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    delete event.currentTarget.dataset.dragging;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    let next = propsRef.current.active;
    if (event.type !== "pointercancel" && event.type !== "lostpointercapture") {
      if (drag.intent === "horizontal") {
        const dx = event.clientX - drag.x;
        const flick = event.timeStamp - drag.lastTime < 85 && Math.abs(drag.velocity) > 0.52;
        const direction = flick ? Math.sign(drag.velocity) : -Math.sign(dx);
        const steps = flick || Math.abs(dx) > Math.max(36, drag.step * 0.16)
          ? Math.max(1, Math.round(Math.abs(dx) / drag.step)) : 0;
        next = clampPosition(drag.start + direction * (isDial ? Math.min(steps, 1) : steps), editions.length);
      } else if (drag.intent === "pending") {
        const hit = drag.hit;
        if (hit === activeIndex && dial && editions[hit].image) dial.toggle();
        else if (hit !== undefined && Number.isFinite(hit)) next = clampPosition(hit, editions.length);
      }
    }
    if (!ready && isDial) {
      event.currentTarget.style.removeProperty("--peek");
      event.currentTarget.style.removeProperty("--dial-angle");
    }
    fallbackRailRef.current?.style.setProperty("--position", String(next));
    if (next !== propsRef.current.active) propsRef.current.onSelect(next);
    controlsRef.current?.update();
  }

  return (
    <div
      ref={hostRef}
      className={`${styles.stage} ${ready ? styles.ready : ""}`}
      aria-hidden="true"
      data-interactive={hasMultipleEditions}
      data-dial={isDial}
      data-inspecting={dial?.inspect}
      onPointerLeave={() => { if (dial?.inspect) aim(0, 0); }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      onLostPointerCapture={finishPointer}
    >
      {dial && <div className={styles.mechanism} style={{ "--index-angle": `${-activeIndex * 360 / editions.length}deg` } as CSSProperties}>
        <div className={styles.disc}><i /><i /><i /><i /></div>
        <div className={styles.needle} />
      </div>}
      <div className={`${styles.fallback} ${topView ? styles.fallbackTop : ""}`}>
        {dial ? <div key={activeIndex} className={styles.fallbackPlate} data-edition={activeIndex}
          style={{
            backgroundImage: editions[activeIndex].image && !dial.back ? `url(${editions[activeIndex].image})` : "none",
            backgroundColor: dial.back ? "#28282b" : editions[activeIndex].color,
            "--pitch": `${dial.inspect ? dial.angle.x : topView ? 0 : 27}deg`,
            "--turn": `${dial.inspect ? dial.angle.y : topView ? 0 : -17}deg`,
            "--roll": `${dial.inspect ? dial.angle.z : topView ? 0 : -11}deg`,
          } as CSSProperties} /> : <div className={styles.fallbackView}>
          <div ref={fallbackRailRef} className={styles.fallbackRail} style={{ "--position": activeIndex } as CSSProperties}>
            {editions.map((edition, index) => (
              <div
                key={edition.id}
                className={styles.fallbackPad}
                data-edition={index}
                style={{ backgroundColor: edition.color, backgroundImage: edition.image ? `url(${edition.image})` : "none" }}
              />
            ))}
          </div>
        </div>}
      </div>
    </div>
  );
}
