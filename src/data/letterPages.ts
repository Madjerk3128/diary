export interface LetterParagraph {
  lines: string[];
  emphasis?: boolean;
  italic?: boolean;
}

export interface DiaryPage {
  pageNumber: number;
  roman: string;
  badge: string;
  heading: string;
  subtitle: string;
  marginNote: string;
  footerPrompt: string;
  paragraphs: LetterParagraph[];
}

export const DIARY_PAGES: DiaryPage[] = [
  {
    pageNumber: 1,
    roman: 'I.',
    badge: 'Page 01 of 05',
    heading: 'En chellakutty ma... 🥹❤️',
    subtitle: 'A Letter in Quiet Ink',
    marginNote: '“Kept between these pages, just for you.”',
    footerPrompt: 'Turn to continue',
    paragraphs: [
      {
        lines: ['Unkitta nerla sollanum-nu thonura sila vishayangal irukku...'],
      },
      {
        lines: ['Aana adhellam eppovume words-la solla mudiyadhu.'],
        emphasis: true,
      },
      {
        lines: [
          'Sila neram nee happy-ah pesumbodhu,',
          'unakku theriyama naanum happy aagiduven.',
        ],
      },
    ],
  },
  {
    pageNumber: 2,
    roman: 'II.',
    badge: 'Page 02 of 05',
    heading: 'Silent Prayers & Proud Moments',
    subtitle: 'Always Rooting For You',
    marginNote: '“Every step you take matters more than you know.”',
    footerPrompt: 'Turn to continue',
    paragraphs: [
      {
        lines: [
          'Sila neram nee edhavadhu problem sollumbodhu,',
          'adhukku enna reply panradhu-nu theriyama irundhaalum,',
          'un problem seekiram solve aaganum-nu manasu aasapadum.',
        ],
      },
      {
        lines: [
          'Nee edhavadhu achieve pannumbodhu,',
          'adhu unakku mattum illa...',
          'Enakkum oru chinna proud moment-ah irukkum.',
        ],
        emphasis: true,
      },
    ],
  },
  {
    pageNumber: 3,
    roman: 'III.',
    badge: 'Page 03 of 05',
    heading: 'Unakku theriyuma?',
    subtitle: 'Your Peace Comes First',
    marginNote: '“May your heart stay light in everything you do.”',
    footerPrompt: 'Turn to continue',
    paragraphs: [
      {
        lines: [
          'Nee evlo periya vishayangal achieve pannanum-nu vida,',
          'nee edhu pannalum adhulendhu sandhoshama irukkanum-nu dhaan naan aasapadren.',
        ],
        emphasis: true,
      },
      {
        lines: [
          'Unna ellarum purinjukkanum-nu avasiyam illa ma...',
          'Aana un feelings-ah purinjukka orutharavadhu irukkanum.',
        ],
      },
    ],
  },
  {
    pageNumber: 4,
    roman: 'IV.',
    badge: 'Page 04 of 05',
    heading: 'Be Yourself With Me',
    subtitle: 'No Masks, Just You',
    marginNote: '“Speak, stay quiet, laugh, or cry — all of you is welcome here.”',
    footerPrompt: 'Turn to continue',
    paragraphs: [
      {
        lines: [
          'Unakku eppovavadhu pesa thonuchuna pesu.',
          'Summa silent-ah irukkanum-na adhuvum okay.',
          'Sirikkanum-na sirichu pesu.',
          'Azhuganum-na adhayum maraikkaadha.',
        ],
      },
      {
        lines: ['Enkitta nee eppovume artificial-ah irukka vendiya avasiyame illa.'],
        emphasis: true,
      },
      {
        lines: [
          'Unakku theriyuma...',
          'Namma relationship-la enakku romba pudichadhe,',
          'nee en kitta nee-ah irukkalaam-ngradhu dhaan.',
        ],
      },
    ],
  },
  {
    pageNumber: 5,
    roman: 'V.',
    badge: 'Page 05 of 05',
    heading: 'Always Beside You',
    subtitle: 'From Your Annan',
    marginNote: '“Close the diary to seal this promise.”',
    footerPrompt: 'Close diary to reveal final seal',
    paragraphs: [
      {
        lines: ['Naan unakku ella problem-ukkum solution kudukka mudiyama pogalaam.'],
      },
      {
        lines: [
          'Aana unakku oru annan venum-nu thonura nerathula,',
          'naan un pakkathula irukka try pannuven.',
        ],
      },
      {
        lines: ['Last-ah oru vishayam...'],
        italic: true,
      },
      {
        lines: [
          'Nee en life-la evlo important-nu daily sollaama irukkalaam. Aana adhu oru naalum kammi aagaadhu.',
        ],
        emphasis: true,
      },
      {
        lines: [
          'Eppovume sandhoshama iru ma.',
          'Unakku nalladhu mattum nadakkanum.',
          'Love you loads, en thangha poovey. 🫂💗',
        ],
      },
    ],
  },
];

export const CLOSING_MESSAGE = {
  quote:
    'Nee en life-la evlo important-nu daily sollaama irukkalaam. Aana adhu oru naalum kammi aagaadhu.',
  signoff: 'Love you loads, en thangha poovey. 🫂💗',
};
