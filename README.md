# 湖北大学 · MBTI 浪漫测评（可直接部署）

## 功能
- 填写 **姓名 / 学院 / 学号 / 性别（必填）**
- 24 题 **MBTI 测评**
- 生成 **手机海报**（仅显示姓名与学院；右下角水印固定“湖北大学”）
- **本地保存** 或对接 **Supabase** 云端保存
- 后台页面：数据表、**导出 CSV**、**一键分组（10 人组，5 男 5 女）**

## 快速开始
1. 下载本项目压缩包，解压后，双击 `index.html` 即可本地演示。
2. 部署上线（任选其一）：
   - **Vercel / Netlify / GitHub Pages**：把整个文件夹推上去即可。
3. 生成二维码：打开 `qrcode.html`，粘贴你的线上网址，点击“生成二维码”，即可保存 PNG。

> **注意**：海报中不出现“姓名/学院”字样，只显示内容本身。

## 后台入口
部署后，管理员打开 `admin.html` 即可查看汇总、导出、分组。

## 对接 Supabase（可选，推荐）
1. 在 [Supabase](https://supabase.com/) 新建项目，创建表 `submissions`：
   ```sql
   create table if not exists submissions (
     id uuid primary key default gen_random_uuid(),
     name text not null,
     college text not null,
     student_id text not null,
     gender text not null check (gender in ('男','女')),
     mbti text not null,
     created_at timestamp with time zone default now()
   );
   create unique index on submissions (student_id);
   ```
2. 在 **Table → RLS** 打开安全策略，新增匿名插入策略：允许 `insert`。
3. 在 `app.js` 中 `// TODO: send to Supabase...` 位置，替换为：
   ```js
   // --- Supabase 保存示例 ---
   const SUPABASE_URL = 'https://xxxx.supabase.co';
   const SUPABASE_KEY = 'public-anon-key';
   fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
     method:'POST',
     headers:{
       'Content-Type':'application/json',
       'apikey': SUPABASE_KEY,
       'Authorization': `Bearer ${SUPABASE_KEY}`,
       'Prefer':'return=representation'
     },
     body: JSON.stringify({
       name, college, student_id: studentId, gender, mbti: type
     })
   });
   ```
4. 后台读取改为 REST 查询或使用 Edge Functions。也可直接用 Supabase Studio 导出 CSV 与分组。

## 更换背景/风格
- 打开 `poster.js`，可替换渐变或添加背景图。
- `styles.css` 可调整整体粉色/浪漫风格。

## 歌曲与文案
- 出于版权考虑，未默认内置歌曲文件。你可以在 `index.html` 中自行添加 `<audio>`，或播放校园授权曲库的音乐。
- 页面上可以加入浪漫语句/台词，但 **请避免一次展示超过 10 个歌词原句**，以遵循版权限制。

## 常见问题
- **二维码指向哪里？** 需要先部署上线后，再用 `qrcode.html` 生成指向你网站的二维码。
- **能不能一键打包为手机小程序？** 网页已移动端优先设计，可用 UniApp/小程序 WebView 方式嵌入。
- **题量能否增加？** 打开 `mbti.js`，按相同格式增删题目即可。
