// Finds the usual slips in a few lines of declarations, in words a beginner understands
export function lintDeclarations(
  code: string,
  supports: (property: string, value: string) => boolean,
): string {
  const lines = code
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  // A value can run over several lines, like grid-template-areas
  const open = (line: string) => !/[;:,"'(]$/.test(line);
  for (const [i, line] of lines.entries()) {
    const next = lines[i + 1];
    if (next && open(line) && /^[\w-]+\s*:/.test(next))
      return `Line ${i + 1} needs a semicolon at the end.`;
  }
  for (const part of lines.join(' ').split(';')) {
    const match = part.trim().match(/^([\w-]+)\s*:\s*(.+)$/);
    if (!match) continue;
    const [, property, value] = match;
    if (property.startsWith('--')) continue;
    if (!supports(property, 'inherit'))
      return `The browser doesn’t know a property called “${property}”. Check the spelling.`;
    if (!supports(property, value))
      return `“${value}” is not a value for ${property}, so the browser skips this line.`;
  }
  return '';
}
