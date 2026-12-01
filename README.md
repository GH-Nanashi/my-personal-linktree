# My Personal Linktree
## About
私(ななし / Nanashi)が所有するSNSアカウント等をまとめたものです。
あくまでも自分用に作ったものなので、他の方がフォークして使用することはあまり想定していません。

### ページ

- デザイン版: `/`
- 軽量版: `/minimal/`

ページ間は通常の相対リンクで移動できます。
軽量版は独立したHTMLファイルで、CSS・JavaScript・画像・外部リソースを読み込まないようになっています。

### GitHub Pages で公開

1. このリポジトリを GitHub に push します。
2. リポジトリの **Settings → Pages** を開きます。
3. **Build and deployment** の Source で **Deploy from a branch** を選びます。
4. 公開するブランチと `/ (root)` を選び、保存します。
5. 表示された Pages URL でルートと `/minimal/` の両方を確認します。

Project Site のサブパスでも動くよう、サイト内リンクとアセット参照には相対パスを使っています。

### SNSリンク

Design Versionでは、X、GitHub、YouTube、noteのSimple Icons SVGを `index.html` にインラインで表示し、名称とアカウント名も併記しています。
各ロゴは形状を変えず、単色の角丸タイルに収めています。
ガイドラインが不明なため、Twitchにはブランドロゴを使わず、配信を表す汎用のMaterial Icon `live_tv` を使用しています。このアイコンはGoogleのMaterial Design Iconsから取得したもので、Apache-2.0ライセンスのコピーを `assets/images/icons/LICENSE-APACHE-2.0.txt` に含めています。
どのアイコンも外部CDNや追加パッケージには依存しません。

ブランドロゴは各社の商標です。
詳細は[X](https://about.x.com/en/who-we-are/brand-toolkit)、[GitHub](https://brand.github.com/foundations/logo)、[YouTube](https://brand.youtube/color/)、[note](https://www.help-note.com/hc/ja/articles/360000235582-%E3%83%96%E3%83%A9%E3%83%B3%E3%83%89%E3%82%AC%E3%82%A4%E3%83%89%E3%83%A9%E3%82%A4%E3%83%B3-%E3%83%AD%E3%82%B4%E3%83%87%E3%83%BC%E3%82%BF-%E3%82%AB%E3%83%A9%E3%83%BC)、[Twitch](https://www.twitch.tv/p/en/legal/trademark/) の最新ガイドラインを確認してください。

### 構成

- `index.html`: デザイン版
- `minimal/index.html`: 軽量版
- `assets/css/`: デザイン版のスタイル
- `assets/js/`: デザイン版のプロフィール画像フォールバック
- `assets/images/icons/`: Design Versionのリンクカード用アイコン画像
- `.nojekyll`: GitHub PagesでJekyllの処理を使わない設定
