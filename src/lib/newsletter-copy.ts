import type { Locale } from "./locale";

export const newsletterEmailCopy = {
  zh: {
    subject: "欢迎加入 KIKORA｜来自工作室的第一封信",
    preheader: "订阅已确认。先来看看电音蟑螂为 Artist 001 画下的那一抹红。",
    status: "订阅已确认", heading: "欢迎加入 KIKORA",
    opening: "谢谢你为我们在收件箱里留了一个位置。",
    story: "银发、黑白碎片，一抹猩红。画师电音蟑螂笔下的这一瞬，正在成为 KIKORA 的第一张画师系列玻璃垫 Artist 001。",
    next: "从打样到发售，我们会在这里与你分享新作和幕后故事。",
    action: "预览 Artist 001", glass: "玻璃鼠标垫", keycaps: "键帽系列",
    unsubscribe: "你已订阅 KIKORA 的作品与发售动态。如需退订，请直接回复“退订”。",
    stop: "邮件退订", fallback: "订阅 KIKORA 动态", request: "我想用这个邮箱订阅 KIKORA 动态：",
  },
  en: {
    subject: "Welcome to KIKORA | A first letter from the studio",
    preheader: "You’re subscribed. Meet Artist 001, our first illustration on glass.",
    status: "Subscription confirmed", heading: "Welcome to KIKORA",
    opening: "Thank you for making room for us in your inbox.",
    story: "We wanted to open our first letter with a drawing. Silver hair, shards of black and white, a streak of red. Illustrator 电音蟑螂 caught that split second in Artist 001. We’re bringing it to life on a glass mousepad.",
    next: "We’ll write as the first samples take shape and let you know when new pieces are ready to launch.",
    action: "Preview Artist 001", glass: "Glass mousepads", keycaps: "Keycaps",
    unsubscribe: "You signed up for KIKORA studio news and releases. Reply UNSUBSCRIBE to stop receiving these emails.",
    stop: "Unsubscribe by email", fallback: "KIKORA email updates", request: "Please add this email address to the KIKORA update list: ",
  },
  ja: {
    subject: "KIKORA へようこそ｜スタジオから最初のお手紙",
    preheader: "ご登録が完了しました。最初の一作、Artist 001 をご紹介します。",
    status: "ご登録が完了しました", heading: "KIKORA へようこそ",
    opening: "KIKORA からのお便りにご登録いただき、ありがとうございます。",
    story: "最初のお便りでお見せしたいのは、一枚の絵です。銀色の髪、白黒の破片、目元をかすめる一筋の赤。イラストレーターの电音蟑螂が描いたその一瞬を、ガラスマウスパッド「Artist 001」に仕立てています。",
    next: "最初の試作から発売の日まで、制作の節目にスタジオからお便りをお届けします。",
    action: "Artist 001 を見る", glass: "ガラスマウスパッド", keycaps: "キーキャップ",
    unsubscribe: "KIKORA の新作・発売情報にご登録の方にお送りしています。配信停止をご希望の際は「配信停止」とご返信ください。",
    stop: "メールで配信停止", fallback: "KIKORAのお知らせを受け取る", request: "以下のメールアドレスでKIKORAのお知らせを希望します：",
  },
} satisfies Record<Locale, Record<string, string>>;
