"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, Expand, Hand, Move3d, Plus, RotateCcw, Scan, X } from "lucide-react";
import { artistEditions, featuredArtist, rotatePad } from "@/lib/artist-editions";
import { navigationCopy } from "@/lib/navigation-copy";
import { useSearchParams } from "next/navigation";
import { useCallback, useLayoutEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useLocale } from "./LocaleProvider";
import { TransitionVeil } from "./CategoryTransition";
import { SpecificationList } from "./SpecificationList";
import { ProductActions } from "./ProductActions";
import { productCopy } from "@/lib/product-copy";
import styles from "./ArtistGlassExperience.module.css";

const GlassExplorer = dynamic(() => import("./GlassExplorer").then(module => module.GlassExplorer), {
  ssr: false,
  loading: () => <div className={styles.loading} />,
});

const translations = {
  en: {
    series: "Artist series", tagline: "An original illustration on glass. A streak of scarlet for a monochrome setup.",
    details: "Story & specifications", finish: "Glass & finish", finishBody: "A slim edge frames the print, leaving the silver and red to catch the light. This is a visual study. We’re still testing the surface and base before describing the glide or grip.",
    release: "Release date", inspect: "Inspect", swipe: "Browse editions", pickUp: "Pick up", putDown: "Put down",
    side: "Choose a side", front: "Artwork side", underside: "Underside · Base", baseNote: "Underside concept only. The custom base pattern, material and final construction are still to be confirmed.",
    view: "Choose a view", views: ["Overview", "Surface", "Edge"], viewer: "Artist glass mousepad concept model", keyboard: "Use left and right arrows to turn, up and down to tilt, and Home to reset.", tilt: "Tilt", turn: "Rotation", reset: "Reset view",
    back: "Glass mousepads / All collections", label: "02 / ARTIST EDITIONS", title: "A flash of red on a quiet desk.", intro: "Black keys. A white mouse. And a single streak of scarlet between them. For Artist 001, 电音蟑螂 captures the split second a character bursts through a shower of shards.",
    gallery: "Artist concept gallery", empty: "Reserved", updates: "Get release updates", concept: "Design preview only. Final specifications and release dates are pending.",
    scroll: "Inside Artist 001", firstLabel: "THE ILLUSTRATION", firstTitle: "Follow the flame.", firstBody: "Start at the red eyes, then follow the winding flame past a sweep of silver hair. Look closer and the shadows break into tiny ink dots. Step back and the whole frame seems to move, like a manga panel caught mid-turn.",
    secondLabel: "ON YOUR DESK", secondTitle: "Give the artwork room.", secondBody: "The 490 × 420 mm design gives the cape and scattered fragments space to spread. Pair it with a charcoal keyboard to draw out the dark folds, or add a single red keycap to echo the eyes. When you put the mouse aside, the whole scene comes back into view.",
    dimension: "Design dimensions", specNote: "Thickness, surface finish and base construction are in development.", invitation: "Your world could be next.", invitationText: "Independent artist or original IP creator? Share your portfolio and tell us what you would love to make.", contact: "Start a collaboration conversation", next: "Keep exploring", previousPad: "Previous mousepad", nextPad: "Next mousepad",
  },
  zh: {
    series: "画师系列", tagline: "以玻璃为画布，让一抹猩红成为黑白桌搭的焦点。",
    details: "作品故事与规格", finish: "玻璃与印画", finishBody: "薄边沿着画面收口，让银发与绯红在光线里更分明。当前展示的是设计效果，表面处理和底部结构仍在打样，滑感与止滑表现以实物测试为准。",
    release: "发售时间", inspect: "细看", swipe: "拨动选款", pickUp: "拿起细看", putDown: "放回展台",
    side: "选择正面或底部", front: "图案正面", underside: "背面 · 底胶", baseNote: "底部为结构示意，定制底胶的纹路、材质与最终结构尚未确定。",
    view: "选择观察视角", views: ["整体", "表面", "边缘"], viewer: "Artist 玻璃鼠标垫概念模型", keyboard: "左右方向键旋转，上下方向键调整倾斜；Home 键复位。", tilt: "倾斜角度", turn: "左右旋转", reset: "复位视角",
    back: "玻璃鼠标垫 / 全部系列", label: "02 / 画师系列", title: "给黑白桌面，添一笔猩红。", intro: "黑色键盘，白色鼠标，手边一道掠过的红。KIKORA 画师系列首作 001，定格了电音蟑螂笔下角色冲出碎片的那一瞬。",
    gallery: "Artist 概念展厅", empty: "预留位", updates: "订阅发售提醒", concept: "当前为玻璃垫设计预览，最终规格与发售日期待定。",
    scroll: "走近 Artist 001", firstLabel: "画面细节", firstTitle: "第一眼是赤瞳。\n再看，火焰在动。", firstBody: "视线从银发下的一双赤瞳出发，顺着领口的红色网点，追到画面边缘翻卷的火焰。靠近看，披风的暗红内衬、发梢细碎的高光和漫画里的半调网点一层层显出来。退后一步，黑色碎片像是正从玻璃里飞出来。",
    secondLabel: "桌面搭配", secondTitle: "为这一帧，\n留一块桌面。", secondBody: "490 × 420 mm 的设计画幅，让披风的轮廓和四散的碎片有空间铺开。配一把深灰键盘，黑色线条会自然延伸到键区。想再醒目一点？换上一颗红色 Esc 键，刚好呼应画里的眼睛。一局结束，把鼠标移到一旁，整幅画又回到眼前。",
    dimension: "设计尺寸", specNote: "厚度、表面工艺与底部结构仍在开发中。", invitation: "下一幅作品，也许来自你的世界。", invitationText: "面向独立画师与个人 IP 创作者。欢迎带着作品集，和我们聊聊属于你的表达。", contact: "与我们聊聊共创", next: "继续探索", previousPad: "上一张鼠标垫", nextPad: "下一张鼠标垫",
  },
  ja: {
    series: "Artist シリーズ", tagline: "ガラスをキャンバスに。モノトーンのデスクに映える一筋の赤。",
    details: "作品の物語と仕様", finish: "ガラスと絵柄", finishBody: "細い縁取りが銀髪と赤を引き立てます。現在の展示はデザインイメージです。表面加工とベースの試作を重ね、滑りやグリップを検証していきます。",
    release: "発売時期", inspect: "細部", swipe: "作品を切り替える", pickUp: "手に取る", putDown: "元に戻す",
    side: "表裏を切り替える", front: "絵柄のある表面", underside: "裏面・ベース", baseNote: "裏面は構造のイメージです。専用ベースの模様・素材・最終的な構造は検討中です。",
    view: "見る角度を選ぶ", views: ["全体", "表面", "エッジ"], viewer: "Artist ガラスマウスパッドのコンセプトモデル", keyboard: "左右キーで回転、上下キーで傾きを調整。Home キーで元の角度に戻ります。", tilt: "傾き", turn: "回転", reset: "角度をリセット",
    back: "ガラスマウスパッド / すべてのシリーズ", label: "02 / ARTIST シリーズ", title: "モノトーンのデスクに、一筋の赤。", intro: "黒いキーボードと白いマウス。その間を走る鮮烈な赤。Artist 001 は、電光のように破片の中から飛び出す一瞬を电音蟑螂が描いた一枚です。",
    gallery: "Artist コンセプトギャラリー", empty: "空き枠", updates: "発売情報を受け取る", concept: "デザインプレビューです。最終仕様と発売時期は未定です。",
    scroll: "Artist 001 の世界へ", firstLabel: "イラストの細部", firstTitle: "赤い瞳から、炎の先へ。", firstBody: "銀髪の下で光る瞳から、襟元の赤いドット、そして画面の端を巻く炎へ。近づくとマントの深紅の裏地や髪の艶、漫画のような網点が浮かび、離れると黒い破片が一斉に動き出すように見えます。",
    secondLabel: "デスクのコーディネート", secondTitle: "一枚の絵を置く場所。", secondBody: "490 × 420 mm の画面いっぱいにマントと破片が広がるデザイン。チャコールグレーのキーボードを添え、Esc キーだけを赤にして瞳の色と揃えてみてください。ゲームを終えてマウスを動かせば、また一枚の絵に戻ります。",
    dimension: "デザイン寸法", specNote: "厚さ、表面の仕上げ、ベース構造は開発中です。", invitation: "次は、あなたの世界から。", invitationText: "イラストレーターやオリジナル IP のクリエイターの皆さまへ。ポートフォリオとともに、かたちにしたい想いを聞かせてください。", contact: "共創について相談する", next: "ほかのシリーズへ", previousPad: "前のマウスパッド", nextPad: "次のマウスパッド",
  },
};

const presets = [{ x: 11, y: 7, z: -4 }, { x: 0, y: 0, z: 0 }, { x: 68, y: -6, z: -10 }];

export function ArtistGlassExperience() {
  const locale = useLocale();
  const text = translations[locale];
  const copy = productCopy[locale];
  const navigation = navigationCopy[locale];
  const params = useSearchParams();
  const active = Math.max(0, artistEditions.findIndex(item => item.id === params.get("art")));
  const edition = artistEditions[active];
  const featured = "image" in edition;
  const inspecting = featured && params.get("view") === "inspect";
  const mode = inspecting ? "inspect" : params.get("view") === "top" ? "top" : "desk";
  const showStory = featured && params.get("details") === "1";
  const story = useRef<HTMLDialogElement>(null);
  const storyTrigger = useRef<HTMLButtonElement>(null);
  const specs = useRef<HTMLElement>(null);
  const [enteringStory, setEnteringStory] = useState(false);
  const finishStory = useCallback(() => setEnteringStory(false), []);
  const art = featuredArtist[locale];
  const artwork = useRef<HTMLDialogElement>(null);
  const [revealing, setRevealing] = useState(false);
  const [artStatus, setArtStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const finishReveal = useCallback(() => setRevealing(false), []);
  const number = String(active + 1).padStart(2, "0");
  const selectedTitle = featured ? art.name : `${text.empty} 0${number}`;
  const [view, setView] = useState(0);
  const [face, setFace] = useState<"front" | "back">("front");
  const [angle, setAngle] = useState(presets[0]);
  const previousView = useRef<"desk" | "top">("desk");
  const viewer = useRef<HTMLDivElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    const dialog = story.current;
    if (!dialog) return;
    if (showStory && !dialog.open) {
      setEnteringStory(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      dialog.showModal();
      dialog.querySelector("article")?.scrollTo(0, 0);
    } else if (!showStory && dialog.open) {
      setEnteringStory(false);
      dialog.close();
      storyTrigger.current?.focus({ preventScroll: true });
    }
  }, [showStory]);

  function openArtwork() {
    if (!artwork.current || artwork.current.open) return;
    setRevealing(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    artwork.current.showModal();
  }

  function openDetails() {
    const url = new URL(location.href);
    url.searchParams.set("details", "1");
    window.history.pushState({ kikoraDetails: true }, "", url);
  }

  function jumpToSpecs() {
    const section = specs.current;
    if (!section) return;
    section.focus({ preventScroll: true });
    section.scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function closeDetails() {
    if (window.history.state?.kikoraDetails) {
      window.history.back();
      return;
    }
    const url = new URL(location.href);
    url.searchParams.delete("details");
    window.history.replaceState(null, "", url);
  }

  function changeMode(next: "desk" | "top" | "inspect") {
    if (next === mode) return;
    const url = new URL(location.href);
    if (next === "desk") url.searchParams.delete("view");
    else url.searchParams.set("view", next);
    window.history.replaceState(null, "", url);
  }

  function toggleInspect(focusViewer = true) {
    if (!featured) return;
    if (inspecting) {
      changeMode(previousView.current);
    } else {
      previousView.current = mode === "top" ? "top" : "desk";
      setFace("front");
      selectView(0);
      changeMode("inspect");
    }
    if (focusViewer) viewer.current?.focus({ preventScroll: true });
  }

  function selectEdition(index: number) {
    if (!artistEditions[index] || active === index) return;
    selectView(0);
    setFace("front");
    const url = new URL(location.href);
    url.searchParams.set("art", artistEditions[index].id);
    if (inspecting) url.searchParams.delete("view");
    url.searchParams.delete("details");
    window.history.pushState(null, "", url);
  }

  function navigateGallery(event: KeyboardEvent<HTMLElement>) {
    if (showStory || artwork.current?.open || event.defaultPrevented || event.target instanceof HTMLInputElement || event.altKey || event.metaKey || event.ctrlKey) return;
    if (inspecting && event.key === "Escape") {
      event.preventDefault();
      toggleInspect();
      return;
    }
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
    if (featured && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      if (!event.repeat) toggleInspect();
      return;
    }
    if (!inspecting) return;
    if (event.key === "Home") { event.preventDefault(); selectView(view); return; }
    const steps: Record<string, [number, number]> = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    setAngle(previous => rotatePad(previous, ...step));
  }

  return (
    <main className={`kagura-collection-page ${styles.page}`} onPointerMove={event => {
      const light = .72 * event.clientX / window.innerWidth + .28 * event.clientY / window.innerHeight;
      event.currentTarget.style.setProperty("--light", `${Math.round(light * 100)}%`);
    }}>
      <div className={styles.topline}>
        <Link href="/explore/glass">↖ {text.back}</Link>
        <span>KIKORA / 490 × 420</span>
      </div>
      <header className={styles.header}>
        <h1 lang="en">ARTIST<span>.</span></h1>
        <p>{text.label}</p>
        <div className={styles.modes} role="group" aria-label={text.view}>
          <button type="button" aria-pressed={mode === "desk"} onClick={() => changeMode("desk")}>{copy.experience.deskView}</button>
          <button type="button" aria-pressed={mode === "top"} onClick={() => changeMode("top")}>{copy.experience.topView}</button>
          <button type="button" disabled={!featured} aria-pressed={inspecting} onClick={() => toggleInspect()}><Scan size={16} aria-hidden="true" />{text.inspect}</button>
        </div>
      </header>

      <section className={styles.experience} aria-label={text.gallery} onKeyDown={navigateGallery}>
        <div className={styles.turntable} style={{ "--loading-art": featured ? `url(${edition.image})` : "none" } as CSSProperties}>
          <div className={styles.canvasArea} ref={viewer} role="group" tabIndex={0}
            aria-label={`${text.viewer} / ${selectedTitle} / ${featured ? inspecting ? text.putDown : text.pickUp : text.swipe}`}
            aria-describedby={inspecting ? `${id}-instructions` : undefined} onKeyDown={handleKey}>
            <GlassExplorer editions={artistEditions} active={active} topView={mode === "top"} onSelect={selectEdition}
              dial={{ inspect: inspecting, back: inspecting && face === "back", angle, rotate: setAngle, toggle: () => toggleInspect(false) }} />
          </div>
          {featured && <button type="button" className={styles.pickUp} onClick={() => toggleInspect()}>
            {inspecting ? <Move3d size={16} /> : <Hand size={16} />}
            {inspecting ? text.putDown : text.pickUp}
          </button>}
        </div>
        {inspecting && featured && (
          <div className={styles.inspection}>
            <p id={`${id}-instructions`} className={styles.srOnly}>{text.keyboard}</p>
            <div className={styles.faceControls}>
              <div role="group" aria-label={text.side}>
                <button type="button" aria-pressed={face === "front"} onClick={() => setFace("front")}>{text.front}</button>
                <button type="button" aria-pressed={face === "back"} onClick={() => setFace("back")}>{text.underside}</button>
              </div>
              <p id={`${id}-base-note`} hidden={face !== "back"}>{text.baseNote}</p>
            </div>
            <div className={styles.controls}>
              <div className={styles.presets} role="group" aria-label={text.view}>{text.views.map((label, index) => <button type="button" key={label} aria-pressed={view === index} onClick={() => selectView(index)}><span>0{index + 1}</span>{label}</button>)}</div>
              <div className={styles.sliders}>
                <label htmlFor={`${id}-tilt`}><span>{text.tilt}<output>{Math.round(angle.x)}°</output></span><input id={`${id}-tilt`} type="range" min="-45" max="76" value={Math.round(angle.x)} onChange={event => setAngle(previous => ({ ...previous, x: Number(event.target.value) }))} /></label>
                <label htmlFor={`${id}-turn`}><span>{text.turn}<output>{Math.round(angle.y)}°</output></span><input id={`${id}-turn`} type="range" min="-52" max="52" value={Math.round(angle.y)} onChange={event => setAngle(previous => ({ ...previous, y: Number(event.target.value) }))} /></label>
                <button type="button" className={styles.reset} onClick={() => setAngle(presets[view])}>{text.reset} <RotateCcw size={15} aria-hidden="true" /></button>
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
            <button type="button" className={styles.arrow} title={text.previousPad} aria-label={text.previousPad} disabled={active === 0} onClick={() => selectEdition(active - 1)}><ArrowLeft aria-hidden="true" /></button>
            {artistEditions.map((item, index) => (
              <button type="button" key={item.id} className={styles.thumb} title={"image" in item ? item[locale].name : `${text.empty} 00${index + 1}`}
                aria-label={"image" in item ? item[locale].name : `${text.empty} 00${index + 1}`} aria-pressed={index === active} onClick={() => index === active && featured ? toggleInspect() : selectEdition(index)}>
                {"image" in item ? <Image src={item.image} alt="" priority unoptimized fill draggable={false} /> : <span className={styles.blank} />}
              </button>
            ))}
            <button type="button" className={styles.arrow} title={text.nextPad} aria-label={text.nextPad} disabled={active === artistEditions.length - 1} onClick={() => selectEdition(active + 1)}><ArrowRight aria-hidden="true" /></button>
          </div>
          {featured ? (
            <button className={styles.expand} type="button" onClick={openArtwork}>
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
        <dialog ref={artwork} className={styles.lightbox} aria-label={art.original} onClose={finishReveal}
          onClick={event => { if (event.target === event.currentTarget) artwork.current?.close(); }}>
          <header>
            <p>ARTIST 001 / {featuredArtist[locale].credit} <b lang="zh-CN">{featuredArtist.artist}</b></p>
            <button type="button" aria-label={copy.details.close} title={copy.details.close} onClick={() => artwork.current?.close()}><X /></button>
          </header>
          <div className={styles.original} aria-busy={artStatus === "loading"}
            style={artStatus === "ready" ? undefined : { backgroundImage: `url("${featuredArtist.image}")` }}>
            <Image src={featuredArtist.original} alt={art.note}
              width={featuredArtist.width} height={featuredArtist.height} unoptimized
              onLoad={() => setArtStatus("ready")} onError={() => setArtStatus("fallback")}
              style={{ opacity: artStatus === "ready" ? 1 : 0 }} />
          </div>
          {revealing && <TransitionVeil label={art.name} ready={artStatus !== "loading"} onFinish={finishReveal} />}
        </dialog>

        <section className={styles.gallery} aria-label={text.title}>
          <div className={styles.statement}>
            <h2>{text.title}</h2>
            <div>
              <p>{text.intro}</p>
              <ProductActions className={styles.release} label={text.updates} edition="artist" />
            </div>
          </div>
          <div className={styles.story}>
            <div className={styles.storyIntro}>
              <span>{text.scroll}</span>
              <button type="button" ref={storyTrigger} className={styles.more} aria-haspopup="dialog" onClick={openDetails}>
                {text.details}<Plus size={18} aria-hidden="true" />
              </button>
            </div>
            <article className={styles.chapter}><span className={styles.chapterNumber}>01</span><p className={styles.eyebrow}>{text.firstLabel}</p><h2>{text.firstTitle.split("\n").map(line => <span key={line}>{line}</span>)}</h2><p className={styles.body}>{text.firstBody}</p><span className={styles.rule} aria-hidden="true" /></article>
            <article className={styles.chapter}><span className={styles.chapterNumber}>02</span><p className={styles.eyebrow}>{text.secondLabel}</p><h2>{text.secondTitle.split("\n").map(line => <span key={line}>{line}</span>)}</h2><p className={styles.body}>{text.secondBody}</p><dl className={styles.dimension}><dt>{text.dimension}</dt><dd>490 × 420 mm</dd></dl><p className={styles.specNote}>{text.specNote}</p></article>
          </div>
        </section>

        <dialog ref={story} className={styles.detailsDialog} aria-label={text.details}
          onCancel={event => { event.preventDefault(); closeDetails(); }}>
          <div className={styles.sheet}>
            <header>
              <span>KIKORA / ARTIST 001</span>
              <button className={styles.specJump} type="button" onClick={jumpToSpecs} aria-controls={`${id}-specs`}>
                {copy.details.tabs.specs}<ArrowDown size={15} aria-hidden="true" />
              </button>
              <button type="button" onClick={closeDetails} aria-label={copy.details.close} title={copy.details.close}><X size={22} /></button>
            </header>
            <article tabIndex={0}>
              <section className={styles.dark}>
                <button type="button" className={styles.print} onClick={openArtwork} aria-label={art.original}>
                  <Image src={featuredArtist.original} alt={art.note} width={featuredArtist.width} height={featuredArtist.height} unoptimized />
                  <Expand size={20} />
                </button>
                <div><p>{art.credit} <b lang="zh-CN">{featuredArtist.artist}</b></p>
                  <h2>{text.title}</h2><p>{text.intro}</p>
                </div>
              </section>
              <div className={styles.chapters}>
                <section><span>01 / {text.firstLabel}</span><h3>{text.firstTitle}</h3><p>{text.firstBody}</p></section>
                <section><span>02 / {text.secondLabel}</span><h3>{text.secondTitle}</h3><p>{text.secondBody}</p></section>
              </div>
              <section ref={specs} id={`${id}-specs`} className={styles.specs} tabIndex={-1} aria-label={copy.details.tabs.specs}>
                <div><h3>{text.finish}</h3><p>{text.finishBody}</p></div>
                <SpecificationList active={showStory && !enteringStory}>
                  {[[copy.details.category, navigation.glass], [text.dimension, "490 × 420 mm"], [copy.details.thickness, copy.details.tbc],
                    [copy.details.surface, copy.details.tbc], [copy.details.status, copy.experience.unavailable], [text.release, copy.details.tbc]].map(([key, value]) =>
                    <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
                </SpecificationList>
              </section>
            </article>
            <div className={styles.dock}><strong>{art.name}</strong><ProductActions className={styles.release} label={text.updates} edition="artist" /></div>
          </div>
          {enteringStory && <TransitionVeil label={text.details} ready onFinish={finishStory} />}
        </dialog>
      </>}
      <section className={styles.invitation}><span className={styles.eyebrow}>KIKORA / {locale === "zh" ? "开放工作室" : "OPEN STUDIO"}</span><div><h2>{text.invitation}</h2><p>{text.invitationText}</p><Link href="/contact">{text.contact}<span aria-hidden="true">↗</span></Link></div></section>
      <nav className={styles.next} aria-label={text.next}>
        <span>{text.next}</span>
        <Link href="/explore/glass/core"><small>{navigation.collections[0].note}</small>{navigation.collections[0].label}<span aria-hidden="true">↗</span></Link>
        <Link href="/explore/keycaps"><small>KIKORA</small>{navigation.keycaps}<span aria-hidden="true">↗</span></Link>
      </nav>

    </main>
  );
}
