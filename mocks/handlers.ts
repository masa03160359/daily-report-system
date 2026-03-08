import { http, HttpResponse } from "msw";

/**
 * MSW（Mock Service Worker）のリクエストハンドラー
 * APIエンドポイントのモックを定義
 */

const baseUrl = "http://localhost:3000/api";

export const handlers = [
  // 認証API
  http.post(`${baseUrl}/auth/login`, async ({ request }) => {
    const body = await request.json();

    // モックの認証ロジック
    if (
      body &&
      typeof body === "object" &&
      "email" in body &&
      body.email === "yamada@example.com" &&
      "password" in body &&
      body.password === "password123"
    ) {
      return HttpResponse.json({
        success: true,
        data: {
          user: {
            salesId: 1,
            salesName: "山田太郎",
            email: "yamada@example.com",
            department: "営業1課",
            position: "課長",
            isManager: true,
          },
          token: "mock-jwt-token",
        },
        message: "ログインに成功しました",
      });
    }

    return HttpResponse.json(
      {
        success: false,
        error: {
          code: "INVALID_CREDENTIALS",
          message: "メールアドレスまたはパスワードが正しくありません",
        },
      },
      { status: 401 }
    );
  }),

  http.post(`${baseUrl}/auth/logout`, () => {
    return HttpResponse.json({
      success: true,
      message: "ログアウトしました",
    });
  }),

  http.get(`${baseUrl}/auth/me`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        salesId: 1,
        salesName: "山田太郎",
        email: "yamada@example.com",
        department: "営業1課",
        position: "課長",
        isManager: true,
      },
    });
  }),

  // 日報API
  http.get(`${baseUrl}/reports`, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const limit = Number(url.searchParams.get("limit")) || 20;

    return HttpResponse.json({
      success: true,
      data: {
        items: [
          {
            reportId: 1,
            salesId: 1,
            salesName: "山田太郎",
            reportDate: "2026-03-08",
            problem: "〇〇社との価格交渉が難航している...",
            plan: "△△社へ提案書を持参する予定...",
            status: "submitted",
            visitCount: 3,
            commentCount: 1,
            createdAt: "2026-03-08T18:00:00Z",
            updatedAt: "2026-03-08T18:00:00Z",
          },
        ],
        pagination: {
          page,
          limit,
          total: 50,
          totalPages: 3,
        },
      },
    });
  }),

  http.get(`${baseUrl}/reports/:id`, ({ params }) => {
    const { id } = params;

    return HttpResponse.json({
      success: true,
      data: {
        reportId: Number(id),
        salesId: 1,
        salesName: "山田太郎",
        reportDate: "2026-03-08",
        problem: "〇〇社との価格交渉が難航している。",
        plan: "△△社へ提案書を持参する予定。",
        status: "submitted",
        visitRecords: [
          {
            visitId: 1,
            customerId: 1,
            customerName: "田中次郎",
            companyName: "株式会社ABC",
            visitTime: "09:30:00",
            visitContent: "新商品の提案を実施。",
            orderNumber: 1,
          },
        ],
        comments: [],
        createdAt: "2026-03-08T17:00:00Z",
        updatedAt: "2026-03-08T17:30:00Z",
      },
    });
  }),

  // 顧客API
  http.get(`${baseUrl}/customers`, ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const limit = Number(url.searchParams.get("limit")) || 20;

    return HttpResponse.json({
      success: true,
      data: {
        items: [
          {
            customerId: 1,
            customerName: "田中次郎",
            companyName: "株式会社ABC",
            phone: "03-1234-5678",
            email: "tanaka@abc.com",
            industry: "製造業",
            isActive: true,
          },
        ],
        pagination: {
          page,
          limit,
          total: 100,
          totalPages: 5,
        },
      },
    });
  }),
];
