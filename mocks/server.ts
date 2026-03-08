import { setupServer } from "msw/node";
import { handlers } from "./handlers";

/**
 * Node.js環境用のMSWサーバー
 * テスト実行時に使用
 */
export const server = setupServer(...handlers);
