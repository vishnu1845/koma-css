export interface Token {
  text: string;
  kind: 'plain' | 'comment' | 'string' | 'at' | 'prop' | 'value' | 'sel' | 'tag';
}

// A small highlighter for the short snippets here: CSS, Sass and HTML
const CSS =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*')|(@[\w-]+)|(--[\w-]+|\$[\w-]+|[\w-]+)(?=\s*:(?!:)[^{}]*?(?:;|\}|$))|([.#&][\w-]+|:{1,2}[\w-]+)|(-?\d*\.?\d+(?:%|[a-z]+)?\b|#[\da-f]{3,8}\b)/gi;
const HTML = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/)|("[^"\n]*")|(<\/?[\w-]+|\/?>)/g;

export function highlight(code: string): Token[] {
  const html = /^\s*</.test(code);
  const tokens: Token[] = [];
  const pattern = html ? HTML : CSS;
  const kinds: Token['kind'][] = html
    ? ['comment', 'string', 'tag']
    : ['comment', 'string', 'at', 'prop', 'sel', 'value'];
  let last = 0;
  for (const match of code.matchAll(pattern)) {
    if (match.index > last) tokens.push({ text: code.slice(last, match.index), kind: 'plain' });
    const group = match.slice(1).findIndex((part) => part !== undefined);
    tokens.push({ text: match[0], kind: kinds[group] ?? 'plain' });
    last = match.index + match[0].length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last), kind: 'plain' });
  return tokens;
}
