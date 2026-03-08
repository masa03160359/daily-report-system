# テストガイド

営業日報システムのテスト実施ガイド

## 📚 目次

1. [テスト環境](#テスト環境)
2. [テストの実行方法](#テストの実行方法)
3. [テストの種類](#テストの種類)
4. [テストの書き方](#テストの書き方)
5. [MSW（Mock Service Worker）](#mswmock-service-worker)
6. [カバレッジ](#カバレッジ)

---

## テスト環境

### 使用ライブラリ

| ライブラリ                      | 用途                                                 |
| ------------------------------- | ---------------------------------------------------- |
| **Vitest**                      | テストランナー（Jest互換の高速テストフレームワーク） |
| **@testing-library/react**      | Reactコンポーネントのテスト                          |
| **@testing-library/user-event** | ユーザーインタラクションのシミュレーション           |
| **@testing-library/jest-dom**   | カスタムマッチャー（toBeInTheDocumentなど）          |
| **MSW**                         | APIモック（Mock Service Worker）                     |
| **jsdom**                       | ブラウザ環境のシミュレーション                       |

---

## テストの実行方法

### 基本コマンド

```bash
# すべてのテストを実行
npm test

# テストをwatchモードで実行（ファイル変更時に自動再実行）
npm test -- --watch

# 特定のテストファイルのみ実行
npm test -- __tests__/components/page.test.tsx

# UIモードでテストを実行（ブラウザで結果を確認）
npm run test:ui

# カバレッジを含めてテストを実行
npm run test:coverage
```

### テストのフィルタリング

```bash
# 特定の describe/it ブロックのみ実行
npm test -- -t "should render the title"

# 特定のディレクトリ内のテストのみ実行
npm test -- __tests__/api/

# 変更されたファイルに関連するテストのみ実行
npm test -- --changed
```

---

## テストの種類

### 1. ユニットテスト

個別の関数やクラスをテストします。

**ファイル配置**: `__tests__/lib/`

**例**: `__tests__/lib/sample.test.ts`

```typescript
import { describe, it, expect } from "vitest";

function add(a: number, b: number): number {
  return a + b;
}

describe("add function", () => {
  it("should add two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });
});
```

### 2. コンポーネントテスト

Reactコンポーネントの描画とユーザーインタラクションをテストします。

**ファイル配置**: `__tests__/components/`

**例**: `__tests__/components/page.test.tsx`

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@/lib/test-utils";
import Home from "@/app/page";

describe("Home Page", () => {
  it("should render the title", () => {
    render(<Home />);

    const title = screen.getByRole("heading", { level: 1 });
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent("営業日報システム");
  });
});
```

### 3. API統合テスト

APIエンドポイントの動作をテストします（MSWを使用）。

**ファイル配置**: `__tests__/api/`

**例**: `__tests__/api/auth.test.ts`

```typescript
import { describe, it, expect } from "vitest";

describe("Auth API", () => {
  it("should login successfully", async () => {
    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "yamada@example.com",
        password: "password123",
      }),
    });

    const data = await response.json();
    expect(data.success).toBe(true);
  });
});
```

---

## テストの書き方

### 基本構造

```typescript
import { describe, it, expect, beforeEach, afterEach } from "vitest";

describe("テスト対象の名前", () => {
  // 各テストの前に実行
  beforeEach(() => {
    // セットアップ処理
  });

  // 各テストの後に実行
  afterEach(() => {
    // クリーンアップ処理
  });

  it("should do something", () => {
    // Arrange（準備）
    const input = 5;

    // Act（実行）
    const result = someFunction(input);

    // Assert（検証）
    expect(result).toBe(10);
  });
});
```

### よく使うマッチャー

```typescript
// 値の比較
expect(value).toBe(5); // 厳密等価（===）
expect(value).toEqual({ a: 1, b: 2 }); // 深い等価
expect(value).not.toBe(10); // 否定

// 真偽値
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();

// 数値
expect(value).toBeGreaterThan(5);
expect(value).toBeLessThan(10);
expect(value).toBeCloseTo(0.3, 5); // 浮動小数点の比較

// 文字列
expect(text).toContain("substring");
expect(text).toMatch(/regex/);

// 配列
expect(array).toHaveLength(3);
expect(array).toContain(item);

// オブジェクト
expect(obj).toHaveProperty("key");
expect(obj).toHaveProperty("key", "value");

// 関数
expect(fn).toThrow();
expect(fn).toThrow("error message");
```

### jest-dom カスタムマッチャー

```typescript
// DOM要素
expect(element).toBeInTheDocument();
expect(element).toBeVisible();
expect(element).toBeDisabled();
expect(element).toBeEnabled();
expect(element).toHaveClass("className");
expect(element).toHaveTextContent("text");
expect(element).toHaveAttribute("attr", "value");
expect(input).toHaveValue("value");
```

### ユーザーインタラクションのテスト

```typescript
import { render, screen } from "@/lib/test-utils";
import userEvent from "@testing-library/user-event";

it("should handle click event", async () => {
  const user = userEvent.setup();
  render(<Button />);

  const button = screen.getByRole("button");
  await user.click(button);

  expect(button).toHaveTextContent("Clicked");
});

it("should handle input", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  const input = screen.getByLabelText("Email");
  await user.type(input, "test@example.com");

  expect(input).toHaveValue("test@example.com");
});
```

---

## MSW（Mock Service Worker）

### 概要

MSWはAPIリクエストをインターセプトし、モックレスポンスを返すライブラリです。

### ハンドラーの定義

`mocks/handlers.ts`でAPIエンドポイントのモックを定義します。

```typescript
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/users", () => {
    return HttpResponse.json({
      users: [
        { id: 1, name: "John" },
        { id: 2, name: "Jane" },
      ],
    });
  }),

  http.post("/api/login", async ({ request }) => {
    const body = await request.json();

    if (body.email === "valid@example.com") {
      return HttpResponse.json({ success: true });
    }

    return HttpResponse.json(
      { success: false, error: "Invalid credentials" },
      { status: 401 }
    );
  }),
];
```

### テストごとにハンドラーをオーバーライド

```typescript
import { server } from "@/mocks/server";
import { http, HttpResponse } from "msw";

it("should handle error response", async () => {
  // このテストのみエラーレスポンスを返す
  server.use(
    http.get("/api/users", () => {
      return HttpResponse.json({ error: "Server error" }, { status: 500 });
    })
  );

  // テスト実行...
});
```

### 開発環境でのAPIモック

開発時にもMSWを使用してAPIをモックできます。

1. `app/providers.tsx`を作成:

```typescript
"use client";

import { useEffect } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      import("@/mocks/browser").then(({ worker }) => {
        worker.start();
      });
    }
  }, []);

  return <>{children}</>;
}
```

2. `app/layout.tsx`で使用:

```typescript
import { Providers } from "./providers";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

---

## カバレッジ

### カバレッジレポートの生成

```bash
npm run test:coverage
```

### カバレッジレポートの確認

テスト実行後、`coverage/`ディレクトリにHTMLレポートが生成されます。

```bash
# ブラウザでレポートを開く
open coverage/index.html
```

### カバレッジ目標

| 指標              | 目標    |
| ----------------- | ------- |
| 文（Statements）  | 80%以上 |
| 分岐（Branches）  | 75%以上 |
| 関数（Functions） | 80%以上 |
| 行（Lines）       | 80%以上 |

### カバレッジ除外設定

`vitest.config.ts`で除外ファイルを設定:

```typescript
export default defineConfig({
  test: {
    coverage: {
      exclude: [
        "node_modules/",
        "**/*.config.{js,ts}",
        "**/types.ts",
        "**/*.d.ts",
      ],
    },
  },
});
```

---

## ベストプラクティス

### 1. テストの命名規則

```typescript
// ❌ Bad
it("test 1", () => { ... });

// ✅ Good
it("should return user data when valid ID is provided", () => { ... });
```

### 2. Arrange-Act-Assert パターン

```typescript
it("should calculate total price", () => {
  // Arrange（準備）
  const items = [
    { price: 100, quantity: 2 },
    { price: 200, quantity: 1 },
  ];

  // Act（実行）
  const total = calculateTotal(items);

  // Assert（検証）
  expect(total).toBe(400);
});
```

### 3. 一つのテストで一つのことをテスト

```typescript
// ❌ Bad
it("should handle user creation and deletion", () => {
  const user = createUser();
  expect(user).toBeDefined();
  deleteUser(user.id);
  expect(getUser(user.id)).toBeNull();
});

// ✅ Good
describe("User management", () => {
  it("should create user", () => {
    const user = createUser();
    expect(user).toBeDefined();
  });

  it("should delete user", () => {
    const user = createUser();
    deleteUser(user.id);
    expect(getUser(user.id)).toBeNull();
  });
});
```

### 4. テストの独立性を保つ

各テストは他のテストに依存せず、独立して実行できる必要があります。

```typescript
// ✅ Good
describe("Shopping cart", () => {
  let cart;

  beforeEach(() => {
    // 各テストで新しいカートを作成
    cart = new ShoppingCart();
  });

  it("should add item", () => {
    cart.addItem({ id: 1, name: "Item" });
    expect(cart.items).toHaveLength(1);
  });

  it("should remove item", () => {
    cart.addItem({ id: 1, name: "Item" });
    cart.removeItem(1);
    expect(cart.items).toHaveLength(0);
  });
});
```

### 5. 非同期テストの扱い

```typescript
// Promiseを返す
it("should fetch user data", () => {
  return fetchUser(1).then((user) => {
    expect(user.name).toBe("John");
  });
});

// async/await を使用
it("should fetch user data", async () => {
  const user = await fetchUser(1);
  expect(user.name).toBe("John");
});
```

---

## トラブルシューティング

### よくあるエラー

#### 1. "Cannot find module"

```bash
# tsconfig.jsonのpathsが正しく設定されているか確認
# vitest.config.tsのresolve.aliasも確認
```

#### 2. "ReferenceError: document is not defined"

```bash
# vitest.config.tsでenvironment: "jsdom"が設定されているか確認
```

#### 3. MSWのハンドラーが動作しない

```bash
# vitest.setup.tsでserver.listen()が呼ばれているか確認
# afterEach()でserver.resetHandlers()が呼ばれているか確認
```

---

## 参考資料

- [Vitest公式ドキュメント](https://vitest.dev/)
- [Testing Library公式ドキュメント](https://testing-library.com/)
- [MSW公式ドキュメント](https://mswjs.io/)
- [jest-dom GitHub](https://github.com/testing-library/jest-dom)

---

**作成日**: 2026-03-08
**バージョン**: 1.0
