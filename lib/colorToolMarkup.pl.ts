import { colorToolMarkup } from "./colorToolMarkup";

// Polish version of the static tool markup. DRAFT translation, waiting for Basia's review.
// Each pair must match the English markup exactly: the build fails if one stops matching.
const pairs: [string, string][] = [
  ["</span>Add a photo</h3>", "</span>Dodaj zdjęcie</h3>"],
  [">Choose a photo</label>", ">Wybierz zdjęcie</label>"],
  ["or drop one here. It is read in your browser and never uploaded.", "albo upuść je tutaj. Zdjęcie jest odczytywane w Twojej przeglądarce i nigdzie nie jest przesyłane."],
  ["</span>Tap three spots</h3>", "</span>Wskaż trzy miejsca</h3>"],
  ["Your photo. Tap your skin, then your hair, then your eye color.", "Twoje zdjęcie. Kliknij skórę, potem włosy, potem kolor oczu."],
  [">Redo taps</button>", ">Wskaż ponownie</button>"],
  [">Change photo</button>", ">Zmień zdjęcie</button>"],
  ["</span>What should the photo say?</h3>", "</span>Co ma mówić to zdjęcie?</h3>"],
  ["<b>Trust</b><em>Steady, credible, safe pair of hands</em>", "<b>Zaufanie</b><em>Spokój, wiarygodność, pewne ręce</em>"],
  ["<b>Authority</b><em>Senior, decisive, in charge</em>", "<b>Autorytet</b><em>Doświadczenie, zdecydowanie, przywództwo</em>"],
  ["<b>Approachable</b><em>Warm, easy to talk to</em>", "<b>Przystępność</b><em>Ciepło, łatwo się z Tobą rozmawia</em>"],
  ["<b>Creative</b><em>Original, has a point of view</em>", "<b>Kreatywność</b><em>Oryginalność, własne zdanie</em>"],
  ["<b>Energy</b><em>Bold, memorable in the feed</em>", "<b>Energia</b><em>Odwaga, zostajesz w pamięci</em>"],
  ["</span>Your colors</h3>", "</span>Twoje kolory</h3>"],
  ["Your palette shows up here once you add a photo and tap your skin, hair and eyes.", "Twoja paleta pojawi się tutaj, gdy dodasz zdjęcie i wskażesz skórę, włosy i oczy."],
  ["Preview of your face next to the selected color", "Podgląd Twojej twarzy przy wybranym kolorze"],
  [">Your best match</span>", ">Twój najlepszy typ</span>"],
  ["<h4>Outfit contrast</h4>", "<h4>Kontrast stroju</h4>"],
  ["<h4>Background</h4>", "<h4>Tło</h4>"],
  ["<h4>Glasses and jewelry</h4>", "<h4>Okulary i biżuteria</h4>"],
  ["<h4>Skip near your face</h4>", "<h4>Unikaj przy twarzy</h4>"],
  ["Full palette · tap any color to try it on", "Pełna paleta · kliknij kolor, żeby go przymierzyć"],
];

export const colorToolMarkupPl = pairs.reduce((html, [en, pl]) => {
  if (!html.includes(en)) throw new Error(`colorToolMarkupPl: English string not found: ${en}`);
  return html.replace(en, pl);
}, colorToolMarkup);
