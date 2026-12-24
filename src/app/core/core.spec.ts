import { highlight } from './highlight';
import { lintDeclarations } from './lint';

const known: Record<string, RegExp> = {
  height: /^(inherit|\d+(\.\d+)?(px|%)|auto)$/,
  color: /^(inherit|red|blue|#[\da-f]{3,8})$/,
  'grid-template-areas': /.*/,
};
const supports = (property: string, value: string) => !!known[property]?.test(value);

describe('lintDeclarations', () => {
  it('has nothing to say about good code', () => {
    expect(lintDeclarations('height: 500px;\ncolor: red;', supports)).toBe('');
    expect(lintDeclarations('--flame: whatever;', supports)).toBe('');
    expect(lintDeclarations('', supports)).toBe('');
  });
  it('finds a typo, a wrong value and a missing semicolon', () => {
    expect(lintDeclarations('heigt: 5px;', supports)).toContain('heigt');
    expect(lintDeclarations('height: 500;', supports)).toContain('500');
    expect(lintDeclarations('height: 5px\ncolor: red;', supports)).toContain('Line 1');
  });
  it('allows a value over several lines', () => {
    expect(lintDeclarations('grid-template-areas:\n  "a a"\n  "b c";', supports)).toBe('');
  });
});

describe('highlight', () => {
  it('never loses or changes a character', () => {
    for (const code of [
      '.a > .b:hover { color: #fff; /* x */ }',
      '<div class="a b">…</div>',
      '@use "x";\n$a: 1px;\n.b { @include c($a); }',
      'grid-template-areas:\n  "a a";',
      '',
    ])
      expect(
        highlight(code)
          .map((token) => token.text)
          .join(''),
      ).toBe(code);
  });
  it('knows properties, selectors and values', () => {
    const kinds = highlight('.a { height: 500px; }').map((token) => [token.kind, token.text]);
    expect(kinds).toContainEqual(['sel', '.a']);
    expect(kinds).toContainEqual(['prop', 'height']);
    expect(kinds).toContainEqual(['value', '500px']);
  });
});
