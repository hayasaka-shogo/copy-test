# プロジェクトタイトル

GAS（Google Apps Script）を用いたWebアプリケーションおよびLPテンプレート出力システムのプロジェクトです。

## 🛠 開発環境の構築（clasp）

当プロジェクトは、ローカル環境（VSCode等）での開発を快適に行うために Google 公式のCLIツール `clasp` を使用しています。

### 1. 事前準備

Node.jsがインストールされている環境で、ターミナルから以下のコマンドを実行し `clasp` をインストールします。

```bash
npm install -g @google/clasp
```

※あわせて、[Google Apps Script ユーザー設定画面](https://script.google.com/home/usersettings) にアクセスし、「Google Apps Script API」を **オン** にしてください。

### 2. Googleアカウントの認証

以下のコマンドを実行し、ブラウザで対象のGoogleアカウントにログインしてアクセスを許可します。

```bash
clasp login
```

---

## 💻 開発ワークフロー

基本的にはローカルでコードを編集し、Google Apps Script（GAS）環境へプッシュ（アップロード）する形で開発を進めます。

### よく使うコマンド

* **`clasp push`**
  ローカルの変更をGASプロジェクトへ反映（上書き）します。
* **`clasp push -w`**
  監視（Watch）モードです。エディタでファイルを保存するたびに、自動で `push` が実行されます。開発中はこのコマンドを起動しっぱなしにするのがおすすめです。
* **`clasp pull`**
  GASエディタ（ブラウザ側）で直接コードを修正した場合に、その変更をローカルへダウンロードして同期します。

