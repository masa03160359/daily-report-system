import { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react";

/**
 * カスタムレンダー関数
 * 必要に応じてProviderをラップできます
 */
function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) {
  return render(ui, { ...options });
}

// Testing Libraryの全てのエクスポートを再エクスポート
export * from "@testing-library/react";

// カスタムレンダーをrenderとしてエクスポート
export { customRender as render };
