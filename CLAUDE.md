# CLAUDE.md

このファイルは、リポジトリ内のコードを扱う Claude Code (claude.ai/code) へのガイダンスを提供します。

## やり取りの言語

ユーザーとのやり取りは必ず**日本語**で行うこと。

## アプリの起動

ビルド不要。`index.html` をブラウザで直接開くか、任意の静的ファイルサーバーで配信する:

```
npx serve .
# または
python -m http.server
```

## アーキテクチャ

依存ライブラリ・フレームワークなしのシングルページ Vanilla JS Todo アプリ。

- `index.html` — アプリのシェルとマークアップ
- `script.js` — 状態管理とロジック全体
- `style.css` — スタイル全体

**`script.js` の状態モデル:**
- `todos` — `{ id, text, completed }` オブジェクトの配列（メモリ上）。`localStorage` のキー `todo-items-v1` に永続化
- `currentFilter` — `"all"` | `"active"` | `"completed"`

**データフロー:** `addTodo`・`toggleComplete`・`removeTodo`・`clearCompleted`・`setFilter` などの変更操作は、毎回 `saveTodos()` → `renderTodos()` の順に呼び出し、リスト DOM を全件再構築する。

`script.js:73` の `escapeHtml()` がユーザー入力を innerHTML に注入する前にサニタイズしている。
