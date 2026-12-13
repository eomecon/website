import * as OpenCC from 'opencc-js';
import zh from './zh.json';
import en from './en.json';

export const LOCALES = ['zh', 'zh-HK', 'zh-TW', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'zh';

/** html lang 属性用值 */
export const HTML_LANG: Record<Locale, string> = {
  zh: 'zh-Hans',
  'zh-HK': 'zh-Hant-HK',
  'zh-TW': 'zh-Hant-TW',
  en: 'en',
};

/** 语言菜单里显示的名字（用该语言自己的写法） */
export const LOCALE_LABELS: Record<Locale, string> = {
  zh: '简体中文',
  'zh-HK': '繁體中文（香港）',
  'zh-TW': '繁體中文（台灣）',
  en: 'English',
};

/** 语言菜单里的短标签，放不下时用 */
export const LOCALE_SHORT: Record<Locale, string> = {
  zh: '简',
  'zh-HK': '港',
  'zh-TW': '台',
  en: 'EN',
};

const toTW = OpenCC.Converter({ from: 'cn', to: 'twp' });
const toHK = OpenCC.Converter({ from: 'cn', to: 'hk' });

/**
 * 两种繁体共用的修正：opencc 转出来仍是大陆说法的词。
 * 顺序：转换 → 共用 → 地区专有。
 */
const COMMON_VOCAB: Array<[RegExp, string]> = [
  [/友好/g, '友善'],
  [/落盤/g, '寫入磁碟'],
  [/響應/g, '回應'],
  [/配置/g, '設定'],
  [/全域性/g, '全域'],
  [/全局/g, '全域'],
  [/實現/g, '實作'],
  [/例項/g, '實例'],
  [/牆鍾/g, '牆鐘'],
  [/聯繫/g, '聯絡'],
  [/拷貝/g, '複製'],
  [/拷/g, '複製'],
];

/** opencc 的 hk 只做字形转换，地区用词再补一层 */
const HK_VOCAB: Array<[RegExp, string]> = [...COMMON_VOCAB,
  [/默認/g, '預設'],
  [/支持/g, '支援'],
  [/運行/g, '執行'],
  [/代碼/g, '程式碼'],
  [/創建/g, '建立'],
  [/設置/g, '設定'],
  [/信息/g, '資訊'],
  [/視頻/g, '影片'],
  [/數據庫/g, '資料庫'],
  // hk 词典连“客户/户”都不转，得自己补
  [/户/g, '戶'],
  [/説/g, '說'],
  [/字段/g, '欄位'],
  [/內存/g, '記憶體'],
  [/密鑰/g, '金鑰'],
  [/隻(?=改|填|認|有|要|能|需|做|看|用)/g, '只'],
  [/我構建面向開發者的/g, '我為開發者打造'],
  [/構建/g, '打造'],
  [/面向/g, '針對'],
  [/批量/g, '批次'],
  [/儘量/g, '盡量'],
  [/執行時/g, '執行階段'],
  [/郵箱/g, '電郵'],
];

/** 台繁：opencc twp 给的词还有些偏大陆，按台湾用法再修一遍 */
const TW_VOCAB: Array<[RegExp, string]> = [...COMMON_VOCAB,
  [/我構建面向開發者的/g, '我為開發者打造'],
  [/構建/g, '打造'],
  [/面向/g, '針對'],
  [/協議/g, '協定'],
  [/退出碼/g, '結束代碼'],
  [/二進位制/g, '二進位檔'],
  [/憑據/g, '憑證'],
  [/預設埠/g, '預設連接埠'],
  [/拷貝/g, '複製'],
  [/批量/g, '批次'],
  [/執行時/g, '執行階段'],
  [/郵箱/g, '電子信箱'],
  [/密鑰/g, '金鑰'],
  [/最後一公里/g, '最後一哩路'],
  // opencc 把副詞「只」誤轉成量詞「隻」，這裡只修它後面接動詞的情形
  [/隻(?=改|填|認|有|要|能|需|做|看|用)/g, '只'],
];

function applyVocab(text: string, vocab: Array<[RegExp, string]>): string {
  return vocab.reduce((acc, [re, rep]) => acc.replace(re, rep), text);
}

function hkFix(text: string): string {
  return applyVocab(text, HK_VOCAB);
}

/** 把简体文案转成目标语言的写法；zh/en 原样返回 */
export function localizeText(text: string, lang: Locale): string {
  if (lang === 'zh-TW') return applyVocab(toTW(text), TW_VOCAB);
  if (lang === 'zh-HK') return hkFix(toHK(text));
  return text;
}

function localizeDeep<T>(value: T, lang: Locale): T {
  if (typeof value === 'string') return localizeText(value, lang) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => localizeDeep(v, lang)) as unknown as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = localizeDeep(v, lang);
    }
    return out as T;
  }
  return value;
}

export type Dict = typeof zh;

/**
 * Per-locale fixes for keys the converter gets wrong, merged after conversion.
 * Keep it to keys opencc and the vocab lists above cannot produce on their own.
 */
const DICT_OVERRIDES: Partial<Record<Locale, Partial<Record<keyof Dict, string>>>> = {
  // opencc's hk dictionary leaves 博客 untouched; Hong Kong usage is 網誌
  'zh-HK': {
    'nav.blog': '網誌',
    'blog.title': '網誌',
    // opencc 会把「文档」转成「文件」，在导航里读起来像 file，按两地习惯改写
    'nav.docs': '文檔',
  },
  // 台湾把「文档」叫「說明文件」；同样避开 opencc 的「文件」
  'zh-TW': {
    'nav.docs': '說明文件',
    'docs.title': '說明文件',
    // 页脚那句：opencc 把「文档」转成「文件」，台湾读起来像 file，改成「說明文件」
    'footer.aiNote': '本站說明文件由 AI 生成（含翻譯），與程式碼不一致時以倉庫程式碼為準',
  },
};

/** 取某个语言的文案表：zh 手写，繁体由 zh 转换，en 独立 */
export function dict(lang: Locale): Dict {
  if (lang === 'en') return en as Dict;
  if (lang === 'zh') return zh;
  return { ...localizeDeep(zh, lang), ...DICT_OVERRIDES[lang] };
}

/** Format a frontmatter date in the given locale; UTC keeps the date from shifting by timezone */
export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(HTML_LANG[lang], { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** 按 Accept-Language / navigator.language 猜一个语言 */
export function pickLocale(tag: string | undefined | null): Locale {
  const lower = (tag || '').toLowerCase();
  if (lower.startsWith('zh')) {
    if (lower.includes('tw') || lower.includes('hant-tw')) return 'zh-TW';
    if (lower.includes('hk') || lower.includes('mo') || lower.includes('hant-hk')) return 'zh-HK';
    return 'zh';
  }
  if (lower.startsWith('en')) return 'en';
  return DEFAULT_LOCALE;
}
