const languageToggle = document.querySelector(".language-toggle");
const submitButton = document.querySelector(".login-form button");

const loginTranslations = {
  zh: {
    brandSub: "悉尼物流与海外仓",
    backHome: "返回首页",
    warehouseEyebrow: "3PL Warehouse Portal",
    warehouseTitle: "3PL 仓库登录",
    warehouseCopy: "用于查看入仓预约、库存、出库任务、退货和仓储账单。",
    warehouseFormTitle: "仓储客户入口",
    warehouseFormCopy: "请输入你的仓储账号信息。",
    ecommerceEyebrow: "E-Commerce Portal",
    ecommerceTitle: "电商客户登录",
    ecommerceCopy: "用于管理订单、FBA 任务、包裹状态、退货处理和库存同步。",
    ecommerceFormTitle: "电商客户入口",
    ecommerceFormCopy: "请输入你的电商履约账号信息。",
    staffEyebrow: "Staff Portal",
    staffTitle: "员工后台登录",
    staffCopy: "供仓库、客服、运输和管理团队使用的内部系统入口。",
    staffFormTitle: "员工入口",
    staffFormCopy: "请输入你的 AXC GLOBAL 员工账号。",
    username: "用户名 / 邮箱",
    usernamePlaceholder: "请输入用户名或邮箱",
    password: "密码",
    passwordPlaceholder: "请输入密码",
    login: "登录",
    submitted: "正在登录",
    forgot: "忘记密码？",
    support: "联系支持"
  },
  en: {
    brandSub: "Sydney Logistics & Overseas Warehouse",
    backHome: "Back Home",
    warehouseEyebrow: "3PL Warehouse Portal",
    warehouseTitle: "3PL Warehouse Login",
    warehouseCopy: "Access receiving appointments, inventory, outbound tasks, returns and warehouse billing.",
    warehouseFormTitle: "Warehouse Customer Access",
    warehouseFormCopy: "Enter your warehouse account details.",
    ecommerceEyebrow: "E-Commerce Portal",
    ecommerceTitle: "E-Commerce Login",
    ecommerceCopy: "Manage orders, FBA tasks, parcel status, returns handling and inventory sync.",
    ecommerceFormTitle: "E-Commerce Customer Access",
    ecommerceFormCopy: "Enter your fulfilment account details.",
    staffEyebrow: "Staff Portal",
    staffTitle: "Staff Login",
    staffCopy: "Internal system access for warehouse, customer service, transport and management teams.",
    staffFormTitle: "Staff Access",
    staffFormCopy: "Enter your AXC GLOBAL staff account.",
    username: "Username / Email",
    usernamePlaceholder: "Enter username or email",
    password: "Password",
    passwordPlaceholder: "Enter password",
    login: "Login",
    submitted: "Signing in",
    forgot: "Forgot password?",
    support: "Contact support"
  }
};

let currentLanguage = localStorage.getItem("axc-language") || "zh";

function applyLoginLanguage(language) {
  currentLanguage = language;
  const dictionary = loginTranslations[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = dictionary[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", dictionary[element.dataset.i18nPlaceholder]);
  });
  languageToggle.textContent = language === "zh" ? "EN" : "中文";
  localStorage.setItem("axc-language", language);
}

applyLoginLanguage(currentLanguage);

languageToggle.addEventListener("click", () => {
  applyLoginLanguage(currentLanguage === "zh" ? "en" : "zh");
});

document.querySelector(".login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitButton.textContent = loginTranslations[currentLanguage].submitted;
  submitButton.disabled = true;
});
