# 営業日報システム API仕様書

## 📋 API概要

本ドキュメントは、営業日報システムのREST API仕様を定義します。

### ベースURL

```
開発環境: http://localhost:3000/api
本番環境: https://api.example.com/api
```

### APIバージョン

- Version: 1.0
- 最終更新: 2026-03-08

---

## 🔐 認証・認可

### 認証方式

- セッションベース認証（Cookie）
- または JWT（JSON Web Token）ベース認証

### 認証ヘッダー（JWT使用時）

```
Authorization: Bearer {token}
```

### セッション管理

- タイムアウト: 30分
- HTTPOnly Cookie使用

---

## 📊 共通仕様

### リクエストヘッダー

```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}  # JWT使用時
```

### レスポンス形式

#### 成功時

```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

#### エラー時

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": [ ... ]  // バリデーションエラー等の詳細
  }
}
```

### HTTPステータスコード

| コード | 説明                                       |
| ------ | ------------------------------------------ |
| 200    | 成功（GET、PUT）                           |
| 201    | 作成成功（POST）                           |
| 204    | 成功（レスポンスボディなし、DELETE）       |
| 400    | リクエストエラー（バリデーションエラー等） |
| 401    | 認証エラー（未ログイン）                   |
| 403    | 認可エラー（権限不足）                     |
| 404    | リソースが見つからない                     |
| 409    | 競合エラー（重複等）                       |
| 500    | サーバーエラー                             |

### ページネーション

リスト取得APIは以下のクエリパラメータでページネーションをサポート：

```
?page=1&limit=20
```

レスポンス：

```json
{
  "success": true,
  "data": {
    "items": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

---

## 🔑 認証API

### 1. ログイン

#### エンドポイント

```
POST /api/auth/login
```

#### 説明

メールアドレスとパスワードでログイン

#### リクエストボディ

```json
{
  "email": "yamada@example.com",
  "password": "password123"
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "user": {
      "salesId": 1,
      "salesName": "山田太郎",
      "email": "yamada@example.com",
      "department": "営業1課",
      "position": "課長",
      "isManager": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // JWT使用時
  },
  "message": "ログインに成功しました"
}
```

#### エラーレスポンス

```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "メールアドレスまたはパスワードが正しくありません"
  }
}
```

#### ステータスコード

- 200: 成功
- 400: バリデーションエラー
- 401: 認証失敗

---

### 2. ログアウト

#### エンドポイント

```
POST /api/auth/logout
```

#### 説明

ログアウト処理（セッション破棄）

#### リクエストボディ

なし

#### レスポンス（成功）

```json
{
  "success": true,
  "message": "ログアウトしました"
}
```

#### ステータスコード

- 200: 成功

---

### 3. ログインユーザー情報取得

#### エンドポイント

```
GET /api/auth/me
```

#### 説明

現在ログイン中のユーザー情報を取得

#### リクエストパラメータ

なし

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "salesId": 1,
    "salesName": "山田太郎",
    "email": "yamada@example.com",
    "department": "営業1課",
    "position": "課長",
    "isManager": true
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン

---

## 📝 日報API

### 1. 日報一覧取得

#### エンドポイント

```
GET /api/reports
```

#### 説明

日報の一覧を取得（一般ユーザーは自分の日報のみ、管理者は全日報）

#### クエリパラメータ

| パラメータ | 型      | 必須 | 説明                                  |
| ---------- | ------- | ---- | ------------------------------------- |
| page       | integer | ×    | ページ番号（デフォルト: 1）           |
| limit      | integer | ×    | 1ページあたりの件数（デフォルト: 20） |
| dateFrom   | date    | ×    | 検索開始日（YYYY-MM-DD）              |
| dateTo     | date    | ×    | 検索終了日（YYYY-MM-DD）              |
| salesId    | integer | ×    | 営業ID（管理者のみ指定可能）          |
| status     | string  | ×    | ステータス（draft/submitted）         |

#### リクエスト例

```
GET /api/reports?page=1&limit=20&dateFrom=2026-03-01&dateTo=2026-03-31
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "reportId": 1,
        "salesId": 1,
        "salesName": "山田太郎",
        "reportDate": "2026-03-08",
        "problem": "〇〇社との価格交渉が難航している...",
        "plan": "△△社へ提案書を持参する予定...",
        "status": "submitted",
        "visitCount": 3,
        "commentCount": 1,
        "createdAt": "2026-03-08T18:00:00Z",
        "updatedAt": "2026-03-08T18:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50,
      "totalPages": 3
    }
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン

---

### 2. 日報詳細取得

#### エンドポイント

```
GET /api/reports/:id
```

#### 説明

指定されたIDの日報詳細を取得

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 日報ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "reportId": 1,
    "salesId": 1,
    "salesName": "山田太郎",
    "reportDate": "2026-03-08",
    "problem": "〇〇社との価格交渉が難航している。競合他社との比較で価格面での優位性を示せていない。",
    "plan": "△△社へ提案書を持参する予定。新商品のデモも実施予定。",
    "status": "submitted",
    "visitRecords": [
      {
        "visitId": 1,
        "customerId": 1,
        "customerName": "田中次郎",
        "companyName": "株式会社ABC",
        "visitTime": "09:30:00",
        "visitContent": "新商品の提案を実施。興味を示していただけた。",
        "orderNumber": 1
      },
      {
        "visitId": 2,
        "customerId": 2,
        "customerName": "高橋美咲",
        "companyName": "株式会社XYZ",
        "visitTime": "14:00:00",
        "visitContent": "契約更新の打ち合わせ。来月再訪問予定。",
        "orderNumber": 2
      }
    ],
    "comments": [
      {
        "commentId": 1,
        "salesId": 1,
        "salesName": "佐藤次郎",
        "commentContent": "よく頑張りましたね。次回は価格以外のメリットも強調してみてください。",
        "createdAt": "2026-03-08T18:00:00Z"
      }
    ],
    "createdAt": "2026-03-08T17:00:00Z",
    "updatedAt": "2026-03-08T17:30:00Z"
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン
- 403: アクセス権限なし
- 404: 日報が見つからない

---

### 3. 日報作成

#### エンドポイント

```
POST /api/reports
```

#### 説明

新規日報を作成

#### リクエストボディ

```json
{
  "reportDate": "2026-03-08",
  "problem": "〇〇社との価格交渉が難航している。",
  "plan": "△△社へ提案書を持参する予定。",
  "status": "submitted",
  "visitRecords": [
    {
      "customerId": 1,
      "visitTime": "09:30",
      "visitContent": "新商品の提案を実施。興味を示していただけた。"
    },
    {
      "customerId": 2,
      "visitTime": "14:00",
      "visitContent": "契約更新の打ち合わせ。来月再訪問予定。"
    }
  ]
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "reportId": 1,
    "salesId": 1,
    "reportDate": "2026-03-08",
    "problem": "〇〇社との価格交渉が難航している。",
    "plan": "△△社へ提案書を持参する予定。",
    "status": "submitted",
    "createdAt": "2026-03-08T17:00:00Z"
  },
  "message": "日報を作成しました"
}
```

#### バリデーションエラー例

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "入力内容に誤りがあります",
    "details": [
      {
        "field": "reportDate",
        "message": "報告日は必須です"
      },
      {
        "field": "visitRecords",
        "message": "訪問記録は最低1件必要です"
      }
    ]
  }
}
```

#### ステータスコード

- 201: 作成成功
- 400: バリデーションエラー
- 401: 未ログイン
- 409: 同一日付の日報が既に存在

---

### 4. 日報更新

#### エンドポイント

```
PUT /api/reports/:id
```

#### 説明

既存の日報を更新

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 日報ID |

#### リクエストボディ

```json
{
  "problem": "〇〇社との価格交渉が難航している。追加の値引き要請があった。",
  "plan": "△△社へ提案書を持参する予定。新商品のデモも実施予定。",
  "status": "submitted",
  "visitRecords": [
    {
      "visitId": 1,
      "customerId": 1,
      "visitTime": "09:30",
      "visitContent": "新商品の提案を実施。興味を示していただけた。"
    },
    {
      "customerId": 3,
      "visitTime": "16:00",
      "visitContent": "新規訪問。担当者不在のため資料のみ配布。"
    }
  ]
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "reportId": 1,
    "salesId": 1,
    "reportDate": "2026-03-08",
    "problem": "〇〇社との価格交渉が難航している。追加の値引き要請があった。",
    "plan": "△△社へ提案書を持参する予定。新商品のデモも実施予定。",
    "status": "submitted",
    "updatedAt": "2026-03-08T19:00:00Z"
  },
  "message": "日報を更新しました"
}
```

#### ステータスコード

- 200: 更新成功
- 400: バリデーションエラー
- 401: 未ログイン
- 403: 更新権限なし
- 404: 日報が見つからない

---

### 5. 日報削除

#### エンドポイント

```
DELETE /api/reports/:id
```

#### 説明

指定されたIDの日報を削除

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 日報ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "message": "日報を削除しました"
}
```

#### ステータスコード

- 204: 削除成功
- 401: 未ログイン
- 403: 削除権限なし
- 404: 日報が見つからない

---

## 💬 コメントAPI

### 1. コメント一覧取得

#### エンドポイント

```
GET /api/reports/:reportId/comments
```

#### 説明

指定された日報のコメント一覧を取得

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| reportId   | integer | ○    | 日報ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "data": [
    {
      "commentId": 1,
      "reportId": 1,
      "salesId": 1,
      "salesName": "佐藤次郎",
      "commentContent": "よく頑張りましたね。次回は価格以外のメリットも強調してみてください。",
      "createdAt": "2026-03-08T18:00:00Z"
    }
  ]
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン
- 404: 日報が見つからない

---

### 2. コメント投稿

#### エンドポイント

```
POST /api/reports/:reportId/comments
```

#### 説明

指定された日報にコメントを投稿（管理者のみ）

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| reportId   | integer | ○    | 日報ID |

#### リクエストボディ

```json
{
  "commentContent": "よく頑張りましたね。次回は価格以外のメリットも強調してみてください。"
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "commentId": 1,
    "reportId": 1,
    "salesId": 1,
    "salesName": "佐藤次郎",
    "commentContent": "よく頑張りましたね。次回は価格以外のメリットも強調してみてください。",
    "createdAt": "2026-03-08T18:00:00Z"
  },
  "message": "コメントを投稿しました"
}
```

#### ステータスコード

- 201: 作成成功
- 400: バリデーションエラー
- 401: 未ログイン
- 403: 投稿権限なし（管理者のみ）
- 404: 日報が見つからない

---

## 👥 顧客マスタAPI

### 1. 顧客一覧取得

#### エンドポイント

```
GET /api/customers
```

#### 説明

顧客の一覧を取得

#### クエリパラメータ

| パラメータ   | 型      | 必須 | 説明                                  |
| ------------ | ------- | ---- | ------------------------------------- |
| page         | integer | ×    | ページ番号（デフォルト: 1）           |
| limit        | integer | ×    | 1ページあたりの件数（デフォルト: 20） |
| customerName | string  | ×    | 顧客名（部分一致検索）                |
| companyName  | string  | ×    | 会社名（部分一致検索）                |
| industry     | string  | ×    | 業種                                  |
| isActive     | boolean | ×    | 有効フラグ（デフォルト: true）        |

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "customerId": 1,
        "customerName": "田中次郎",
        "companyName": "株式会社ABC",
        "address": "東京都千代田区...",
        "phone": "03-1234-5678",
        "email": "tanaka@abc.com",
        "industry": "製造業",
        "isActive": true
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン

---

### 2. 顧客詳細取得

#### エンドポイント

```
GET /api/customers/:id
```

#### 説明

指定されたIDの顧客詳細を取得

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 顧客ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "customerId": 1,
    "customerName": "田中次郎",
    "companyName": "株式会社ABC",
    "address": "東京都千代田区...",
    "phone": "03-1234-5678",
    "email": "tanaka@abc.com",
    "industry": "製造業",
    "memo": "重要顧客。定期訪問が必要。",
    "isActive": true,
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2026-03-01T00:00:00Z"
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン
- 404: 顧客が見つからない

---

### 3. 顧客登録

#### エンドポイント

```
POST /api/customers
```

#### 説明

新規顧客を登録（管理者のみ）

#### リクエストボディ

```json
{
  "customerName": "田中次郎",
  "companyName": "株式会社ABC",
  "address": "東京都千代田区...",
  "phone": "03-1234-5678",
  "email": "tanaka@abc.com",
  "industry": "製造業",
  "memo": "重要顧客。定期訪問が必要。",
  "isActive": true
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "customerId": 1,
    "customerName": "田中次郎",
    "companyName": "株式会社ABC",
    "createdAt": "2026-03-08T10:00:00Z"
  },
  "message": "顧客を登録しました"
}
```

#### ステータスコード

- 201: 作成成功
- 400: バリデーションエラー
- 401: 未ログイン
- 403: 登録権限なし（管理者のみ）

---

### 4. 顧客更新

#### エンドポイント

```
PUT /api/customers/:id
```

#### 説明

既存の顧客情報を更新（管理者のみ）

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 顧客ID |

#### リクエストボディ

```json
{
  "customerName": "田中次郎",
  "companyName": "株式会社ABC",
  "address": "東京都千代田区...",
  "phone": "03-1234-5678",
  "email": "tanaka@abc.com",
  "industry": "製造業",
  "memo": "重要顧客。定期訪問が必要。",
  "isActive": true
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "customerId": 1,
    "customerName": "田中次郎",
    "companyName": "株式会社ABC",
    "updatedAt": "2026-03-08T11:00:00Z"
  },
  "message": "顧客情報を更新しました"
}
```

#### ステータスコード

- 200: 更新成功
- 400: バリデーションエラー
- 401: 未ログイン
- 403: 更新権限なし（管理者のみ）
- 404: 顧客が見つからない

---

### 5. 顧客削除

#### エンドポイント

```
DELETE /api/customers/:id
```

#### 説明

指定されたIDの顧客を削除（論理削除、管理者のみ）

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 顧客ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "message": "顧客を削除しました"
}
```

#### ステータスコード

- 204: 削除成功
- 401: 未ログイン
- 403: 削除権限なし（管理者のみ）
- 404: 顧客が見つからない

---

## 👔 営業マスタAPI

### 1. 営業一覧取得

#### エンドポイント

```
GET /api/sales
```

#### 説明

営業担当者の一覧を取得（管理者のみ）

#### クエリパラメータ

| パラメータ | 型      | 必須 | 説明                                  |
| ---------- | ------- | ---- | ------------------------------------- |
| page       | integer | ×    | ページ番号（デフォルト: 1）           |
| limit      | integer | ×    | 1ページあたりの件数（デフォルト: 20） |
| salesName  | string  | ×    | 営業名（部分一致検索）                |
| department | string  | ×    | 部署                                  |
| isActive   | boolean | ×    | 有効フラグ（デフォルト: true）        |

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "salesId": 1,
        "salesName": "山田太郎",
        "email": "yamada@example.com",
        "department": "営業1課",
        "position": "課長",
        "isManager": true,
        "isActive": true,
        "lastLoginAt": "2026-03-08T09:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50,
      "totalPages": 3
    }
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン
- 403: アクセス権限なし（管理者のみ）

---

### 2. 営業詳細取得

#### エンドポイント

```
GET /api/sales/:id
```

#### 説明

指定されたIDの営業担当者詳細を取得（管理者のみ）

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 営業ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "salesId": 1,
    "salesName": "山田太郎",
    "email": "yamada@example.com",
    "department": "営業1課",
    "position": "課長",
    "isManager": true,
    "isActive": true,
    "lastLoginAt": "2026-03-08T09:00:00Z",
    "createdAt": "2025-01-01T00:00:00Z",
    "updatedAt": "2026-03-01T00:00:00Z"
  }
}
```

#### ステータスコード

- 200: 成功
- 401: 未ログイン
- 403: アクセス権限なし（管理者のみ）
- 404: 営業担当者が見つからない

---

### 3. 営業登録

#### エンドポイント

```
POST /api/sales
```

#### 説明

新規営業担当者を登録（管理者のみ）

#### リクエストボディ

```json
{
  "salesName": "山田太郎",
  "email": "yamada@example.com",
  "password": "password123",
  "department": "営業1課",
  "position": "課長",
  "isManager": true,
  "isActive": true
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "salesId": 1,
    "salesName": "山田太郎",
    "email": "yamada@example.com",
    "createdAt": "2026-03-08T10:00:00Z"
  },
  "message": "営業担当者を登録しました"
}
```

#### ステータスコード

- 201: 作成成功
- 400: バリデーションエラー
- 401: 未ログイン
- 403: 登録権限なし（管理者のみ）
- 409: メールアドレスが既に登録済み

---

### 4. 営業更新

#### エンドポイント

```
PUT /api/sales/:id
```

#### 説明

既存の営業担当者情報を更新（管理者のみ）

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 営業ID |

#### リクエストボディ

```json
{
  "salesName": "山田太郎",
  "email": "yamada@example.com",
  "password": "newpassword123", // 省略時はパスワード変更なし
  "department": "営業1課",
  "position": "課長",
  "isManager": true,
  "isActive": true
}
```

#### レスポンス（成功）

```json
{
  "success": true,
  "data": {
    "salesId": 1,
    "salesName": "山田太郎",
    "email": "yamada@example.com",
    "updatedAt": "2026-03-08T11:00:00Z"
  },
  "message": "営業担当者情報を更新しました"
}
```

#### ステータスコード

- 200: 更新成功
- 400: バリデーションエラー
- 401: 未ログイン
- 403: 更新権限なし（管理者のみ）
- 404: 営業担当者が見つからない
- 409: メールアドレスが既に登録済み

---

### 5. 営業削除

#### エンドポイント

```
DELETE /api/sales/:id
```

#### 説明

指定されたIDの営業担当者を削除（論理削除、管理者のみ）

#### パスパラメータ

| パラメータ | 型      | 必須 | 説明   |
| ---------- | ------- | ---- | ------ |
| id         | integer | ○    | 営業ID |

#### レスポンス（成功）

```json
{
  "success": true,
  "message": "営業担当者を削除しました"
}
```

#### ステータスコード

- 204: 削除成功
- 401: 未ログイン
- 403: 削除権限なし（管理者のみ）
- 404: 営業担当者が見つからない

---

## 📊 エラーコード一覧

| エラーコード          | 説明                         |
| --------------------- | ---------------------------- |
| VALIDATION_ERROR      | バリデーションエラー         |
| INVALID_CREDENTIALS   | 認証情報が不正               |
| UNAUTHORIZED          | 未ログイン                   |
| FORBIDDEN             | アクセス権限なし             |
| NOT_FOUND             | リソースが見つからない       |
| DUPLICATE_ENTRY       | 重複エラー                   |
| INTERNAL_ERROR        | サーバー内部エラー           |
| REPORT_DATE_DUPLICATE | 同一日付の日報が既に存在     |
| EMAIL_ALREADY_EXISTS  | メールアドレスが既に登録済み |

---

## 🔒 権限マトリクス

| エンドポイント                 | 一般営業      | 管理者    |
| ------------------------------ | ------------- | --------- |
| POST /api/auth/login           | ○             | ○         |
| POST /api/auth/logout          | ○             | ○         |
| GET /api/auth/me               | ○             | ○         |
| GET /api/reports               | ○（自分のみ） | ○（全て） |
| GET /api/reports/:id           | ○（自分のみ） | ○         |
| POST /api/reports              | ○             | ○         |
| PUT /api/reports/:id           | ○（自分のみ） | ○         |
| DELETE /api/reports/:id        | ○（自分のみ） | ○         |
| GET /api/reports/:id/comments  | ○             | ○         |
| POST /api/reports/:id/comments | ×             | ○         |
| GET /api/customers             | ○             | ○         |
| GET /api/customers/:id         | ○             | ○         |
| POST /api/customers            | ×             | ○         |
| PUT /api/customers/:id         | ×             | ○         |
| DELETE /api/customers/:id      | ×             | ○         |
| GET /api/sales                 | ×             | ○         |
| GET /api/sales/:id             | ×             | ○         |
| POST /api/sales                | ×             | ○         |
| PUT /api/sales/:id             | ×             | ○         |
| DELETE /api/sales/:id          | ×             | ○         |

---

## 📝 バリデーションルール

### 日報作成・更新

- `reportDate`: 必須、日付形式、未来日不可、重複不可（同一営業・同一日付）
- `problem`: 最大2000文字
- `plan`: 最大2000文字
- `status`: "draft" または "submitted"
- `visitRecords`: 最低1件必須
  - `customerId`: 必須
  - `visitTime`: 必須、時刻形式
  - `visitContent`: 必須、最大500文字

### 顧客登録・更新

- `customerName`: 必須、最大100文字
- `companyName`: 必須、最大200文字
- `address`: 最大255文字
- `phone`: 電話番号形式、最大20文字
- `email`: メールアドレス形式、最大255文字
- `industry`: 最大100文字
- `memo`: 最大1000文字

### 営業登録・更新

- `salesName`: 必須、最大100文字
- `email`: 必須、メールアドレス形式、重複不可、最大255文字
- `password`: 新規登録時必須、最小8文字、英数字記号を含む
- `department`: 必須、最大100文字
- `position`: 最大100文字

### コメント投稿

- `commentContent`: 必須、最大1000文字

---

## 📌 実装時の注意事項

### セキュリティ

- パスワードは必ずbcryptでハッシュ化
- SQLインジェクション対策（プリペアドステートメント使用）
- XSS対策（入力値のサニタイズ）
- CSRF対策（トークン検証）
- レート制限の実装（API呼び出し制限）

### パフォーマンス

- データベースクエリの最適化
- インデックスの適切な設定
- N+1問題の回避
- キャッシュの活用

### ログ

- APIアクセスログの記録
- エラーログの記録
- 個人情報のマスキング

---

**作成日**: 2026-03-08
**バージョン**: 1.0
