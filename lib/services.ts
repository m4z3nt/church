export type ServiceKey =
  | "svichka"
  | "zapyska"
  | "sorokoust"
  | "akafist"
  | "psaltyr"
  | "panahyda"
  | "afon";

export type ServiceDef = {
  key: ServiceKey;
  slug: string;
  title: string;
  short: string;
  description: string;
  basePrice: number; // UAH (for display); Stripe will charge in test mode
  durationDays?: number;
  requiresMonastery: boolean;
};

export const SERVICES: Record<ServiceKey, ServiceDef> = {
  svichka: {
    key: "svichka",
    slug: "svichka",
    title: "Поставити свічку",
    short: "Свічка перед іконою з молитвою про ваші наміри",
    description:
      "Ми поставимо свічку перед обраною вами іконою. Кожне ім'я буде згадане в молитві.",
    basePrice: 80,
    requiresMonastery: true,
  },
  zapyska: {
    key: "zapyska",
    slug: "zapyska",
    title: "Записка за здоров'я / упокій",
    short: "Імена для богослужбової поминальної записки",
    description: "До 10 імен у записці. Згадування на найближчій Літургії.",
    basePrice: 120,
    requiresMonastery: true,
  },
  sorokoust: {
    key: "sorokoust",
    slug: "sorokoust",
    title: "Сорокоуст",
    short: "Поминання впродовж 40 днів",
    description: "Молитовне поминання на 40 Літургіях поспіль.",
    basePrice: 800,
    durationDays: 40,
    requiresMonastery: true,
  },
  akafist: {
    key: "akafist",
    slug: "akafist",
    title: "Акафіст",
    short: "Замовлення читання акафісту",
    description: "Читання акафісту обраному святому з вашими іменами.",
    basePrice: 250,
    requiresMonastery: true,
  },
  psaltyr: {
    key: "psaltyr",
    slug: "psaltyr",
    title: "Неусипна Псалтир",
    short: "Цілодобове читання Псалтиря",
    description: "Безперервне читання Псалтиря з поминанням ваших імен.",
    basePrice: 500,
    durationDays: 40,
    requiresMonastery: true,
  },
  panahyda: {
    key: "panahyda",
    slug: "panahyda",
    title: "Панахида",
    short: "Поминальне богослужіння",
    description: "Замовлення панахиди в обраному храмі чи монастирі.",
    basePrice: 200,
    requiresMonastery: true,
  },
  afon: {
    key: "afon",
    slug: "afon",
    title: "Треби на Афоні",
    short: "Молитва ченцями на Святій Горі",
    description:
      "Пакет: свічка + поминальна записка + молитва ченцями впродовж 40 днів.",
    basePrice: 1500,
    durationDays: 40,
    requiresMonastery: true,
  },
};

export const SERVICE_LIST: ServiceDef[] = Object.values(SERVICES);
