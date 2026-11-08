import type { Method } from "./types";

/**
 * Ink & Summit Methods — 14 curated qualitative methods, sourced from the
 * founder's "Method Collection with links/source" (PDF, 2026-09-08).
 *
 * `paperUrl` values are the founder's verified sources; lead scholars and
 * bilingual summaries have been approved. Archival Counter-mapping is
 * intentionally omitted (coming in version 2).
 */

export const methods: Method[] = [
  // ── Data Collection · the trees ──────────────────────────────
  {
    id: "ethnography",
    titleEn: "Ethnography",
    titleCn: "民族志",
    summaryEn:
      "Sustained immersion in a community to understand its practices, meanings and logics from the inside.",
    summaryCn:
      "长期沉浸于一个群体之中，从内部理解其行为方式、意义与内在逻辑。",
    scholar: "Guo & Xue (2026)",
    paperUrl: "https://journals.sagepub.com/doi/10.1177/09075682251411780",
    howEn:
      "Choose a bounded field site and spend weeks to months observing everyday life while building trust with participants. Record detailed fieldnotes, layering in interviews and documents until stable patterns of meaning emerge.",
    howCn:
      "选定一个边界清晰的田野点，用数周至数月时间观察日常生活，同时与参与者建立信任。记录详细的田野笔记，辅以访谈与文献，直到浮现出稳定的意义模式。",
    sampleEn:
      "Guo & Xue spent nine months in rural Sichuan following 'left-behind' families, tracing how children and grandparents negotiate authority with migrant parents into a shifting 'power triangle'.",
    sampleCn:
      "郭与薛在四川乡村进行了九个月的田野调查，追踪“留守儿童”家庭中孩子与祖辈如何与外出务工的父母协商权力，勾勒出流动中不断变化的“权力三角”。",
    topology: "tree",
    x: 112.5,
    y: 46,
  },
  {
    id: "qualitative-interviews",
    titleEn: "Qualitative Interviews",
    titleCn: "定性访谈",
    summaryEn:
      "In-depth conversation that surfaces how people interpret their lives, choices and worlds.",
    summaryCn:
      "深入的对话，揭示人们如何解读自己的生活、选择与所处世界。",
    scholar: "Donnelly & Gamsu (2022)",
    paperUrl: "https://journals.sagepub.com/doi/10.1177/00380385221090828",
    howEn:
      "Prepare a flexible topic guide and recruit participants whose experience speaks directly to your question. Conduct one-to-one conversations, probing for concrete stories, then code transcripts for recurring themes and disconfirming cases.",
    howCn:
      "准备一份灵活的访谈提纲，招募与你的问题直接相关的参与者。进行一对一的深入交谈，追问具体故事，再对转录文本进行编码，寻找反复出现的主题与反例。",
    sampleEn:
      "Donnelly & Gamsu interviewed young adults across 17 locations in the four UK nations, mapping how uneven development, ethnicity and national identity shape their spatial imaginaries.",
    sampleCn:
      "唐纳利与加姆苏在英国四个地区、17 个地点访谈年轻成年人，描绘不均衡发展、族裔与国族认同如何塑造他们的空间想象。",
    topology: "tree",
    x: 125.0,
    y: 82,
  },
  {
    id: "rapid-realist-review",
    titleEn: "Rapid Realist Review (RRR)",
    titleCn: "快速现实主义综述",
    summaryEn:
      "A fast, theory-driven synthesis that asks what works, for whom, and under what conditions.",
    summaryCn:
      "一种快速、理论驱动的综合方法，追问什么有效、对谁有效、在何种条件下有效。",
    scholar: "Saul et al. (2013)",
    paperUrl:
      "https://implementationscience.biomedcentral.com/articles/10.1186/1748-5908-8-103",
    howEn:
      "Start from a policy question and sketch an initial programme theory, then search and appraise evidence at speed. Refine the theory in iterative rounds with stakeholders, focusing on what works, for whom, and under what conditions.",
    howCn:
      "从政策问题出发，先勾勒一个初步的项目理论，再快速检索并评估证据。与利益相关者多轮迭代，逐步修订理论，聚焦于什么有效、对谁有效、在何种条件下有效。",
    sampleEn:
      "Saul and colleagues introduced RRR as a time-responsive tool for policy makers, demonstrating it in health-system decisions where usable evidence was needed faster than a full review allows.",
    sampleCn:
      "索尔等人首创快速现实主义综述，将其作为面向决策者的快速响应工具，并在需要比完整综述更快获得可用证据的卫生系统决策中加以示范。",
    topology: "tree",
    x: -12.5,
    y: 82,
  },
  {
    id: "systematic-review",
    titleEn: "Systematic Review (SR)",
    titleCn: "系统综述",
    summaryEn:
      "A structured, exhaustive search and appraisal of all available evidence on a defined question.",
    summaryCn:
      "对某一明确问题的全部现有证据，进行结构化、穷尽式的检索与评估。",
    scholar: "Pollock & Berge (2018)",
    paperUrl: "https://journals.sagepub.com/doi/10.1177/1747493017743796",
    howEn:
      "Register a protocol with a focused question, then systematically search databases against pre-set inclusion criteria. Screen, extract and critically appraise every study, then synthesise findings—with or without meta-analysis—and report transparently.",
    howCn:
      "先注册方案并界定一个聚焦问题，再按预设纳入标准系统检索数据库。对每项研究进行筛选、提取与严格评价，随后综合结果（可含或不含元分析），并透明地报告。",
    sampleEn:
      "Pollock & Berge offer a practical guide to doing a systematic review, walking readers step-by-step through how evidence is gathered and synthesised in stroke medicine.",
    sampleCn:
      "波洛克与贝尔格提供了一份开展系统综述的实用指南，逐步演示卒中医学中证据收集与综合的全过程。",
    topology: "tree",
    x: 37.5,
    y: 58,
  },
  {
    id: "autoethnography",
    titleEn: "Autoethnography",
    titleCn: "自我民族志",
    summaryEn:
      "Treats the researcher's own experience as data, connecting the deeply personal to the cultural.",
    summaryCn:
      "把研究者自身的经历当作材料，将深切的个人经验与文化脉络相连接。",
    scholar: "Ellis, Adams & Bochner (2011)",
    paperUrl: "https://www.qualitative-research.net/index.php/fqs/article/view/1589",
    howEn:
      "Turn your own lived experience into data by writing an evocative, first-person account of a specific situation. Reflexively connect the personal to cultural meanings, inviting readers to feel as well as understand.",
    howCn:
      "把自身的切身经历当作材料，围绕某个具体情境写出带有感染力的第一人称叙述。以反思性方式将个人经验与文化意义相连，让读者既被触动又能理解。",
    sampleEn:
      "Ellis, Adams & Bochner map the origins and variants of autoethnography, using their own stories to show how the personal becomes a lens on the cultural.",
    sampleCn:
      "埃利斯、亚当斯与博克纳梳理了自我民族志的源流与变体，并以亲身故事示范个人经验如何成为透视文化的镜片。",
    topology: "tree",
    x: 6.25,
    y: 76,
  },
  {
    id: "avant-garde-methodology",
    titleEn: "Avant-garde Methodology",
    titleCn: "先锋方法",
    summaryEn:
      "Experimental, arts-informed techniques—such as 'drawing society'—that surface shared imaginaries.",
    summaryCn:
      "实验性的、艺术导向的技法——例如“绘制社会”——用以呈现共享的社会想象。",
    scholar: "Vanke (2024)",
    paperUrl: "https://doi.org/10.7765/9781526167644",
    howEn:
      "Adopt an experimental, arts-informed technique—such as 'drawing society'—that lets participants surface tacit, shared imaginaries. Treat the artefact as a prompt for dialogue, then read it for collective meanings rather than individual skill.",
    howCn:
      "采用实验性、艺术导向的技法——例如“绘制社会”——让参与者把默会而共享的想象呈现出来。以作品为引子展开对话，再从中读出集体意义而非个人技巧。",
    sampleEn:
      "Vanke used arts-informed methods among workers in post-Soviet Russia, showing how drawing and creative exercises reveal the urban life of workers and their shared imaginaries.",
    sampleCn:
      "万克在后苏联俄罗斯的工人群体中运用这类艺术导向的方法，展示绘画与创造性练习如何揭示工人的都市生活及其共享想象。",
    topology: "tree",
    x: 87.5,
    y: 56,
  },
  {
    id: "digital-ethnography",
    titleEn: "Digital Ethnography",
    titleCn: "数字民族志",
    summaryEn:
      "Studies social life as it unfolds in online and digitally mediated spaces.",
    summaryCn:
      "研究在线上及数字中介空间中展开的社会生活。",
    scholar: "Xiao & Zhang (2025)",
    paperUrl: "https://journals.sagepub.com/doi/10.1177/14614448251368890",
    howEn:
      "Enter an online or digitally mediated setting as a participant observer, following people, platforms and practices across sites. Combine screen capture, digital traces and interviews, and reflect on how the platform shapes what you can see.",
    howCn:
      "以参与观察者的身份进入线上或数字中介的场域，跨平台追踪人群、平台与实践。结合截屏、数字痕迹与访谈，并反思平台如何塑造你所见。",
    sampleEn:
      "Xiao & Zhang combined digital and auto-ethnography to study 'TikTok refugees' migrating to Xiaohongshu, tracing the politics of place-making across platforms.",
    sampleCn:
      "肖与张结合数字民族志与自我民族志，研究“TikTok 难民”迁往小红书的数字迁移，追踪跨平台的在地政治。",
    topology: "tree",
    x: 18.75,
    y: 48,
  },
  {
    id: "sensory-ethnography",
    titleEn: "Sensory Ethnography",
    titleCn: "感官民族志",
    summaryEn:
      "Attends to sight, sound, touch and embodiment as legitimate ways of knowing.",
    summaryCn:
      "把视觉、听觉、触觉与身体感知，视为认识世界的正当途径。",
    scholar: "Sarah Pink (2009)",
    paperUrl: "https://methods.sagepub.com/book/doing-sensory-ethnography",
    howEn:
      "Attend to sight, sound, touch, smell and embodied movement as legitimate ways of knowing, not just talk. Use audio-visual recording and your own bodily awareness to document how sensory experience is made and shared.",
    howCn:
      "把视觉、听觉、触觉、嗅觉与身体动作视为认识世界的正当途径，而非仅凭言说。借助视听记录与自身的身体觉察，记录感官经验如何被制造与分享。",
    sampleEn:
      "Sarah Pink's 'Doing Sensory Ethnography' sets out how to study multisensory experience, weaving fieldwork, media practice and theory to re-imagine ethnographic knowledge.",
    sampleCn:
      "萨拉·平克的《做感官民族志》阐述了如何研究多重感官经验，融合田野、媒介实践与理论，重新构想民族志知识。",
    topology: "tree",
    x: -25.0,
    y: 44,
  },

  // ── Data Analysis · the flowers ──────────────────────────────
  {
    id: "walkalong-walkthrough",
    titleEn: "Walkalong / Walkthrough",
    titleCn: "漫步 / 走查法",
    summaryEn:
      "Moves through a place or an app with participants to trace how it is experienced and structured.",
    summaryCn:
      "与参与者一起穿行于某处场所或应用，追踪其被体验与组织的方式。",
    scholar: "Light, Burgess & Duguay (2018)",
    paperUrl: "https://journals.sagepub.com/doi/10.1177/1461444816675438",
    howEn:
      "Walk through a place or an app alongside participants, tracing step-by-step how it is encountered and organised. Attend to the environment or interface, its affordances, and the norms and power it embeds.",
    howCn:
      "与参与者一起穿行于某处场所或某个应用，逐步追踪它如何被遭遇与组织。关注环境或界面、其可供性，以及其中嵌入的规范与权力。",
    sampleEn:
      "Light, Burgess & Duguay's walkthrough method studies apps by moving through their registration, interface and flows, revealing how design steers users and encodes governance.",
    sampleCn:
      "莱特、伯吉斯与杜圭的走查法通过逐步穿过应用的注册、界面与流程，揭示其设计如何引导用户并编码治理逻辑。",
    topology: "flower",
    x: -21.88,
    y: 46,
  },
  {
    id: "body-mapping",
    titleEn: "Body Mapping",
    titleCn: "身体地图",
    summaryEn:
      "Participants draw on a life-size body outline to locate embodied experience and meaning.",
    summaryCn:
      "参与者在等身人形轮廓上绘制，以定位身体经验与意义。",
    scholar: "Cochrane et al. (2022)",
    paperUrl: "https://dl.acm.org/doi/10.1145/3490149.3502262",
    howEn:
      "Invite participants to draw or place marks on a life-size body outline to locate feelings, symptoms and meanings. Pair the drawing with dialogue so the image becomes a prompt for articulating embodied experience.",
    howCn:
      "邀请参与者在等身人形轮廓上绘制或标记，以定位感受、症状与意义。将绘制与对话结合，让图像成为言说身体经验的引子。",
    sampleEn:
      "Cochrane and colleagues developed Body Maps as a generative tool for soma-based design, using drawn body outlines to capture felt sensations that resist words.",
    sampleCn:
      "科克伦等人开发了“身体地图”这一面向身体化设计的生成工具，用绘制的人形轮廓捕捉难以言表的身体感受。",
    topology: "flower",
    x: 106.25,
    y: 84,
  },
  {
    id: "critical-discourse-analysis",
    titleEn: "Critical Discourse Analysis",
    titleCn: "批判话语分析",
    summaryEn:
      "Examines how language reproduces power, ideology and social structure.",
    summaryCn:
      "审视语言如何再生产权力、意识形态与社会结构。",
    scholar: "Blommaert & Bulcaen (2000)",
    paperUrl: "https://doi.org/10.1146/annurev.anthro.29.1.447",
    howEn:
      "Collect texts in their social context—news, policy, conversation—and ask how word choice, grammar and framing reproduce power and ideology. Read closely and situate each text within the institutions and histories that shape it.",
    howCn:
      "在具体社会语境中收集文本——新闻、政策、对话——追问措辞、语法与框架如何再生产权力与意识形态。细读文本，并将其置于塑造它的制度与历史之中。",
    sampleEn:
      "Blommaert & Bulcaen survey critical discourse analysis, distinguishing its major schools and their shared focus on language as a site of power and inequality.",
    sampleCn:
      "布罗马特与布尔卡恩综述了批判话语分析的主要流派，及其对语言作为权力与不平等场域的共同关切。",
    topology: "flower",
    x: 31.25,
    y: 76,
  },
  {
    id: "life-course-approach",
    titleEn: "Life Course Approach",
    titleCn: "生命历程方法",
    summaryEn:
      "A framework for studying lives across time—transitions, trajectories and turning points.",
    summaryCn:
      "一个研究人生随时间展开的框架——关注转变、轨迹与关键节点。",
    scholar: "Bernardi, Huinink & Settersten (2019)",
    paperUrl: "https://linkinghub.elsevier.com/retrieve/pii/S1040260818301850",
    howEn:
      "Follow lives across time, attending to transitions, trajectories and turning points and how they interlock across domains. Combine longitudinal data with retrospective accounts to link individual paths to social structure and historical context.",
    howCn:
      "追踪生命随时间的展开，关注转变、轨迹与关键节点，以及它们如何跨领域交织。结合纵向数据与回溯叙述，将个体路径与社会结构、历史情境相连。",
    sampleEn:
      "Bernardi, Huinink & Settersten propose a 'life course cube' that analyses lives along three dimensions—time, domain and level—to capture their multidimensionality.",
    sampleCn:
      "贝尔纳迪、胡因尼克与塞特斯滕提出“生命历程立方体”，从时间、领域与层级三个维度分析人生，以捕捉其多维性。",
    topology: "flower",
    x: 68.75,
    y: 48,
  },
  {
    id: "life-history-method",
    titleEn: "Life History Theory (LHT)",
    titleCn: "生命史理论",
    summaryEn:
      "Collects people's life stories and biographies to understand how individual narratives are shaped by social and historical context.",
    summaryCn:
      "收集人们的人生故事与传记，理解个人叙事如何被社会与历史情境所塑造。",
    scholar: "Goodson (2001)",
    paperUrl: "https://doi.org/10.1207/S1532706XID0102_02",
    howEn:
      "Collect a person's life story through repeated, open-ended conversations, honouring the narrative as a whole. Situate the story within its social and historical context to see how individual lives are shaped by larger forces.",
    howCn:
      "通过多次开放式的交谈收集一个人的人生故事，尊重叙事的整体性。把故事置于其社会与历史情境之中，看个体生命如何被更大的力量所塑造。",
    sampleEn:
      "Goodson traces the sociological origins of the life history method, showing how personal narratives have long been used to understand self and society together.",
    sampleCn:
      "古德森追溯了生命史方法的社会学源头，展示个人叙事如何长期被用来同时理解自我与社会。",
    topology: "flower",
    x: -31.25,
    y: 80,
  },
  {
    id: "social-semiotic-analysis",
    titleEn: "Social Semiotic Analysis",
    titleCn: "社会符号学分析",
    summaryEn:
      "Reads image, colour and writing as signs that make meaning in social context.",
    summaryCn:
      "把图像、色彩与文字视作符号，解读其在社会情境中如何生成意义。",
    scholar: "Jewitt & Henriksen (2016)",
    paperUrl:
      "https://www.degruyterbrill.com/document/doi/10.1515/9783110296099-007/html",
    howEn:
      "Read image, colour, layout, sound and writing together as signs that make meaning in context. Describe what each mode does, then explain how modes combine to produce particular meanings and social relations.",
    howCn:
      "把图像、色彩、版式、声音与文字视作符号，在语境中一起解读其如何生成意义。描述每种模态的作用，再说明各模态如何组合以产生特定意义与社会关系。",
    sampleEn:
      "Jewitt & Henriksen set out social semiotic multimodality, showing how meaning is made across modes in everyday communication and digital media.",
    sampleCn:
      "朱伊特与亨里克森阐述了社会符号学的多模态理论，展示意义如何在日常交流与数字媒介中跨模态生成。",
    topology: "flower",
    x: 137.5,
    y: 44,
  },


  // ── New methods (updated 8 Nov 2026) ──────────────────────────
  {
    id: "three-modes-historical-understanding",
    titleEn: "Three Modes of Historical Understanding",
    titleCn: "三调历史叙事法",
    summaryEn:
      "Disentangles historical understanding into three strands — event (retrospective causality), experience (lived feeling) and myth (collective memory) — to reconstruct polyphonic narratives from micro-histories and biographies.",
    summaryCn:
      "将历史认识拆解为三条路径——事件（后设因果）、经历（切身感受）与神话（集体记忆与利益美化），从微观史与人物传记中重构多重主体的历史叙事。",
    scholar: "Paul A. Cohen (柯文) & Shen Jia (沈迦)",
    paperUrl: "https://cup.columbia.edu/book/history-in-three-keys/9780231106511",
    howEn:
      "Select a historical episode and analyse it along three parallel tracks: reconstruct the causal chain of events, gather first-person accounts of lived experience, and trace how the episode has been mythologised in collective memory. Compare the three to reveal tensions and silences.",
    howCn:
      "选定一个历史片段，沿三条平行路径分析：重建事件的因果链，收集亲历者的切身叙述，追踪该片段如何在集体记忆中被神话化。对比三调以揭示张力与沉默。",
    sampleEn:
      "Paul A. Cohen's History in Three Keys dissects the Boxer Rebellion as event, experience and myth, showing how the same historical episode takes radically different shapes depending on the lens. Shen Jia's search for the missionary Su Huilian demonstrates micro-historical recovery through archival detective work.",
    sampleCn:
      "柯文的《历史三调》将义和团运动拆解为事件、经历与神话，展示同一历史片段如何因透镜不同而呈现截然不同的形态。沈迦对传教士苏慧廉的追寻则示范了通过档案侦探工作打捞微观史的方法。",
    topology: "flower",
    x: 12.5,
    y: 82,
  },
  {
    id: "park-as-method",
    titleEn: "Park as Method",
    titleCn: "公园作为一种方法",
    summaryEn:
      "Treats the modern park as a spatial lens on the transformation from private garden to public sphere, examining how physical space reshapes intellectual sociability, literary movements and civic identity.",
    summaryCn:
      "将现代公园视作从私人花园到公共领域的空间转型载体，剖析物理空间如何重塑知识分子交往、文学流派与市民精神。",
    scholar: "Lin Zheng (林峥)",
    paperUrl: "https://book.douban.com/subject/36086990/",
    howEn:
      "Select a public space and trace its spatial genealogy — who built it, for whom, and what exclusions were enforced. Observe how different groups use the space today, and read its design as a text encoding power, taste and social norms.",
    howCn:
      "选定一处公共空间，追溯其空间谱系——谁建造了它、为谁而建、排除了谁。观察今日不同群体如何使用该空间，并将空间设计本身视作编码权力、品味与社会规范的文本。",
    sampleEn:
      "Lin Zheng's Park Beijing traces how early modern Chinese parks became stages where new forms of intellectual association, literary imagination and civic consciousness were rehearsed.",
    sampleCn:
      "林峥的《公园北京》追溯了近代中国公园如何成为知识分子新式交往、文学想象与市民意识排练的舞台。",
    topology: "flower",
    x: 93.75,
    y: 48,
  },
  {
    id: "deep-ethnographic-immersion",
    titleEn: "Deep Ethnographic Immersion",
    titleCn: "沉浸式民族志田野法",
    summaryEn:
      "Prioritises sharing daily routines with participants over goal-driven observation, using everyday minutiae to build insider trust and reflect on the observer's own position.",
    summaryCn:
      "强调研究者与参与者同吃同住同生活的深度介入而非目标导向的观察，通过日常细琐记录建立内部人信任，反思观察者身份。",
    scholar: "Fei Xiaotong (费孝通)",
    paperUrl: "https://doi.org/10.1525/9780520322806",
    howEn:
      "Embed yourself in a community by sharing daily routines — meals, chores, leisure — rather than just conducting fieldwork. Keep a granular diary of ordinary moments, then revisit it to trace how trust built and how your presence shaped the scene.",
    howCn:
      "通过共享日常起居——吃饭、劳作、闲暇——而非仅仅做田野，深度嵌入一个社区。以细节丰富的日记记录寻常时刻，再回溯追踪信任如何建立、你的在场如何塑造了场景。",
    sampleEn:
      "Fei Xiaotong's Peasant Life in China is a landmark of deep immersion: living alongside villagers in Kaixiangong, he wove granular observation of economic life into a structural portrait of rural China.",
    sampleCn:
      "费孝通的《江村经济》是深度沉浸的里程碑之作：他在开弦弓村与村民同吃同住，将经济生活的细致观察编织成中国乡村的结构性画像，至今仍是民族志书写的典范。",
    topology: "tree",
    x: -18.75,
    y: 50,
  },
  {
    id: "reflexive-crisis-interviewing",
    titleEn: "Reflexive & Crisis In-depth Interviewing",
    titleCn: "危机与反身性深度访谈",
    summaryEn:
      "Four pillars for high-stakes interviewing: suspension of judgement to build rapport, open-ended questioning that maps life trajectories, rigorous anonymity and non-maleficence, and intersubjective reflexivity beyond data extraction.",
    summaryCn:
      "提炼访谈核心四要素：悬置评判建立信任、开放式提问挖掘生命历程、严格恪守不伤害与匿名伦理、超越数据榨取实现研究者与受访者的主体间反身性。",
    scholar: "Case study: The Terror Live (2013)",
    paperUrl: "https://dx.doi.org/10.4135/9781526421036",
    howEn:
      "Begin by establishing genuine rapport — listen without evaluating. Use open prompts to invite life stories rather than answers. Maintain strict confidentiality protocols. After each interview, write a reflexive memo on how your own position shaped the exchange.",
    howCn:
      "以悬置评判的真诚倾听建立信任。用开放式提示邀请人生故事而非索取答案。恪守严格的保密协议。每次访谈后撰写反身性备忘录，记录自身立场如何形塑了对话。",
    sampleEn:
      "The film The Terror Live (2013) serves as a dramatic case study in crisis interviewing ethics: a live-broadcast negotiation exposes how rapport, power asymmetry and the duty of care collide under extreme pressure.",
    sampleCn:
      "电影《恐怖直播》（2013）是危机访谈伦理的戏剧性案例：一场直播谈判暴露了信任、权力不对称与保护义务在极端压力下如何激烈碰撞。",
    topology: "tree",
    x: 100.0,
    y: 78,
  },
  {
    id: "cinema-verite-visual-ethnography",
    titleEn: "Cinéma Vérité & Visual Ethnography",
    titleCn: "真实电影与影像民族志",
    summaryEn:
      "Transforms the camera from an extractive tool into a collaborative instrument of trust-building, using shared filmmaking to decentre the director's authority and reflect on the gaze inherent in fieldwork.",
    summaryCn:
      "将摄影机从榨取工具转化为建立信任与协作生成的媒介，通过共享影像制作去中心化导演权威，反思田野中固有的凝视与权力关系。",
    scholar: "Jean Rouch & Paul Stoller",
    paperUrl: "https://press.uchicago.edu/ucp/books/book/chicago/C/bo3630452.html",
    howEn:
      "Give the camera to participants or film collaboratively rather than observing from behind the lens. Use historical contextualism to layer archival materials with present-day footage. Reflect publicly on what the camera changes in the social scene.",
    howCn:
      "将摄影机交给参与者或协作拍摄，而非躲在镜头后观察。运用历史语境主义将档案材料与当下影像层层叠加。公开反思摄影机的在场如何改变了社会场景。",
    sampleEn:
      "Jean Rouch's cinéma vérité practice in West Africa turned the camera into a catalyst: participants directed, narrated and performed, dissolving the line between observer and observed.",
    sampleCn:
      "让·鲁什在西非的真实电影实践将摄影机变为催化剂：参与者导演、叙述与表演，消解了观察者与被观察者之间的边界。",
    topology: "tree",
    x: 50.0,
    y: 46,
  },
  {
    id: "epistolary-personal-archive",
    titleEn: "Epistolary & Personal Archival Analysis",
    titleCn: "文献法与私人日常档案",
    summaryEn:
      "Mines letters, remittance notes, diaries and marginalia as non-reactive data sources, revealing the micro-emotions and social interactions obscured beneath macro-institutional narratives.",
    summaryCn:
      "挖掘书信、侨批、日记与旁注作为非介入式数据来源，展现宏观制度叙事之下被遮蔽的微观情感与社会互动。",
    scholar: "Viviana Zelizer — Earmarking Theory",
    paperUrl: "https://press.princeton.edu/books/paperback/9780691126821/the-social-meaning-of-money",
    howEn:
      "Gather a corpus of personal documents — letters, remittance slips, annotated books — and treat each as a situated communicative act. Map the social relations they trace and read between the lines for emotional subtext.",
    howCn:
      "收集一批私人文献——书信、侨批、带有批注的书籍——将每一件视为一次情境化的沟通行为。描绘其所追踪的社会关系，并在字里行间阅读情感潜台词。",
    sampleEn:
      "Viviana Zelizer's theory of earmarking shows how people assign distinct social meanings to money: the remittance letter isn't just a transfer; it's a relational act encoding care and identity between migrant and family.",
    sampleCn:
      "泽利泽的社会标注理论展示了人们如何为金钱赋予独特的社会意义：侨批不只是一笔汇款，它是编码着外出者与家庭之间关怀与身份认同的关系性行动。",
    topology: "tree",
    x: -6.25,
    y: 74,
  },
  {
    id: "qualitative-research-design-triangulation",
    titleEn: "Qualitative Research Design & Triangulation",
    titleCn: "定性研究设计与三角验证",
    summaryEn:
      "A field-to-evidence chain: on-site observation surfaces the problem, document tracing isolates key variables, expert interviews supply theoretical scaffolding, and triangulation closes the explanatory loop.",
    summaryCn:
      "现场观察发现问题 → 文献卷宗锁定关键变量 → 深度访谈对接专家理论 → 三角验证串联证据链，构建严密的解释闭环。",
    scholar: "Case study: Dark Waters (2019)",
    paperUrl: "https://doi.org/10.1177/1077800411409884",
    howEn:
      "Start with open-ended observational fieldwork to identify the puzzle. Follow the trail into documents and archival records to isolate variables. Interview domain experts to frame a theoretical mechanism. Triangulate all three streams to confirm or falsify your explanatory model.",
    howCn:
      "从开放式观察田野出发识别谜题。追踪线索进入文献与档案以锁定变量。访谈领域专家构建理论机制框架。三角互证三股数据流以确认或证伪你的解释模型。",
    sampleEn:
      "The film Dark Waters dramatises triangulation in action: attorney Bilott moves from a farmer's observation to corporate archives, then to expert testimony, welding the evidence into an unbreakable causal chain.",
    sampleCn:
      "电影《黑水》戏剧化地呈现了三角验证方法的实战：律师比洛特从农民现场观察转入企业档案，再对接专家证词，最终将证据焊接为不可辩驳的因果链。",
    topology: "flower",
    x: 118.75,
    y: 80,
  },
  {
    id: "dream-analysis-collective-memory",
    titleEn: "Dream Analysis & Sociological Psychoanalysis",
    titleCn: "梦境解析与集体记忆档案",
    summaryEn:
      "When conventional fieldwork is constrained, dream journals become qualitative texts that project real-world power oppression and collective unconscious trauma, expanding the boundaries of oral history and archival research.",
    summaryCn:
      "当田野受限或言论空间逼仄时，将梦境记录作为投射现实权力压迫与集体潜意识创伤的质性文本，拓宽口述史与档案史料的边界。",
    scholar: "Charlotte Beradt & Reinhart Koselleck",
    paperUrl: "https://press.uchicago.edu/ucp/books/book/chicago/T/bo3627737.html",
    howEn:
      "Collect dream accounts — diaries, letters, interviews — from a population under duress. Read them not as individual pathology but as collective texts encoding shared anxieties and power relations. Triangulate with conventional sources to map the social beneath the surreal.",
    howCn:
      "从受困群体中收集梦境记录——日记、书信、访谈——不将其视为个体病理，而视作编码了共享焦虑与权力关系的集体文本。与传统资料三角互证，在超现实之下描摹社会。",
    sampleEn:
      "Charlotte Beradt's The Third Reich of Dreams collected over 300 dream narratives from ordinary Germans between 1933 and 1939 — dreams of surveillance, paralysis and faceless authority became an uncanny archive of totalitarianism's grip on the subconscious.",
    sampleCn:
      "贝拉特的《第三帝国之梦》收集了1933-1939年间普通德国人超过300份梦境叙述——关于监视、瘫痪与无面孔权威的梦，成为极权主义对潜意识控制的诡异档案。",
    topology: "flower",
    x: 25.0,
    y: 68,
  },
  {
    id: "investigative-fieldwork-sensitive-sampling",
    titleEn: "Investigative Fieldwork & Sensitive Data Sampling",
    titleCn: "敏感田野突破与调查性民族志",
    summaryEn:
      "Navigates guarded power fields through safe entry strategies, snowball sampling to break silence spirals, cross-referencing directories against suspect chains, and disclosure ethics shared by journalism and academic qualitative research.",
    summaryCn:
      "敏感权力场域的安全进入、滚雪球抽样突破沉默圈层、名录与档案交叉比对反推嫌疑链，以及新闻调查与学术质性研究共通的披露伦理。",
    scholar: "Case study: Spotlight (2015)",
    paperUrl: "https://doi.org/10.1525/9780520957087",
    howEn:
      "Secure safe entry through trusted intermediaries rather than cold approaches. Use snowball sampling to reach hidden populations, letting each contact vouch for the next. Cross-reference oral accounts against institutional records. Weigh the ethical duty to disclose harm against the duty to protect sources.",
    howCn:
      "通过可信中间人而非冷接触获得安全准入。使用滚雪球抽样触及隐蔽群体，让每位联系人担保下一位。将口头叙述与机构记录交叉比对。在披露伤害的伦理义务与保护信息源的责任之间慎重权衡。",
    sampleEn:
      "The film Spotlight follows the Boston Globe's investigative team as they use parish directories, victim networks and snowball sampling to map systemic abuse — a masterclass in how sensitive fieldwork breaks institutional silence.",
    sampleCn:
      "电影《聚焦》追踪《波士顿环球报》调查团队如何使用教区名录、受害者网络与滚雪球抽样来绘制系统性侵害的全貌——堪称敏感田野研究如何打破制度性沉默的教科书。",
    topology: "tree",
    x: 131.25,
    y: 50,
  },
];

export const TOTAL_METHODS = methods.length;
