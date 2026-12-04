// Copy for the pages that live in code (not in Sanity): the Resources menu and
// page, the Headshot Color Finder, the two app pages and the journaling page.
// The Polish text is a DRAFT waiting for Basia's review.
import type { Locale } from "./index";

type Card = { title: string; body: string };
type Faq = { q: string; a: string };

type AppCopy = {
  title: string;
  description: string;
  eyebrow: string;
  lede: string;
  chips: string[];
  notifyLabel: string;
  notifyNote: string;
  notifySubject: string;
  notifyBody: string;
  pointsLabel: string;
  points: Card[];
};

export type PagesCopy = {
  header: { closeMenu: string; primaryNav: string; language: string };
  menu: { discover: string; connect: string; getStarted: string; fieldNotes: string; bookCall: string; approach: string; faq: string; allResources: string };
  resources: { title: string; description: string; eyebrow: string; h1: string; lede: string };
  items: Record<"headshot-color" | "looking-away" | "coloring" | "journaling" | "puzzling", { blurb: string; body: string; tags: string[]; cta: string }>;
  colors: {
    title: string;
    description: string;
    eyebrow: string;
    h1Pre: string;
    h1Underline: string;
    lede: string;
    chips: string[];
    ctaStart: string;
    ctaHow: string;
    portraitAlt: string;
    stickerValue: string;
    stickerLabel: string;
    stickerB: string;
    toolEyebrow: string;
    toolTitle: string;
    toolLede: string;
    howTitle: string;
    truths: Card[];
    faqEyebrow: string;
    faqTitle: string;
    faqLede: string;
    faqs: Faq[];
    contactTitle: string;
    contactBody: string;
    contactCta: string;
    contactLinkedin: string;
  };
  lookingAway: AppCopy;
  coloring: AppCopy;
  journaling: {
    title: string;
    description: string;
    eyebrow: string;
    lede: string;
    chips: string[];
    ctaLuma: string;
    ctaInstagram: string;
    note: string;
    howTitle: string;
    steps: Card[];
    faqEyebrow: string;
    faqTitle: string;
    faqLede: string;
    faqs: Faq[];
  };
};

const en: PagesCopy = {
  header: { closeMenu: "Close menu", primaryNav: "Primary", language: "Language" },
  menu: { discover: "Discover", connect: "Connect", getStarted: "Get started", fieldNotes: "Field Notes", bookCall: "Book a call", approach: "Approach", faq: "FAQ", allResources: "All resources" },
  resources: {
    title: "Resources | Just Basia Digital",
    description: "Free tools, a desktop app in beta, live journaling events and art puzzles from Basia Barbara Nadolna and Just B.",
    eyebrow: "Resources",
    h1: "Things to use, join and play with",
    lede: "Everything I make outside of client work lives here. Use it, break it, and tell me what would make it better.",
  },
  items: {
    "headshot-color": {
      blurb: "Free tool, about 60 seconds",
      body: "Add a photo, tap your skin, hair and eyes, and pick what the photo should say. You get the exact colors to wear, with hex codes. Your photo never leaves your device.",
      tags: ["Free tool", "About 60 seconds", "No account"],
      cta: "Find my colors",
    },
    "looking-away": {
      blurb: "Butterfly eye-break app for desktop, open beta",
      body: "A butterfly visits your screen every 20 minutes to remind you to look far away and rest your eyes. It runs quietly in the background while you work.",
      tags: ["Desktop app", "Open beta"],
      cta: "See the app",
    },
    coloring: {
      blurb: "Coloring app made from my paintings, coming soon",
      body: "Color my paintings as I make them. Tap to fill by number, or go free and pick your own colors.",
      tags: ["Phone app", "Coming soon"],
      cta: "See the app",
    },
    journaling: {
      blurb: "Live writing events in NYC, Warsaw and Charleston",
      body: "A free, recurring space to write, reflect and think out loud together. Live events in New York, Warsaw and Charleston.",
      tags: ["Live events", "Community"],
      cta: "See the events",
    },
    puzzling: {
      blurb: "Limited-edition art puzzles",
      body: "Puzzles made from hand-drawn art. Edition 01 is Mystic Devotion, 500 pieces.",
      tags: ["Art puzzles", "Limited edition"],
      cta: "See the puzzle",
    },
  },
  colors: {
    title: "Headshot Color Finder | Just Basia Digital",
    description: "Free tool: add a photo, tap three spots, and get the exact colors to wear in your headshot for the message you want to send. Your photo never leaves your device.",
    eyebrow: "Free tool · Headshot Color Finder",
    h1Pre: "Your headshot is your",
    h1Underline: "first ad",
    lede: "People read your photo before they read your headline. Add a photo, tap three spots, tell me what you want to communicate, and get the exact colors to wear so you look like yourself on your best day.",
    chips: ["About 60 seconds", "Photo stays on your device", "No account"],
    ctaStart: "Find my colors",
    ctaHow: "How it works",
    portraitAlt: "Illustrated portrait of Basia Barbara Nadolna winking, in black cat-eye glasses and a blue shirt",
    stickerValue: "3 taps",
    stickerLabel: "skin, hair, eyes",
    stickerB: "0 photos uploaded",
    toolEyebrow: "The tool",
    toolTitle: "Find your headshot colors",
    toolLede: "Use a photo in soft daylight, no filter, face clearly visible. A selfie by a window beats a studio shot with heavy editing.",
    howTitle: "Why a paid media person cares about your shirt",
    truths: [
      { title: "The photo is the creative", body: "In paid media, creative does most of the heavy lifting. Your headshot is the creative that runs next to every comment, DM and application you send." },
      { title: "Fit first, message second", body: "The tool reads your undertone, depth and contrast to find colors that flatter you. Then it picks from those for the message you chose." },
      { title: "A starting point, not a verdict", body: "Lighting changes everything a camera sees. Treat this like a first test, then check the colors against your face in a mirror by a window." },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Fair questions",
    faqLede: "Feel free to challenge me on any of this.",
    faqs: [
      { q: "Where does my photo go?", a: "Nowhere. The page reads the pixels you tap inside your own browser. The photo is never uploaded, stored or sent to me or anyone else. Close the tab and it is gone." },
      { q: "How does it work?", a: "It samples the color of your skin, hair and eyes, measures how warm or cool, light or deep, and soft or high contrast you are, and matches that to one of twelve color families used in seasonal color analysis." },
      { q: "How accurate is it?", a: "Good enough to narrow the rack, not a replacement for an in-person draping. Yellow indoor light, filters and heavy makeup will skew it. If the result feels off, try a daylight photo and compare." },
      { q: "Does color really change how I come across?", a: "Color associations are tendencies, not laws, and they vary by culture and industry. Blue tends to read as steady and saturated color tends to get noticed. Fit matters more: a color that suits you makes you look rested and present." },
    ],
    contactTitle: "Got the photo sorted",
    contactBody: "The same thinking applies to your ads: one clear message, creative that fits, and a test instead of a guess. That is what I do at Just Basia Digital.",
    contactCta: "See how I work",
    contactLinkedin: "Follow on LinkedIn",
  },
  lookingAway: {
    title: "just b looking away | Just Basia Digital",
    description: "A desktop app in open beta: a butterfly visits your screen every 20 minutes to remind you to look far away and rest your eyes.",
    eyebrow: "Desktop app · Open beta",
    lede: "A butterfly visits your screen every 20 minutes to remind you to look far away and rest your eyes. Then it leaves you alone.",
    chips: ["Desktop", "Open beta", "Runs in the background"],
    notifyLabel: "Notify me",
    notifyNote: "This opens an email to me, already labelled for the butterfly app. Add your name, send it, and you are on the beta list.",
    notifySubject: "Notify me: just b looking away (butterfly app beta)",
    notifyBody: "Please add me to the just b looking away beta list.\n\nName:\nComputer (Mac or Windows):",
    pointsLabel: "What it does",
    points: [
      { title: "Every 20 minutes", body: "A small visitor crosses your screen as the cue to look up and focus on something far away." },
      { title: "Quiet by design", body: "It runs in the background while you work. No dashboard to check and nothing to set up each day." },
      { title: "Still in beta", body: "It is early. Tell me what works, what annoys you, and which animal should visit next." },
    ],
  },
  coloring: {
    title: "just b coloring | Just Basia Digital",
    description: "A coloring app made from Basia Barbara Nadolna's own paintings. Tap to fill by number or color freely. Coming soon.",
    eyebrow: "Phone app · Coming soon",
    lede: "A coloring app made from my own paintings. Color them as I make them, by number or completely your own way.",
    chips: ["iPhone and Android", "Coming soon"],
    notifyLabel: "Sign up for the beta",
    notifyNote: "This opens an email to me, already labelled for the coloring app. Add your name, send it, and you are on the beta list.",
    notifySubject: "Beta signup: just b coloring",
    notifyBody: "Please add me to the just b coloring beta list.\n\nName:\nPhone (iPhone or Android):",
    pointsLabel: "What it does",
    points: [
      { title: "My paintings, your colors", body: "Every page starts as one of my paintings. Some come half finished, so you pick up where I left off." },
      { title: "Two ways to color", body: "Tap to fill by number when you want calm, or switch to free coloring and choose every color yourself." },
      { title: "Built-in breaks", body: "Gentle reminders to look away from the screen and to take a slow breath." },
    ],
  },
  journaling: {
    title: "just b journaling | Just Basia Digital",
    description: "Just B Journaling is a free, recurring space to write, reflect and think out loud together, with live events in New York, Warsaw and Charleston.",
    eyebrow: "Live events · Community",
    lede: "A free, recurring space for people who want to write, reflect and think out loud together. I don't run workshops and I don't teach. I open the door and hold it open for anyone who wants to sit down and write.",
    chips: ["New York", "Warsaw", "Charleston"],
    ctaLuma: "See events on Luma",
    ctaInstagram: "Follow @justbjournaling",
    note: "Registration happens on Luma, which sends the calendar invite and reminders.",
    howTitle: "What an evening looks like",
    steps: [
      { title: "Arrive and breathe", body: "A welcome and a moment to settle in before anything else." },
      { title: "Write", body: "In silence, at your own pace. No rules and no right way to do it." },
      { title: "Silence or conversation", body: "Stay quiet or share. Your choice, every time." },
    ],
    faqEyebrow: "Good to know",
    faqTitle: "Before you come",
    faqLede: "This is your time.",
    faqs: [
      { q: "What do I bring?", a: "A journal and a pen. I usually have a few extras, but yours is better." },
      { q: "Where does it happen?", a: "Live events have been held in New York, Warsaw and Charleston. Each event page on Luma has the date, time and address." },
      { q: "How do I hear about the next one?", a: "Every event is posted on Luma first. Follow @justbjournaling on Instagram for updates in between." },
    ],
  },
};

const pl: PagesCopy = {
  header: { closeMenu: "Zamknij menu", primaryNav: "Główna nawigacja", language: "Język" },
  menu: { discover: "Odkryj", connect: "Bądź w kontakcie", getStarted: "Zacznij", fieldNotes: "Notatki z praktyki", bookCall: "Umów rozmowę", approach: "Podejście", faq: "FAQ", allResources: "Wszystkie zasoby" },
  resources: {
    title: "Zasoby | Just Basia Digital",
    description: "Darmowe narzędzia, aplikacja desktopowa w becie, spotkania z journalingiem na żywo i puzzle artystyczne od Basi Barbary Nadolnej i Just B.",
    eyebrow: "Zasoby",
    h1: "Do używania, dołączania i zabawy",
    lede: "Tu mieszka wszystko, co tworzę poza pracą z klientami. Korzystaj, psuj i daj znać, co mogłoby działać lepiej.",
  },
  items: {
    "headshot-color": {
      blurb: "Darmowe narzędzie, około 60 sekund",
      body: "Dodaj zdjęcie, wskaż skórę, włosy i oczy, a potem wybierz, co zdjęcie ma mówić. Dostajesz dokładne kolory do założenia, z kodami hex. Twoje zdjęcie nie opuszcza Twojego urządzenia.",
      tags: ["Darmowe narzędzie", "Około 60 sekund", "Bez konta"],
      cta: "Znajdź moje kolory",
    },
    "looking-away": {
      blurb: "Aplikacja z motylem na przerwy dla oczu, otwarta beta",
      body: "Co 20 minut motyl odwiedza Twój ekran i przypomina, żeby spojrzeć w dal i dać oczom odpocząć. Działa cicho w tle, kiedy pracujesz.",
      tags: ["Aplikacja desktopowa", "Otwarta beta"],
      cta: "Zobacz aplikację",
    },
    coloring: {
      blurb: "Kolorowanka z moich obrazów, wkrótce",
      body: "Koloruj moje obrazy, kiedy powstają. Wypełniaj według numerów albo wybieraj kolory po swojemu.",
      tags: ["Aplikacja na telefon", "Wkrótce"],
      cta: "Zobacz aplikację",
    },
    journaling: {
      blurb: "Spotkania na żywo w Nowym Jorku, Warszawie i Charleston",
      body: "Darmowa, cykliczna przestrzeń do pisania, refleksji i głośnego myślenia razem. Spotkania na żywo w Nowym Jorku, Warszawie i Charleston.",
      tags: ["Spotkania na żywo", "Społeczność"],
      cta: "Zobacz spotkania",
    },
    puzzling: {
      blurb: "Limitowane puzzle artystyczne",
      body: "Puzzle z ręcznie rysowanej sztuki. Edycja 01 to Mystic Devotion, 500 elementów.",
      tags: ["Puzzle artystyczne", "Edycja limitowana"],
      cta: "Zobacz puzzle",
    },
  },
  colors: {
    title: "Kolory do zdjęcia profilowego | Just Basia Digital",
    description: "Darmowe narzędzie: dodaj zdjęcie, wskaż trzy miejsca i poznaj dokładne kolory, które warto założyć do zdjęcia profilowego, żeby przekazać to, co chcesz. Zdjęcie nie opuszcza Twojego urządzenia.",
    eyebrow: "Darmowe narzędzie · Kolory do zdjęcia profilowego",
    h1Pre: "Twoje zdjęcie profilowe to Twoja",
    h1Underline: "pierwsza reklama",
    lede: "Ludzie czytają Twoje zdjęcie, zanim przeczytają nagłówek. Dodaj zdjęcie, wskaż trzy miejsca, powiedz, co chcesz przekazać, i poznaj dokładne kolory, w których wyglądasz jak Ty w swój najlepszy dzień.",
    chips: ["Około 60 sekund", "Zdjęcie zostaje na Twoim urządzeniu", "Bez konta"],
    ctaStart: "Znajdź moje kolory",
    ctaHow: "Jak to działa",
    portraitAlt: "Ilustrowany portret Basi Barbary Nadolnej puszczającej oko, w czarnych okularach typu kocie oko i niebieskiej koszuli",
    stickerValue: "3 kliknięcia",
    stickerLabel: "skóra, włosy, oczy",
    stickerB: "0 przesłanych zdjęć",
    toolEyebrow: "Narzędzie",
    toolTitle: "Znajdź kolory do swojego zdjęcia",
    toolLede: "Użyj zdjęcia w miękkim świetle dziennym, bez filtra, z dobrze widoczną twarzą. Selfie przy oknie jest lepsze niż mocno wyretuszowane zdjęcie ze studia.",
    howTitle: "Dlaczego osobę od paid media obchodzi Twoja koszula",
    truths: [
      { title: "Zdjęcie to kreacja", body: "W paid media to kreacja robi większość roboty. Twoje zdjęcie profilowe to kreacja, która wyświetla się przy każdym komentarzu, wiadomości i aplikacji, którą wysyłasz." },
      { title: "Najpierw dopasowanie, potem przekaz", body: "Narzędzie odczytuje Twoją tonację, głębię i kontrast, żeby znaleźć kolory, w których Ci dobrze. Potem wybiera z nich te, które pasują do Twojego przekazu." },
      { title: "Punkt wyjścia, nie wyrok", body: "Światło zmienia wszystko, co widzi aparat. Potraktuj to jak pierwszy test, a potem sprawdź kolory przy twarzy, w lustrze, przy oknie." },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Uczciwe pytania",
    faqLede: "Śmiało, podważ każdą z odpowiedzi.",
    faqs: [
      { q: "Dokąd trafia moje zdjęcie?", a: "Nigdzie. Strona odczytuje wskazane przez Ciebie piksele w Twojej własnej przeglądarce. Zdjęcie nie jest nigdzie przesyłane, zapisywane ani wysyłane do mnie czy kogokolwiek innego. Zamykasz kartę i znika." },
      { q: "Jak to działa?", a: "Narzędzie pobiera kolor Twojej skóry, włosów i oczu, mierzy, czy Twoja uroda jest ciepła czy chłodna, jasna czy głęboka, stonowana czy kontrastowa, i dopasowuje ją do jednego z dwunastu typów kolorystycznych znanych z analizy sezonowej." },
      { q: "Na ile to dokładne?", a: "Na tyle, żeby zawęzić wybór w szafie, ale nie zastąpi analizy na żywo z chustami. Żółte światło w pomieszczeniu, filtry i mocny makijaż zafałszują wynik. Jeśli coś się nie zgadza, spróbuj ze zdjęciem w świetle dziennym i porównaj." },
      { q: "Czy kolor naprawdę zmienia to, jak mnie odbierają?", a: "Skojarzenia z kolorami to tendencje, nie prawa, i różnią się między kulturami i branżami. Niebieski zwykle kojarzy się ze spokojem i stabilnością, a nasycone kolory przyciągają uwagę. Ważniejsze jest dopasowanie: w kolorze, który Ci służy, wyglądasz na wypoczętą i obecną osobę." },
    ],
    contactTitle: "Zdjęcie ogarnięte",
    contactBody: "To samo myślenie działa w reklamach: jeden jasny przekaz, kreacja, która pasuje, i test zamiast zgadywania. Tym zajmuję się w Just Basia Digital.",
    contactCta: "Zobacz, jak pracuję",
    contactLinkedin: "Obserwuj na LinkedIn",
  },
  lookingAway: {
    title: "just b looking away | Just Basia Digital",
    description: "Aplikacja desktopowa w otwartej becie: co 20 minut motyl odwiedza Twój ekran i przypomina, żeby spojrzeć w dal i dać oczom odpocząć.",
    eyebrow: "Aplikacja desktopowa · Otwarta beta",
    lede: "Co 20 minut motyl odwiedza Twój ekran i przypomina, żeby spojrzeć w dal i dać oczom odpocząć. Potem zostawia Cię w spokoju.",
    chips: ["Desktop", "Otwarta beta", "Działa w tle"],
    notifyLabel: "Powiadom mnie",
    notifyNote: "To otworzy maila do mnie, już oznaczonego jako aplikacja z motylem. Dopisz imię, wyślij i jesteś na liście beta.",
    notifySubject: "Notify me: just b looking away (butterfly app beta) [PL]",
    notifyBody: "Proszę o dodanie mnie do listy beta just b looking away.\n\nImię:\nKomputer (Mac czy Windows):",
    pointsLabel: "Co robi",
    points: [
      { title: "Co 20 minut", body: "Mały gość przelatuje przez ekran. To znak, żeby podnieść wzrok i skupić go na czymś daleko." },
      { title: "Cicha z założenia", body: "Działa w tle, kiedy pracujesz. Żadnego panelu do sprawdzania i nic do ustawiania każdego dnia." },
      { title: "Wciąż w becie", body: "To wczesna wersja. Powiedz mi, co działa, co irytuje i jakie zwierzę ma wpaść następne." },
    ],
  },
  coloring: {
    title: "just b coloring | Just Basia Digital",
    description: "Kolorowanka zrobiona z obrazów Basi Barbary Nadolnej. Wypełniaj według numerów albo koloruj dowolnie. Wkrótce.",
    eyebrow: "Aplikacja na telefon · Wkrótce",
    lede: "Kolorowanka zrobiona z moich własnych obrazów. Koloruj je, kiedy powstają, według numerów albo zupełnie po swojemu.",
    chips: ["iPhone i Android", "Wkrótce"],
    notifyLabel: "Zapisz się do bety",
    notifyNote: "To otworzy maila do mnie, już oznaczonego jako aplikacja do kolorowania. Dopisz imię, wyślij i jesteś na liście beta.",
    notifySubject: "Beta signup: just b coloring [PL]",
    notifyBody: "Proszę o dodanie mnie do listy beta just b coloring.\n\nImię:\nTelefon (iPhone czy Android):",
    pointsLabel: "Co robi",
    points: [
      { title: "Moje obrazy, Twoje kolory", body: "Każda strona zaczyna się od jednego z moich obrazów. Niektóre są gotowe w połowie, więc kończysz tam, gdzie ja przerwałam." },
      { title: "Dwa sposoby kolorowania", body: "Wypełniaj według numerów, kiedy chcesz spokoju, albo przełącz się na swobodne kolorowanie i wybieraj każdy kolor samodzielnie." },
      { title: "Wbudowane przerwy", body: "Delikatne przypomnienia, żeby oderwać wzrok od ekranu i wziąć spokojny oddech." },
    ],
  },
  journaling: {
    title: "just b journaling | Just Basia Digital",
    description: "Just B Journaling to darmowa, cykliczna przestrzeń do pisania, refleksji i głośnego myślenia razem, ze spotkaniami na żywo w Nowym Jorku, Warszawie i Charleston.",
    eyebrow: "Spotkania na żywo · Społeczność",
    lede: "Darmowa, cykliczna przestrzeń dla osób, które chcą pisać, zatrzymać się i pomyśleć na głos razem. Nie prowadzę warsztatów i nie uczę. Otwieram drzwi i trzymam je otwarte dla każdego, kto chce usiąść i pisać.",
    chips: ["Nowy Jork", "Warszawa", "Charleston"],
    ctaLuma: "Zobacz spotkania na Luma",
    ctaInstagram: "Obserwuj @justbjournaling",
    note: "Zapisy odbywają się na Luma, która wysyła zaproszenie do kalendarza i przypomnienia.",
    howTitle: "Jak wygląda wieczór",
    steps: [
      { title: "Przyjdź i odetchnij", body: "Powitanie i chwila na złapanie oddechu, zanim zaczniemy cokolwiek innego." },
      { title: "Pisz", body: "W ciszy, we własnym tempie. Bez zasad i bez jedynego słusznego sposobu." },
      { title: "Cisza albo rozmowa", body: "Możesz milczeć albo się podzielić. Twój wybór, za każdym razem." },
    ],
    faqEyebrow: "Dobrze wiedzieć",
    faqTitle: "Zanim przyjdziesz",
    faqLede: "To jest Twój czas.",
    faqs: [
      { q: "Co zabrać?", a: "Dziennik i długopis. Zwykle mam kilka zapasowych, ale Twój będzie lepszy." },
      { q: "Gdzie to się odbywa?", a: "Spotkania na żywo odbywały się w Nowym Jorku, Warszawie i Charleston. Każde wydarzenie na Luma ma datę, godzinę i adres." },
      { q: "Skąd będę wiedzieć o kolejnym?", a: "Każde spotkanie pojawia się najpierw na Luma. Po aktualizacje zajrzyj na Instagram @justbjournaling." },
    ],
  },
};

const all: Record<Locale, PagesCopy> = { en, pl };
export const pagesCopy = (locale: Locale): PagesCopy => all[locale];
