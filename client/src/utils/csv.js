// Quote CSV text and neutralize common spreadsheet formula prefixes.
export const csvText = (value) => {
  const text = String(value ?? '');
  const guarded = /^(?:[\t\r\n]|\s*[=+\-@＝＋－＠])/u.test(text) ? "'" + text : text;
  return '"' + guarded.replace(/"/g, '""') + '"';
};
