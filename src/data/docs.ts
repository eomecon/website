// SPDX-License-Identifier: MIT
// AI-Generated: true

/**
 * 文档条目的 id 是相对 src/content/docs 的路径（如 "xylem/guide-cli"），
 * 第一个目录段就是项目。
 *
 * 注意：Astro 会把 getStaticPaths 提升成独立模块，frontmatter 里的顶层常量在其中不可见，
 * 所以这个函数必须放在单独的文件里并 import，不能在页面 frontmatter 里就地定义。
 */
export const projectOf = (id: string): string => id.replace(/\.md$/, '').split('/')[0];
