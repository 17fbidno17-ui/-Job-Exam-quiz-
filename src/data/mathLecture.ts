export type MathBookBlock =
  | {
      type: 'bannerHeader';
      title: string;
      bookMeta: string;
    }
  | {
      type: 'introDiagram';
      heading: string;
      bullets: string[];
      diagramExpression: string;
      diagramLabels: { topLeft: string; topRight: string; bottom: string };
    }
  | {
      type: 'sectionBanner';
      title: string;
      subtitle?: string;
    }
  | {
      type: 'numberedRules';
      items: {
        num: string;
        text: string;
        callout?: {
          title: string;
          lines: string[];
        };
      }[];
      footerBox?: string;
    }
  | {
      type: 'twoColTable';
      title: string;
      headers: [string, string];
      rows: [string, string][];
    }
  | {
      type: 'powerMemoryBox';
      topWarning?: string;
      tableTitle: string;
      columns: string[][];
      tip: string;
    }
  | {
      type: 'calloutBox';
      title: string;
      lines: string[];
    }
  | {
      type: 'workingTools';
      title: string;
      items: string[];
    }
  | {
      type: 'workedBox';
      title: string;
      source?: string;
      lines: string[];
      noteBox?: {
        title: string;
        text: string;
      };
    };

export interface MathBookChapterSection {
  id: string;
  label: string;
  sourceBook: string;
  blocks: MathBookBlock[];
}

export const MATH_EXPONENT_LECTURE: MathBookChapterSection[] = [
  {
    id: 'math-working-tools',
    label: 'সূত্রাবলি ও পাওয়ার ছক',
    sourceBook: "Khairul's Basic Math & BCS Preliminary Analysis",
    blocks: [
      {
        type: 'bannerHeader',
        title: 'সূচক (Exponent)',
        bookMeta: 'মূল ধারণা ও সমন্বিত সূত্রাবলি',
      },
      {
        type: 'introDiagram',
        heading: 'প্রাথমিক ধারণা:',
        bullets: [
          "'সূচক' শব্দের অর্থ হলো 'শক্তি' (Power)। $a^n = a \\times a \\times a \\times \\dots \\times a$ ($n$ সংখ্যক $a$)।",
          '$a^n$ রাশিতে $a$-কে ভিত্তি (Base) এবং $n$-কে সূচক বা পাওয়ার (Power) বলা হয়।',
          'কোনো সংখ্যার পাওয়ার $1$ হলে সাধারণত তা লেখা হয় না, অর্থাৎ $a = a^1$।',
        ],
        diagramExpression: '$2x^5$',
        diagramLabels: {
          topLeft: '2 → সহগ',
          topRight: '5 → সূচক বা পাওয়ার',
          bottom: 'x → Base বা ভিত্তি',
        },
      },
      {
        type: 'workingTools',
        title: 'প্রয়োজনীয় সূত্রাবলি (Working Tools):',
        items: [
          '$a^m \\times a^n = a^{m+n}$ — ভিত্তি একই ও গুণ থাকলে পাওয়ার যোগ হয় (যেমন: $x^2 \\times x^3 = x^5$)',
          '$\\frac{a^m}{a^n} = a^m \\div a^n = a^{m-n}$ — ভিত্তি একই ও ভাগ থাকলে পাওয়ার বিয়োগ হয়',
          '$(a^m)^n = a^{mn}$ — পাওয়ারের ওপর পাওয়ার থাকলে গুণ হয় (যেমন: $(x^2)^3 = x^6$)',
          '$a^0 = 1$ ($a \\neq 0$); $0^0 =$ অসংজ্ঞায়িত — যেমন: $4^a = 1 \\Rightarrow 4^a = 4^0 \\Rightarrow a = 0$',
          '$a^{-n} = \\frac{1}{a^n}$ ($a \\neq 0$) — যেমন: $a^{-1} = \\frac{1}{a}$, $a^{-2} = \\frac{1}{a^2}$',
          '$(ab)^m = a^m b^m$ এবং $(\\frac{a}{b})^m = \\frac{a^m}{b^m}$ — যেমন: $\\sqrt{2} \\times \\sqrt{3} = \\sqrt{6}$',
          '$(\\frac{m}{n})^{-p} = (\\frac{n}{m})^p$ — যেমন: $(\\frac{b}{a})^{-2} = (\\frac{a}{b})^2$',
          '$\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$ এবং $\\sqrt[n]{a} = a^{\\frac{1}{n}}$ — যেমন: $\\sqrt{a} = a^{\\frac{1}{2}}$, $\\sqrt[3]{a^2} = a^{\\frac{2}{3}}$',
          '$a^x = a^y \\Rightarrow x = y$ ($a > 0, a \\neq 1$) — ভিত্তি সমান হলে পাওয়ার সমান হয়',
          '$a^x = b^x \\Rightarrow a = b$ ($x \\neq 0$) — পাওয়ার সমান হলে ভিত্তি সমান হয়',
        ],
      },
      {
        type: 'powerMemoryBox',
        tableTitle: 'দ্রুত হিসাবের জন্য গুরুত্বপূর্ণ ঘাতের মান',
        columns: [
          ['$2^2 = 4$', '$2^3 = 8$', '$2^4 = 16$', '$2^5 = 32$'],
          ['$2^6 = 64$', '$2^7 = 128$', '$2^8 = 256$'],
          ['$3^2 = 9$', '$3^3 = 27$', '$3^4 = 81$', '$3^5 = 243$'],
          ['$4^2 = 16$', '$4^3 = 64$', '$4^4 = 256$', '$4^5 = 1024$'],
          ['$5^2 = 25$', '$5^3 = 125$', '$5^4 = 625$'],
          ['$6^2 = 36$', '$6^3 = 216$', '$6^4 = 1296$'],
        ],
        tip: 'উভয় দিক থেকে মনে রাখুন: $3^4 = 81 \\Leftrightarrow 81 = 3^4$',
      },
    ],
  },
];

export const BANK_MATH_EXPONENT_LECTURE: MathBookChapterSection[] = [
  {
    id: 'eminent-working-tools',
    label: 'Working Tools & Power Table',
    sourceBook: 'Eminent 7 in 1 Bank Job Solution · Page 803',
    blocks: [
      {
        type: 'bannerHeader',
        title: 'Exponent',
        bookMeta: 'Eminent 7 in 1 Bank Job Solution · Core Rules',
      },
      {
        type: 'workingTools',
        title: 'Working Tools:',
        items: [
          '$a^m \\times a^n = a^{m+n}$',
          '$\\frac{a^m}{a^n} = a^m \\div a^n = a^{m-n}$',
          '$(a^m)^n = a^{mn}$',
          '$a^{-n} = \\frac{1}{a^n}$ (e.g. $a^{-1} = \\frac{1}{a}$)',
          '$(ab)^n = a^n b^n$ and $(\\frac{a}{b})^n = \\frac{a^n}{b^n}$',
          '$(\\frac{a}{b})^{-n} = (\\frac{b}{a})^n$',
          '$a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$ and $\\sqrt[n]{a} = a^{\\frac{1}{n}}$',
          '$a^0 = 1$ ($a \\neq 0$); $0^0 =$ Undefined',
          '$a^x = a^y \\Rightarrow x = y$ and $a^x = b^x \\Rightarrow a = b$',
        ],
      },
      {
        type: 'powerMemoryBox',
        tableTitle: 'Fast-Lookup Power Table',
        columns: [
          ['$2^2 = 4$', '$2^3 = 8$', '$2^4 = 16$', '$2^5 = 32$'],
          ['$2^6 = 64$', '$2^7 = 128$', '$2^8 = 256$'],
          ['$3^2 = 9$', '$3^3 = 27$', '$3^4 = 81$', '$3^5 = 243$'],
          ['$4^2 = 16$', '$4^3 = 64$', '$4^4 = 256$', '$4^5 = 1024$'],
          ['$5^2 = 25$', '$5^3 = 125$', '$5^4 = 625$'],
          ['$6^2 = 36$', '$6^3 = 216$', '$6^4 = 1296$'],
        ],
        tip: 'Tip: Think both ways — $3^4 = 81 \\Leftrightarrow 81 = 3^4$, $17^2 = 289 \\Leftrightarrow 289^{0.17} = 17^{0.34}$.',
      },
    ],
  },
  {
    id: 'bank-faculty-patterns',
    label: 'Faculty Patterns (Arts / FBS / BIBM / IBA)',
    sourceBook: 'Eminent 7 in 1 · Pages 803–809',
    blocks: [
      {
        type: 'workedBox',
        title: 'Pattern 1 (Arts Faculty): Cyclic Substitution ($abc = 1$ / $xyz = 1$)',
        source: 'BB AD 2018 · Rupali OC 2018 · BKB SO 2017 · BB Cash 2023',
        lines: [
          'Given: $x = y^a$, $y = z^b$, $z = x^c$',
          '$z = x^c$',
          '$= (y^a)^c = y^{ac}$',
          '$= (z^b)^{ac} = z^{abc}$',
          '$\\Rightarrow z^1 = z^{abc}$',
          '$\\therefore abc = 1$',
          'Similarly:',
          '$a^x = b, b^y = c, c^z = a \\Rightarrow xyz = 1$',
          '$a^x = b, b^y = a \\Rightarrow xy = 1$',
        ],
      },
      {
        type: 'workedBox',
        title: 'Pattern 2 (FBS): Equal Power Chain ($K$-Method)',
        source: 'Combined 8 Banks OG 2026 · Combined 5 Banks OC 2025',
        lines: [
          'Given: $2^x = 3^y = 6^{-z} = k$',
          '(i) $2 = k^{\\frac{1}{x}}$',
          '(ii) $3 = k^{\\frac{1}{y}}$',
          '(iii) $6 = k^{-\\frac{1}{z}}$',
          'Multiplying (i) and (ii):',
          '$2 \\times 3 = 6$',
          '$\\Rightarrow k^{\\frac{1}{x}} \\times k^{\\frac{1}{y}} = k^{-\\frac{1}{z}}$',
          '$\\Rightarrow k^{\\frac{1}{x} + \\frac{1}{y}} = k^{-\\frac{1}{z}}$',
          '$\\Rightarrow \\frac{1}{x} + \\frac{1}{y} = -\\frac{1}{z}$',
          '$\\therefore \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 0$',
        ],
      },
      {
        type: 'workedBox',
        title: 'Pattern 3 (BKB SO / IBA): Units Digit Cycle & Remainder',
        source: 'BKB SO 2017 FBS · Bank Asia MTO 2017 IBA',
        lines: [
          'Units digit cycle of powers of $3$: $3, 9, 7, 1$ (repeats every $4$)',
          'Example A: Find the units digit of $n = (33)^{43} + (43)^{33}$',
          '$43 = (4 \\times 10) + 3 \\Rightarrow$ 3rd digit in cycle $= 7$',
          '$33 = (4 \\times 8) + 1 \\Rightarrow$ 1st digit in cycle $= 3$',
          'Sum $= 7 + 3 = 10 \\Rightarrow$ units digit $= 0$',
          'Example B: Remainder when $3^{24}$ is divided by $5$',
          '$3^{24} = (3^4)^6 = (81)^6$',
          'Any positive power of a number ending in $1$ ends in $1$',
          '$\\therefore$ Dividing by $5$ leaves remainder $= 1$',
        ],
      },
      {
        type: 'workedBox',
        title: 'Pattern 4 (BIBM / SUST): Identical Sum of Powers & Scientific Notation',
        source: 'BB Officer Cash 2023 · BB Officer G 2022 · Agrani SO 2017 · Pubali PO 2023',
        lines: [
          '1. $2^{30} + 2^{30} + 2^{30} + 2^{30}$',
          '$= 4 \\times 2^{30}$',
          '$= 2^2 \\times 2^{30} = 2^{32}$',
          '2. $5^{-3} + 5^{-3} + 5^{-3} + 5^{-3} + 5^{-3}$',
          '$= 5 \\times 5^{-3}$',
          '$= 5^{1-3} = 5^{-2}$',
          '3. $50^7 \\times 20^7$',
          '$= (50 \\times 20)^7$',
          '$= 1000^7 = (10^3)^7 = 10^{21}$',
        ],
      },
    ],
  },
];
