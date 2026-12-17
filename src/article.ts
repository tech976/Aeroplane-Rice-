// Long-form copy shared by the blog and the SEO guides on the shop pages: the kinds of block a page
// of writing is made of, the inline markup inside them, and the same blocks as plain HTML for the
// pages scripts/seo.mjs and scripts/shopify-seo.mjs write for search engines.
//
// Text may carry two kinds of inline markup: **bold** and [a link](/path). Links use the site's own
// addresses (/products/…, /shop, /company); inside the Shopify theme they become the store's.

export type ArticleBlock =
  | { t: 'p'; text: string }
  /** a section, listed in the table of contents where the page has one */
  | { t: 'h'; id: string; text: string; nav: string }
  /** one step of a numbered sequence set as a heading, such as the ten checks */
  | { t: 'step'; n: number; text: string }
  | { t: 'list'; items: string[] }
  /** a short numbered list, such as cooking steps */
  | { t: 'ol'; items: string[] }
  /** the short answer, set apart near the top */
  | { t: 'answer'; text: string }
  /** cells may carry inline markup; a hidden caption still names the table for screen readers */
  | { t: 'table'; caption: string; hideCaption?: boolean; head: string[]; rows: string[][] }
  | { t: 'note'; text: string }
  | { t: 'source'; text: string }
  /** product cards for the packs the copy recommends */
  | { t: 'products'; ids: string[] };

/** A question and its answer. The answer may carry inline markup. */
export type Question = [string, string];

export type Run = { text: string; bold?: boolean; href?: string };

/** Splits text with **bold** and [link](href) markup into runs. */
export function runs(text: string): Run[] {
  const out: Run[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let at = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > at) out.push({ text: text.slice(at, match.index) });
    if (match[1] !== undefined) {
      // a link may sit inside bold text, but not the other way round
      for (const inner of runs(match[1])) out.push({ ...inner, bold: true });
    } else out.push({ text: match[2], href: match[3] });
    at = match.index + match[0].length;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}

/** The words alone, for structured data, meta text and reading time. */
export const plain = (text: string) => runs(text).map((r) => r.text).join('');

/** Every piece of text in some blocks, for counting words. */
export const blockTexts = (blocks: ArticleBlock[]) => blocks.flatMap((b) => {
  switch (b.t) {
    case 'list': case 'ol': return b.items;
    case 'table': return [...b.head, ...b.rows.flat()];
    case 'products': return [];
    default: return [b.text];
  }
});

// ---------- the same, as HTML for crawlers ----------

const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Text with inline markup as HTML. `href` turns a site address into the one to print (the Shopify
 * theme prints the store's addresses).
 */
export function richHtml(text: string, href: (path: string) => string = (p) => p) {
  return runs(text).map((r) => {
    let words = esc(r.text);
    if (r.href) {
      const external = r.href.startsWith('http');
      const [path, hash] = r.href.split('#');
      const to = external || !path ? r.href : href(path) + (hash ? `#${hash}` : '');
      words = `<a href="${esc(to)}"${external ? ' rel="noopener"' : ''}>${words}</a>`;
    }
    return r.bold ? `<strong>${words}</strong>` : words;
  }).join('');
}

/** Blocks as plain HTML. `product` writes the line for a recommended product. */
export function blocksHtml(blocks: ArticleBlock[], { href, product }: { href?: (path: string) => string; product: (id: string) => string }) {
  const rich = (text: string) => richHtml(text, href);
  const list = (tag: 'ul' | 'ol', items: string[]) => `<${tag}>${items.map((item) => `<li>${item}</li>`).join('')}</${tag}>`;
  return blocks.map((b) => {
    switch (b.t) {
      case 'h': return `<h2 id="${esc(b.id)}">${esc(b.text)}</h2>`;
      case 'step': return `<h3>${b.n}. ${esc(b.text)}</h3>`;
      case 'p': case 'answer': case 'note': case 'source': return `<p>${rich(b.text)}</p>`;
      case 'list': return list('ul', b.items.map(rich));
      case 'ol': return list('ol', b.items.map(rich));
      case 'table': return `<table><caption>${esc(b.caption)}</caption><thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${
        b.rows.map((row) => `<tr><th scope="row">${rich(row[0])}</th>${row.slice(1).map((c) => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      case 'products': return list('ul', b.ids.map(product).filter(Boolean));
    }
  }).join('\n');
}

/** Questions and answers as HTML, under their own heading. */
export const faqHtml = (heading: string, questions: Question[], href?: (path: string) => string) =>
  `<h2 id="faq">${esc(heading)}</h2>${questions.map(([q, a]) => `<h3>${esc(q)}</h3><p>${richHtml(a, href)}</p>`).join('')}`;

/** schema.org FAQPage data for questions shown on the page. */
export const faqSchema = (questions: Question[], id?: string) => ({
  '@type': 'FAQPage', ...(id ? { '@id': id } : {}),
  mainEntity: questions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});
