"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

const content = {
  en: {
    title: "Terms of Service",
    lastUpdated: "Last updated: 27 December 2026",
    intro:
      "These terms apply to your use of Ink & Summit Methods (ink-and-summit.site). By using the site, you agree to these terms.",
    sections: [
      {
        heading: "Academic purpose",
        body: "Ink & Summit Methods is an educational resource. The method summaries, scholar references, and paper links are provided for academic discovery and research purposes only.",
      },
      {
        heading: "Content accuracy",
        body: "We strive for accuracy in all method descriptions, scholar attributions, and paper links. However, the content is curated by a solo researcher and may contain errors. Please verify information against the original sources before citing.",
      },
      {
        heading: "Open access",
        body: "Where possible, we link to open-access versions of referenced papers. Some links may lead to paywalled content maintained by third-party publishers. We do not control third-party access policies.",
      },
      {
        heading: "User conduct",
        body: "You agree not to misuse the site — no scraping, no automated extraction of the method database, no attempting to access stored user data, and no activity that disrupts the service.",
      },
      {
        heading: "Intellectual property",
        body: "The method summaries, Chinese translations, botanical illustrations, and site design are original work created for Ink & Summit Methods. The linked papers and cited scholarship remain the property of their respective authors and publishers.",
      },
      {
        heading: "Service availability",
        body: "This is a free, solo-maintained project. We do not guarantee uninterrupted access. The site may go offline occasionally for maintenance or due to circumstances beyond our control.",
      },
      {
        heading: "Limitation of liability",
        body: "Ink & Summit Methods is provided 'as is' without warranties of any kind. We are not liable for any damages arising from your use of the site or reliance on its content.",
      },
      {
        heading: "Changes",
        body: "We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the revised terms.",
      },
      {
        heading: "Contact",
        body: "For questions about these terms, email melodyzhang77@gmail.com.",
      },
    ],
  },
  cn: {
    title: "用户协议",
    lastUpdated: "最后更新：2026年12月27日",
    intro:
      "本协议适用于你使用 Ink & Summit Methods（ink-and-summit.site）的行为。使用本网站即表示你同意本协议。",
    sections: [
      {
        heading: "学术用途",
        body: "Ink & Summit Methods 是一个教育资源。方法摘要、学者参考和论文链接仅供学术发现与研究目的提供。",
      },
      {
        heading: "内容准确性",
        body: "我们力求所有方法描述、学者归属和论文链接的准确性。但内容由独立研究者策划，可能存在错误。请在引用前对照原始来源核实信息。",
      },
      {
        heading: "开放获取",
        body: "我们尽可能链接到参考文献的开放获取版本。部分链接可能指向由第三方出版商维护的付费内容。我们不控制第三方的访问政策。",
      },
      {
        heading: "用户行为",
        body: "你同意不滥用本网站——不得抓取数据、不得自动提取方法数据库、不得试图访问已存储的用户数据，不得从事干扰服务的行为。",
      },
      {
        heading: "知识产权",
        body: "方法摘要、中文翻译、植物插图和网站设计是为 Ink & Summit Methods 创作的原创作品。链接的论文和引用的学术成果仍归各自作者和出版商所有。",
      },
      {
        heading: "服务可用性",
        body: "这是一个免费、独立维护的项目。我们不保证不中断的访问。网站可能偶尔因维护或超出我们控制的情况而离线。",
      },
      {
        heading: "责任限制",
        body: "Ink & Summit Methods 按“现状”提供，不作任何形式的担保。我们对因使用本网站或依赖其内容而产生的任何损害不承担责任。",
      },
      {
        heading: "变更",
        body: "我们可能不时更新本协议。变更后继续使用本网站即表示接受修订后的条款。",
      },
      {
        heading: "联系方式",
        body: "如有关于本协议的问题，请发送邮件至 melodyzhang77@gmail.com。",
      },
    ],
  },
};

export default function TermsPage() {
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