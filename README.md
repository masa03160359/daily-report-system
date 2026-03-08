# 営業日報システム

営業担当者が日々の営業活動を記録・報告し、上長が確認・コメントできるWebアプリケーションです。

## 📚 設計ドキュメント

全ての設計ドキュメントは `docs/` フォルダに格納されています。

- [docs/README.md](./docs/README.md) - ドキュメント全体の概要
- [docs/requirements.md](./docs/requirements.md) - 要件定義書
- [docs/screen_specifications.md](./docs/screen_specifications.md) - 画面定義書
- [docs/screen_transitions.md](./docs/screen_transitions.md) - 画面遷移図
- [docs/er_diagram.md](./docs/er_diagram.md) - ER図
- [docs/table_definitions.md](./docs/table_definitions.md) - テーブル定義書
- [docs/api_specifications.md](./docs/api_specifications.md) - API仕様書
- [docs/test_specifications.md](./docs/test_specifications.md) - テスト仕様書
- [docs/testing-guide.md](./docs/testing-guide.md) - テストガイド（実装方法）

## 🛠️ 技術スタック

- **言語**: TypeScript
- **フレームワーク**: Next.js (App Router)
- **UIコンポーネント**: shadcn/ui + Tailwind CSS
- **APIスキーマ定義**: OpenAPI (Zodによる検証)
- **DBスキーマ定義**: Prisma.js
- **テスト**: Vitest + Testing Library + MSW
- **デプロイ**: Google Cloud Run

## 🚀 セットアップ

### 前提条件

- Node.js 20.x 以上
- npm 10.x 以上

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

開発サーバーは [http://localhost:3000](http://localhost:3000) で起動します。

## 📝 スクリプト

### 開発

```bash
# 開発サーバーを起動
npm run dev

# 本番ビルド
npm run build

# 本番サーバーを起動
npm start
```

### Linter / Formatter

```bash
# ESLintでコードをチェック
npm run lint

# ESLintでコードをチェックして自動修正
npm run lint:fix

# Prettierでコードをフォーマット
npm run format

# Prettierでフォーマットをチェック（CIで使用）
npm run format:check

# TypeScriptの型チェック
npm run type-check
```

### テスト

```bash
# テストを実行
npm test

# テストをwatchモードで実行
npm test -- --watch

# テストをUIモードで実行
npm run test:ui

# カバレッジを含めてテストを実行
npm run test:coverage

# カバレッジレポートをブラウザで開く
open coverage/index.html
```

詳細は [docs/testing-guide.md](./docs/testing-guide.md) を参照してください。

## 📁 プロジェクト構造

```
daily_report/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # トップページ
│   └── globals.css        # グローバルスタイル
├── __tests__/             # テストファイル
│   ├── components/        # コンポーネントテスト
│   ├── lib/               # ユニットテスト
│   └── api/               # API統合テスト
├── lib/                   # ユーティリティ
│   └── test-utils.tsx     # テスト用ヘルパー
├── mocks/                 # MSW設定
│   ├── handlers.ts        # APIモックハンドラー
│   ├── server.ts          # Node.js用MSWサーバー
│   └── browser.ts         # ブラウザ用MSWワーカー
├── docs/                  # 設計ドキュメント
│   ├── README.md
│   ├── requirements.md
│   ├── screen_specifications.md
│   ├── screen_transitions.md
│   ├── er_diagram.md
│   ├── table_definitions.md
│   ├── api_specifications.md
│   ├── test_specifications.md
│   └── testing-guide.md
├── .eslintrc.json         # ESLint設定
├── .prettierrc            # Prettier設定
├── tsconfig.json          # TypeScript設定
├── next.config.js         # Next.js設定
├── tailwind.config.ts     # Tailwind CSS設定
├── vitest.config.ts       # Vitest設定
├── vitest.setup.ts        # Vitestセットアップ
└── package.json           # 依存関係とスクリプト
```

## 🎯 開発ガイドライン

### コーディング規約

- **TypeScript**: 厳格な型チェックを使用
- **ESLint**: コードの品質を保つためにlintを実行
- **Prettier**: コードフォーマットを統一
- **Tailwind CSS**: ユーティリティファーストのスタイリング

### コミット前のチェックリスト

コミット前に以下を実行してください：

```bash
npm run lint:fix      # コードの自動修正
npm run format        # コードのフォーマット
npm run type-check    # 型チェック
npm test -- --run     # テスト実行
```

または、まとめて実行：

```bash
npm run lint:fix && npm run format && npm run type-check && npm test -- --run
```

### VSCode推奨設定

`.vscode/settings.json`が自動的に設定されます：

- 保存時に自動フォーマット
- ESLintの自動修正
- Tailwind CSSのインテリセンス

### VSCode推奨拡張機能

- ESLint
- Prettier - Code formatter
- Tailwind CSS IntelliSense
- Prisma

## 🧪 テスト

### テスト環境

- **Vitest**: 高速テストランナー
- **Testing Library**: コンポーネントテスト
- **MSW**: APIモック
- **happy-dom**: ブラウザ環境シミュレーション

### テストの書き方

詳細は [docs/testing-guide.md](./docs/testing-guide.md) を参照してください。

#### コンポーネントテスト例

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@/lib/test-utils";
import MyComponent from "@/app/components/MyComponent";

describe("MyComponent", () => {
  it("should render correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
```

#### API統合テスト例

```typescript
import { describe, it, expect } from "vitest";

describe("API", () => {
  it("should return data", async () => {
    const response = await fetch("http://localhost:3000/api/data");
    const data = await response.json();
    expect(data.success).toBe(true);
  });
});
```

## 📖 参考資料

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Vitest Documentation](https://vitest.dev/)
- [Testing Library Documentation](https://testing-library.com/)
- [MSW Documentation](https://mswjs.io/)

## 📄 ライセンス

このプロジェクトは非公開プロジェクトです。
