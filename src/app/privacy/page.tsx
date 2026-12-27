"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

const content = {
  en: {
    title: "Privacy Policy",
    lastUpdated: "Last updated: 27 December 2026",
    intro:
      "Ink & Summit Methods (辰圻在野 · 方法拓扑) is a solo-founder project. Your privacy matters. This policy explains what little data we touch and why.",
    sections: [
      {
        heading: "What we collect",
        body: "When you save a method to your collection, you may choose to enter an email address. We store only the email address and the list of method IDs you've saved. No name, no password, no profile.",
      },
      {
        heading: "How we use it",
        body: "Your email is used solely to persist your bookmarked methods across sessions and devices. We do not send marketing emails, newsletters, or any unsolicited communication.",
      },
      {
        heading: "Local storage",
        body: "Your discovered-methods counter and language preference are stored in your browser's localStorage. This data never leaves your device and is not transmitted to any server.",
      },
      {
        heading: "Third parties",
        body: "We do not share, sell, or transfer your data to any third party. We use no analytics trackers, no advertising networks, and no social media pixels.",
      },
      {
        heading: "Hosting",
        body: "The website is hosted on Vercel. Vercel may collect standard server logs (IP address, request time, URL) for operational purposes. See Vercel's privacy policy for details.",
      },
      {
        heading: "Your rights",
        body: "You can request deletion of your email and saved methods at any time by contacting us. Use the 'Clear all' button in the Collection drawer to remove locally saved data.",
      },
      {
        heading: "Contact",
        body: "For privacy-related requests, email melodyzhang77@gmail.com.",
      },
    ],
  },
  cn: {
    title: "隐私政策",
    lastUpdated: "最后更新：2026年12月27日",
    intro:
      "Ink & Summit Methods（辰圻在野 · 方法拓扑）是一个独立创始项目。你的隐私很重要。本政策说明我们涉及哪些有限数据及其用途。",
    sections: [
      {
        heading: "我们收集什么",
        body: "当你将方法保存到收藏夹时，你可以选择输入电子邮箱。我们仅存储邮箱地址和你收藏的方法 ID 列表。不收集姓名、密码或个人资料。",
      },
      {
        heading: "如何使用",
        body: "你的邮箱仅用于跨会话、跨设备保存你的收藏方法。我们不发送营销邮件、新闻通讯或任何未经请求的通信。",
      },
      {
        heading: "本地存储",
        body: "你的已发现方法计数和语言偏好存储在你浏览器的 localStorage 中。这些数据从未离开你的设备，也不传输至任何服务器。",
      },
      {
        heading: "第三方",
        body: "我们不与任何第三方分享、出售或转让你的数据。我们不使用任何分析追踪器、广告网络或社交媒体像素。",
      },
      {
        heading: "托管服务",
        body: "本网站托管于 Vercel。Vercel 可能出于运维目的收集标准服务器日志（IP 地址、请求时间、URL）。详情请参见 Vercel 的隐私政策。",
      },
      {
        heading: "你的权利",
        body: "你可以随时联系我们请求删除你的邮箱和已保存方法。使用收藏夹中的“清空全部”按钮可删除本地保存的数据。",
      },
      {
        heading: "联系方式",
        body: "如有隐私相关请求，请发送邮件至 melodyzhang77@gmail.com。",
      },
    ],
  },
};

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
      >
        ← {lang === "en" ? "Back to map" : "返回地图"}
      </Link>
      <h1 className="font-serif text-3xl font-semibold text-fg">{t.title}</h1>
      <p className="mt-2 text-sm text-fg-muted">{t.lastUpdated}</p>
      <p className="mt-6 leading-relaxed text-fg-muted">{t.intro}</p>
      <div className="mt-8 space-y-8">
        {t.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-serif text-lg font-semibold text-fg">
              {s.heading}
            </h2>
            <p className="mt-2 leading-relaxed text-fg-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}