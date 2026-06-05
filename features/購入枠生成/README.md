# 購入枠生成

[スプレッドシート](https://docs.google.com/spreadsheets/d/1vqxs-qlmFmoI4Amkp4j14OjhO3sj21tZYaH5yBL6kzM/edit?gid=0#gid=0)の指定データから購入枠生成用のテンプレートデータを作成し、Google ドライブへ出力します。


## 概要

- `main.js` の `exe()` を実行すると、スプレッドシートから購入枠候補データを取得します。
- 取得したデータは `SheetData` クラスで整形・JSON 変換されます。
- 変換後の JSON は `GoogleDrive` クラスにより `templateData.tpl` として Google ドライブへ出力されます。

## 実行手順

1. スプレッドシートを開く
2. メニューの「ファイル自動生成」>「実行」を選択
3. 実行後、Google ドライブ上の `Lキー運用/<year>/<menuNo>/templateData.tpl` に出力される

## 入力データ要件

`TABLE` シートに以下の列が必要です。

- `target`: 実行対象を判定するフラグ（`true`）
- `year`: 年
- `menuNo`: 号
- `lKey`: Lキー
- `mKey`: Mキー
- `itemCode`: 商品コード
- `recommends`: 推奨枠情報（`[A]` 形式の配列文字列）

### 注意点

- `target = true` で絞り込みます。
- 同じ実行内の全行で `year` / `menuNo` / `lKey` が共通である必要があります。
- 条件を満たさない場合はエラーになります。

## 出力内容

- `templateData.tpl` の中身は PHP の JSON パース形式で生成されます。
- 既存の `templateData.tpl` があれば削除し、新しいファイルを作成します。

## 付属モジュール

- `modules/sheetData.js`: シートからのデータ取得・整形・JSON 生成
- `modules/gogoleDrive.js`: Google ドライブへのファイル出力
- `utils/functions.js`: 括弧内文字列抽出とダイアログ表示
- `utils/constants.js`: `SHEET_ID` / `SHEET_NAME` 定義

