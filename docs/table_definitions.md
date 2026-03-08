# 営業日報システム テーブル定義書

## テーブル一覧

| No  | 物理名       | 論理名     | 説明                       |
| --- | ------------ | ---------- | -------------------------- |
| 1   | sales        | 営業マスタ | 営業担当者の情報を管理     |
| 2   | customer     | 顧客マスタ | 顧客の情報を管理           |
| 3   | daily_report | 日報       | 営業日報を管理             |
| 4   | visit_record | 訪問記録   | 顧客訪問の記録を管理       |
| 5   | comment      | コメント   | 日報に対するコメントを管理 |

---

## 1. sales（営業マスタ）

### テーブル概要

営業担当者の基本情報と認証情報を管理するテーブル

### テーブル定義

| No  | カラム物理名  | カラム論理名       | データ型 | 長さ | NULL     | デフォルト値      | 主キー | 外部キー | ユニーク | インデックス | 説明                             |
| --- | ------------- | ------------------ | -------- | ---- | -------- | ----------------- | ------ | -------- | -------- | ------------ | -------------------------------- |
| 1   | sales_id      | 営業ID             | INT      | -    | NOT NULL | AUTO_INCREMENT    | ○      | -        | -        | ○            | 営業ID（主キー）                 |
| 2   | sales_name    | 営業名             | VARCHAR  | 100  | NOT NULL | -                 | -      | -        | -        | -            | 営業担当者の氏名                 |
| 3   | email         | メールアドレス     | VARCHAR  | 255  | NOT NULL | -                 | -      | -        | ○        | ○            | メールアドレス（ログインID）     |
| 4   | password_hash | パスワードハッシュ | VARCHAR  | 255  | NOT NULL | -                 | -      | -        | -        | -            | パスワード（bcryptでハッシュ化） |
| 5   | department    | 部署               | VARCHAR  | 100  | NOT NULL | -                 | -      | -        | -        | ○            | 所属部署                         |
| 6   | position      | 役職               | VARCHAR  | 100  | NULL     | -                 | -      | -        | -        | -            | 役職                             |
| 7   | is_manager    | 管理者フラグ       | BOOLEAN  | -    | NOT NULL | FALSE             | -      | -        | -        | -            | 管理者権限の有無                 |
| 8   | is_active     | 有効フラグ         | BOOLEAN  | -    | NOT NULL | TRUE              | -      | -        | -        | ○            | 有効/無効                        |
| 9   | last_login_at | 最終ログイン日時   | DATETIME | -    | NULL     | -                 | -      | -        | -        | -            | 最終ログイン日時                 |
| 10  | created_at    | 作成日時           | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード作成日時                 |
| 11  | updated_at    | 更新日時           | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード更新日時                 |

### 制約

- **PRIMARY KEY**: sales_id
- **UNIQUE KEY**: email
- **INDEX**: email, department, is_active

### サンプルデータ

| sales_id | sales_name | email              | department | position | is_manager | is_active |
| -------- | ---------- | ------------------ | ---------- | -------- | ---------- | --------- |
| 1        | 山田太郎   | yamada@example.com | 営業1課    | 課長     | TRUE       | TRUE      |
| 2        | 佐藤花子   | sato@example.com   | 営業2課    | 主任     | FALSE      | TRUE      |
| 3        | 鈴木一郎   | suzuki@example.com | 営業1課    | 一般     | FALSE      | TRUE      |

---

## 2. customer（顧客マスタ）

### テーブル概要

顧客の基本情報を管理するテーブル

### テーブル定義

| No  | カラム物理名  | カラム論理名   | データ型 | 長さ | NULL     | デフォルト値      | 主キー | 外部キー | ユニーク | インデックス | 説明             |
| --- | ------------- | -------------- | -------- | ---- | -------- | ----------------- | ------ | -------- | -------- | ------------ | ---------------- |
| 1   | customer_id   | 顧客ID         | INT      | -    | NOT NULL | AUTO_INCREMENT    | ○      | -        | -        | ○            | 顧客ID（主キー） |
| 2   | customer_name | 顧客名         | VARCHAR  | 100  | NOT NULL | -                 | -      | -        | -        | ○            | 顧客の氏名       |
| 3   | company_name  | 会社名         | VARCHAR  | 200  | NOT NULL | -                 | -      | -        | -        | ○            | 会社名           |
| 4   | address       | 住所           | VARCHAR  | 255  | NULL     | -                 | -      | -        | -        | -            | 住所             |
| 5   | phone         | 電話番号       | VARCHAR  | 20   | NULL     | -                 | -      | -        | -        | -            | 電話番号         |
| 6   | email         | メールアドレス | VARCHAR  | 255  | NULL     | -                 | -      | -        | -        | -            | メールアドレス   |
| 7   | industry      | 業種           | VARCHAR  | 100  | NULL     | -                 | -      | -        | -        | ○            | 業種             |
| 8   | memo          | 備考           | TEXT     | -    | NULL     | -                 | -      | -        | -        | -            | その他メモ       |
| 9   | is_active     | 有効フラグ     | BOOLEAN  | -    | NOT NULL | TRUE              | -      | -        | -        | ○            | 有効/無効        |
| 10  | created_at    | 作成日時       | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード作成日時 |
| 11  | updated_at    | 更新日時       | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード更新日時 |

### 制約

- **PRIMARY KEY**: customer_id
- **INDEX**: customer_name, company_name, industry, is_active

### サンプルデータ

| customer_id | customer_name | company_name | phone        | industry   | is_active |
| ----------- | ------------- | ------------ | ------------ | ---------- | --------- |
| 1           | 田中次郎      | 株式会社ABC  | 03-1234-5678 | 製造業     | TRUE      |
| 2           | 高橋美咲      | 株式会社XYZ  | 03-9876-5432 | 小売業     | TRUE      |
| 3           | 伊藤健太      | 株式会社DEF  | 06-1111-2222 | サービス業 | TRUE      |

---

## 3. daily_report（日報）

### テーブル概要

営業担当者の日報を管理するテーブル

### テーブル定義

| No  | カラム物理名 | カラム論理名 | データ型 | 長さ | NULL     | デフォルト値      | 主キー | 外部キー | ユニーク | インデックス | 説明                          |
| --- | ------------ | ------------ | -------- | ---- | -------- | ----------------- | ------ | -------- | -------- | ------------ | ----------------------------- |
| 1   | report_id    | 日報ID       | INT      | -    | NOT NULL | AUTO_INCREMENT    | ○      | -        | -        | ○            | 日報ID（主キー）              |
| 2   | sales_id     | 営業ID       | INT      | -    | NOT NULL | -                 | -      | ○        | -        | ○            | 営業ID（外部キー）            |
| 3   | report_date  | 報告日       | DATE     | -    | NOT NULL | -                 | -      | -        | -        | ○            | 報告対象日                    |
| 4   | problem      | 課題・相談   | TEXT     | -    | NULL     | -                 | -      | -        | -        | -            | 今日の課題や相談事項          |
| 5   | plan         | 明日やること | TEXT     | -    | NULL     | -                 | -      | -        | -        | -            | 翌日の予定                    |
| 6   | status       | ステータス   | VARCHAR  | 20   | NOT NULL | 'draft'           | -      | -        | -        | ○            | ステータス（draft/submitted） |
| 7   | created_at   | 作成日時     | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード作成日時              |
| 8   | updated_at   | 更新日時     | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード更新日時              |

### 制約

- **PRIMARY KEY**: report_id
- **FOREIGN KEY**: sales_id REFERENCES sales(sales_id)
- **UNIQUE KEY**: (sales_id, report_date) ← 1営業1日1件のみ
- **INDEX**: sales_id, report_date, status
- **CHECK**: status IN ('draft', 'submitted')

### サンプルデータ

| report_id | sales_id | report_date | problem                  | plan                 | status    |
| --------- | -------- | ----------- | ------------------------ | -------------------- | --------- |
| 1         | 1        | 2026-03-08  | 〇〇社との価格交渉が難航 | △△社へ提案書持参     | submitted |
| 2         | 2        | 2026-03-08  | 新規顧客開拓の進捗が遅い | リスト作成と電話アポ | submitted |
| 3         | 3        | 2026-03-08  | 特になし                 | □□社の定期訪問       | draft     |

---

## 4. visit_record（訪問記録）

### テーブル概要

日報に紐づく顧客訪問記録を管理するテーブル

### テーブル定義

| No  | カラム物理名  | カラム論理名 | データ型 | 長さ | NULL     | デフォルト値      | 主キー | 外部キー | ユニーク | インデックス | 説明                 |
| --- | ------------- | ------------ | -------- | ---- | -------- | ----------------- | ------ | -------- | -------- | ------------ | -------------------- |
| 1   | visit_id      | 訪問記録ID   | INT      | -    | NOT NULL | AUTO_INCREMENT    | ○      | -        | -        | ○            | 訪問記録ID（主キー） |
| 2   | report_id     | 日報ID       | INT      | -    | NOT NULL | -                 | -      | ○        | -        | ○            | 日報ID（外部キー）   |
| 3   | customer_id   | 顧客ID       | INT      | -    | NOT NULL | -                 | -      | ○        | -        | ○            | 顧客ID（外部キー）   |
| 4   | visit_content | 訪問内容     | TEXT     | -    | NOT NULL | -                 | -      | -        | -        | -            | 訪問内容の詳細       |
| 5   | visit_time    | 訪問時刻     | TIME     | -    | NOT NULL | -                 | -      | -        | -        | -            | 訪問した時刻         |
| 6   | order_number  | 表示順       | INT      | -    | NOT NULL | 0                 | -      | -        | -        | -            | 訪問記録の表示順     |
| 7   | created_at    | 作成日時     | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | -            | レコード作成日時     |

### 制約

- **PRIMARY KEY**: visit_id
- **FOREIGN KEY**: report_id REFERENCES daily_report(report_id) ON DELETE CASCADE
- **FOREIGN KEY**: customer_id REFERENCES customer(customer_id)
- **INDEX**: report_id, customer_id

### サンプルデータ

| visit_id | report_id | customer_id | visit_content                                | visit_time | order_number |
| -------- | --------- | ----------- | -------------------------------------------- | ---------- | ------------ |
| 1        | 1         | 1           | 新商品の提案を実施。興味を示していただけた。 | 09:30:00   | 1            |
| 2        | 1         | 2           | 契約更新の打ち合わせ。来月再訪問予定。       | 14:00:00   | 2            |
| 3        | 2         | 3           | 初回訪問。担当者不在のため資料のみ配布。     | 10:00:00   | 1            |

---

## 5. comment（コメント）

### テーブル概要

日報に対する上長からのコメントを管理するテーブル

### テーブル定義

| No  | カラム物理名    | カラム論理名 | データ型 | 長さ | NULL     | デフォルト値      | 主キー | 外部キー | ユニーク | インデックス | 説明                               |
| --- | --------------- | ------------ | -------- | ---- | -------- | ----------------- | ------ | -------- | -------- | ------------ | ---------------------------------- |
| 1   | comment_id      | コメントID   | INT      | -    | NOT NULL | AUTO_INCREMENT    | ○      | -        | -        | ○            | コメントID（主キー）               |
| 2   | report_id       | 日報ID       | INT      | -    | NOT NULL | -                 | -      | ○        | -        | ○            | 日報ID（外部キー）                 |
| 3   | sales_id        | コメント者ID | INT      | -    | NOT NULL | -                 | -      | ○        | -        | -            | コメント投稿者の営業ID（外部キー） |
| 4   | comment_content | コメント内容 | TEXT     | -    | NOT NULL | -                 | -      | -        | -        | -            | コメント本文                       |
| 5   | created_at      | コメント日時 | DATETIME | -    | NOT NULL | CURRENT_TIMESTAMP | -      | -        | -        | ○            | コメント投稿日時                   |

### 制約

- **PRIMARY KEY**: comment_id
- **FOREIGN KEY**: report_id REFERENCES daily_report(report_id) ON DELETE CASCADE
- **FOREIGN KEY**: sales_id REFERENCES sales(sales_id)
- **INDEX**: (report_id, created_at)

### サンプルデータ

| comment_id | report_id | sales_id | comment_content                                                      | created_at          |
| ---------- | --------- | -------- | -------------------------------------------------------------------- | ------------------- |
| 1          | 1         | 1        | よく頑張りましたね。次回は価格以外のメリットも強調してみてください。 | 2026-03-08 18:00:00 |
| 2          | 2         | 1        | 新規開拓は地道な活動が大切です。引き続き頑張ってください。           | 2026-03-08 18:05:00 |

---

## テーブル間のリレーションシップ

### ER図（参照）

```
sales (営業マスタ)
  ├── 1:N → daily_report (日報)
  └── 1:N → comment (コメント)

customer (顧客マスタ)
  └── 1:N → visit_record (訪問記録)

daily_report (日報)
  ├── 1:N → visit_record (訪問記録)
  └── 1:N → comment (コメント)
```

---

## インデックス戦略

### 検索パフォーマンス向上のためのインデックス

| テーブル     | インデックス名               | カラム                     | 目的                         |
| ------------ | ---------------------------- | -------------------------- | ---------------------------- |
| sales        | idx_sales_email              | email                      | ログイン時の検索             |
| sales        | idx_sales_department_active  | (department, is_active)    | 管理画面での検索・絞り込み   |
| customer     | idx_customer_name_active     | (customer_name, is_active) | 顧客名での検索               |
| customer     | idx_customer_company_active  | (company_name, is_active)  | 会社名での検索               |
| customer     | idx_customer_industry_active | (industry, is_active)      | 業種での絞り込み             |
| daily_report | idx_report_sales_date        | (sales_id, report_date)    | 日報一覧表示、ユニーク制約   |
| daily_report | idx_report_date_status       | (report_date, status)      | 期間・ステータスでの検索     |
| visit_record | idx_visit_report             | report_id                  | 日報に紐づく訪問記録の取得   |
| visit_record | idx_visit_customer           | customer_id                | 顧客別の訪問履歴取得         |
| comment      | idx_comment_report_created   | (report_id, created_at)    | 日報別コメント一覧（時系列） |

---

## データ型の選定理由

### VARCHAR vs TEXT

- **VARCHAR**: 最大長が明確な項目（氏名、メールアドレスなど）
- **TEXT**: 最大長が不明確または長文の項目（Problem、Plan、コメントなど）

### BOOLEAN

- MySQL/MariaDB: TINYINT(1) として実装
- PostgreSQL: BOOLEAN型を直接サポート

### DATETIME vs TIMESTAMP

- **DATETIME**: タイムゾーンに依存しない日時（作成日時、更新日時など）
- **TIMESTAMP**: タイムゾーンを考慮した日時（将来的にグローバル展開する場合は検討）

---

## データ整合性

### 外部キー制約

すべての外部キーは参照整合性を保証

### カスケード削除

- **daily_report** を削除 → 紐づく **visit_record** と **comment** も削除
- **sales** や **customer** は論理削除（is_active = FALSE）のため物理削除しない

### トランザクション管理

以下の操作はトランザクション内で実行：

1. 日報の作成・更新（日報テーブルと訪問記録テーブルへの同時INSERT/UPDATE）
2. マスタデータの削除（関連データの整合性チェック）

---

## データベース移行（マイグレーション）

### 初期テーブル作成順序

1. sales（営業マスタ）
2. customer（顧客マスタ）
3. daily_report（日報）
4. visit_record（訪問記録）
5. comment（コメント）

※ 外部キー制約があるため、親テーブルから順に作成

---

## バックアップ戦略

### バックアップ対象

- 全テーブル（sales, customer, daily_report, visit_record, comment）

### バックアップ頻度

- **フルバックアップ**: 日次（深夜実行）
- **差分バックアップ**: 検討（データ量に応じて）

### 保存期間

- 日次バックアップ: 30日間保存
- 月次バックアップ: 1年間保存

---

**作成日**: 2026-03-08
**バージョン**: 1.0
