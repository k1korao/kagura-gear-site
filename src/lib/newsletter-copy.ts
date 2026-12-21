import type { Locale } from "./locale";

export const letterLanguages = [
  { locale: "en", name: "English", native: "English" },
  { locale: "zh", name: "Chinese", native: "中文" },
  { locale: "ja", name: "Japanese", native: "日本語" },
] as const;

export const newsletterEmailCopy = {
  en: {
    subject: "Welcome to KIKORA | A letter from the studio",
    preheader: "A place for the art you love, right where you play.",
    status: "Subscription confirmed",
    heading: "Welcome to KIKORA",
    story: [
      "Why should a drawing you love spend most of its life in a saved folder?",
      "At KIKORA, we want to bring the worlds of independent artists to the desk you return to every day. It’s where you play one last match, sketch an idea, or stay up talking to friends long after the game is over.",
      "When a drawing moves from a screen to glass, we think about where your hand will rest. Which lines should stay in view? What might you discover when you lift your mouse between rounds?",
      "That’s what collecting means to us. You choose a piece because of the artist’s story. Over time, it becomes part of yours.",
    ],
    next: "Thank you for joining us. We’ll write to introduce the artists, share the stories behind their work, and let you know when new pieces are released.",
    action: "Our story",
    credit: "Illustration by Dianyin Zhanglang",
    heroAlt: "A silver-haired character framed by black shards and a trail of scarlet.",
    unsubscribe: "You’re receiving this letter because you subscribed to KIKORA. Reply UNSUBSCRIBE to opt out.",
    stop: "Unsubscribe by email", fallback: "KIKORA email updates", request: "Please add this email address to the KIKORA update list: ",
  },
  zh: {
    subject: "欢迎加入 KIKORA｜来自工作室的一封信",
    preheader: "把喜欢的画，放在每天玩游戏的地方。",
    status: "订阅已确认",
    heading: "欢迎加入 KIKORA",
    story: [
      "一张你喜欢的画，为什么大部分时间都留在收藏夹里？",
      "在 KIKORA，我们想把独立画师笔下的世界，带到你每天都会回来的那张桌子上。你在这里打完最后一局，随手画下一个灵感，也在游戏结束很久以后，和朋友聊到深夜。",
      "当一幅画从屏幕来到玻璃上，我们会想，你的手习惯停在哪里？哪些线条应该留在视野里？两局之间，拿起鼠标的那一刻，你又会发现什么？",
      "这就是我们理解的收藏。最初，你因为画师的故事选中一件作品。日子久了，它也有了你的故事。",
    ],
    next: "谢谢你加入我们。往后的信里，我们会带你认识画师，聊聊作品背后的故事，也会在新作发售时告诉你。",
    action: "我们的故事",
    credit: "画师：电音蟑螂",
    heroAlt: "银发、黑色碎片与一道蜿蜒的猩红。",
    unsubscribe: "你收到这封信，是因为你订阅了 KIKORA。如需退订，请回复 UNSUBSCRIBE。",
    stop: "邮件退订", fallback: "订阅 KIKORA 动态", request: "我想用这个邮箱订阅 KIKORA 动态：",
  },
  ja: {
    subject: "KIKORA へようこそ｜スタジオからの手紙",
    preheader: "いつもゲームを楽しむ場所に、好きな絵を。",
    status: "ご登録が完了しました",
    heading: "KIKORA へようこそ",
    story: [
      "せっかく出会ったお気に入りの絵を、保存フォルダにしまったままにしておくのは、少し惜しいと思いませんか。",
      "KIKORA が届けたいのは、独立して活動する作家の描く世界です。届ける先は、あなたが毎日向かうデスク。最後の一戦を楽しみ、ふと浮かんだアイデアを描き留め、ゲームが終わったあとも友人と夜更けまで語り合う場所です。",
      "絵を画面からガラスへ移すとき、私たちは、あなたがどこに手を置くかを思い描きます。どの線をいつも目に入る場所に残そうか。対戦の合間にマウスを持ち上げたら、何が見えるだろうか。",
      "作家の物語に惹かれて選んだ一作が、いつしかあなたの物語の一部になる。私たちにとって、集める楽しみはそこにあります。",
    ],
    next: "ご登録ありがとうございます。これからの手紙では、作家の素顔や作品にまつわる物語、新作の発売情報をお届けします。",
    action: "私たちの物語",
    credit: "イラスト：电音蟑螂",
    heroAlt: "黒い破片と一筋の赤に縁取られた銀髪のキャラクター。",
    unsubscribe: "この手紙は KIKORA にご登録いただいた方にお送りしています。配信停止をご希望の場合は UNSUBSCRIBE とご返信ください。",
    stop: "メールで配信停止", fallback: "KIKORAのお知らせを受け取る", request: "以下のメールアドレスでKIKORAのお知らせを希望します：",
  },
} satisfies Record<Locale, Record<string, string | string[]>>;
