# Anime Universe｜網站範本

這是依照「網站經營與管理報告 112410066 巫祐霆」整理的動漫探索網站。

## 資料來源

- 前端部署在 GitHub Pages
- 動漫作品資料放在 Google 試算表
- Apps Script 提供公開 JSON API
- `company-lunch-ordering` Supabase 專案不再作為網站資料來源

## Google 試算表

作品資料使用第一張工作表，欄位為 `title`、`description`、`mood_tags`、`cover_key`、`recommendation_reason`、`published`。
回饋資料使用第二張工作表，欄位為 `id`、`created_at`、`name`、`email`、`message`、`status`。

## 網站功能

- 首頁網站介紹與動漫探索入口
- 心情與分類篩選
- Google 試算表資料載入
- 本機展示會員登入與登出
- GitHub Pages 部署
