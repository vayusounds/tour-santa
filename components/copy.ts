// Locale strings for the client components shared by /ru and /ua.
//
// The page bodies keep their copy inline (app/(ru)/ru/page.tsx and
// app/(ua)/ua/page.tsx are plain, readable pages); only the text baked into
// client components — nav labels, form placeholders, form status messages —
// lives here, so the two locales share one implementation of that logic.

export type Locale = "ru" | "ua";

// Section anchors are locale-independent: both pages use the same section ids.
export const NAV_HREFS = [
  "#course",
  "#master",
  "#program",
  "#stay",
  "#price",
] as const;

type NavHref = (typeof NAV_HREFS)[number];

type Copy = {
  nav: {
    labels: Record<NavHref, string>;
    cta: string;
  };
  form: {
    namePlaceholder: string;
    hint: string;
    contactPlaceholder: string;
    instagramPlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    noName: string;
    noContact: string;
    badEmail: string;
    sending: string;
    sent: string;
    failed: string;
  };
  modal: {
    close: string;
    eyebrow: string;
    heading: string;
    prefilledMessage: string;
  };
};

export const COPY: Record<Locale, Copy> = {
  ru: {
    nav: {
      labels: {
        "#course": "О курсе",
        "#master": "Мастер",
        "#program": "Программа",
        "#stay": "Проживание",
        "#price": "Стоимость",
      },
      cta: "Хочу в Непал",
    },
    form: {
      namePlaceholder: "Как вас зовут",
      hint: "Оставьте хотя бы один способ связи",
      contactPlaceholder: "TG или телефон",
      instagramPlaceholder: "Instagram",
      emailPlaceholder: "E-mail",
      messagePlaceholder: "Вопрос или комментарий (необязательно)",
      submit: "Отправить заявку",
      noName: "Укажите, как вас зовут.",
      noContact:
        "Оставьте хотя бы один способ связи: Telegram/телефон, Instagram или email.",
      badEmail: "Проверьте email — похоже, там опечатка.",
      sending: "Отправляем…",
      sent: "Готово! Мы получили заявку и скоро напишем вам.",
      failed: "Не получилось отправить. Напишите нам напрямую в Telegram.",
    },
    modal: {
      close: "Закрыть",
      eyebrow: "Хочу в Непал!",
      heading: "Оставьте заявку — напишем вам сами",
      prefilledMessage: "Хочу в Непал!",
    },
  },
  ua: {
    nav: {
      labels: {
        "#course": "Про курс",
        "#master": "Майстер",
        "#program": "Програма",
        "#stay": "Проживання",
        "#price": "Вартість",
      },
      cta: "Хочу в Непал",
    },
    form: {
      namePlaceholder: "Як вас звати",
      hint: "Залиште хоча б один спосіб зв'язку",
      contactPlaceholder: "TG або телефон",
      instagramPlaceholder: "Instagram",
      emailPlaceholder: "E-mail",
      messagePlaceholder: "Питання або коментар (необов'язково)",
      submit: "Надіслати заявку",
      noName: "Вкажіть, як вас звати.",
      noContact:
        "Залиште хоча б один спосіб зв'язку: Telegram/телефон, Instagram або email.",
      badEmail: "Перевірте email — схоже, там помилка.",
      sending: "Надсилаємо…",
      sent: "Готово! Ми отримали заявку і скоро напишемо вам.",
      failed: "Не вдалося надіслати. Напишіть нам напряму в Telegram.",
    },
    modal: {
      close: "Закрити",
      eyebrow: "Хочу в Непал!",
      heading: "Залиште заявку — напишемо вам самі",
      prefilledMessage: "Хочу в Непал!",
    },
  },
};
