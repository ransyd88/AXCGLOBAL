const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const form = document.querySelector(".contact-form");
const languageToggle = document.querySelector(".language-toggle");

const translations = {
  zh: {
    brandSub: "悉尼物流与海外仓",
    navServices: "服务",
    navNetwork: "仓网",
    navPlatform: "系统",
    navLogin: "登录",
    navContact: "联系",
    navCta: "获取方案",
    heroEyebrow: "悉尼海外仓 · FBA · 港口转运 · 本地派送",
    heroTitle: "悉尼本地仓配，把货从港口稳稳送到客户手里。",
    heroCopy: "AXC GLOBAL PTY LTD 主要经营悉尼地区海外仓、港口提柜、清关协同、库存管理、FBA 预处理和 NSW 本地派送。",
    heroPrimary: "询价与入仓计划",
    heroSecondary: "查看服务",
    statOne: "入仓预约准点率",
    statTwo: "库存上架目标时效",
    statThree: "悉尼都会区配送覆盖",
    servicesTitle: "从国际货运到悉尼本地仓配，一站式衔接。",
    serviceOneTitle: "海运服务",
    serviceOneCopy: "整柜、拼箱、到港跟进、提柜预约和悉尼仓库入仓衔接，适合跨境大货和贸易货流。",
    serviceTwoTitle: "空运服务",
    serviceTwoCopy: "为急单、补货和高价值货物安排空运到港、提货、清关协同和快速入仓。",
    serviceThreeTitle: "清关协同",
    serviceThreeCopy: "配合报关资料、关税 GST 信息、查验沟通和放行后的港口提柜安排。",
    serviceFourTitle: "运输配送",
    serviceFourCopy: "悉尼都会区、NSW 区域卡车、快递、零担和整车派送统一调度。",
    serviceFiveTitle: "仓储与分拨",
    serviceFiveCopy: "托盘仓、货架仓、拆柜分拣、库存管理、B2B 分拨和退货重上架。",
    serviceSixTitle: "电商履约",
    serviceSixCopy: "订单出库、FBA 预处理、贴标、组合套装、退货处理和库存可视化。",
    networkTitle: "以悉尼为中心，服务 NSW 与澳洲东海岸货流。",
    networkCopy: "运营重点放在悉尼港口、仓库上架、本地订单履约和 NSW 配送，减少提柜等待、转运里程和沟通成本。",
    laneOne: "港口提柜 · 拆柜 · 短驳入仓",
    laneTwo: "B2B配送 · 电商出库 · 退货处理",
    laneThree: "零担 · 整车 · 托盘派送",
    laneFour: "跨州转运 · 补货 · 分拨",
    platformTitle: "每一票货都有状态，不靠反复追问。",
    statusOne: "入仓预约已确认",
    statusTwo: "拆柜分拣中",
    statusThree: "待客户确认派送窗口",
    metricOne: "本周出库",
    metricTwo: "平均库龄",
    processOneTitle: "货量评估",
    processOneCopy: "确认品类、箱量、SKU、周转频率和悉尼/NSW 派送目标。",
    processTwoTitle: "设计链路",
    processTwoCopy: "匹配悉尼港口、仓库、尾程渠道和异常处理规则。",
    processThreeTitle: "上线执行",
    processThreeCopy: "导入 SKU 和订单接口，开始预约、上架、出库。",
    loginTitle: "为仓储、电商和员工分别提供入口。",
    loginWarehouseTitle: "3PL 仓库",
    loginWarehouseCopy: "查看入仓、库存、出库、退货和仓储账单。",
    loginEcommerceTitle: "电商客户",
    loginEcommerceCopy: "管理订单、FBA 任务、包裹状态和库存同步。",
    loginStaffTitle: "员工后台",
    loginStaffCopy: "仓库、客服、运输和管理团队内部入口。",
    loginButton: "登录",
    contactTitle: "告诉我们你的下一批货什么时候到悉尼。",
    contactCopy: "我们会按到港时间、箱型、SKU 数量、入仓要求和悉尼/NSW 派送范围，给出一版可执行的仓配方案。",
    formCompany: "公司名称",
    formCompanyPlaceholder: "例如：BlueTrade Pty Ltd",
    formMarket: "目的市场",
    marketOne: "悉尼都会区",
    marketTwo: "NSW 区域",
    marketThree: "澳洲东海岸",
    marketFour: "FBA 仓派送",
    formMessage: "货量与需求",
    formMessagePlaceholder: "到港时间、整柜/散货、SKU数量、是否需要FBA贴标或悉尼本地派送",
    formSubmit: "提交需求",
    formSubmitted: "已收到需求",
    footerCopy: "Sydney warehousing and port-to-door logistics."
  },
  en: {
    brandSub: "Sydney Logistics & Overseas Warehouse",
    navServices: "Services",
    navNetwork: "Network",
    navPlatform: "Platform",
    navLogin: "Login",
    navContact: "Contact",
    navCta: "Get a Plan",
    heroEyebrow: "Sydney Warehouse · FBA · Port Transfer · Local Delivery",
    heroTitle: "Sydney-based warehousing and delivery from port to customer.",
    heroCopy: "AXC GLOBAL PTY LTD provides Sydney overseas warehousing, port container transfer, customs coordination, inventory management, FBA prep and NSW local delivery.",
    heroPrimary: "Request a Quote",
    heroSecondary: "View Services",
    statOne: "Appointment on-time rate",
    statTwo: "Target stock-in time",
    statThree: "Sydney metro delivery coverage",
    servicesTitle: "Connected services from international freight to Sydney warehousing.",
    serviceOneTitle: "Ocean Freight",
    serviceOneCopy: "FCL, LCL, arrival follow-up, container pickup appointments and Sydney warehouse receiving for trade and ecommerce cargo.",
    serviceTwoTitle: "Air Freight",
    serviceTwoCopy: "Air cargo coordination for urgent replenishment, high-value goods, pickup, customs support and rapid warehouse receiving.",
    serviceThreeTitle: "Customs Brokerage Support",
    serviceThreeCopy: "Coordination for shipping documents, duty and GST details, inspections, release updates and post-clearance port transfer.",
    serviceFourTitle: "Transportation",
    serviceFourCopy: "Coordinated courier, LTL, pallet and truck delivery across Sydney metro and NSW regional areas.",
    serviceFiveTitle: "Warehousing & Distribution",
    serviceFiveCopy: "Pallet storage, racked storage, devanning, sorting, inventory management, B2B distribution and returns restocking.",
    serviceSixTitle: "E-Commerce",
    serviceSixCopy: "Order fulfilment, FBA prep, labelling, bundling, returns handling and inventory visibility for ecommerce sellers.",
    networkTitle: "Sydney-centered coverage for NSW and Australia’s east coast.",
    networkCopy: "Operations focus on Sydney port transfer, warehouse receiving, local order fulfilment and NSW distribution to reduce waiting time, kilometres and communication overhead.",
    laneOne: "Container pickup · Devanning · Short-haul transfer",
    laneTwo: "B2B delivery · Ecommerce dispatch · Returns handling",
    laneThree: "LTL · FTL · Pallet delivery",
    laneFour: "Interstate linehaul · Replenishment · Distribution",
    platformTitle: "Shipment status is visible without chasing updates.",
    statusOne: "Inbound appointment confirmed",
    statusTwo: "Devanning and sorting",
    statusThree: "Waiting for delivery window confirmation",
    metricOne: "Weekly outbound",
    metricTwo: "Average inventory age",
    processOneTitle: "Volume Review",
    processOneCopy: "Confirm product type, container volume, SKU count, turnover and Sydney/NSW delivery goals.",
    processTwoTitle: "Flow Design",
    processTwoCopy: "Match Sydney port handling, warehouse operations, final-mile channels and exception rules.",
    processThreeTitle: "Go Live",
    processThreeCopy: "Import SKUs and order feeds, then begin bookings, receiving and outbound dispatch.",
    loginTitle: "Dedicated portals for 3PL warehouse, ecommerce and staff.",
    loginWarehouseTitle: "3PL Warehouse",
    loginWarehouseCopy: "View receiving, inventory, outbound orders, returns and warehouse billing.",
    loginEcommerceTitle: "E-Commerce",
    loginEcommerceCopy: "Manage orders, FBA tasks, parcel status and inventory sync.",
    loginStaffTitle: "Staff",
    loginStaffCopy: "Internal access for warehouse, customer service, transport and management teams.",
    loginButton: "Login",
    contactTitle: "Tell us when your next shipment arrives in Sydney.",
    contactCopy: "We will map a practical warehousing and distribution plan based on ETA, container type, SKU count, receiving needs and Sydney/NSW delivery coverage.",
    formCompany: "Company name",
    formCompanyPlaceholder: "Example: BlueTrade Pty Ltd",
    formMarket: "Destination market",
    marketOne: "Sydney metro",
    marketTwo: "NSW regional",
    marketThree: "Australia east coast",
    marketFour: "FBA warehouse delivery",
    formMessage: "Volume and requirements",
    formMessagePlaceholder: "ETA, FCL/LCL, SKU count, FBA labelling or Sydney local delivery needs",
    formSubmit: "Submit Request",
    formSubmitted: "Request received",
    footerCopy: "Sydney warehousing and port-to-door logistics."
  }
};

let currentLanguage = localStorage.getItem("axc-language") || "zh";

function syncHeader() {
  header.classList.toggle("scrolled", window.scrollY > 18);
}

function applyLanguage(language) {
  currentLanguage = language;
  const dictionary = translations[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    element.setAttribute("placeholder", dictionary[key]);
  });
  languageToggle.textContent = language === "zh" ? "EN" : "中文";
  localStorage.setItem("axc-language", language);
}

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();
applyLanguage(currentLanguage);

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

menuButton.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = translations[currentLanguage].formSubmitted;
  button.disabled = true;
});
