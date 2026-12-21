"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Expand, MoveHorizontal, Scan, X } from "lucide-react";
import { artistEditions, featuredArtist } from "@/lib/artist-editions";
import { glassCollectionCopy } from "@/lib/glass-collection-copy";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useLocale } from "./LocaleProvider";
import { productCopy } from "@/lib/product-copy";
import styles from "./ArtistGlassExperience.module.css";

const GlassExplorer = dynamic(() => import("./GlassExplorer").then(module => module.GlassExplorer), {
  ssr: false,
  loading: () => <div className={styles.loading} />,
});

const translations = {
  en: {
    inspect: "Inspect", swipe: "Drag to glide",
    side: "Choose a side", front: "Artwork side", underside: "Underside · Base", baseAlt: "A dark grey base concept on the underside of the glass mousepad", baseNote: "Underside concept only. The custom base pattern, material and final construction are still to be confirmed.",
    drag: "Drag to explore · Arrow keys work too", view: "Choose a view", views: ["Overview", "Surface", "Edge"], viewer: "Artist glass mousepad concept model", keyboard: "Use left and right arrows to turn, up and down to tilt, and Home to reset.", tilt: "Tilt", turn: "Rotation", reset: "Reset view",
    back: "Glass mousepads / All collections", label: "02 / ARTIST EDITIONS", title: "A flash of red on a quiet desk.", intro: "Black keys. A white mouse. And a single streak of scarlet between them. For Artist 001, 电音蟑螂 captures the split second a character bursts through a shower of shards.",
    gallery: "Artist concept gallery", empty: "Reserved", updates: "Get release updates", concept: "Design preview only. Final specifications and release dates are pending.",
    scroll: "Inside Artist 001", firstLabel: "THE ILLUSTRATION", firstTitle: "Follow the flame.", firstBody: "Start at the red eyes, then follow the winding flame past a sweep of silver hair. Look closer and the shadows break into tiny ink dots. Step back and the whole frame seems to move, like a manga panel caught mid-turn.",
    secondLabel: "ON YOUR DESK", secondTitle: "Give the artwork room.", secondBody: "The 490 × 420 mm design gives the cape and scattered fragments space to spread. Pair it with a charcoal keyboard to draw out the dark folds, or add a single red keycap to echo the eyes. When you put the mouse aside, the whole scene comes back into view.",
    dimension: "Design dimensions", specNote: "Thickness, surface finish and base construction are in development.", invitation: "Your world could be next.", invitationText: "Independent artist or original IP creator? Share your portfolio and tell us what you would love to make.", contact: "Start a collaboration conversation", next: "Keep exploring", core: "Core glass", covers: "Cover series",
  },
  zh: {
    inspect: "细看", swipe: "左右滑动",
    side: "选择正面或底部", front: "图案正面", underside: "背面 · 底胶", baseAlt: "玻璃鼠标垫背面的深灰色底垫结构示意", baseNote: "底部为结构示意，定制底胶的纹路、材质与最终结构尚未确定。",
    drag: "拖动查看形态 · 方向键也可以调整", view: "选择观察视角", views: ["整体", "表面", "边缘"], viewer: "Artist 玻璃鼠标垫概念模型", keyboard: "左右方向键旋转，上下方向键调整倾斜；Home 键复位。", tilt: "倾斜角度", turn: "左右旋转", reset: "复位视角",
    back: "玻璃鼠标垫 / 全部系列", label: "02 / 画师系列", title: "给黑白桌面，添一笔猩红。", intro: "黑色键盘，白色鼠标，手边一道掠过的红。KIKORA 画师系列首作 001，定格了电音蟑螂笔下角色冲出碎片的那一瞬。",
    gallery: "Artist 概念展厅", empty: "预留位", updates: "订阅发售提醒", concept: "当前为玻璃垫设计预览，最终规格与发售日期待定。",
    scroll: "走近 Artist 001", firstLabel: "画面细节", firstTitle: "第一眼是赤瞳。\n再看，火焰在动。", firstBody: "视线从银发下的一双赤瞳出发，顺着领口的红色网点，追到画面边缘翻卷的火焰。靠近看，披风的暗红内衬、发梢细碎的高光和漫画里的半调网点一层层显出来。退后一步，黑色碎片像是正从玻璃里飞出来。",
    secondLabel: "桌面搭配", secondTitle: "为这一帧，\n留一块桌面。", secondBody: "490 × 420 mm 的设计画幅，让披风的轮廓和四散的碎片有空间铺开。配一把深灰键盘，黑色线条会自然延伸到键区。想再醒目一点？换上一颗红色 Esc 键，刚好呼应画里的眼睛。一局结束，把鼠标移到一旁，整幅画又回到眼前。",
    dimension: "设计尺寸", specNote: "厚度、表面工艺与底部结构仍在开发中。", invitation: "下一幅作品，也许来自你的世界。", invitationText: "面向独立画师与个人 IP 创作者。欢迎带着作品集，和我们聊聊属于你的表达。", contact: "与我们聊聊共创", next: "继续探索", core: "Core 基础系列", covers: "Cover 专辑封面系列",
  },
  ja: {
    inspect: "細部", swipe: "横にスライド",
    side: "表裏を切り替える", front: "絵柄のある表面", underside: "裏面・ベース", baseAlt: "ガラスマウスパッドの裏面にあるダークグレーのベースの構造イメージ", baseNote: "裏面は構造のイメージです。専用ベースの模様・素材・最終的な構造は検討中です。",
    drag: "ドラッグで角度を変更 · 矢印キーでも操作できます", view: "見る角度を選ぶ", views: ["全体", "表面", "エッジ"], viewer: "Artist ガラスマウスパッドのコンセプトモデル", keyboard: "左右キーで回転、上下キーで傾きを調整。Home キーで元の角度に戻ります。", tilt: "傾き", turn: "回転", reset: "角度をリセット",
    back: "ガラスマウスパッド / すべてのシリーズ", label: "02 / ARTIST シリーズ", title: "モノトーンのデスクに、一筋の赤。", intro: "黒いキーボードと白いマウス。その間を走る鮮烈な赤。Artist 001 は、電光のように破片の中から飛び出す一瞬を电音蟑螂が描いた一枚です。",
    gallery: "Artist コンセプトギャラリー", empty: "空き枠", updates: "発売情報を受け取る", concept: "デザインプレビューです。最終仕様と発売時期は未定です。",
    scroll: "Artist 001 の世界へ", firstLabel: "イラストの細部", firstTitle: "赤い瞳から、炎の先へ。", firstBody: "銀髪の下で光る瞳から、襟元の赤いドット、そして画面の端を巻く炎へ。近づくとマントの深紅の裏地や髪の艶、漫画のような網点が浮かび、離れると黒い破片が一斉に動き出すように見えます。",
    secondLabel: "デスクのコーディネート", secondTitle: "一枚の絵を置く場所。", secondBody: "490 × 420 mm の画面いっぱいにマントと破片が広がるデザイン。チャコールグレーのキーボードを添え、Esc キーだけを赤にして瞳の色と揃えてみてください。ゲームを終えてマウスを動かせば、また一枚の絵に戻ります。",
    dimension: "デザイン寸法", specNote: "厚さ、表面の仕上げ、ベース構造は開発中です。", invitation: "次は、あなたの世界から。", invitationText: "イラストレーターやオリジナル IP のクリエイターの皆さまへ。ポートフォリオとともに、かたちにしたい想いを聞かせてください。", contact: "共創について相談する", next: "ほかのシリーズへ", core: "Core シリーズ", covers: "Cover シリーズ",
  },
};

const presets = [{ x: 46, y: -12, z: -18 }, { x: 14, y: 0, z: -7 }, { x: 72, y: -8, z: -14 }];
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function ArtistGlassExperience({ initialEdition }: { initialEdition: number }) {
  const locale = useLocale();
  const text = translations[locale];
  const copy = productCopy[locale];
  const glass = glassCollectionCopy[locale];
  const [active, setActive] = useState(initialEdition);
  const [mode, setMode] = useState<"desk" | "top" | "inspect">("desk");
  const inspecting = mode === "inspect";
  const edition = artistEditions[active];
  const featured = "image" in edition;
  const art = featuredArtist[locale];
  const artwork = useRef<HTMLDialogElement>(null);
  const number = String(active + 1).padStart(2, "0");
  const selectedTitle = featured ? art.name : `${text.empty} 0${number}`;
  const [view, setView] = useState(0);
  const [face, setFace] = useState<"front" | "back">("front");
  const [angle, setAngle] = useState(presets[0]);
  const [dragging, setDragging] = useState(false);
  const pointer = useRef<{ id: number; x: number; y: number; angle: typeof angle } | null>(null);
  const id = useId();

  function selectEdition(index: number) {
    if (!artistEditions[index] || active === index) return;
    setActive(index);
    if (inspecting) setMode("desk");
    setFace("front");
    const url = new URL(location.href);
    url.searchParams.set("art", artistEditions[index].id);
    window.history.replaceState(null, "", url);
  }

  function navigateGallery(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.target instanceof HTMLInputElement || event.altKey || event.metaKey || event.ctrlKey) return;
    const targets: Record<string, number> = {
      ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: artistEditions.length - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    selectEdition(targets[event.key]);
  }

  function selectView(index: number) {
    setView(index);
    setAngle(presets[index]);
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const steps: Record<string, { x?: number; y?: number }> = { ArrowLeft: { y: -5 }, ArrowRight: { y: 5 }, ArrowUp: { x: -5 }, ArrowDown: { x: 5 } };
    if (event.key === "Home") { event.preventDefault(); setAngle(presets[view]); return; }
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    setAngle(previous => ({ ...previous, x: clamp(previous.x + (step.x || 0), 10, 76), y: clamp(previous.y + (step.y || 0), -35, 35) }));
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, angle };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    setAngle({ ...start.angle, y: clamp(start.angle.y + (event.clientX - start.x) * .14, -35, 35), x: event.pointerType === "touch" ? start.angle.x : clamp(start.angle.x - (event.clientY - start.y) * .12, 10, 76) });
  }

  function endDrag() { pointer.current = null; setDragging(false); }

  return (
    <main className={`kagura-collection-page ${styles.page}`}>
      <div className={styles.topline}>
        <Link href="/explore/glass">↖ {text.back}</Link>
        <span>KIKORA / 490 × 420</span>
      </div>
      <header className={styles.header}>
        <h1 lang="en">ARTIST<span>.</span></h1>
        <p>{text.label}</p>
        <div className={styles.modes} role="group" aria-label={text.view}>
          <button type="button" aria-pressed={mode === "desk"} onClick={() => setMode("desk")}>{copy.experience.deskView}</button>
          <button type="button" aria-pressed={mode === "top"} onClick={() => setMode("top")}>{copy.experience.topView}</button>
          <button type="button" disabled={!featured} aria-pressed={inspecting} onClick={() => setMode("inspect")}><Scan size={16} aria-hidden="true" />{text.inspect}</button>
        </div>
      </header>

      <section className={styles.experience} aria-label={text.gallery} onKeyDown={navigateGallery}>
        <div className={styles.rail} style={{ "--loading-art": featured ? `url(${edition.image})` : "none" } as CSSProperties} hidden={inspecting} role="group" tabIndex={0}
          aria-label={`${text.viewer} / ${selectedTitle}. ${text.swipe}`}>
          <GlassExplorer editions={artistEditions} active={active} topView={mode === "top"} onSelect={selectEdition} />
          <div className={styles.railMarks} aria-hidden="true"><span>+</span><span>+</span><span>+</span><span>+</span></div>
          <span className={styles.dragHint}><MoveHorizontal size={18} aria-hidden="true" />{text.swipe}</span>
        </div>
        {inspecting && featured && (
          <div>
            <div
              className={`${styles.stage} ${dragging ? styles.dragging : ""}`}
              style={{ "--tilt-x": `${angle.x}deg`, "--tilt-y": `${angle.y}deg`, "--tilt-z": `${angle.z}deg`, "--face-turn": face === "back" ? "180deg" : "0deg" } as CSSProperties}
              role="group" tabIndex={0} aria-label={`${text.viewer} — ${face === "front" ? text.front : text.underside}`} aria-describedby={`${id}-instructions ${id}-base-note`}
              onKeyDown={handleKey} onPointerDown={startDrag} onPointerMove={moveDrag}
              onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
            >
              <div className={styles.stageCoordinates} aria-hidden="true"><span>{number}</span><span>+</span><span>+</span><span>+</span></div>
              <div className={styles.shadow} aria-hidden="true" />
              <div className={styles.pad}>
                <div className={styles.padSurface} aria-hidden={face !== "front"}><Image src={edition.image} unoptimized alt={art.note} fill draggable={false} style={{ objectFit: "contain", background: edition.color }} /><span className={styles.reflection} aria-hidden="true" /></div>
                <div className={styles.padBack} role="img" aria-label={text.baseAlt} aria-hidden={face !== "back"}><span className={styles.baseMat} /></div>
              </div>
              <div className={styles.surfaceLabel} aria-hidden="true"><span />ARTIST / 001</div>
            </div>
            <div className={styles.stageBottom}><p>{text.drag}</p><span aria-hidden="true">↔</span></div>
            <p id={`${id}-instructions`} className={styles.srOnly}>{text.keyboard}</p>
            <div className={styles.faceControls}>
              <div role="group" aria-label={text.side}>
                <button type="button" aria-pressed={face === "front"} onClick={() => setFace("front")}>{text.front}</button>
                <button type="button" aria-pressed={face === "back"} onClick={() => setFace("back")}>{text.underside}</button>
              </div>
              <p id={`${id}-base-note`}>{text.baseNote}</p>
            </div>
            <div className={styles.controls}>
              <div className={styles.presets} role="group" aria-label={text.view}>{text.views.map((label, index) => <button type="button" key={label} aria-pressed={view === index} onClick={() => selectView(index)}><span>0{index + 1}</span>{label}</button>)}</div>
              <div className={styles.sliders}>
                <label htmlFor={`${id}-tilt`}><span>{text.tilt}<output>{Math.round(angle.x)}°</output></span><input id={`${id}-tilt`} type="range" min="10" max="76" value={Math.round(angle.x)} onChange={event => setAngle(previous => ({ ...previous, x: Number(event.target.value) }))} /></label>
                <label htmlFor={`${id}-turn`}><span>{text.turn}<output>{Math.round(angle.y)}°</output></span><input id={`${id}-turn`} type="range" min="-35" max="35" value={Math.round(angle.y)} onChange={event => setAngle(previous => ({ ...previous, y: Number(event.target.value) }))} /></label>
                <button type="button" className={styles.reset} onClick={() => setAngle(presets[view])}>{text.reset} ↺</button>
              </div>
            </div>
          </div>
        )}

        <div className={styles.deck}>
          <div className={styles.current} aria-live="polite" aria-atomic="true">
            <span className={styles.counter}>{number} / {String(artistEditions.length).padStart(2, "0")}</span>
            <h2>{selectedTitle}</h2>
            {featured && <span className={styles.swatches} aria-hidden="true">{edition.palette.map(color => <i key={color} style={{ background: color }} />)}</span>}
            {featured && <p className={styles.credit}>{art.credit} <b lang="zh-CN">{featuredArtist.artist}</b></p>}
          </div>
          <div className={styles.chooser} role="group" aria-label={text.gallery}>
            <button type="button" className={styles.arrow} title={glass.previous} aria-label={glass.previous} disabled={active === 0} onClick={() => selectEdition(active - 1)}><ArrowLeft aria-hidden="true" /></button>
            {artistEditions.map((item, index) => (
              <button type="button" key={item.id} className={styles.thumb} title={"image" in item ? item[locale].name : `${text.empty} 00${index + 1}`}
                aria-label={"image" in item ? item[locale].name : `${text.empty} 00${index + 1}`} aria-pressed={index === active} onClick={() => selectEdition(index)}>
                {"image" in item ? <Image src={item.image} alt="" unoptimized fill draggable={false} /> : <span className={styles.blank} />}
              </button>
            ))}
            <button type="button" className={styles.arrow} title={glass.next} aria-label={glass.next} disabled={active === artistEditions.length - 1} onClick={() => selectEdition(active + 1)}><ArrowRight aria-hidden="true" /></button>
          </div>
          {featured ? (
            <button className={styles.expand} type="button" onClick={() => artwork.current?.showModal()}>
              <Expand size={17} aria-hidden="true" />{featuredArtist[locale].original}
            </button>
          ) : <button type="button" className={styles.expand} onClick={() => selectEdition(0)}><ArrowLeft size={16} aria-hidden="true" />Artist 001</button>}
        </div>
        {featured && <div className={styles.caption}>
          <p>{art.note}</p>
          <p>{text.concept}</p>
        </div>}
      </section>

      {featured && <>
        <dialog ref={artwork} className={styles.lightbox} aria-label={featuredArtist[locale].original}
          onClick={event => { if (event.target === event.currentTarget) artwork.current?.close(); }}>
          <div>
            <p>ARTIST 001 / {featuredArtist[locale].credit} <b lang="zh-CN">{featuredArtist.artist}</b></p>
            <button type="button" aria-label={copy.details.close} title={copy.details.close} onClick={() => artwork.current?.close()}><X /></button>
          </div>
          <Image src={featuredArtist.original} alt={featuredArtist[locale].note} width={featuredArtist.width} height={featuredArtist.height} unoptimized />
        </dialog>

        <section className={styles.gallery} aria-label={text.title}>
          <div className={styles.statement}>
            <h2>{text.title}</h2>
            <div>
              <p>{text.intro}</p>
              <Link href="/#newsletter">{text.updates} <ArrowRight aria-hidden="true" size={18} /></Link>
            </div>
          </div>
          <div className={styles.story}>
            <div className={styles.storyIntro}><span>{text.scroll}</span><span aria-hidden="true">↓</span></div>
            <article className={styles.chapter}><span className={styles.chapterNumber}>01</span><p className={styles.eyebrow}>{text.firstLabel}</p><h2>{text.firstTitle.split("\n").map(line => <span key={line}>{line}</span>)}</h2><p className={styles.body}>{text.firstBody}</p><span className={styles.rule} aria-hidden="true" /></article>
            <article className={styles.chapter}><span className={styles.chapterNumber}>02</span><p className={styles.eyebrow}>{text.secondLabel}</p><h2>{text.secondTitle.split("\n").map(line => <span key={line}>{line}</span>)}</h2><p className={styles.body}>{text.secondBody}</p><dl className={styles.dimension}><dt>{text.dimension}</dt><dd>490 × 420 mm</dd></dl><p className={styles.specNote}>{text.specNote}</p></article>
          </div>
        </section>
      </>}
      <section className={styles.invitation}><span className={styles.eyebrow}>KIKORA / {locale === "zh" ? "开放工作室" : "OPEN STUDIO"}</span><div><h2>{text.invitation}</h2><p>{text.invitationText}</p><Link href="/contact">{text.contact}<span aria-hidden="true">↗</span></Link></div></section>
      <nav className={styles.next} aria-label={text.next}><span>{text.next}</span><Link href="/explore/glass/core"><small>{copy.collections[0].caption}</small>{text.core}<span aria-hidden="true">↗</span></Link><Link href="/explore/glass/covers"><small>{copy.collections[2].caption}</small>{text.covers}<span aria-hidden="true">↗</span></Link></nav>

    </main>
  );
}
