/**
 * A small highlighter for the languages the docs show, run at build time so pages ship plain HTML. Black and white:
 * the classes only step text between ink, its lighter tones and the label weight (see docs.css).
 */
export type Lang = 'tsx' | 'html' | 'css' | 'sh' | 'json';

const esc = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (kind: string, text: string): string => (text ? `<span class="t-${kind}">${esc(text)}</span>` : '');

/** A rule: a sticky pattern, and how to draw what it matched. */
type Rule = readonly [pattern: RegExp, draw: (match: RegExpExecArray) => string];

const KEYWORDS =
  'import|from|export|default|function|return|const|let|var|if|else|for|of|in|while|new|type|interface|extends|as|async|await|true|false|null|undefined|typeof|void';

const TSX: readonly Rule[] = [
  [/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, (m) => span('c', m[0])],
  [/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/y, (m) => span('s', m[0])],
  [/(<\/?)([A-Za-z][\w.]*)/y, (m) => esc(m[1] ?? '') + span('t', m[2] ?? '')],
  [/([A-Za-z_][\w-]*)(?==[{"'])/y, (m) => span('a', m[1] ?? '')],
  [new RegExp(`\\b(?:${KEYWORDS})\\b`, 'y'), (m) => span('k', m[0])],
  [/\b\d+(?:\.\d+)?\b/y, (m) => span('n', m[0])],
  [/[A-Za-z_$][\w$]*/y, (m) => esc(m[0])],
];

const CSS: readonly Rule[] = [
  [/\/\*[\s\S]*?\*\//y, (m) => span('c', m[0])],
  [/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/y, (m) => span('s', m[0])],
  [/@[\w-]+/y, (m) => span('k', m[0])],
  [/--[\w-]+/y, (m) => span('a', m[0])],
  [/([\w-]+)(?=\s*:[^:])/y, (m) => span('a', m[1] ?? '')],
  [/#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|deg)?\b/y, (m) => span('n', m[0])],
  [/[\w-]+/y, (m) => esc(m[0])],
];

const SH: readonly Rule[] = [
  [/#[^\n]*/y, (m) => span('c', m[0])],
  [/'[^']*'|"(?:[^"\\]|\\.)*"/y, (m) => span('s', m[0])],
  [/(^|\s)(--?[\w-]+)/y, (m) => esc(m[1] ?? '') + span('a', m[2] ?? '')],
  [/[\w./@-]+/y, (m) => esc(m[0])],
];

const JSON_RULES: readonly Rule[] = [
  [/("(?:[^"\\]|\\.)*")(\s*:)/y, (m) => span('a', m[1] ?? '') + esc(m[2] ?? '')],
  [/"(?:[^"\\]|\\.)*"/y, (m) => span('s', m[0])],
  [/\b(?:true|false|null)\b/y, (m) => span('k', m[0])],
  [/-?\b\d+(?:\.\d+)?\b/y, (m) => span('n', m[0])],
];

function run(source: string, rules: readonly Rule[]): string {
  let out = '';
  let at = 0;
  let plain = '';
  while (at < source.length) {
    let matched = false;
    for (const [pattern, draw] of rules) {
      pattern.lastIndex = at;
      const match = pattern.exec(source);
      if (!match || match[0].length === 0) continue;
      out += esc(plain) + draw(match);
      plain = '';
      at += match[0].length;
      matched = true;
      break;
    }
    if (!matched) plain += source[at++] ?? '';
  }
  return out + esc(plain);
}

/** HTML: tags and their attributes, comments, and text between. */
function html(source: string): string {
  let out = '';
  let at = 0;
  const tag = /<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>/g;
  for (let match = tag.exec(source); match; match = tag.exec(source)) {
    out += esc(source.slice(at, match.index));
    const text = match[0];
    if (text.startsWith('<!--')) out += span('c', text);
    else {
      const head = /^<\/?[A-Za-z][\w-]*/.exec(text)?.[0] ?? '';
      const open = head.startsWith('</') ? '</' : '<';
      let rest = text.slice(head.length);
      const close = rest.endsWith('/>') ? '/>' : '>';
      rest = rest.slice(0, rest.length - close.length);
      out += esc(open) + span('t', head.slice(open.length));
      out += rest.replace(
        /([^\s=]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"']+)?|(\s+)/g,
        (_, name?: string, equals?: string, value?: string, space?: string) =>
          space ?? `${span('a', name ?? '')}${esc(equals ?? '')}${span('s', value ?? '')}`,
      );
      out += esc(close);
    }
    at = match.index + text.length;
  }
  return out + esc(source.slice(at));
}

export function highlight(source: string, lang: Lang): string {
  if (lang === 'html') return html(source);
  if (lang === 'css') return run(source, CSS);
  if (lang === 'sh') return run(source, SH);
  if (lang === 'json') return run(source, JSON_RULES);
  return run(source, TSX);
}
