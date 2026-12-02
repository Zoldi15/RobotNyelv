// Az ANTLR elemzési fája (parse tree) szövegként
export function parseTreeText(node, parser, depth = 0) {
  const pad = '  '.repeat(depth);
  if (node.symbol) {
    const name = parser.symbolicNames[node.symbol.type] ?? 'EOF';
    return `${pad}${name} '${node.getText()}'\n`;
  }
  return `${pad}${parser.ruleNames[node.ruleIndex]}\n` +
    (node.children ?? []).map(c => parseTreeText(c, parser, depth + 1)).join('');
}

// AST JSON objektum ábrázolás
export const astJson = (ast, withPos = false) =>
  JSON.stringify(ast, (k, v) =>
    v === Infinity ? 'Infinity'
    : (!withPos && (k === 'line' || k === 'col')) ? undefined : v, 2);