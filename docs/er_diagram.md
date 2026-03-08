# 営業日報システム ER図

## エンティティ関連図（Entity Relationship Diagram）

### ER図（Mermaid記法）

```mermaid
erDiagram
    Sales ||--o{ DailyReport : "作成する"
    Sales ||--o{ Comment : "投稿する"
    DailyReport ||--o{ VisitRecord : "含む"
    DailyReport ||--o{ Comment : "受ける"
    Customer ||--o{ VisitRecord : "訪問される"

    Sales {
        int sales_id PK "営業ID"
        string sales_name "営業名"
        string email "メールアドレス"
        string password_hash "パスワード（ハッシュ化）"
        string department "部署"
        string position "役職"
        boolean is_manager "管理者フラグ"
        boolean is_active "有効フラグ"
        datetime last_login_at "最終ログイン日時"
        datetime created_at "作成日時"
        datetime updated_at "更新日時"
    }

    Customer {
        int customer_id PK "顧客ID"
        string customer_name "顧客名"
        string company_name "会社名"
        string address "住所"
        string phone "電話番号"
        string email "メールアドレス"
        string industry "業種"
        text memo "備考"
        boolean is_active "有効フラグ"
        datetime created_at "作成日時"
        datetime updated_at "更新日時"
    }

    DailyReport {
        int report_id PK "日報ID"
        int sales_id FK "営業ID"
        date report_date "報告日"
        text problem "課題・相談"
        text plan "明日やること"
        string status "ステータス"
        datetime created_at "作成日時"
        datetime updated_at "更新日時"
    }

    VisitRecord {
        int visit_id PK "訪問記録ID"
        int report_id FK "日報ID"
        int customer_id FK "顧客ID"
        text visit_content "訪問内容"
        time visit_time "訪問時刻"
        int order_number "表示順"
        datetime created_at "作成日時"
    }

    Comment {
        int comment_id PK "コメントID"
        int report_id FK "日報ID"
        int sales_id FK "コメント者ID(上長)"
        text comment_content "コメント内容"
        datetime created_at "コメント日時"
    }
```

---

## エンティティ詳細

### 1. Sales（営業マスタ）

営業担当者の基本情報と認証情報を管理するテーブル

| カラム名      | データ型     | NULL     | デフォルト値      | 説明                                   |
| ------------- | ------------ | -------- | ----------------- | -------------------------------------- |
| sales_id      | INT          | NOT NULL | AUTO_INCREMENT    | 営業ID（主キー）                       |
| sales_name    | VARCHAR(100) | NOT NULL | -                 | 営業名                                 |
| email         | VARCHAR(255) | NOT NULL | -                 | メールアドレス（ログインID、ユニーク） |
| password_hash | VARCHAR(255) | NOT NULL | -                 | パスワード（bcryptでハッシュ化）       |
| department    | VARCHAR(100) | NOT NULL | -                 | 部署                                   |
| position      | VARCHAR(100) | NULL     | -                 | 役職                                   |
| is_manager    | BOOLEAN      | NOT NULL | FALSE             | 管理者フラグ                           |
| is_active     | BOOLEAN      | NOT NULL | TRUE              | 有効フラグ                             |
| last_login_at | DATETIME     | NULL     | -                 | 最終ログイン日時                       |
| created_at    | DATETIME     | NOT NULL | CURRENT_TIMESTAMP | 作成日時                               |
| updated_at    | DATETIME     | NOT NULL | CURRENT_TIMESTAMP | 更新日時                               |

**制約:**

- PRIMARY KEY: sales_id
- UNIQUE: email
- INDEX: email, department, is_active

---

### 2. Customer（顧客マスタ）

顧客の基本情報を管理するテーブル

| カラム名      | データ型     | NULL     | デフォルト値      | 説明             |
| ------------- | ------------ | -------- | ----------------- | ---------------- |
| customer_id   | INT          | NOT NULL | AUTO_INCREMENT    | 顧客ID（主キー） |
| customer_name | VARCHAR(100) | NOT NULL | -                 | 顧客名           |
| company_name  | VARCHAR(200) | NOT NULL | -                 | 会社名           |
| address       | VARCHAR(255) | NULL     | -                 | 住所             |
| phone         | VARCHAR(20)  | NULL     | -                 | 電話番号         |
| email         | VARCHAR(255) | NULL     | -                 | メールアドレス   |
| industry      | VARCHAR(100) | NULL     | -                 | 業種             |
| memo          | TEXT         | NULL     | -                 | 備考             |
| is_active     | BOOLEAN      | NOT NULL | TRUE              | 有効フラグ       |
| created_at    | DATETIME     | NOT NULL | CURRENT_TIMESTAMP | 作成日時         |
| updated_at    | DATETIME     | NOT NULL | CURRENT_TIMESTAMP | 更新日時         |

**制約:**

- PRIMARY KEY: customer_id
- INDEX: customer_name, company_name, industry, is_active

---

### 3. DailyReport（日報）

営業担当者の日報を管理するテーブル

| カラム名    | データ型    | NULL     | デフォルト値      | 説明                                           |
| ----------- | ----------- | -------- | ----------------- | ---------------------------------------------- |
| report_id   | INT         | NOT NULL | AUTO_INCREMENT    | 日報ID（主キー）                               |
| sales_id    | INT         | NOT NULL | -                 | 営業ID（外部キー）                             |
| report_date | DATE        | NOT NULL | -                 | 報告日                                         |
| problem     | TEXT        | NULL     | -                 | 課題・相談（2000文字まで）                     |
| plan        | TEXT        | NULL     | -                 | 明日やること（2000文字まで）                   |
| status      | VARCHAR(20) | NOT NULL | 'draft'           | ステータス（draft:下書き, submitted:提出済み） |
| created_at  | DATETIME    | NOT NULL | CURRENT_TIMESTAMP | 作成日時                                       |
| updated_at  | DATETIME    | NOT NULL | CURRENT_TIMESTAMP | 更新日時                                       |

**制約:**

- PRIMARY KEY: report_id
- FOREIGN KEY: sales_id REFERENCES Sales(sales_id)
- UNIQUE: (sales_id, report_date) - 1営業1日1件のみ
- INDEX: sales_id, report_date, status

---

### 4. VisitRecord（訪問記録）

日報に紐づく顧客訪問記録を管理するテーブル

| カラム名      | データ型 | NULL     | デフォルト値      | 説明                    |
| ------------- | -------- | -------- | ----------------- | ----------------------- |
| visit_id      | INT      | NOT NULL | AUTO_INCREMENT    | 訪問記録ID（主キー）    |
| report_id     | INT      | NOT NULL | -                 | 日報ID（外部キー）      |
| customer_id   | INT      | NOT NULL | -                 | 顧客ID（外部キー）      |
| visit_content | TEXT     | NOT NULL | -                 | 訪問内容（500文字まで） |
| visit_time    | TIME     | NOT NULL | -                 | 訪問時刻                |
| order_number  | INT      | NOT NULL | 0                 | 表示順                  |
| created_at    | DATETIME | NOT NULL | CURRENT_TIMESTAMP | 作成日時                |

**制約:**

- PRIMARY KEY: visit_id
- FOREIGN KEY: report_id REFERENCES DailyReport(report_id) ON DELETE CASCADE
- FOREIGN KEY: customer_id REFERENCES Customer(customer_id)
- INDEX: report_id, customer_id

---

### 5. Comment（コメント）

日報に対する上長からのコメントを管理するテーブル

| カラム名        | データ型 | NULL     | デフォルト値      | 説明                         |
| --------------- | -------- | -------- | ----------------- | ---------------------------- |
| comment_id      | INT      | NOT NULL | AUTO_INCREMENT    | コメントID（主キー）         |
| report_id       | INT      | NOT NULL | -                 | 日報ID（外部キー）           |
| sales_id        | INT      | NOT NULL | -                 | コメント者ID（外部キー）     |
| comment_content | TEXT     | NOT NULL | -                 | コメント内容（1000文字まで） |
| created_at      | DATETIME | NOT NULL | CURRENT_TIMESTAMP | コメント日時                 |

**制約:**

- PRIMARY KEY: comment_id
- FOREIGN KEY: report_id REFERENCES DailyReport(report_id) ON DELETE CASCADE
- FOREIGN KEY: sales_id REFERENCES Sales(sales_id)
- INDEX: report_id, created_at

---

## リレーションシップ

### 1. Sales（営業マスタ） 1:N DailyReport（日報）

- 1人の営業担当者は複数の日報を作成できる
- 1つの日報は1人の営業担当者に紐づく
- 外部キー: DailyReport.sales_id → Sales.sales_id

### 2. Sales（営業マスタ） 1:N Comment（コメント）

- 1人の営業担当者（上長）は複数のコメントを投稿できる
- 1つのコメントは1人の営業担当者に紐づく
- 外部キー: Comment.sales_id → Sales.sales_id

### 3. DailyReport（日報） 1:N VisitRecord（訪問記録）

- 1つの日報は複数の訪問記録を持つ
- 1つの訪問記録は1つの日報に紐づく
- 外部キー: VisitRecord.report_id → DailyReport.report_id
- CASCADE DELETE: 日報削除時、訪問記録も削除

### 4. DailyReport（日報） 1:N Comment（コメント）

- 1つの日報は複数のコメントを受ける
- 1つのコメントは1つの日報に紐づく
- 外部キー: Comment.report_id → DailyReport.report_id
- CASCADE DELETE: 日報削除時、コメントも削除

### 5. Customer（顧客マスタ） 1:N VisitRecord（訪問記録）

- 1つの顧客は複数の訪問記録を持つ
- 1つの訪問記録は1つの顧客に紐づく
- 外部キー: VisitRecord.customer_id → Customer.customer_id

---

## 業務ルール・制約

### 一意性制約

1. **営業マスタ**: メールアドレスは一意（ログインIDとして使用）
2. **日報**: (sales_id, report_date) の組み合わせは一意（1営業1日1件のみ）

### 参照整合性

1. 訪問記録は必ず有効な日報に紐づく
2. 訪問記録は必ず有効な顧客に紐づく
3. コメントは必ず有効な日報と営業担当者に紐づく

### カスケード削除

1. 日報を削除すると、紐づく訪問記録も削除される
2. 日報を削除すると、紐づくコメントも削除される

### 論理削除

1. 営業マスタ・顧客マスタは論理削除（is_active = FALSE）
2. 物理削除は行わず、データは保持する

---

## インデックス設計

### パフォーマンス向上のためのインデックス

1. **Sales**
   - email（ログイン時の検索用）
   - (department, is_active)（管理画面での検索用）

2. **Customer**
   - (customer_name, is_active)（検索用）
   - (company_name, is_active)（検索用）
   - (industry, is_active)（絞り込み用）

3. **DailyReport**
   - (sales_id, report_date)（日報一覧表示用、ユニーク制約）
   - (report_date, status)（期間検索用）

4. **VisitRecord**
   - report_id（日報に紐づく訪問記録の取得用）
   - customer_id（顧客別の訪問履歴取得用）

5. **Comment**
   - (report_id, created_at)（コメント一覧表示用）

---

## データサイズ見積もり

### 前提条件

- 営業担当者: 50名
- 顧客数: 1,000社
- 稼働日数: 年間240日

### 年間データ量

- 日報: 50名 × 240日 = 12,000件/年
- 訪問記録: 12,000件 × 平均3件 = 36,000件/年
- コメント: 12,000件 × 平均0.5件 = 6,000件/年

### 5年後のデータ量見積もり

- 日報: 60,000件
- 訪問記録: 180,000件
- コメント: 30,000件

**推定ストレージ**: 約500MB～1GB（テキストデータ中心のため）

---

**作成日**: 2026-03-08
**バージョン**: 1.0
