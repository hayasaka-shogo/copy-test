// 括弧内の文字列を取得する関数
const getBracketStr = (str) => {
  const regex = /\[(.*?)\]/g;
  const matches = [];
  let match;

  while ((match = regex.exec(str)) !== null) {
    matches.push(match[1]);
  }

  if (matches.length === 0) return null;

  return matches;
}

// ダイアログ表示
const showDialog = (title, contents) => {
  const ui = SpreadsheetApp.getUi();
  ui.alert(title, contents, ui.ButtonSet.OK);
}