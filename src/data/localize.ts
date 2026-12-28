import type { Project } from './projects';
import { localizeText, type Locale } from '../i18n';

/**
 * 项目文案只有简体与英文两份；繁体（港/台）由简体转换，
 * 这样新增语言不用把每个项目的特性、数据库说明都重写一遍。
 *
 * 返回的 Project 里，`zh` 字段装的是“当前语言”的文本（英文时原样保留），
 * 页面用 `pick(pair, lang)` 取用。
 */
export function localizedProject(p: Project, lang: Locale): Project {
  const zhText = (s: string) => localizeText(s, lang);

  return {
    ...p,
    description: {
      zh: zhText(p.description.zh),
      en: p.description.en,
    },
    features: p.features
      ? { zh: p.features.zh.map(zhText), en: p.features.en }
      : undefined,
    points: p.points
      ? {
          zh: p.points.zh.map((pt) => ({ t: zhText(pt.t), d: pt.d ? zhText(pt.d) : undefined })),
          en: p.points.en,
        }
      : undefined,
    story: p.story
      ? {
          zh: p.story.zh.map((s) => ({
            eyebrow: zhText(s.eyebrow),
            h2: zhText(s.h2),
            lead: zhText(s.lead),
            bullets: s.bullets.map(zhText),
          })),
          en: p.story.en,
        }
      : undefined,
    databases: p.databases?.map((d) => ({
      ...d,
      note: { zh: zhText(d.note.zh), en: d.note.en },
    })),
    install: p.install?.map(zhText),
    usage: p.usage ? zhText(p.usage) : undefined,
  };
}

/** 取双语文案中的一项 */
export function pick(pair: { zh: string; en: string }, lang: Locale): string {
  return lang === 'en' ? pair.en : pair.zh;
}
