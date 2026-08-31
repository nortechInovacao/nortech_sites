import type { Translations } from './pt-BR';

export const zhTW: Translations = {
  header: {
    nav: { home: "首頁", about: "關於", services: "服務", ecosystems: "生態系統", ecosystemsBadge: "17", ecosystemsSubtitle: "Nortech 業務單位 & 生態系統", ecosystemsCatalog: "檢視完整目錄 →", network: "Nortech 網路", plans: "方案", contact: "聯絡", clientArea: "客戶區", openMenu: "開啟選單" },
    mobile: { home: "首頁", about: "關於Nortech", services: "服務", ecosystems: "檢視全部17個生態系統", network: "Nortech 網路（基礎設施 & 支援）", plans: "企業方案", blog: "部落格 & 新聞", careers: "職涯", contact: "聯絡我們", clientPortal: "進入客戶區 / 門戶" },
  },
  hero: {
    badge: "Nortech Inovação · 聖路易斯, MA & 全國服務",
    headline1: "科技將真實問題", headline2: "轉化為解決方案。",
    subtitle: "Nortech Inovação 連結軟體、人工智慧、基礎設施、資料、安全及其他專業領域，為企業、創業家與組織開發科技解決方案。",
    btnKnow: "了解 Nortech", btnContact: "聯絡 Nortech",
    stat1Label: "連結的專業領域", stat2Label: "客製化專案", stat3Value: "關鍵SLA", stat3Label: "支援 & NOC 24/7", stat4Value: "巴西", stat4Label: "MA起源 & 全國視野",
  },
  about: {
    badge: "機構願景", title: "Nortech 是什麼？",
    p1: "Nortech 是一家匯聚不同專業領域的科技創新公司，致力於建立、實施與發展數位解決方案。",
    p2: "我們不局限於單一領域，而是建構一個生態系統，讓軟體、人工智慧、資料、基礎設施、安全、設計等多種能力能在同一專案中協同工作。",
    highlight1: "我們不僅僅是一家軟體開發公司。", highlight2: "我們是一個連結人、知識與解決方案的科技結構。",
    card1Title: "軟體工程", card1Desc: "開發強健的系統、門戶、API 與微服務。",
    card2Title: "智慧 & 資料", card2Desc: "預測模型、對話代理與資料工程。",
    card3Title: "基礎設施 & 網路", card3Desc: "結構化布線、伺服器、IP電話與NOC支援。",
    card4Title: "安全 & 治理", card4Desc: "網路防護、滲透測試、LGPD合規與業務連續性。",
  },
  audience: {
    badge: "多行業運營", title: "適合不同時刻與需求的科技。", subtitle: "我們根據每個運營的成熟度與規模構建團隊與解決方案。",
    items: [
      { title: "企業", badge: "企業級", description: "整合系統、流程自動化、彈性基礎設施、資料管理、人工智慧與網路安全。" },
      { title: "新創企業", badge: "創新 & 規模", description: "快速MVP開發、可擴展數位產品架構、轉化導向的UX/UI與成長支援。" },
      { title: "創業家", badge: "新想法", description: "想法驗證、功能原型構建、客製化管理工具與科技諮詢。" },
      { title: "專業人士與自由職業者", badge: "直接解決方案", description: "高性能Web門戶、服務系統、例行自動化與個人化數位解決方案。" },
      { title: "組織機構", badge: "公共部門與非營利", description: "社會影響力科技、WCAG數位無障礙、開放資料基礎設施與城市創新專案。" },
    ]
  },
  ecosystems: { badge: "專業領域生態系統", title: "一個專業領域的生態系統。", subtitle: "Nortech 匯集了不同的科技單位，可以在單個專案中獨立或完全整合地運作。", learnMore: "了解專業領域 →" },
  synergy: {
    badge: "專業領域整合", title: "一個解決方案可能涉及多個專業領域。", subtitle: "您不需要單獨雇用或管理每個領域。Nortech 組織與協調解決您挑戰所需的精確專業組合。",
    exampleLabel: "實際範例", exampleTitle: "開發智慧企業平台", coordination: "Nortech 統一協調",
    footerTitle: "您的公司只需處理一個聯絡點和一個技術領導。", footerSub: "我們消除不同軟體、基礎設施與安全供應商之間的溝通雜音。", footerCta: "構建您的專案藍圖",
    steps: [
      { title: "設計工作室", desc: "體驗對映、使用者研究與平台設計系統建立。" },
      { title: "軟體", desc: "Web/移動架構工程、強大API與微服務建立。" },
      { title: "AI", desc: "預測智慧整合、工作流自動化與資料代理。" },
      { title: "雲端運算", desc: "高可用性環境與自動擴充能力的編排。" },
      { title: "網路安全", desc: "資料防護、滲透測試、零信任管理與LGPD審計。" },
      { title: "資料分析", desc: "透過預測BI實時監控業務KPI。" },
    ]
  },
  wizard: {
    badge: "診斷工具", title: "構建您的解決方案", subtitle: "選擇您的運營場景，發現針對您專案的建議領域組合。",
    step1Label: "1. 您想做什麼？", step2Label: "2. 運營規模有多大？", step3Label: "3. 您已經擁有什麼？",
    resultLabel: "分析結果", resultTitle: "您專案可能涉及的Nortech領域", resultNote: "此診斷是我們了解您的技術與業務背景的起點。", resultCta: "申請技術提案",
    actions: [
      { id: "criar", label: "建立", desc: "新系統、門戶或應用程式" },
      { id: "melhorar", label: "改進", desc: "現有系統的重構與演進" },
      { id: "automatizar", label: "自動化", desc: "手動流程與操作機器人" },
      { id: "proteger", label: "保護", desc: "資料安全與LGPD合規" },
      { id: "analisar", label: "分析", desc: "資料智慧與儀表板" },
      { id: "lançar", label: "發布", desc: "將新產品或MVP推向市場" },
    ],
    sizes: [
      { id: "autonomo", label: "專業人士 / 自由職業者" },
      { id: "pequena", label: "小型企業" },
      { id: "empresa", label: "中型 / 大型企業" },
      { id: "organizacao", label: "組織 / 公共部門" },
    ],
    assets: [
      { id: "ideia", label: "只有一個想法" },
      { id: "prototipo", label: "原型或草稿" },
      { id: "existente", label: "運營中的系統" },
      { id: "infraestrutura", label: "實體基礎設施 / 網路" },
      { id: "dados", label: "積累的資料庫" },
    ],
  },
  cases: {
    badge: "案例 & 實際應用", title: "應用於真實問題的科技。", subtitle: "了解我們的團隊如何連結基礎設施、程式碼與智慧來解決市場具體挑戰。",
    problemLabel: "問題：", solutionLabel: "解決方案：", resultLabel: "結果：", techLabel: "使用科技：",
    items: [
      { title: "工業網路基礎設施重構與認證", client: "工業 & 冶金行業", problema: "工廠單元車間與辦公室之間通訊不斷不穩定，遺留布線未識別，內部網路存在安全漏洞。", solucao: "完整Cat6A結構化布線專案、光纖主幹網、機器VLAN網路分割與Fluke技術認證。", resultado: "持續穩定連線，消除工業資料傳輸瓶頸，並獲得認證技術報告。" },
      { title: "帶預測智慧代理的管理平台", client: "物流 & 運輸運營", problema: "手動合併技術支援工單困難、車隊路由效率低下、團隊回應時間慢。", solucao: "開發整合SaaS門戶，帶有經企業資料訓練的私人對話代理，協助駕駛員與發貨部門。", resultado: "操作回應時間最佳化，例行查詢自動化，實時工單集中化。" },
    ]
  },
  building: {
    badge: "持續開發", title: "Nortech 的未來正在建設中。", subtitle: "我們以透明方式擴展生態系統。追蹤我們科技前沿的成熟度。",
    stages: ["想法", "研究", "原型", "MVP", "試點", "運營中"],
    items: [
      { name: "網路 & NOC/SOC 支援 24/7", category: "Nortech Network", stage: "運營中", description: "基礎設施專案、結構化布線、伺服器與主動IT環境管理。" },
      { name: "SaaS 軟體工程", category: "Nortech Software", stage: "運營中", description: "企業門戶、微服務開發與遺留應用整合。" },
      { name: "對話代理 & RAG", category: "Nortech AI", stage: "試點", description: "在私有文件上訓練的對話模型，用於內部資料支援與查詢。" },
      { name: "工業數位分身", category: "Industry 4.0", stage: "MVP", description: "裝配線虛擬建模，用於機器維護預測模擬。" },
      { name: "農村IoT遙測 & 感測器", category: "AgroTech", stage: "原型", description: "土壤讀取模組與天氣預報，用於偏遠地區農作物管理。" },
      { name: "城市照明與交通管理", category: "Smart Cities", stage: "研究", description: "為市政當局與統一指揮中心研究預測性遠端管理。" },
    ]
  },
  investment: {
    badge: "價值論證 & 業務", title: "為什麼企業與投資者選擇Nortech。", subtitle: "我們將有紀律的工程與生態系統靈活性相結合，以最大財務效率提供高影響力解決方案。",
    pillars: [
      { title: "加速上市時間", desc: "利用我們17個生態系統的預結構化模組與組件，將開發時間縮短高達50%。" },
      { title: "資本效率", desc: "按需結構消除過度固定成本與一次性招聘，最佳化投資分配。" },
      { title: "模組化可擴充性", desc: "持續成長設計架構：從MVP或網路模組開始，按需擴充到AI、雲端運算與網路安全。" },
      { title: "治理 & 所有權", desc: "高品質程式碼、嚴格的LGPD合規與向客戶交付完整的技術文件。" },
    ]
  },
  impact: {
    badge: "運營成功模型", title: "交付可預測結果的工程。", subtitle: "我們開發了強大的技術治理結構，以確保及時性、程式碼質量與運營彈性。",
    factors: [
      { title: "統一多學科服務", desc: "您的公司與單一技術領導溝通，能夠整合軟體工程、網路基礎設施、雲端運算與AI，無需分散外包。" },
      { title: "持續NOC 24/7支援", desc: "透過專用技術支援、預防性可用性監控與關鍵基礎設施應急計劃保證運營。" },
      { title: "區域起源與全國抱負", desc: "在馬拉尼昂州誕生，總部位於聖路易斯，Nortech將高度競爭性的成本與全國標準服務能力相結合。" },
    ]
  },
  investors: {
    badge: "機遇 & 擴張", title: "與Nortech共同成長與投資。", subtitle: "我們為企業、投資基金與科技合作夥伴構建透明的參與模式。",
    tracks: [
      { type: "企業客戶", action: "專屬團隊 & 交鑰匙專案", description: "雇用專業團隊，提供完整客製化專案，具有SLA保證與持續支援。", cta: "申請執行提案", href: "/contatos?tipo=corporativo" },
      { type: "投資者 & 基金", action: "聯合投資 & 擴張中心", description: "天使投資者、風險資本基金與戰略合作夥伴參與Nortech生態系統擴張的空間。", cta: "與執行領導交談", href: "/contatos?tipo=investidor" },
      { type: "新創企業 & 整合商", action: "加速 & 聯合開發", description: "將第三方產品與解決方案連結到Nortech的分散式架構與客戶目錄。", cta: "了解合作計畫", href: "/contatos?tipo=parceria" },
    ]
  },
  brasil: {
    badge: "起源 & 全國覆蓋", title: "從馬拉尼昂到巴西。", subtitle: "Nortech 誕生於馬拉尼昂，擁有全國視野：構建解決方案，連結人才，參與全國不同地區企業與組織的科技演進。",
    locationTitle: "聖路易斯 — 馬拉尼昂", locationDesc: "我們的工程與運營總部位於聖路易斯，在當地服務區域需求，並為全國各地提供遠端/混合服務與專案。",
    expansionLabel: "擴張軌跡", step1Title: "聖路易斯 — MA", step1Sub: "運營總部 & 工程", step2Title: "馬拉尼昂", step2Sub: "區域創新中心", step3Title: "巴西", step3Sub: "服務 & 全國合作夥伴",
  },
  careers: {
    badge: "加入團隊", title: "與我們共同構建Nortech的下一階段。", subtitle: "我們尋找對工程、高可用性產品與真實解決方案充滿熱情的專業人士與合作夥伴。", cta: "我想參與",
    tracks: ["開發者 / 工程師", "設計師 / UX & UI", "網路 / IT 專家", "科技顧問", "研究員 & R&D", "駐場創業家", "商業合作夥伴"]
  },
  trust: {
    badge: "信任中心 & 責任", title: "安全與責任是產品的一部分。", subtitle: "我們優先考慮完整性、資料隱私與監管合規來開發與維護系統。",
    privacyPolicy: "隱私政策", termsOfUse: "使用條款", dpoContact: "聯絡資料保護官（DPO）",
    pillars: [
      { title: "LGPD合規", desc: "負責任地處理個人資料，制定明確的隱私與同意指南。" },
      { title: "資訊安全", desc: "傳輸與靜態加密、嚴格的存取控制策略與防禦性例行程序。" },
      { title: "備份 & 常續性", desc: "自動化備份例行程序與操作技術應急計畫。" },
      { title: "治理 & 條款", desc: "合約透明度、明確定義的服務級別（SLA）與可存取的使用政策。" },
    ]
  },
  cta: {
    title: "有問題、想法或專案嗎？", subtitle: "讓我們了解您的需求，找到最佳科技路徑。",
    btn1: "聯絡Nortech", btn2: "我有一個想法", btn3: "我想成為合作夥伴",
  },
  footer: {
    description: "模組化企業科技平台。軟體工程、人工智慧、網路基礎設施、網路安全與高性能企業數位轉型。",
    location: "聖路易斯 — MA | 全國服務", noc: "NOC 中心 24/7: 0800 591 0420", copyright: "版權所有。",
  },
};
