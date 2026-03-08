import { describe, it, expect } from "vitest";

/**
 * 日報API統合テスト
 */

describe("Reports API", () => {
  const baseUrl = "http://localhost:3000/api";

  describe("GET /api/reports", () => {
    it("should return list of reports with pagination", async () => {
      const response = await fetch(
        `${baseUrl}/reports?page=1&limit=20`
      );
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.items).toBeDefined();
      expect(Array.isArray(data.data.items)).toBe(true);
      expect(data.data.pagination).toBeDefined();
      expect(data.data.pagination.page).toBe(1);
      expect(data.data.pagination.limit).toBe(20);
    });

    it("should return report items with correct structure", async () => {
      const response = await fetch(`${baseUrl}/reports`);
      const data = await response.json();

      const firstItem = data.data.items[0];
      expect(firstItem).toHaveProperty("reportId");
      expect(firstItem).toHaveProperty("salesId");
      expect(firstItem).toHaveProperty("salesName");
      expect(firstItem).toHaveProperty("reportDate");
      expect(firstItem).toHaveProperty("problem");
      expect(firstItem).toHaveProperty("plan");
      expect(firstItem).toHaveProperty("status");
      expect(firstItem).toHaveProperty("visitCount");
      expect(firstItem).toHaveProperty("commentCount");
    });
  });

  describe("GET /api/reports/:id", () => {
    it("should return report details", async () => {
      const response = await fetch(`${baseUrl}/reports/1`);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.reportId).toBe(1);
      expect(data.data.salesName).toBe("山田太郎");
    });

    it("should include visit records", async () => {
      const response = await fetch(`${baseUrl}/reports/1`);
      const data = await response.json();

      expect(data.data.visitRecords).toBeDefined();
      expect(Array.isArray(data.data.visitRecords)).toBe(true);
      expect(data.data.visitRecords.length).toBeGreaterThan(0);

      const firstVisit = data.data.visitRecords[0];
      expect(firstVisit).toHaveProperty("visitId");
      expect(firstVisit).toHaveProperty("customerId");
      expect(firstVisit).toHaveProperty("customerName");
      expect(firstVisit).toHaveProperty("visitTime");
      expect(firstVisit).toHaveProperty("visitContent");
    });

    it("should include comments array", async () => {
      const response = await fetch(`${baseUrl}/reports/1`);
      const data = await response.json();

      expect(data.data.comments).toBeDefined();
      expect(Array.isArray(data.data.comments)).toBe(true);
    });
  });
});
