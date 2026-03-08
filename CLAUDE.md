# 営業日報システム

営業担当者が日々の営業活動を記録・報告し、上長が確認・コメントできるWebアプリケーションです。

## 📚 設計ドキュメント

全ての設計ドキュメントは @docs フォルダに格納されています。

### ドキュメント一覧

- @docs/README.md - ドキュメント全体の概要と目次
- @docs/requirements.md - 要件定義書（機能要件・非機能要件）
- @docs/screen_specifications.md - 画面定義書（全9画面の詳細仕様）
- @docs/screen_transitions.md - 画面遷移図
- @docs/er_diagram.md - ER図（データベース設計）
- @docs/table_definitions.md - テーブル定義書（5テーブル）
- @docs/api_specifications.md - API仕様書（21エンドポイント）
- @docs/test_specifications.md - テスト仕様書（50以上のテストケース）

## 🎯 主要機能

1. **日報管理**: 日報の作成・編集・閲覧・削除
2. **訪問記録管理**: 顧客訪問の詳細記録（1日に複数件登録可能）
3. **コメント機能**: 上長による日報へのフィードバック
4. **マスタ管理**: 営業マスタ・顧客マスタの管理（管理者のみ）

## 👥 ユーザー権限

- **一般営業**: 自分の日報の作成・編集・閲覧
- **管理者**: 全日報の閲覧・コメント、マスタ管理

## 📊 データベース設計

詳細は @docs/er_diagram.md と @docs/table_definitions.md を参照

5つのテーブル:

- sales（営業マスタ）
- customer（顧客マスタ）
- daily_report（日報）
- visit_record（訪問記録）
- comment（コメント）

## 🔌 API設計

詳細は @docs/api_specifications.md を参照

- 認証API: 3エンドポイント
- 日報API: 5エンドポイント
- コメントAPI: 2エンドポイント
- 顧客マスタAPI: 5エンドポイント
- 営業マスタAPI: 5エンドポイント

## 🖥️ 画面構成

詳細は @docs/screen_specifications.md を参照

全9画面（ログイン、ダッシュボード、日報作成/編集/詳細、マスタ管理など）

## ✅ テスト

詳細は @docs/test_specifications.md を参照

50以上のテストケース（正常系・異常系・境界値）を定義済み

## 📝 開発時の注意事項

1. **実装前に必ず @docs の該当ドキュメントを確認**
2. 日報は「1営業 × 1日 = 1件」のみ作成可能（重複不可）
3. 訪問記録は日報に最低1件必須
4. 顧客・営業の削除は論理削除（is_active = false）
5. パスワードは必ずbcryptでハッシュ化
6. SQLインジェクション、XSS、CSRF対策を実装

## 🛠️ 技術スタック（予定）

- フロントエンド: React/Vue.js/Next.js + TypeScript
- バックエンド: Node.js/Python/Java
- データベース: PostgreSQL/MySQL

# 使用技術

**言語:**TypeScript
**フレームワーク:**Next.js(App Router)
**UIコンポーネント:**shadcn/ui + Tailwind CSS
**APIスキーマ定義:**OpenAPI(Zodによる検証)
**DBスキーマ定義:**Prima.js
**テスト:**Vitest
**デプロイ:**Google Cloud Run
