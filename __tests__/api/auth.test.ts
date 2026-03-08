import { describe, it, expect } from "vitest";

/**
 * API統合テストのサンプル
 * MSWを使用してAPIレスポンスをモック
 */

describe("Auth API", () => {
  const baseUrl = "http://localhost:3000/api";

  describe("POST /api/auth/login", () => {
    it("should login successfully with valid credentials", async () => {
      const response = await fetch(`${baseUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "yamada@example.com",
          password: "password123",
        }),
      });

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.user.salesName).toBe("山田太郎");
      expect(data.data.token).toBeDefined();
    });

    it("should fail with invalid credentials", async () => {
      const response = await fetch(`${baseUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "wrong@example.com",
          password: "wrongpassword",
        }),
      });

      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.success).toBe(false);
      expect(data.error.code).toBe("INVALID_CREDENTIALS");
    });
  });

  describe("POST /api/auth/logout", () => {
    it("should logout successfully", async () => {
      const response = await fetch(`${baseUrl}/auth/logout`, {
        method: "POST",
      });

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.message).toBe("ログアウトしました");
    });
  });

  describe("GET /api/auth/me", () => {
    it("should return current user info", async () => {
      const response = await fetch(`${baseUrl}/auth/me`);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.salesId).toBe(1);
      expect(data.data.salesName).toBe("山田太郎");
    });
  });
});
