export interface Section {
  title: string;
  desc: string;
  path: string;
  icon: string;
}

export const sections: Section[] = [
  {
    title: "Какие налоги оплачивать",
    desc: "Лимиты, взносы и расчёт ИПН за 2026 и 2027 годы",
    path: "/taxes/",
    icon: "💸",
  },
  {
    title: "Как составить и отправить ЭСФ",
    desc: "Пошагово: электронный счёт-фактура на esf.gov.kz",
    path: "/esf/",
    icon: "📃",
  },
  {
    title: "Как заполнить форму 910",
    desc: "Доход за полугодие, календарь 910.00 и пример заполнения",
    path: "/form-910/",
    icon: "🧮",
  },
  {
    title: "FAQ по валютному контролю",
    desc: "Вопросы по валютному контролю для ИП",
    path: "/faq-currency/",
    icon: "👮",
  },
  {
    title: "FAQ и прочие вопросы",
    desc: "Форма 910, ОКЭД, форма 270, TIN, БИК, крипта",
    path: "/faq/",
    icon: "❓",
  },
  {
    title: "Ставка налога по регионам",
    desc: "Ставки подоходного налога по городам Казахстана",
    path: "/tax-rates/",
    icon: "📉",
  },
  {
    title: "Пример инвойса",
    desc: "Шаблон инвойса для выписывания компании",
    path: "/invoice/",
    icon: "📝",
  },
  {
    title: "Как получить УНК",
    desc: "Учетный номер контракта для валютного контроля",
    path: "/unk/",
    icon: "📑",
  },
  {
    title: "Банки для ИП",
    desc: "Что выбрать и как работать с банками",
    path: "/banks/",
    icon: "🏦",
  },
  {
    title: "Доходы с Upwork",
    desc: "Иннструкции по легализации поступлений с Upwork",
    path: "/upwork/",
    icon: "🧾",
  },
  {
    title: "Доходы с Apple AppStore",
    desc: "Инвойсы, валютный контроль и контракт с Apple",
    path: "/apple-appstore/",
    icon: "🍎",
  },
  {
    title: "ИП в Грузии",
    desc: "Сравнение с Грузией (TLDR: не советуем)",
    path: "/georgia/",
    icon: "🚈",
  },
  {
    title: "Полезные материалы",
    desc: "Ссылки, сервисы и инструменты для ИП на упрощенке",
    path: "/useful-for-devs/",
    icon: "🔗",
  },
];
