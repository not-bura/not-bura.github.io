# not-bura.github.io

ゲームクライアントエンジニアのポートフォリオ。

## ローカルプレビュー

このディレクトリで以下を実行し、ブラウザーで http://localhost:8000/ を開く。

```sh
python -m http.server 8000
```

ビルドやパッケージのインストールは不要。

## 構成

- `index.html`: トップページと公開プロフィール
- `assets/style.css`: レイアウト、配色、レスポンシブ対応
- `assets/main.js`: テーマ切り替え、スクロール連動効果
- `assets/images/<作品名>/` に作品ごとの画像を配置（小文字の英数字とハイフンで命名）
- `.nojekyll`: GitHub Pages の静的配信

## 公開

GitHub の Settings → Pages → Build and deployment で、Source を Deploy from a branch、Branch を main、フォルダーを / (root) に設定する。

公開先: https://not-bura.github.io/

## 更新

職務経歴や技術テーマは index.html の各セクションを更新する。
完成した成果物を追加する際は、実際のリポジトリ・技術記事・実測値と結び付ける。
未公開業務の機密情報は追加しない。
