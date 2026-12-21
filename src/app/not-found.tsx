import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
const copy = {
  en: { title: "No story here. Yet.", body: "This page may have moved. Head back to KIKORA and find your next chapter.", action: "Back to the story" },
  zh: { title: "找不到这一页。", body: "页面可能已经移动。回到 KIKORA 首页，看看其他作品吧。", action: "返回首页" },
  ja: { title: "お探しのページが見つかりません。", body: "ページが移動した可能性があります。KIKORAのホームから、もう一度ご覧ください。", action: "ホームへ戻る" },
};
export default async function NotFound() { const text = copy[await getLocale()]; return <main className="kagura-collection-page" style={{padding:"110px 8%",minHeight:"60vh"}}><p style={{fontSize:12,color:"#8b9297"}}>404 / KIKORA</p><h1 style={{fontSize:"clamp(28px,5vw,60px)",lineHeight:1.3,margin:"28px 0"}}>{text.title}</h1><p style={{color:"#707980",lineHeight:1.9}}>{text.body}</p><Link href="/" style={{display:"inline-block",marginTop:32,borderBottom:"1px solid",paddingBottom:8}}>{text.action} ↗</Link></main>; }
