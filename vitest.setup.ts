import { expect, beforeAll, afterEach, afterAll } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from "@testing-library/jest-dom/matchers";
import { server } from "./mocks/server";

// jest-domのマッチャーを追加
expect.extend(matchers);

// MSWサーバーのセットアップ
beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

// 各テスト後にクリーンアップ
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

// すべてのテスト終了後にサーバーをクローズ
afterAll(() => {
  server.close();
});
