function onOpen() {
  let ui = SpreadsheetApp.getUi();
  ui.createMenu('ファイル自動生成')
    .addItem('実行', 'exe')
    .addToUi();
}

const exe = () => {
  try{
    // シートからデータ取得、整形、JSON化
    const sheetData = new SheetData();
    const res = sheetData.fetch();
    const formattedData = sheetData.format(res);
    const json = sheetData.json(formattedData);

    // Googleドライブに出力
    const {year, menuNo , lKey} = res[0];

    const dir = `${lKey}運用/${year}/${menuNo}`;
    const fileName = 'templateData.tpl';

    const googleDrive = new GoogleDrive({dir, fileName, json});
    googleDrive.export();

    showDialog("成功", `Googleドライブへのファイル出力が完了しました。\n「${dir}/${fileName}」を確認してください。`);
  }catch(e) {
    console.error(e);
    showDialog("エラー", e.message);
  }
}