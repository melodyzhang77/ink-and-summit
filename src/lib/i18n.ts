import type { Language } from "./types";

export interface Dict {
  name: string;
  nameAlt: string;
  tagline: string;
  taglineHint: string;
  categoryCollection: string;
  categoryAnalysis: string;
  discovered: string;
  collection: string;
  saved: string;
  saveMethod: string;
  readPaper: string;
  whatIs: string;
  howToConduct: string;
  researchSample: string;
  share: string;
  copyLink: string;
  linkCopied: string;
  emailPrompt: string;
  emailPlaceholder: string;
  emailPrivacy: string;
  save: string;
  skipForNow: string;
  close: string;
  emptyTitle: string;
  emptyBody: string;
  clearAll: string;
  discoverAria: string;
  about: string;
  founder: string;
  collaborator: string;
  aboutTitle: string;
  aboutBody: string;
  privacy: string;
  terms: string;
  shareText: (title: string) => string;
}

export const ui: Record<Language, Dict> = {
  en: {
    name: "Ink & Summit Methods",
    nameAlt: "辰圻在野 · 方法拓扑",
    tagline: "Discover creative humanities research methods",
    taglineHint: "Walk the landscape — tap a plant to uncover a method.",
    categoryCollection: "Data Collection · the trees",
    categoryAnalysis: "Data Analysis · the flowers",
    discovered: "Discovered",
    collection: "Collection",
    saved: "Saved",
    saveMethod: "Save method",
    readPaper: "Read the open-access paper",
    whatIs: "What is it",
    howToConduct: "How to conduct",
    researchSample: "Research sample",
    share: "Share",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    emailPrompt: "Enter your email to save this method to your collection.",
    emailPlaceholder: "you@example.com",
    emailPrivacy: "No spam — your email only keeps your bookmarks.",
    save: "Save",
    skipForNow: "Skip for now",
    close: "Close",
    emptyTitle: "Your collection is empty",
    emptyBody: "Tap any plant on the map to discover your first method.",
    clearAll: "Clear all",
    discoverAria: "methods discovered",
    about: "About",
    founder: "Founder",
    collaborator: "Collaborator",
    aboutTitle: "Ink & Summit Methods",
    aboutBody:
      "An interactive atlas of qualitative research methods, rendered as a landscape where every plant is a way of knowing. Built by a solo researcher for curious minds exploring creative humanities methods.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    shareText: (title) =>
      `I just discovered “${title}” on Ink & Summit Methods`,
  },
  cn: {
    name: "辰圻在野 · 方法拓扑",
    nameAlt: "Ink & Summit Methods",
    tagline: "发现创意人文研究方法",
    taglineHint: "在山野间漫步——点击一株植物，发现一种方法。",
    categoryCollection: "数据收集 · 树林",
    categoryAnalysis: "数据分析 · 花丛",
    discovered: "已发现",
    collection: "我的收藏",
    saved: "已收藏",
    saveMethod: "收藏此方法",
    readPaper: "阅读开放获取论文",
    whatIs: "是什么",
    howToConduct: "如何开展",
    researchSample: "研究样本",
    share: "分享",
    copyLink: "复制链接",
    linkCopied: "链接已复制",
    emailPrompt: "输入邮箱，将这个方法保存到你的收藏夹。",
    emailPlaceholder: "你的邮箱",
    emailPrivacy: "无垃圾邮件——邮箱仅用于保存你的收藏。",
    save: "保存",
    skipForNow: "稍后再说",
    close: "关闭",
    emptyTitle: "你的收藏夹还是空的",
    emptyBody: "点击地图上的植物，发现你的第一个方法。",
    clearAll: "清空全部",
    discoverAria: "个方法已发现",
    about: "关于我们",
    founder: "创始人",
    collaborator: "合作者",
    aboutTitle: "辰圻在野 · 方法拓扑",
    aboutBody:
      "一座交互式的质性研究方法地图——每一株植物都是一种认识世界的方式。由一位独立研究者建造，献给探索创意人文方法的好奇心灵。",
    privacy: "隐私政策",
    terms: "用户协议",
    shareText: (title) =>
      `我在「辰圻在野 · 方法拓扑」发现了一个方法：“${title}”`,
  },
};
