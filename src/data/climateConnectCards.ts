/**
 * Climate Connect card decks — image-only.
 *
 * Every card is two artwork files: an illustrated front and a designed back.
 * No card copy lives in this file, so nothing here needs rewriting when the
 * real decks arrive — only the image files and the card counts.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WHERE THE IMAGES GO
 * ─────────────────────────────────────────────────────────────────────────────
 *   public/Images/ClimateConnect/
 *
 * FILE NAMES  (case-sensitive — the deploy host is case-sensitive even though
 *              Windows is not, so keep the theme in CAPS exactly as below)
 *
 *   Deck cover      CLIMATE-CONNECT-cover.webp
 *   (one)           The plain card the visitor lands on, before the deck opens.
 *
 *   Theme fronts    EXPLORE-front.webp   CARE-front.webp   CONNECT-front.webp
 *   (one each)      BELONG-front.webp    ACT-front.webp
 *
 *   Card backs      EXPLORE-01-back.webp   EXPLORE-02-back.webp   ...
 *   (one per card)  CARE-01-back.webp      CARE-02-back.webp      ...
 *
 * These were split from "PRIME Climate Connect Prototype_19Aug.pdf" at 780x1275px,
 * WebP quality 82. Pages 1-8 of that PDF are front matter; each theme is one front
 * page followed by nine card backs. The cover is page 2 of that front matter.
 *
 * The front is the theme illustration and is shared by every card in that deck,
 * so there are five fronts in total. Each card has its own back, which carries
 * the content revealed when the card is flipped.
 *
 * Any missing file renders a grey placeholder showing which file it is
 * waiting for, so the page keeps working while artwork is still landing.
 *
 * TRANSLATED EDITIONS live in a subfolder named for the language, with exactly
 * the same file names — the Turkish deck is public/Images/ClimateConnect/tr/.
 * It was converted from "[print-TR] Climate Connect_25Aug.zip" (Canva PNG export,
 * 1222x2000) at the same 780x1275, WebP 82. That export numbers its files rather
 * than naming them, so the mapping was confirmed by laying every Turkish card
 * beside its English counterpart: "(Türkçe) (2)" is EXPLORE-front, (3)-(11) its
 * backs, and so on in tens. ACT's front is the odd one out — it is "49.png", not
 * in the numbered run. "card front" is the cover, "(Türkçe).png" is Build Your
 * Own Activity, and the leaflets, packaging and "card back" (the survey QR) are
 * print-only and not used.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * ADDING OR REMOVING CARDS
 * ─────────────────────────────────────────────────────────────────────────────
 * Add or remove a line in the theme's `titles` list below. The deck's length is
 * that list's length, so the count and the copy can never drift apart.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CARD TITLES
 * ─────────────────────────────────────────────────────────────────────────────
 * Transcribed by eye from the title bar printed on each card back in
 * "PRIME Climate Connect Prototype_19Aug.pdf" — they are not machine-readable
 * text in that file, so they were read off the artwork. Two to double-check with
 * the designers if anything looks off:
 *
 *   BELONG-01  "Notice the wonder"  — the only title not in Title Case
 *   CONNECT-01 "Communication Styles Check-In" — capital I in "Check-In"
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * ACCESSIBILITY
 * ─────────────────────────────────────────────────────────────────────────────
 * Image-only cards give screen readers nothing to read. Until real alt text is
 * supplied, each image falls back to a factual label ("ACT card 1, front").
 * To add proper descriptions, fill in `altText` below, keyed by image id:
 *
 *     export const altText: Record<string, string> = {
 *       'ACT-front': 'Illustration of a person lying down writing in a notebook',
 *       'ACT-01-back': 'One Small Action — choose one action to take this week…',
 *     };
 */

export interface ClimateConnectTheme {
  id: string;
  name: string;
  /** Card titles in deck order. The deck's length is this list's length. */
  titles: string[];
  /** Optional one-line deck description. Left empty until real copy arrives. */
  description?: string;
}

export interface ClimateConnectCard {
  /** e.g. 'ACT-01' */
  id: string;
  /** The chip that shows this card. Empty for a card that belongs to no theme. */
  theme: string;
  /** 1-based position within its deck. */
  number: number;
  /** The title printed on the card's back, e.g. 'Mapping My Influences'. */
  title: string;
  /** Shared across the deck — every card in a theme shows the same illustration. */
  front: string;
  /** Unique to this card: the content revealed on flipping. */
  back: string;
}

const IMAGE_DIR = '/Images/ClimateConnect';

/**
 * The languages the deck is published in. Every edition is the same 46 cards in
 * the same order — only the artwork, and the titles a screen reader hears,
 * change. The page around the deck stays in English.
 */
export type ClimateConnectLanguage = 'en' | 'tr';

/**
 * The deck's feedback survey. Sam sent this through Orygen's mail gateway, so
 * the link she pasted was a per-recipient mimecastprotect.com wrapper — that
 * one expires and tracks the recipient. This is the address it resolves to.
 */
export const climateConnectSurvey = 'https://forms.cloud.microsoft/r/Wd9stNyUUH';

/** Page intro. Left empty until real copy arrives — nothing renders while it is blank. */
export const climateConnectIntro = '';

export const climateConnectThemes: ClimateConnectTheme[] = [
  {
    id: 'EXPLORE',
    name: 'EXPLORE',
    titles: [
      'What Makes Me, Me?',
      'Who I Am, Where I’m Going',
      'My Climate Moment',
      'A Letter to My Future Self',
      'Climate Archetypes',
      'Role Model Reflection',
      'Mapping My Influences',
      'Strengths Spotlight',
      'My Role in Change',
    ],
  },
  {
    id: 'CARE',
    name: 'CARE',
    titles: [
      'Check In With Your Body',
      'My Wellbeing Ecosystem',
      'Creating a Grief Ritual',
      'Connections that Support Me',
      'Reaching Out',
      'Looking Through Lenses',
      'Exploring My Climate Emotions',
      'Wellbeing Recipe',
      'Circle of Care',
    ],
  },
  {
    id: 'CONNECT',
    name: 'CONNECT',
    titles: [
      'Communication Styles Check-In',
      'Before You Respond',
      'A Better Way to Say It',
      'Repairing the Conversation',
      'Starting the Conversation',
      'When Family Disagrees',
      'Speaking Up',
      'Respectful Debate',
      'Supporting Climate Emotions',
    ],
  },
  {
    id: 'BELONG',
    name: 'BELONG',
    titles: [
      'Notice the wonder',
      'Build a Nature Habit',
      'Meet Your Local Wildlife',
      'Explore Your Local Ecosystem',
      'Nature Art',
      'Nature Scavenger Hunt',
      'Nature Explorer Showcase',
      'Design a New Earth Day',
      'Mini Nature Documentary',
    ],
  },
  {
    id: 'ACT',
    name: 'ACT',
    titles: [
      'One Small Action',
      'Finding Your Next Step',
      'Learning from Change Makers',
      'From Problem to Action',
      'Design a Climate Poster',
      'Investigating Climate Decisions',
      'Plan a Community Action',
      'Climate Solutions Challenge',
      'Climate Action Pitch',
    ],
  },
];

/**
 * 'EXPLORE' is right on a filter chip and reads as shouting inside a sentence,
 * so the card caption uses the sentence-case form.
 */
export const themeLabel = (themeId: string): string =>
  themeId.charAt(0) + themeId.slice(1).toLowerCase();

/** 'Explore: Mapping My Influences', or just the title for a card with no theme. */
export const cardLabel = (card: ClimateConnectCard): string =>
  card.theme ? `${themeLabel(card.theme)}: ${card.title}` : card.title;

/** Real alt text, keyed by image id (e.g. 'ACT-01-front'). Empty until supplied. */
export const altText: Record<string, string> = {};

/** Falls back to a factual label when no real alt text has been written yet. */
export const getAltText = (imageId: string, fallback: string): string =>
  altText[imageId] || fallback;

/**
 * The titles printed on the Turkish card backs, in the same order as the
 * English `titles` above, keyed by theme. They are not shown on the page — the
 * artwork carries them — but they are what a screen reader announces for each
 * card. Read off the artwork by eye, like the English ones; the Turkish team
 * are the people to check them with.
 */
const turkishTitles: Record<string, string[]> = {
  EXPLORE: [
    'Beni ben yapan nedir?',
    'Ben Kimim, Nereye Gidiyorum',
    'İklim Anım',
    'Gelecekteki Kendime Bir Mektup',
    'İklim Arketipleri',
    'Rol Model Üzerine Düşünceler',
    'Etkilendiğim Kaynakları Haritalandırmak',
    'Güçlü Yönler Öne Çıkıyor',
    'Değişimdeki Rolüm',
  ],
  CARE: [
    'Bedeninizle Bağlantı Kurun',
    'Benim Refah Ekosistemim',
    'Yas Ritüeli Oluşturmak',
    'Beni Destekleyen Bağlantılar',
    'Yardım Arama',
    'Farklı Açılardan Bakmak',
    'İklim Duygularımı Keşfetmek',
    'İyi Olma Reçetesi',
    'Paylaşım Çemberi',
  ],
  CONNECT: [
    'İletişim Kurma Yöntemleri',
    'Yanıt Vermeden Önce',
    'Söylemenin Daha İyi Bir Yolu',
    'Konuşmayı Onarmak',
    'Konuşmaya Başlamak',
    'Aile Üyeleri Arasında Anlaşmazlık Çıktığında',
    'Sesini Yükseltmek',
    'Saygılı Tartışma',
    'İklim Duygularını Desteklemek',
  ],
  BELONG: [
    'Harika olanı fark edin',
    'Doğayla İç İçe Bir Yaşam Alışkanlığı Edinin',
    'Bölgenizdeki Yaban Hayatıyla Tanışın',
    'Yerel Ekosisteminizi Keşfedin',
    'Doğa Sanatı',
    'Doğa Keşif Avı',
    'Doğa Kaşifi Tanıtımı',
    'Yeni Bir Dünya Günü Tasarlayın',
    'Mini Doğa Belgeseli',
  ],
  ACT: [
    'Küçük Bir Hareket',
    'Sonraki Adımınızı Bulmak',
    'Değişim Yaratıcılarından Öğrenmek',
    'Sorundan Eyleme',
    'İklim Posteri Tasarlayın',
    'İklim Kararlarını Araştırmak',
    'Toplumsal Eylem Planı Oluşturma',
    'İklim Çözümleri Meydan Okuması',
    'İklim Eylemi Sunumu',
  ],
};

/**
 * Every edition is built from the same theme list, so a card's id — and with it
 * its position, its theme and everything the shuffle keys on — is identical in
 * every language. Only the image folder and the titles differ.
 */
const buildCards = (
  imageDir: string,
  titleFor: (theme: ClimateConnectTheme, index: number) => string,
  buildYourOwnTitle: string
): { cover: string; cards: ClimateConnectCard[] } => {
  /**
   * The deck's cover — the plain Climate Connect card the visitor lands on,
   * before any theme is chosen. It stands in for the physical deck sitting
   * face-up on a table: one tap on it opens the deck.
   */
  const cover = `${imageDir}/CLIMATE-CONNECT-cover.webp`;

  const deckFor = (theme: ClimateConnectTheme): ClimateConnectCard[] =>
    theme.titles.map((_, index) => {
      const number = index + 1;
      const id = `${theme.id}-${String(number).padStart(2, '0')}`;
      return {
        id,
        theme: theme.id,
        number,
        title: titleFor(theme, index),
        // The one illustration shared by every card in a theme.
        front: `${imageDir}/${theme.id}-front.webp`,
        back: `${imageDir}/${id}-back.webp`,
      };
    });

  /**
   * An invitation rather than an activity, so it belongs to no theme. An empty
   * `theme` is what keeps it out of every chip: a filtered deck matches cards by
   * theme id and this one can never match, so it surfaces only under All.
   *
   * It has no illustrated front of its own — it borrows the deck cover, so face
   * down it is indistinguishable from any other card, which is the point.
   *
   * It leads the deck rather than closing it, so an unfiltered deck opens on the
   * invitation to make your own, and it sits out a shuffle rather than being
   * dealt into a random position. Both are Harry's calls, still to be confirmed
   * with Sam: her note asked only that the card exist and be limited to All.
   */
  const buildYourOwn: ClimateConnectCard = {
    id: 'BUILD-YOUR-OWN',
    theme: '',
    number: 1,
    title: buildYourOwnTitle,
    front: cover,
    back: `${imageDir}/_extras/build-your-own-activity.webp`,
  };

  return { cover, cards: [buildYourOwn, ...climateConnectThemes.flatMap(deckFor)] };
};

/**
 * Everything the page itself says, in the edition's language: the buttons and
 * filters, the instructions, and what a screen reader announces. Sentences with
 * a number or a card's name in them are functions, because Turkish does not
 * keep English word order ("5 temadan 2 tanesi", not "2 of 5").
 */
export interface ClimateConnectUi {
  back: string;
  all: string;
  shuffle: string;
  seeAll: string;
  startOver: string;
  backToDeck: string;
  shareThoughts: string;
  /** Filter chip labels, keyed by theme id. */
  themeNames: Record<string, string>;

  tapDeckToOpen: string;
  tapToFlip: string;
  /** The rest of the hint on a wide screen, which has arrow keys... */
  nextWithArrows: string;
  /** ...and on a phone, which does not. */
  nextBySwipe: string;
  /** Follows the card count in the flat lay's sticky bar. */
  tapAnyCard: string;
  /** The word after the count: "46 cards". */
  cards: string;
  counter: (position: number, total: number) => string;
  showingThemes: (shown: number, total: number) => string;

  /* Screen readers only */
  openDeck: string;
  /** Alt text for the cover, though the button's own label is what is announced. */
  coverAlt: string;
  previousCard: string;
  nextCard: string;
  filterGroup: string;
  opensInNewTab: string;
  /** How a card is named: its theme, then its title. */
  cardLabel: (card: ClimateConnectCard) => string;
  /** A card in the flat lay, which opens it in the deck. */
  openCard: (label: string) => string;
  /** The card in the deck, which flips on activation. */
  flipCard: (label: string, showingActivity: boolean) => string;
  frontAlt: (themeName: string) => string;
  backAlt: (label: string) => string;
}

export interface ClimateConnectEdition {
  language: ClimateConnectLanguage;
  ui: ClimateConnectUi;
  cover: string;
  cards: ClimateConnectCard[];
  /** The letter and the acknowledgements. */
  notes: ClimateConnectNote[];
  /**
   * The link to the other edition. Labelled in the language of the page it sits
   * on, like everything else there, and marked with that language.
   */
  switchTo: { path: string; label: string; lang: ClimateConnectLanguage };
}

/* ───────────────────────────────────────────────────────────────────────────
 * FRONT MATTER
 * ───────────────────────────────────────────────────────────────────────────
 * The printed deck opens with a letter and an acknowledgements page. They are
 * pages 3-5 of "PRIME Climate Connect Prototype_19Aug.pdf", transcribed here
 * rather than shown as artwork so they are selectable, searchable and readable
 * by a screen reader. The bold runs match the printed pages: each note opens on a
 * bold paragraph, and the letter bolds its closing phrase and the sign-off.
 *
 * Transcribed as printed. One inconsistency carried over from the source: the
 * letter signs off "Platform for Research and Interventions in Youth Mental
 * health and the Environment", while the acknowledgements expand PRIME as
 * "Platform for Research and Intervention in Youth Mental Health". Worth a word
 * with the designers rather than a silent fix.
 * ─────────────────────────────────────────────────────────────────────────── */

export type NoteRun = string | { strong: string };

export type NoteBlock =
  | { kind: 'paragraph'; runs: NoteRun[] }
  | { kind: 'list'; items: string[] }
  /** A call to action closing a note, rendered as a button-shaped link. */
  | { kind: 'action'; href: string; label: string }
  /**
   * Name-per-line block. Defaults to the small, muted setting the production
   * credits want; `tone: 'body'` keeps a letter sign-off at running-text size.
   */
  | {
      kind: 'credits';
      tone?: 'body' | 'meta';
      lines: { text: string; strong?: boolean; italic?: boolean }[];
    };

export interface ClimateConnectNote {
  id: string;
  title: string;
  blocks: NoteBlock[];
}

export const climateConnectNotes: ClimateConnectNote[] = [
  {
    id: 'letter',
    title: 'Letter from the Co-designers',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          {
            strong:
              'Whether you’re feeling worried about climate change, supporting someone else, or simply curious, welcome.',
          },
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Climate change can bring many thoughts and feelings, from distress and frustration to curiosity and hope. That’s why young people with different identities, backgrounds and experiences came together to create Climate Connect, a space to:',
        ],
      },
      {
        kind: 'list',
        items: [
          'Explore: Discover your values, strengths, and what matters most to you',
          'Care: Build emotional awareness, coping skills, and wellbeing',
          'Connect: Strengthen communication, empathy, and supporting others',
          'Belong: Deepen your connection with nature and the world around you',
          'Act: Turn your values and ideas into meaningful action',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'There’s no right way to use these cards. Choose what feels useful, skip what doesn’t, use them on your own or with others, and come back whenever you like.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'We hope they help you connect with yourself, others, and the world around you — and find meaningful ways to respond to climate change, ',
          { strong: 'one card at a time.' },
        ],
      },
      {
        kind: 'credits',
        tone: 'body',
        lines: [
          { text: 'Sincerely,' },
          { text: 'PRIME and the Co-design Team', strong: true },
          {
            text: 'Platform for Research and Interventions in Youth Mental Health and the Environment',
            italic: true,
          },
        ],
      },
    ],
  },
  {
    id: 'acknowledgements',
    title: 'Acknowledgements',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          {
            strong:
              'PRIME (Platform for Research and Intervention in Youth Mental Health) is an initiative that supports young people’s mental health and wellbeing in a changing climate.',
          },
          ' It is led by A/Prof Caroline Gao and A/Prof Rebecca Patrick from the University of Melbourne and Orygen, Australia.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Climate Connect is part of the PRIME Climate & Wellbeing Hub, led by Samantha Julia L. Eala. We thank Dr Hasini Gunasiri, Dr Jana Menssink, Sunny Nguyen, and the wider PRIME team for their support.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'This deck was co-designed with young people, whose ideas, experiences, and creativity shaped Climate Connect: Elly Lau, Nimisha Kulkarni, Skylar Klease, Chris Hatano, Ashana Mcgregor, Neerja Singh, Ezra Burnett, Janeeta Molla, Chloe Boric, Mannuo Zhu, and Fiona Jiang.',
        ],
      },
      {
        kind: 'credits',
        lines: [
          { text: 'Design, layout, and editing: Samantha Julia L. Eala' },
          { text: 'Web design and development: Harry He' },
          { text: 'Illustrations: Paola Santos' },
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'PRIME is funded by the Australian Government through the National Health and Medical Research Council (NHMRC, Grant No. 2039730).',
        ],
      },
      {
        kind: 'action',
        href: climateConnectSurvey,
        label: 'Share your thoughts',
      },
    ],
  },
];

/**
 * The Turkish letter and acknowledgements: Sam's translations of the English
 * above, from her email, with the bold runs placed where the English has them.
 * The last paragraph thanks the team who adapted the deck, as the closing
 * paragraph of the printed Turkish deck's Teşekkürler page does.
 */
const turkishNotes: ClimateConnectNote[] = [
  {
    id: 'letter',
    title: 'Tasarımcı ortaklarından mektup',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          {
            strong:
              'İklim değişikliği konusunda endişeliyseniz, bir başkasına destek oluyorsanız veya sadece merak ediyorsanız, hoş geldiniz.',
          },
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'İklim değişikliği, sıkıntı ve hayal kırıklığından merak ve umuda kadar pek çok farklı düşünce ve duyguyu beraberinde getirebilir. Bu nedenle farklı kimliklere, geçmişlere ve deneyimlere sahip gençler, aşağıdaki alanları keşfetmenize olanak tanıyan Climate Connect’i oluşturmak için bir araya geldi:',
        ],
      },
      {
        kind: 'list',
        items: [
          'Keşfedin: Değerlerinizi, güçlü yönlerinizi ve sizin için en önemli olan şeyleri keşfedin.',
          'Bakım verin: Duygusal farkındalığınızı, başa çıkma becerilerinizi ve iyilik halinizi geliştirin.',
          'Bağlantı kurun: İletişim, empati ve başkalarına destek olma becerilerinizi güçlendirin.',
          'Aidiyet hissedin: Doğa ve çevrenizdeki dünya ile bağınızı derinleştirin.',
          'Harekete geçin: Değerlerinizi ve fikirlerinizi anlamlı eylemlere dönüştürün.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Bu kartları kullanmanın tek bir doğru yolu yok. Size faydalı gelenleri seçin, size uygun olmayanları atlayın, kartları tek başınıza veya başkalarıyla birlikte kullanın ve dilediğiniz zaman onlara geri dönün.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Umarız bu kartlar, kendinizle, başkalarıyla ve çevrenizdeki dünyayla bağ kurmanıza ve iklim değişikliğine anlamlı yanıtlar vermenin yollarını bulmanıza yardımcı olur — ',
          { strong: 'her seferinde bir kartla.' },
        ],
      },
      {
        kind: 'credits',
        tone: 'body',
        lines: [
          { text: 'İçtenlikle,' },
          { text: 'PRIME ve Ortak Tasarım Ekibi', strong: true },
          {
            text: 'Gençlerin Ruh Sağlığı ve Çevre Alanında Araştırma ve Müdahale Platformu',
            italic: true,
          },
        ],
      },
    ],
  },
  {
    id: 'acknowledgements',
    title: 'Teşekkürler',
    blocks: [
      {
        kind: 'paragraph',
        runs: [
          {
            strong:
              'PRIME (Gençlerin Ruh Sağlığı Alanında Araştırma ve Müdahale Platformu), değişen iklim koşullarında gençlerin ruh sağlığını ve iyilik halini destekleyen bir girişimdir.',
          },
          ' Proje, Avustralya’daki Melbourne Üniversitesi ve Orygen’den Doçent Caroline Gao ve Doçent Rebecca Patrick tarafından yürütülmektedir.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Climate Connect, Samantha Julia L. Eala’nın liderliğini yürüttüğü PRIME İklim ve İyilik Hali Merkezi’nin bir parçasıdır. Dr. Hasini Gunasiri, Dr. Jana Menssink, Sunny Nguyen ve tüm PRIME ekibine destekleri için teşekkür ederiz.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Bu kart destesi, fikirleri, deneyimleri ve yaratıcılıklarıyla Climate Connect’i şekillendiren gençlerle birlikte tasarlanmıştır: Elly Lau, Nimisha Kulkarni, Skylar Klease, Chris Hatano, Ashana Mcgregor, Neerja Singh, Ezra Burnett, Janeeta Molla, Chloe Boric, Mannuo Zhu ve Fiona Jiang.',
        ],
      },
      {
        kind: 'credits',
        lines: [
          { text: 'Tasarım, düzenleme ve editörlük: Samantha Julia L. Eala' },
          { text: 'Web tasarımı ve geliştirme: Harry He' },
          { text: 'Çizimler: Paola Santos' },
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'PRIME, Avustralya Hükümeti tarafından Ulusal Sağlık ve Tıbbi Araştırma Konseyi (NHMRC, Hibe No. 2039730) aracılığıyla finanse edilmektedir.',
        ],
      },
      {
        kind: 'paragraph',
        runs: [
          'Kartların Türkçe’ye kazandırılmasında emeği geçen ',
          { strong: 'Global Mental Health Action Network COP31 Short Term Action Group' },
          ' üyeleri Deniz Okan, Selin Tanyeri Kayahan, Seda Kaçel, Fatma Nur Dolu, Neşe Aydın ve Gonca Günakan’a teşekkürler.',
        ],
      },
      {
        kind: 'action',
        href: climateConnectSurvey,
        label: 'Düşüncelerinizi paylaşın',
      },
    ],
  },
];

const turkishThemeNames: Record<string, string> = {
  EXPLORE: 'Keşfedin',
  CARE: 'Bakım verin',
  CONNECT: 'Bağlantı kurun',
  BELONG: 'Aidiyet hissedin',
  ACT: 'Harekete geçin',
};

/**
 * Declared after the notes it carries, which a module evaluates in order.
 */
export const climateConnectEditions: Record<ClimateConnectLanguage, ClimateConnectEdition> = {
  en: {
    language: 'en',
    ui: {
      back: 'Back',
      all: 'All',
      shuffle: 'Shuffle',
      seeAll: 'See all',
      startOver: 'Start over',
      backToDeck: 'Back to the deck',
      shareThoughts: 'Share your thoughts',
      themeNames: Object.fromEntries(climateConnectThemes.map((theme) => [theme.id, theme.name])),
      tapDeckToOpen: 'Tap the deck to open',
      tapToFlip: 'Tap to flip',
      nextWithArrows: 'Swipe or use the arrows for next',
      nextBySwipe: 'Swipe for next',
      tapAnyCard: 'tap any card to open it',
      cards: 'cards',
      counter: (position, total) => `${position} of ${total}`,
      showingThemes: (shown, total) => `Showing ${shown} of ${total} themes`,
      openDeck: 'Open the Climate Connect deck',
      coverAlt: 'The Climate Connect deck',
      previousCard: 'Previous card',
      nextCard: 'Next card',
      filterGroup: 'Filter cards by theme. Themes combine, and All clears the filter.',
      opensInNewTab: '(opens in a new tab)',
      cardLabel,
      openCard: (label) => `Open ${label}`,
      flipCard: (label, showingActivity) =>
        `${label} — showing the ${showingActivity ? 'activity' : 'illustration'}. Activate to flip.`,
      frontAlt: (themeName) => `${themeName} deck illustration`,
      backAlt: (label) => `${label} — the activity on the back of the card`,
    },
    ...buildCards(IMAGE_DIR, (theme, index) => theme.titles[index], 'Build Your Own Activity'),
    notes: climateConnectNotes,
    switchTo: { path: '/climate-connect/tr', label: 'Play in Turkish', lang: 'en' },
  },
  tr: {
    language: 'tr',
    /**
     * Sam's translations, from her emails. Where a sentence takes a card's name
     * or a number, how her phrase is joined to it is ours, following the
     * English — worth the Turkish team's eye in their review. So is coverAlt,
     * which she did not send: "Climate Connect kart destesi" is her "Climate
     * Connect kart destesini aç" without the "open".
     *
     * The theme names are in her casing rather than capitals like the English
     * chips: upper-casing Turkish is not a plain toUpperCase (i becomes İ).
     */
    ui: {
      back: 'Geri',
      all: 'Tümü',
      shuffle: 'Karıştır',
      seeAll: 'Tüm kartları gör',
      startOver: 'Baştan başla',
      backToDeck: 'Kart destesine dön',
      shareThoughts: 'Düşüncelerinizi paylaşın',
      themeNames: turkishThemeNames,
      tapDeckToOpen: 'Açmak için kart destesine dokunun',
      tapToFlip: 'Çevirmek için dokunun',
      nextWithArrows: 'Sonraki karta geçmek için kaydırın veya okları kullanın',
      nextBySwipe: 'Sonraki kart için kaydırın',
      tapAnyCard: 'Açmak için herhangi bir karta dokunun',
      cards: 'kart',
      counter: (position, total) => `${position} / ${total}`,
      showingThemes: (shown, total) => `${total} temadan ${shown} tanesi gösteriliyor`,
      openDeck: 'Climate Connect kart destesini aç',
      coverAlt: 'Climate Connect kart destesi',
      previousCard: 'Önceki kart',
      nextCard: 'Sonraki kart',
      filterGroup:
        'Kartları temalarına göre filtreleyin. Birden fazla tema seçebilirsiniz. Tümü seçeneği filtreleri temizler.',
      opensInNewTab: '(yeni sekmede açılır)',
      cardLabel: (card) =>
        card.theme ? `${turkishThemeNames[card.theme] ?? card.theme}: ${card.title}` : card.title,
      openCard: (label) => `${label} — Aç`,
      flipCard: (label, showingActivity) =>
        `${label} — ${
          showingActivity ? 'Kartın etkinliği gösteriliyor' : 'Kartın görseli gösteriliyor'
        }. Kartı çevirmek için etkinleştirin.`,
      frontAlt: (themeName) => `${themeName} — Kart destesinin görseli`,
      backAlt: (label) => `${label} — Kartın arka yüzündeki etkinlik`,
    },
    ...buildCards(
      `${IMAGE_DIR}/tr`,
      // Falls back to the English title rather than to nothing, should a card
      // ever be added to a theme before its translation arrives.
      (theme, index) => turkishTitles[theme.id]?.[index] ?? theme.titles[index],
      'Kendi etkinliğinizi oluşturun'
    ),
    notes: turkishNotes,
    /**
     * "İngilizce oyna" — "play in English", mirroring Sam's "Play in Turkish".
     * Unlike every other Turkish string here, this one is not from the Turkish
     * team: Harry asked for it to be supplied, so it wants their confirmation.
     * Note the dotted capital İ, which is a different letter from I in Turkish.
     */
    switchTo: { path: '/climate-connect', label: 'İngilizce oyna', lang: 'tr' },
  },
};
