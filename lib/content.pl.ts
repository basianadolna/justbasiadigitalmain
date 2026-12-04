// Polish copy for the pages whose English text is managed in Sanity.
// DRAFT: translated from the English site and waiting for Basia's review.
// Keep the shape identical to lib/content.ts so the same pages render both languages.
import type { SiteContent, LinkItem } from "./content";

export const plSite: Partial<SiteContent["site"]> & { nav: LinkItem[] } = {
  logoAriaLabel: "Just Basia Digital: strona główna",
  skipLinkText: "Przejdź do treści",
  menuButtonLabel: "Otwórz menu",
  nav: [
    { label: "Podejście", href: "/pl/approach/" },
    { label: "Usługi", href: "/pl/#services" },
    { label: "FAQ", href: "/pl/#faq" },
    { label: "Notatki", href: "/pl/#notes" },
  ],
  navCta: { label: "Porozmawiajmy", href: "/pl/#contact" },
  footerBrandLine: "Basia Barbara Nadolna · Growth marketerka · Brooklyn, Nowy Jork",
  footerPainterPrefix: "Maluję też obrazy:",
  footerNav: [
    { label: "Podejście", href: "/pl/approach/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/barbaranadolna" },
    { label: "Prywatność", href: "/pl/privacy/" },
  ],
  seo: {
    title: "Basia Barbara Nadolna | Growth marketing, paid media i automatyzacja | Brooklyn, Nowy Jork",
    description:
      "Basia Barbara Nadolna to growth marketerka z Brooklynu, specjalizująca się w paid media i automatyzacji: ponad 3 mln USD budżetu mediowego na 8 platformach reklamowych i autorski framework Connect the Dots.",
    ogTitle: "Basia Barbara Nadolna | Wzrost, który łączy kropki",
    ogDescription: "Paid media i automatyzacja na 8 platformach reklamowych. Ponad 3 mln USD zarządzanego budżetu mediowego. Autorka Connect the Dots.",
    ogImageAlt: "just basia digital. Wzrost, który łączy kropki. Basia Barbara Nadolna, growth marketerka.",
  },
  notFound: {
    seoTitle: "Nie znaleziono strony | Just Basia Digital",
    seoDescription: "Ta strona nie istnieje.",
    title: "Zgubiona kropka",
    bodyPre: "Tej strony nie ma. Wróć na",
    homeLinkLabel: "stronę główną",
    bodyMid: "albo przeczytaj o",
    frameworkLinkLabel: "frameworku Connect the Dots",
  },
};

export const plHome: SiteContent["home"] = {
  hero: {
    eyebrow: "Growth marketing · Paid media i automatyzacja",
    titlePre: "Wzrost, który",
    titleUnderline: "łączy",
    titlePost: "kropki",
    lede: "Cześć, jestem Basia Barbara Nadolna. Prowadzę kampanie paid media na ośmiu platformach i buduję automatyzacje, dzięki którym da się je skalować. Precyzja oparta na danych, podana z ciekawością i odważnym wyczuciem koloru.",
    ctas: [
      { label: "Pracujmy razem", href: "#services", style: "dark" },
      { label: "Rekrutujesz? Porozmawiajmy", href: "#contact", style: "light" },
    ],
    portraitAlt: "Ilustrowany portret Basi Barbary Nadolnej puszczającej oko, w czarnych okularach typu kocie oko i niebieskiej koszuli",
    stickerAValue: "$3M+",
    stickerALabel: "zarządzanego budżetu mediowego",
    stickerB: "8 platform reklamowych",
  },
  proof: [
    { value: "$3M+", text: "budżetu paid media zarządzanego bezpośrednio. Same media, nie całe budżety marketingowe." },
    { value: "8", text: "platform reklamowych prowadzonych samodzielnie, dla portfela marek konsumenckich i B2B." },
    { value: "5 w 5", text: "awansów w pięć lat, do stanowiska Sr. Strategist & Innovation Lead." },
    { value: "AI", text: "Prowadziłam ocenę platform AI dla zespołu i zbudowałam zautomatyzowane procesy, które z niej wynikły." },
  ],
  framework: {
    eyebrow: "Framework",
    title: "Connect the Dots",
    lede: "Większość problemów ze wzrostem to nie problemy z kanałem. To problemy z połączeniami. Tak łączę lejki, kanały, momenty i automatyzację w jeden system, który procentuje.",
    ctaLabel: "Poznaj całe podejście",
    ctaHref: "/pl/approach/",
  },
  dots: [
    { num: "1", title: "Lejki", text: "Zanim ruszy jakikolwiek budżet, mapuję, gdzie uwaga zamienia się w przychód. Każda kampania dostaje jedno jasne zadanie." },
    { num: "2", title: "Kanały", text: "Każda platforma ma jedną rolę. Jedne budują popyt, inne go przechwytują, a jeszcze inne spotykają ludzi w połowie pytania." },
    { num: "3", title: "Momenty", text: "Kreacje i timing buduję wokół prawdziwych momentów zakupowych: premier, sezonów, wydarzeń. Trafność wygrywa z zasięgiem." },
    { num: "4", title: "Automatyzacja", text: "AI przejmuje raportowanie, kontrolę jakości i logistykę testów, żeby czas ludzi szedł na ocenę i kreację." },
  ],
  servicesHead: {
    eyebrow: "Jak możemy współpracować",
    title: "Pomoc praktyka, nie prezentacja sprzedażowa",
  },
  services: [
    {
      title: "Audyt i strategia paid media",
      description: "Jasny obraz tego, gdzie budżet pracuje, gdzie przecieka i co testować dalej. Dostajesz plan z priorytetami, który możesz wdrożyć jeszcze w tym samym tygodniu.",
      tags: ["Marki DTC", "Zespoły B2B"],
      badge: "",
    },
    {
      title: "Paid media lead na część etatu",
      description: "Praktyczne prowadzenie kampanii w Meta, TikTok, YouTube, Pinterest, Google, Microsoft, StackAdapt i ChatGPT Ads, razem ze strategią, która je łączy.",
      tags: ["Stała współpraca miesięczna"],
      badge: "",
    },
    {
      title: "Wdrożenie AI i automatyzacji",
      description: "Raportowanie, alerty tempa wydatków, benchmarking kreacji i procesy researchu zbudowane na narzędziach AI, za które Twój zespół już płaci.",
      tags: ["Projektowo"],
      badge: "",
    },
    {
      title: "Warsztat: paid media z AI",
      description: "Warsztat na żywo dla marketerów, którzy chcą używać AI w prawdziwych kontach reklamowych.",
      tags: [],
      badge: "Lista otwarta",
      waitlistLabel: "Dołącz do listy oczekujących",
      waitlistSuffix: "na kolejny termin.",
      waitlistSubject: "Lista oczekujących na warsztat",
    },
  ],
  platformsTitle: "Platformy, które prowadzę samodzielnie",
  platforms: ["Meta", "TikTok", "YouTube", "Pinterest", "Google", "Microsoft", "StackAdapt", "ChatGPT Ads"],
  faqHead: {
    eyebrow: "Konkretne odpowiedzi",
    title: "FAQ",
    lede: "Śmiało, podważ każdą z nich.",
  },
  faqs: [
    {
      question: "Kim jest Basia Barbara Nadolna?",
      answer: "Basia Barbara Nadolna to growth marketerka z Brooklynu, specjalizująca się w paid media i automatyzacji. Zarządzała ponad 3 mln USD budżetu mediowego na ośmiu platformach reklamowych i prowadzi Just Basia Digital.",
    },
    {
      question: "Jakimi platformami reklamowymi zarządza?",
      answer: "Meta, TikTok, YouTube, Pinterest, Google, Microsoft, StackAdapt i ChatGPT Ads, dla marek konsumenckich i B2B.",
    },
    {
      question: "Czym jest framework Connect the Dots?",
      answer: "To czteroczęściowe podejście Basi do płatnego wzrostu: zmapuj lejek, daj każdemu kanałowi jedną rolę, buduj wokół momentów zakupowych i automatyzuj wszystko, co nie wymaga ludzkiej oceny.",
      linkLabel: "Przeczytaj cały framework",
      linkHref: "/pl/approach/",
    },
    {
      question: "Czy Basia jest dostępna do konsultingu albo pracy na pełny etat?",
      answer: "Jedno i drugie. Przyjmuje wybrane projekty konsultingowe w ramach Just Basia Digital i jest otwarta na seniorskie role w growth marketingu w Nowym Jorku lub zdalnie w USA.",
    },
  ],
  notes: {
    eyebrow: "Notatki z praktyki",
    titlePre: "Notatki growth marketerki,",
    titleEm: "doprawione ciekawością",
    lede: "Praktyczne spojrzenie na paid media, procesy z AI i to, co naprawdę działa. Bez hype'u, jeden wniosek na notatkę.",
    cardTitle: "Dostawaj notatki i terminy warsztatów",
    cardBody: "Wyślij maila z jednym zdaniem i jesteś na liście.",
    ctaLabel: "Dołącz do listy",
    ctaSubject: "Dodaj mnie do Notatek z praktyki",
    cardNote: "Bez reklam. Wypisać się możesz w każdej chwili.",
  },
  contact: {
    title: "Be curious. Be bold. Just B",
    body: "Szukasz kogoś do growthu albo potrzebujesz drugiej głowy do kont reklamowych? Napisz.",
    emailCtaStyle: "cream",
    linkedinLabel: "Połącz się na LinkedIn",
  },
};

export const plApproach: SiteContent["approach"] = {
  seo: {
    title: "Connect the Dots: czteroczęściowy framework płatnego wzrostu | Basia Barbara Nadolna",
    description:
      "Connect the Dots to czteroczęściowy framework płatnego wzrostu Basi Barbary Nadolnej: zmapuj lejek, daj każdemu kanałowi jedną rolę, buduj wokół momentów zakupowych i automatyzuj to, co nie wymaga ludzkiej oceny.",
    ogTitle: "Connect the Dots: czteroczęściowy framework płatnego wzrostu",
    ogDescription: "Lejki, kanały, momenty, automatyzacja. Pytania, które Basia Barbara Nadolna zadaje, zanim ruszy jakikolwiek budżet.",
  },
  hero: {
    eyebrow: "Podejście",
    titleLine1: "Connect",
    titleLine2Pre: "the",
    titleUnderline: "Dots",
    lede: "Najlepsze strategie wzrostu nie zaczynają się od kanału. Zaczynają się od pytania. Connect the Dots, czyli „połącz kropki”, to czteroczęściowy system, którym zamieniam rozproszone kampanie w jeden plan, który procentuje.",
    byline: "Autorka: Basia Barbara Nadolna",
    updatedLabel: "Aktualizacja",
    updatedDate: "2026-11-16",
    updatedDisplay: "16 listopada 2026",
  },
  stepsLabel: "Cztery kropki",
  steps: [
    {
      num: "1",
      title: "Lejki",
      body: "Zanim ruszy jakikolwiek budżet, mapuję, jak obca osoba staje się klientem: co widzi najpierw, co ją przekonuje, gdzie się zatrzymuje. Każda kampania ma potem jedno zadanie na tej drodze i jedną liczbę, która pokazuje, że je wykonuje.",
      asksTitle: "Pytania, które zadaję na początku",
      asksBody: "Skąd dziś naprawdę bierze się przychód? Co dzieje się po kliknięciu? Na którym etapie odpada najwięcej osób?",
    },
    {
      num: "2",
      title: "Kanały",
      body: "Nie chodzi o osiem platform. Chodzi o to, żeby każda miała jasną rolę. Jedne platformy budują popyt, inne go przechwytują, a nowsze, jak ChatGPT Ads, spotykają ludzi w połowie pytania. Budżet idzie za rolą, nie za przyzwyczajeniem.",
      asksTitle: "Pytania, które zadaję na początku",
      asksBody: "Jakie zadanie ma każdy kanał? Czy dwa kanały płacą za tego samego klienta? Gdzie kolejny dolar da najwięcej?",
    },
    {
      num: "3",
      title: "Momenty",
      body: "Ludzie kupują w momentach: premiera, sezon, zmiana ceny, głośna wiadomość. Planuję kreacje i timing wokół tych momentów, a pod spodem cały czas działają stałe testy, żeby konto uczyło się także pomiędzy nimi.",
      asksTitle: "Pytania, które zadaję na początku",
      asksBody: "Co wydarzy się w najbliższych 90 dniach? Na czym klientowi zależy właśnie teraz? Jakiej kreacji jeszcze nie próbowaliśmy?",
    },
    {
      num: "4",
      title: "Automatyzacja",
      body: "AI to członek zespołu, nie strategia. Używam go do pracy, która zjada marketerowi tydzień: raportowania, kontroli tempa wydatków, QA, benchmarkingu kreacji i researchu. To uwalnia czas ludzi na decyzje, które wymagają oceny.",
      asksTitle: "Pytania, które zadaję na początku",
      asksBody: "Co Twój zespół robi co tydzień ręcznie? Za które narzędzia AI już płacicie? Co zrobilibyście z pięcioma dodatkowymi godzinami?",
    },
  ],
  truths: {
    title: "Co jest prawdą na każdym koncie",
    items: [
      { title: "Najpierw dane", body: "Każda rekomendacja ma za sobą liczbę i test, który mógłby ją obalić." },
      { title: "Opowiedziane jak historia", body: "Raporty wyjaśniają, co się stało, dlaczego i co robić dalej, prostymi słowami, z których skorzysta cały zespół." },
      { title: "Zawsze jeden wniosek", body: "Żadne spotkanie nie kończy się bez kolejnego kroku. Notatki z praktyki, nie podręczniki." },
    ],
  },
  contact: {
    title: "Chcesz połączyć swoje kropki",
    body: "Napisz, gdzie jesteś i gdzie chcesz być.",
    emailSubject: "Connect the Dots",
  },
};

export const plPrivacy: SiteContent["privacy"] = {
  seo: { title: "Prywatność | Just Basia Digital", description: "Jak justbasiadigital.com obchodzi się z Twoimi danymi." },
  title: "Prywatność",
  updatedLabel: "Aktualizacja",
  updatedDate: "2026-11-16",
  updatedDisplay: "16 listopada 2026",
  blocks: [
    { heading: "", body: "Tę stronę prowadzi Just B Inc. dla Just Basia Digital. To prosta, statyczna strona internetowa." },
    {
      heading: "Co zbieramy",
      body: "Na tej stronie nie ma formularzy ani kont użytkowników. Do zarządzania tagami pomiarowymi i marketingowymi używamy Google Tag Manager. Tagi skonfigurowane w kontenerze mogą się zmieniać. Jeśli do nas napiszesz, otrzymamy Twój adres e-mail i to, co zdecydujesz się napisać. Używamy tego wyłącznie po to, żeby Ci odpowiedzieć albo wysyłać Notatki z praktyki lub informacje o warsztatach, o które prosisz.",
    },
    { heading: "Pliki cookie", body: "Tagi zarządzane przez Google Tag Manager mogą używać plików cookie, zależnie od konfiguracji. Strona jest hostowana na Vercel." },
    { heading: "Twoje wybory", body: "Aby wypisać się z dowolnej listy albo zapytać, jakie dane o Tobie przechowujemy, napisz na" },
  ],
};
