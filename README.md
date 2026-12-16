# Anime Universe｜網站範本

這是依照「網站經營與管理報告 112410066 巫祐霆」整理的動漫探索網站。

## 資料來源

- 前端部署在 GitHub Pages
- 動漫作品資料放在 Supabase `anime_titles` 資料表
- Supabase REST API 提供前端資料
- GitHub Pages 載入 `config.js` 中的公開 publishable key

## Supabase 資料表

作品資料使用 `anime_titles`，欄位為 `title`、`description`、`mood_tags`、`cover_url`、`recommendation_reason`、`published`。
`supabase-schema.sql` 包含資料表、RLS 政策與三部初始作品。

## 網站功能

- 首頁網站介紹與動漫探索入口
- 心情與分類篩選
- Supabase 資料載入
- 本機展示會員登入與登出
- GitHub Pages 部署

## 本機檔案結構

作品封面 JPG 同時放在 repository 根目錄與 `assets/`。前端預設使用根目錄檔案，Supabase 的 `cover_url` 儲存檔名即可。
