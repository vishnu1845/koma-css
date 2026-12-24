import type { Level } from '@engine/level';

const RULES: Record<string, string> = {
  '@layer': 'CSSLayerBlockRule',
  '@scope': 'CSSScopeRule',
  '@container': 'CSSContainerRule',
};

// An older browser can't show the newest pages. Then we say so instead of letting people guess.
export function isSupported({ kind, answer }: Level): boolean {
  if (kind === 'select') return CSS.supports(`selector(${answer})`);
  if (kind === 'sheet') {
    const rule = RULES[answer.match(/^@\w+/)?.[0] ?? ''];
    return !rule || rule in globalThis;
  }
  if (kind !== 'rule') return true;
  return answer
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith('--'))
    .every((part) => {
      const colon = part.indexOf(':');
      return CSS.supports(part.slice(0, colon).trim(), part.slice(colon + 1).trim());
    });
}
