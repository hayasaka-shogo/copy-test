class SheetData {
  constructor() {
    this.sql = new SpreadSheetsSQL(SHEET_ID, SHEET_NAME);
  }

  fetch() {
    const query = `target = true`;
    const res = this.sql.select(["target", "year", "menuNo", "lKey", "mKey", "itemCode", "recommends"]).filter(query).result();

    if (res.length === 0) throw new Error('該当号のデータがありません。シートが正しく入力されているかご確認ください。');

    const isAllCommon = res.every(item =>
      item.year === res[0].year &&
      item.menuNo === res[0].menuNo &&
      item.lKey === res[0].lKey
    );

    if (!isAllCommon) throw new Error("チェックミスの可能性があります。年、号、Lキーが全ての行で共通であることを確認してください。");

    return res;
  }

  format(res) {
    const formattedData = {}
    res.forEach((val, index) => {
      const { mKey, itemCode, recommends } = val;

      const itemData = {
        id: index,
        itemCode,
        recommends: getBracketStr(recommends)
      };

      formattedData[mKey] = [...(formattedData[mKey] || []), itemData];
    });

    return formattedData;
  }

  json(data) {
    return JSON.stringify(data, null, 2);
  }

}

const debugSheetData = () => {
  const sheetData = new SheetData({ year: "2026", menuNo: "126" });
  const res = sheetData.fetch();
  const formatted = sheetData.format(res);
  const json = sheetData.json(formatted);
  console.log(json);
}