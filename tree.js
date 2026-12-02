// Az ANTLR elemzési fája (parse tree) behúzott szövegként
export function parseTreeText(node, parser, depth = 0) {
  const pad = '  '.repeat(depth);
  if (node.symbol) {
    const name = parser.symbolicNames[node.symbol.type] ?? 'EOF';
    return `${pad}${name} '${node.getText()}'\n`;
  }
  return `${pad}${parser.ruleNames[node.ruleIndex]}\n` +
    (node.children ?? []).map(c => parseTreeText(c, parser, depth + 1)).join('');
}
  
// A saját AST behúzott szövegként
export function astText(n, depth = 0) {
  const pad = '  '.repeat(depth);
  if (n.type === 'Program') return 'Program\n' + n.body.map(c => astText(c, 1)).join('');

  const rep = n.repeat === Infinity ? '∞' : n.repeat;
  const tail = (n.repeat !== 1 ? ` repeat=${rep}` : '') + (n.delay ? ` delay=${n.delay}ms` : '');

  if (n.type === 'Block') return `${pad}Block${tail}\n` + n.body.map(c => astText(c, depth + 1)).join('');
  if (n.verb === 'jump')  return `${pad}Motion jump${tail}\n`;
  if (n.verb === 'crouch') return `${pad}Motion crouch ${n.dir}${tail}\n`;
  return `${pad}Motion ${n.verb} ${n.dir} ${n.value}${n.deg ? '°' : ''}${tail}\n`;
}