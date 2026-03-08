# 営業日報システム 定義書

## 📋 ドキュメント概要

本ディレクトリには、営業日報システムの設計に関する各種定義書が格納されています。

---

## 📚 ドキュメント一覧

| ファイル名                                             | 説明                                                   | 更新日     |
| ------------------------------------------------------ | ------------------------------------------------------ | ---------- |
| [requirements.md](./requirements.md)                   | システムの機能要件・非機能要件を定義                   | 2026-03-08 |
| [screen_specifications.md](./screen_specifications.md) | 全画面の詳細仕様（項目、処理、バリデーション）         | 2026-03-08 |
| [screen_transitions.md](./screen_transitions.md)       | 画面間の遷移関係を図示                                 | 2026-03-08 |
| [er_diagram.md](./er_diagram.md)                       | エンティティ関連図とリレーションシップ                 | 2026-03-08 |
| [table_definitions.md](./table_definitions.md)         | データベーステーブルの詳細定義                         | 2026-03-08 |
| [api_specifications.md](./api_specifications.md)       | REST API仕様（エンドポイント、リクエスト、レスポンス） | 2026-03-08 |
| [test_specifications.md](./test_specifications.md)     | テスト仕様（テストケース、テストデータ、テスト手順）   | 2026-03-08 |

---

## 🎯 システム概要

### システム名

**営業日報システム**

### 目的

営業担当者が日々の営業活動（顧客訪問、課題、予定）を記録・報告し、上長が確認・コメントできるシステム

### 主要機能

1. **日報管理**: 日報の作成・編集・閲覧
2. **訪問記録管理**: 顧客訪問の詳細記録（複数件登録可能）
3. **コメント機能**: 上長による日報へのフィードバック
4. **マスタ管理**: 営業マスタ・顧客マスタの管理（管理者のみ）

---

## 👥 ユーザー権限

| 権限         | 説明             | 主な機能                           |
| ------------ | ---------------- | ---------------------------------- |
| **一般営業** | 通常の営業担当者 | 自分の日報の作成・編集・閲覧       |
| **管理者**   | 上長・管理職     | 全日報の閲覧・コメント、マスタ管理 |

---

## 🗂️ データベース構成

### エンティティ一覧

1. **Sales（営業マスタ）**: 営業担当者情報
2. **Customer（顧客マスタ）**: 顧客情報
3. **DailyReport（日報）**: 日報データ
4. **VisitRecord（訪問記録）**: 顧客訪問記録
5. **Comment（コメント）**: 日報へのコメント

### 主要なリレーション

- Sales 1:N DailyReport（1人の営業が複数の日報を作成）
- DailyReport 1:N VisitRecord（1つの日報に複数の訪問記録）
- DailyReport 1:N Comment（1つの日報に複数のコメント）
- Customer 1:N VisitRecord（1つの顧客に複数の訪問記録）

詳細は [er_diagram.md](./er_diagram.md) および [table_definitions.md](./table_definitions.md) を参照

---

## 🖥️ 画面構成

### 画面一覧（9画面）

#### 認証系

- **SCR-001**: ログイン画面

#### 日報系

- **SCR-002**: ダッシュボード（日報一覧画面）
- **SCR-003**: 日報作成画面
- **SCR-004**: 日報編集画面
- **SCR-005**: 日報詳細画面

#### マスタ管理系（管理者のみ）

- **SCR-006**: 顧客マスタ管理画面
- **SCR-007**: 顧客登録/編集画面
- **SCR-008**: 営業マスタ管理画面
- **SCR-009**: 営業登録/編集画面

詳細は [screen_specifications.md](./screen_specifications.md) および [screen_transitions.md](./screen_transitions.md) を参照

---

## 🔐 セキュリティ要件

- パスワードはbcryptでハッシュ化
- セッション管理（タイムアウト: 30分）
- SQLインジェクション対策
- XSS対策
- CSRF対策
- HTTPS通信

詳細は [requirements.md](./requirements.md) を参照

---

## 📊 非機能要件

### パフォーマンス

- 一覧画面: ページネーション（1ページ20件）
- 検索結果: 1秒以内に表示
- 同時接続ユーザー数: 100名

### 可用性

- 稼働時間: 平日 8:00 〜 22:00
- 稼働率: 99%以上

### バックアップ

- 日次バックアップ実施
- 保存期間: 30日間

詳細は [requirements.md](./requirements.md) を参照

---

## 🚀 今後の拡張予定

### Phase 2（次期バージョン）

- 日報承認ワークフロー
- 通知機能（メール通知）
- 集計・レポート機能
- 目標管理機能

### Phase 3（将来構想）

- モバイルアプリ対応
- 位置情報連携
- カレンダー連携
- AI による日報サマリー自動生成

---

## 📖 ドキュメントの読み方

### 開発者向け

1. まず [requirements.md](./requirements.md) でシステム全体を把握
2. [er_diagram.md](./er_diagram.md) でデータ構造を理解
3. [table_definitions.md](./table_definitions.md) で詳細な DB 設計を確認
4. [api_specifications.md](./api_specifications.md) で API 仕様を確認
5. [screen_specifications.md](./screen_specifications.md) で各画面の仕様を確認
6. [screen_transitions.md](./screen_transitions.md) で画面遷移フローを理解

### プロジェクトマネージャー向け

1. [requirements.md](./requirements.md) で全体像とスコープを把握
2. [screen_specifications.md](./screen_specifications.md) で各画面の機能を確認
3. [screen_transitions.md](./screen_transitions.md) でユーザー体験の流れを確認

### デザイナー向け

1. [screen_specifications.md](./screen_specifications.md) で各画面の項目とレイアウトを確認
2. [screen_transitions.md](./screen_transitions.md) で画面遷移フローを理解
3. [requirements.md](./requirements.md) でユーザー権限とアクセス制限を確認

### QA担当者向け

1. [requirements.md](./requirements.md) でテスト対象の機能を把握
2. [test_specifications.md](./test_specifications.md) でテストケースを確認
3. [screen_specifications.md](./screen_specifications.md) で各画面の期待動作を確認
4. [api_specifications.md](./api_specifications.md) で API のテスト仕様を確認

---

## 🛠️ 技術スタック（検討中）

### フロントエンド候補

- React + TypeScript
- Vue.js 3 + TypeScript
- Next.js

### バックエンド候補

- Node.js + Express
- Python + Django / FastAPI
- Java + Spring Boot

### データベース候補

- PostgreSQL
- MySQL
- MariaDB

### インフラ候補

- AWS (EC2, RDS, S3)
- Azure
- オンプレミス

---

## 📝 バージョン履歴

| バージョン | 日付       | 変更内容 | 担当者 |
| ---------- | ---------- | -------- | ------ |
| 1.0        | 2026-03-08 | 初版作成 | -      |

---

## 📞 お問い合わせ

システムに関する質問や要望がある場合は、プロジェクトマネージャーまでお問い合わせください。

---

**最終更新日**: 2026-03-08
