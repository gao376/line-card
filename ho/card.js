// 福星何大師 LINE 電子名片：設定 + Flex Message 產生器
// 內容全部取自 https://lukymasterho.com/（2026-12-06）。改名片只要改 CONFIG。
(function (root) {
  const CONFIG = {
    liffId: "2011321052-7HJHK8cF",
    addFriendUrl: "https://line.me/ti/p/2Bd7RTBer5",       // 網站上的 LINE 預約連結
    photoUrl: "https://gao376.github.io/line-card/ho/img/ho-hero.jpg",
    name: "福星何大師",
    company: "福星何大師數位 AI 俱樂部",
    phone: "0915-202-659",
    email: "ian09270927@gmail.com",
    website: "https://lukymasterho.com/",
    address: "台北市和平東路三段 391 巷 9 號",
    addressNote: "捷運麟光站附近・全聯對面｜週一至週日 10:00–22:00（請先 LINE 預約）",
    mapUrl: "https://maps.app.goo.gl/hfnw888fRozn9VDS7",
    social: [
      ["Facebook", "https://www.facebook.com/share/1HLQ6x8Kpu/?mibextid=wwXIfr"],
      ["Instagram", "https://www.instagram.com/ian09270927"],
      ["YouTube", "https://www.youtube.com/@%E7%A6%8F%E6%98%9F%E4%BD%95%E5%A4%A7%E5%B8%AB"],
    ],
    services: [
      ["AI 實戰教學", "ChatGPT・AI 簡報・短影音・AI Agent，零基礎可學"],
      ["AI 團課與家教", "企業內訓、社團講座、一對一家教"],
      ["用 AI 學命理", "AI 輔助排盤解盤・命理師 AI 行銷"],
      ["命理課程", "八字・紫微斗數・塔羅・易經・奇門遁甲"],
      ["論命與風水", "個人諮詢・辦公室・店面・居家風水"],
    ],
  };

  const C = {
    deep: "#142D4E", ink: "#182536", gold: "#C9A86C", goldInk: "#8A6A35", soft: "#EFE6D3",
    bg: "#F7F3EA", muted: "#58616B", white: "#FFFFFF", onDeep: "#F4EEE2",
  };

  function footer(cfg) {
    return {
      type: "box", layout: "vertical", spacing: "sm", paddingAll: "12px",
      contents: [
        { type: "button", style: "primary", color: C.deep, height: "md",
          action: { type: "uri", label: "+ 加 LINE 好友", uri: cfg.addFriendUrl } },
        { type: "button", style: "secondary", color: C.soft, height: "md",
          action: { type: "uri", label: "分享這張名片", uri: "https://liff.line.me/" + cfg.liffId } },
      ],
    };
  }

  function header(en, zh) {
    return {
      type: "box", layout: "vertical", paddingAll: "20px",
      background: { type: "linearGradient", angle: "135deg", startColor: "#0E203A", endColor: "#1C3E68" },
      contents: [
        { type: "text", text: en, size: "xs", color: C.gold, weight: "bold" },
        { type: "text", text: zh, size: "xl", color: C.onDeep, weight: "bold", margin: "sm" },
      ],
    };
  }

  function profileBubble(cfg) {
    return {
      type: "bubble", size: "mega",
      hero: { type: "image", url: cfg.photoUrl, size: "full", aspectRatio: "4:5", aspectMode: "cover",
              action: { type: "uri", label: "官網", uri: cfg.website } },
      footer: footer(cfg),
    };
  }

  function servicesBubble(cfg) {
    return {
      type: "bubble", size: "mega",
      header: header("SERVICES", "課程與服務"),
      body: {
        type: "box", layout: "vertical", paddingAll: "20px", spacing: "lg", backgroundColor: C.white,
        contents: cfg.services.map(([t, d], i) => ({
          type: "box", layout: "horizontal", spacing: "md", contents: [
            { type: "box", layout: "vertical", width: "28px", height: "28px", cornerRadius: "14px",
              backgroundColor: C.soft, justifyContent: "center", alignItems: "center", flex: 0,
              contents: [{ type: "text", text: String(i + 1), size: "sm", color: C.goldInk, weight: "bold", align: "center" }] },
            { type: "box", layout: "vertical", contents: [
              { type: "text", text: t, size: "md", weight: "bold", color: C.deep },
              { type: "text", text: d, size: "xs", color: C.muted, wrap: true },
            ]},
          ],
        })).concat([
          { type: "text", text: "汐止 AI 衛星扶輪社創社主席・BNI 永工分會 AI 組長・26 年命理研究經驗",
            size: "xxs", color: C.muted, wrap: true, margin: "lg" },
        ]),
      },
      footer: footer(cfg),
    };
  }

  function contactBubble(cfg) {
    const row = (label, value, uri) => ({
      type: "box", layout: "vertical", paddingAll: "12px", cornerRadius: "10px", backgroundColor: C.bg,
      action: { type: "uri", label: label.slice(0, 20), uri: uri },
      contents: [
        { type: "text", text: label, size: "xxs", color: C.muted },
        { type: "text", text: value, size: "md", color: C.deep, weight: "bold", wrap: true },
      ],
    });
    const chip = ([label, uri]) => ({
      type: "box", layout: "vertical", paddingAll: "8px", cornerRadius: "16px", backgroundColor: C.soft, flex: 1,
      action: { type: "uri", label: label, uri: uri },
      contents: [{ type: "text", text: label, size: "xs", color: C.goldInk, weight: "bold", align: "center" }],
    });
    return {
      type: "bubble", size: "mega",
      header: header("CONTACT", "預約與聯絡"),
      body: {
        type: "box", layout: "vertical", paddingAll: "20px", spacing: "md", backgroundColor: C.white,
        contents: [
          row("電話（點一下撥打）", cfg.phone, "tel:" + cfg.phone.replace(/-/g, "")),
          row("麟光站實體教室（點開 Google 地圖）", cfg.address, cfg.mapUrl),
          { type: "text", text: cfg.addressNote, size: "xxs", color: C.muted, wrap: true },
          row("官網", cfg.website.replace(/^https?:\/\//, "").replace(/\/$/, ""), cfg.website),
          { type: "box", layout: "horizontal", spacing: "sm", margin: "md", contents: cfg.social.map(chip) },
        ],
      },
      footer: footer(cfg),
    };
  }

  function buildFlex(cfg = CONFIG) {
    return {
      type: "flex",
      altText: `${cfg.name}｜AI 實戰教學・命理風水 的電子名片`,
      contents: { type: "carousel", contents: [profileBubble(cfg), servicesBubble(cfg), contactBubble(cfg)] },
    };
  }

  const api = { CONFIG, buildFlex };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SenlanCard = api;
})(this);
