export type PromotionLanguage = "sr" | "en" | "hu" | "ru";

export const promotionTranslations: Record<PromotionLanguage, {
  close: string;
  heading: string;
  description: string;
  minimumStay: string;
  festiveAmbience: string;
  welcomeDrink: string;
  primary: string;
  primarySubtitle: string;
  secondary: string;
  secondarySubtitle: string;
  celebrationCaption: string;
  mute: string;
  unmute: string;
  activateSound: string;
  dialogLabel: string;
  primaryImageAlt: string;
  secondaryImageAlt: string;
}> = {
  sr: {
    close: "Zatvorite promovisanu poruku",
    heading: "Vaš praznični odmor počinje na Paliću.",
    description: "Uživajte u prazničnom ambijentu, udobnom smeštaju i nezaboravnom dočeku Nove godine.",
    minimumStay: "Minimalni boravak: 2 noći",
    festiveAmbience: "Praznični ambijent za proslavu",
    welcomeDrink: "Piće dobrodošlice od domaćina",
    primary: "IZABERITE VAŠ APARTMAN",
    primarySubtitle: "Pogledajte smeštaj i dostupne termine",
    secondary: "KONTAKTIRAJTE NAS",
    secondarySubtitle: "Rado ćemo vam pomoći oko rezervacije.",
    celebrationCaption: "Prostor za proslavu",
    mute: "Isključite muziku",
    unmute: "Uključite muziku",
    activateSound: "Aktivirajte zvuk",
    dialogLabel: "Nova godina - promocija Vila Boska",
    primaryImageAlt: "Vila Boska u zimskom prazničnom ambijentu",
    secondaryImageAlt: "Prostor za proslavu u Vila Boska",
  },
  en: {
    close: "Close promotional message",
    heading: "Your holiday retreat begins in Palić.",
    description: "Enjoy a festive atmosphere, comfortable accommodation and an unforgettable New Year's celebration.",
    minimumStay: "Minimum stay: 2 nights",
    festiveAmbience: "Festive atmosphere for celebration",
    welcomeDrink: "Welcome drink from the hosts",
    primary: "CHOOSE YOUR APARTMENT",
    primarySubtitle: "View accommodation and available dates",
    secondary: "CONTACT US",
    secondarySubtitle: "We will be happy to help with your reservation.",
    celebrationCaption: "Celebration space",
    mute: "Mute music",
    unmute: "Unmute music",
    activateSound: "Activate sound",
    dialogLabel: "New Year promotion - Vila Boska",
    primaryImageAlt: "Vila Boska in a winter holiday atmosphere",
    secondaryImageAlt: "Celebration space at Vila Boska",
  },
  hu: {
    close: "Promóciós üzenet bezárása",
    heading: "Az ünnepi pihenés Palicson kezdődik.",
    description: "Fedezze fel az ünnepi hangulatot, a kényelmes szállást és az emlékezetes újévi ünneplést.",
    minimumStay: "Minimális tartózkodás: 2 éjszaka",
    festiveAmbience: "Ünnepi hangulat a megünnepléshez",
    welcomeDrink: "A házigazdák üdvözlőitala",
    primary: "VÁLASSZA KI APARTMANJÁT",
    primarySubtitle: "Tekintse meg a szállást és az elérhető időpontokat",
    secondary: "LÉPJEN VELÜNK KAPCSOLATBA",
    secondarySubtitle: "Örömmel segítünk a foglalásban.",
    celebrationCaption: "Ünneplő tér",
    mute: "Zene némítása",
    unmute: "Zene visszakapcsolása",
    activateSound: "Hang aktiválása",
    dialogLabel: "Újévi ajánlat - Vila Boska",
    primaryImageAlt: "A Vila Boska téli ünnepi hangulatban",
    secondaryImageAlt: "Ünneplő tér a Vila Boskában",
  },
  ru: {
    close: "Закрыть рекламное сообщение",
    heading: "Ваш праздничный отдых начинается в Паличе.",
    description: "Наслаждайтесь праздничной атмосферой, комфортным размещением и незабываемой встречей Нового года.",
    minimumStay: "Минимальное проживание: 2 ночи",
    festiveAmbience: "Праздничная атмосфера для торжества",
    welcomeDrink: "Приветственный напиток от хозяев",
    primary: "ВЫБЕРИТЕ АПАРТАМЕНТ",
    primarySubtitle: "Посмотрите размещение и доступные даты",
    secondary: "СВЯЖИТЕСЬ С НАМИ",
    secondarySubtitle: "Мы с радостью помогуем с бронированием.",
    celebrationCaption: "Пространство для праздника",
    mute: "Выключить музыку",
    unmute: "Включить музыку",
    activateSound: "Активировать звук",
    dialogLabel: "Новогодняя акция - Vila Boska",
    primaryImageAlt: "Vila Boska в зимней праздничной атмосфере",
    secondaryImageAlt: "Пространство для праздника в Vila Boska",
  },
};

export function detectPromotionLanguage(): PromotionLanguage {
  if (typeof navigator === "undefined") return "sr";
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const candidate of candidates) {
    const prefix = candidate.toLowerCase().split("-")[0];
    if (prefix === "sr" || prefix === "en" || prefix === "hu" || prefix === "ru") {
      return prefix;
    }
  }
  return "sr";
}
