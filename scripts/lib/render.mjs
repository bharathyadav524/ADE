// Markdown -> HTML at build time: code highlighting (Prism), math (KaTeX),
// Mermaid placeholders, callouts, responsive tables, anchored headings.
import { Marked } from 'marked';
import katex from 'katex';
import Prism from 'prismjs';
import loadLanguages from 'prismjs/components/index.js';

loadLanguages(['python', 'sql', 'bash', 'yaml', 'json', 'javascript', 'typescript', 'powershell']);
const ALIAS = { pyspark: 'python', py: 'python', sh: 'bash', shell: 'bash', yml: 'yaml', js: 'javascript', ts: 'typescript', ps1: 'powershell' };
const LABEL = { pyspark: 'PySpark', python: 'Python', sql: 'SQL', bash: 'Bash', yaml: 'YAML', json: 'JSON', javascript: 'JavaScript', typescript: 'TypeScript', text: 'Output', output: 'Output', powershell: 'PowerShell' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slugify = (s) =>
  String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

const math = (tex, display) => {
  try {
    return katex.renderToString(tex, { displayMode: display, throwOnError: true, output: 'html' });
  } catch (e) {
    throw new Error(`KaTeX error in "${tex}": ${e.message}`);
  }
};

const mathBlock = {
  name: 'mathBlock', level: 'block',
  start: (src) => src.match(/\$\$/)?.index,
  tokenizer(src) {
    const m = /^\$\$\s*([\s\S]+?)\s*\$\$(?:\n|$)/.exec(src);
    if (m) return { type: 'mathBlock', raw: m[0], text: m[1] };
  },
  renderer: (t) => `<div class="math-block" role="math">${math(t.text, true)}</div>\n`,
};
const mathInline = {
  name: 'mathInline', level: 'inline',
  start: (src) => src.match(/\$(?!\$)/)?.index,
  tokenizer(src) {
    const m = /^\$(?!\$)((?:\\\$|[^$\n])+?)\$/.exec(src);
    if (m) return { type: 'mathInline', raw: m[0], text: m[1] };
  },
  renderer: (t) => math(t.text, false),
};

export function createRenderer() {
  const marked = new Marked({ gfm: true });
  marked.use({ extensions: [mathBlock, mathInline] });
  marked.use({
    renderer: {
      code({ text, lang }) {
        const raw = (lang || 'text').trim().split(/\s+/)[0].toLowerCase();
        if (raw === 'mermaid')
          return `<figure class="diagram mermaid-block"><pre class="mermaid-src">${esc(text)}</pre></figure>\n`;
        const lng = ALIAS[raw] || raw;
        const label = LABEL[raw] || LABEL[lng] || raw.toUpperCase();
        const grammar = Prism.languages[lng];
        const body = grammar ? Prism.highlight(text, grammar, lng) : esc(text);
        const isOut = raw === 'text' || raw === 'output';
        return `<div class="code-block${isOut ? ' is-output' : ''}"><div class="code-head"><span>${esc(label)}</span><button type="button" class="copy-code" aria-label="Copy ${esc(label)} code">Copy</button></div><pre class="language-${esc(lng)}"><code>${body}</code></pre></div>\n`;
      },
      image({ href, title, text }) {
        // Relative paths (images/courses/c01/x.svg) work on localhost and under /ADE/ on GitHub Pages.
        const src = String(href || '').replace(/^\//, '');
        const cap = title || text;
        return `<figure class="lesson-figure"><img src="${esc(src)}" alt="${esc(text || '')}" loading="lazy" decoding="async" />${cap ? `<figcaption>${esc(cap)} · click to zoom</figcaption>` : ''}</figure>`;
      },
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const id = slugify(html);
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      table(token) {
        const head = token.header.map((c) => `<th${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</th>`).join('');
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`)
          .join('');
        return `<div class="table-wrap" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });
  const render = (md) =>
    marked
      .parse(md)
      .replace(/<p>\s*(<figure class="lesson-figure">[\s\S]*?<\/figure>)\s*<\/p>/g, '$1')
      .replace(/<blockquote>\s*<p>\[!(NOTE|TIP|WARNING|IMPORTANT|EXAMPLE)\]\s*/g, (_, k) => `<blockquote class="callout callout-${k.toLowerCase()}"><p class="callout-title">${k[0] + k.slice(1).toLowerCase()}</p><p>`);
  return { render, renderInline: (md) => marked.parseInline(md) };
}

// Standard lesson sections (Section 1-20 of the lesson standard).
export const SECTION_KINDS = [
  ['question', ['interview question']],
  ['definition', ['technical definition', 'definition']],
  ['simple', ['simple explanation']],
  ['why', ['why it matters']],
  ['how', ['how it works internally', 'how it works']],
  ['components', ['components']],
  ['architecture', ['architecture']],
  ['visual', ['visual explanation']],
  ['example', ['real-world example', 'real world example']],
  ['types', ['types']],
  ['comparison', ['comparisons', 'comparison']],
  ['math', ['mathematical explanation']],
  ['implementation', ['practical implementation']],
  ['output', ['expected output']],
  ['mistakes', ['common mistakes']],
  ['troubleshooting', ['troubleshooting']],
  ['interview', ['interview questions']],
  ['practice', ['practice']],
  ['related', ['related topics']],
  ['summary', ['summary']],
];
export const kindOf = (title) => {
  const t = title.toLowerCase().trim();
  return SECTION_KINDS.find(([, names]) => names.includes(t))?.[0] || 'other';
};
