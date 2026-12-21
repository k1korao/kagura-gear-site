import type { Locale } from "./locale";

export const newsletterEmailCopy = {
  zh: {
    subject: "欢迎加入 KIKORA｜来自工作室的第一封信",
    preheader: "订阅已确认。先来看看电音蟑螂为 Artist 001 画下的那一抹红。",
    status: "订阅已确认", heading: "欢迎加入 KIKORA",
    story: "银发与黑白碎片之间，一抹猩红划过。我们正把画师电音蟑螂笔下的这一瞬，做成首款画师系列玻璃垫 Artist 001。",
    next: "谢谢你的订阅。下次来信，与你分享打样进展和发售消息。",
    action: "预览 Artist 001", glass: "玻璃鼠标垫", keycaps: "键帽系列",
    unsubscribe: "如需退订，请直接回复“退订”。",
    stop: "邮件退订", fallback: "订阅 KIKORA 动态", request: "我想用这个邮箱订阅 KIKORA 动态：",
  },
  en: {
    subject: "Welcome to KIKORA | A first letter from the studio",
    preheader: "You’re subscribed. Meet Artist 001, our first illustration on glass.",
    status: "Subscription confirmed", heading: "Welcome to KIKORA",
    story: "A streak of scarlet cuts through silver hair and black shards. We’re bringing this illustration by 电音蟑螂 to glass with Artist 001.",
    next: "Thanks for joining us. We’ll share studio notes and release dates as the collection takes shape.",
    action: "Preview Artist 001", glass: "Glass mousepads", keycaps: "Keycaps",
    unsubscribe: "Reply UNSUBSCRIBE to stop receiving these emails.",
    stop: "Unsubscribe by email", fallback: "KIKORA email updates", request: "Please add this email address to the KIKORA update list: ",
  },
  ja: {
    subject: "KIKORA へようこそ｜スタジオから最初のお手紙",
    preheader: "ご登録が完了しました。最初の一作、Artist 001 をご紹介します。",
    status: "ご登録が完了しました", heading: "KIKORA へようこそ",
    story: "銀髪に映える一筋の赤。电音蟑螂が描いたその一瞬を、ガラスマウスパッド「Artist 001」に仕立てています。",
    next: "ご登録ありがとうございます。試作の様子や発売情報をお届けします。",
    action: "Artist 001 を見る", glass: "ガラスマウスパッド", keycaps: "キーキャップ",
    unsubscribe: "KIKORA の新作・発売情報にご登録の方にお送りしています。配信停止をご希望の際は「配信停止」とご返信ください。",
    stop: "メールで配信停止", fallback: "KIKORAのお知らせを受け取る", request: "以下のメールアドレスでKIKORAのお知らせを希望します：",
  },
} satisfies Record<Locale, Record<string, string>>;
