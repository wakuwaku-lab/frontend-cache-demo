# フロントエンドキャッシュデモ

Webアプリケーションにおける6つのキャッシュレベルをインタラクティブに学ぶデモアプリケーションです。

## キャッシュレベル

1. **コンポーネントキャッシュ** - React.memo、useMemo、useCallbackによるUI再レンダリングの最適化
2. **ランタイムメモリキャッシュ** - APIレスポンスや計算結果をRAMに一時保存
3. **永続キャッシュ** - localStorage/IndexedDBによるデータ永続化
4. **Service Workerキャッシュ** - プロキシーレイヤーによるネットワークリクエスト制御
5. **HTTPキャッシュ** - Cache-Control、ETagによるブラウザ組み込みキャッシュ
6. **CDNエッジキャッシュ** - 世界に分布するCDNサーバーによるキャッシュ

## 実行方法

### 簡易サーバーを使う

```bash
cd frontend-cache-demo
python3 -m http.server 8080
```

ブラウザで http://localhost:8080 にアクセスしてください。

### Dockerを使う

```bash
cd frontend-cache-demo
docker-compose up
```

ブラウザで http://localhost:8080 にアクセスしてください。

## 機能

- 各キャッシュレベルのインタラクティブなテスト
- 3言語対応（日本語、英语、中文）
- デフォルト言語：日本語
- キャッシュ動作の可視化

## 技術スタック

- Vanilla JavaScript
- HTML5/CSS3
- Service Worker API
- localStorage API

---

**Author:** [exia.huang](https://github.com/exiahuang)  
**Project:** [frontend-cache-demo slide](https://wakuwaku-lab.github.io/frontend-cache-demo)
**App:** [frontend-cache-demo app.html](https://wakuwaku-lab.github.io/frontend-cache-demo/app.html)
