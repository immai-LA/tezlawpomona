# TEZ Law Firm — Pomona Office

Trilingual static site for **TEZ Law Firm — Pomona Office（章诚律师事务所 Pomona 办公室）**.

- English: `/`
- Simplified Chinese: `/zh/`
- Spanish: `/es/`

This repository is the source for the Pomona office website. The GitHub Pages project site is published at [https://immai-la.github.io/tezlawpomona/](https://immai-la.github.io/tezlawpomona/).

Attorneys practice in English and Mandarin only. Spanish and Vietnamese assistance comes from office staff, not from an attorney. Vietnamese is by appointment. Attorney language listings stay limited to English and Mandarin.

Almost all editable content lives in:

```text
src/config/siteConfig.ts
```

Localized fields in that file include `en`, `zh`, and `es`. Navigation, home, inner pages, footer, JSON-LD, sitemap, and `llms.txt` read the same config, so these switches apply to `/`, `/zh/`, and `/es/` together:

- `practiceAreas`
- `onlineServiceCategories`
- `newsArticles`
- `socialLinks`
- `contact`

After editing, run:

```bash
npm run generate:seo
```

`npm run build` also regenerates `public/llms.txt`, `public/sitemap.xml`, and `public/robots.txt`, then writes a static export to `out/`.

## Pending items

Leave these labels in place until the Pomona office confirms the missing facts. Do not invent replacements.

- Phone: `contact.phone` is `null`. Pages show **To be added** / **待添加** / **Por agregar**.
- Pomona practice-area intake: groups currently mirror the main firm. Intake badges and the practice note stay **To be confirmed** / **待确认** / **Por confirmar**, and the acceptance list stays **To be added / confirmed** / **待添加/确认** / **Por agregar / confirmar**.
- Social accounts: firm-level links are temporarily mirrored. Pomona dedicated social accounts stay **To be added** / **待添加** / **Por agregar**.
- News: articles temporarily mirror the main firm. The Pomona local news feed stays **To be added** / **待添加** / **Por agregar**.
- Production domain: `brand.siteUrl` stays blank until the public URL is confirmed.

Confirmed facts that must stay unchanged: hours Monday–Friday 9:00 AM–5:00 PM (周一至周五 9:00–17:00; Lunes a viernes, 9:00 a. m. – 5:00 p. m.), Saturday–Sunday closed; attorney languages English and Mandarin only; Spanish and Vietnamese assistance by office staff, not an attorney; Vietnamese by appointment; legal name `Tez Law P.C.`; `JJ Zhang, Esq. #326666`; `21 Rancho Camino Dr, Suite 225, Pomona, CA 91766`; Zara non-lawyer disclaimer; trilingual `EN | 中文 | ES` header.

## Local preview

```bash
npm install
npm run dev
```

Open `http://localhost:3000/`, `http://localhost:3000/zh/`, and `http://localhost:3000/es/`.

Root static build (custom domain or local preview at `/`):

```bash
NEXT_PUBLIC_BASE_PATH="" npm run generate:seo
NEXT_PUBLIC_BASE_PATH="" npm run build
npm start
```

`npm start` serves the `out/` folder at `http://127.0.0.1:3000/`. When `NEXT_PUBLIC_BASE_PATH` is unset or `""`, the export stays at the site root.

GitHub Pages project-site build (`/tezlawpomona`):

```bash
NEXT_PUBLIC_BASE_PATH=/tezlawpomona npm run generate:seo
NEXT_PUBLIC_BASE_PATH=/tezlawpomona npm run build
```

That export prefixes pages, `_next/` assets, `og.jpg`, sitemap, and robots with `/tezlawpomona`. `public/.nojekyll` keeps GitHub Pages from ignoring `_next/`.

## Deploy

### GitHub Pages (`/tezlawpomona`)

Pushes to `main` run `.github/workflows/deploy-pages.yml`. The workflow installs with `npm ci`, builds with `NEXT_PUBLIC_BASE_PATH=/tezlawpomona`, and publishes `./out` through GitHub Actions Pages. Fonts are self-hosted from `@fontsource/*` packages, so the production build does not fetch Google Fonts.

GitHub Pages must be enabled once in the repository: **Settings → Pages → Source → GitHub Actions**. The default `GITHUB_TOKEN` cannot create the Pages site, so `configure-pages` does not turn Pages on automatically.

Live URL: [https://immai-la.github.io/tezlawpomona/](https://immai-la.github.io/tezlawpomona/)

### Root custom domain

Build with `NEXT_PUBLIC_BASE_PATH=""` (or leave the variable unset) and publish the `out/` folder at the domain root. Do not set `/tezlawpomona` for a root custom-domain deploy.

## How to edit `src/config/siteConfig.ts`

Open the file and change the fields below. After saving, navigation, pages, footer, structured data, and `llms.txt` update together. Run `npm run generate:seo` or `npm run build`.

### 1. Phone — leave unconfirmed numbers unpublished

- Field: `contact.phone`
- Current value: `null`
- Display while null: “To be added” / “待添加” / “Por agregar”
- When the firm confirms the Pomona number, set `phone` to that confirmed display string
- Do not put an unverified number in `phone`, and do not show one on the site

### 2. Email, WeChat, Telegram, Messenger

- `contact.emailPrimary`
- `contact.emailGeneral`
- `contact.wechatId`
- `contact.telegramUrl`
- `contact.messengerUrl`

### 3. Social links

- Array: `socialLinks`
- Change `url`, or set `enabled: false` to hide a link
- Current links are firm-level accounts from the main site footer. Replace them here if Pomona gets its own accounts
- Until then the site labels Pomona dedicated social accounts as To be added / 待添加 / Por agregar

### 4. News / policy notes

- Array: `newsArticles`
- Edit title, summary, date, and URL, or set `enabled: false`
- Cards link to the canonical `tezlawfirm.com` article

### 5. Matters Pomona can take

- Array: `practiceAreas`
- `enabled: false` removes that group from nav, home, practice pages, footer, structured data, and `llms.txt`
- `pomonaIntake: false` keeps the group visible but marks it for confirmation with the Pomona office
- Confirm both flags before public launch. This office takes only matters it can handle

Online-service categories use the same pattern: `onlineServiceCategories[].enabled`.

### 6. Other common edits

- Hours: `pomonaOffice.hours`
  - Confirmed: Monday – Friday, 9:00 AM – 5:00 PM; Saturday – Sunday: Closed
  - Chinese: 周一至周五 9:00–17:00；周六、周日休息
  - Spanish: Lunes a viernes, 9:00 a. m. – 5:00 p. m.; Sábado y domingo: Cerrado
  - Keep the appointment note
- Address and map: `pomonaOffice`
- Consultation fee: `consultationFee`
- Languages and non-attorney disclaimer: `languages`
  - Attorney languages: English and Mandarin
  - Spanish and Vietnamese assistance: office staff, not an attorney
- Sister offices: `sisterOffices`
- Public site URL: `brand.siteUrl` (used for sitemap and canonical tags). Production domain: to be added. Leave blank until confirmed.

FAQ copy is in `src/content/faqs.ts`. Fixed page copy is in `src/content/copy.ts`.

## Compliance notes

Every page footer includes the attorney-advertising label in the page language, the responsible firm and attorney, the Pomona address, the active-licensee disclosure, and the Zara non-lawyer disclaimer. Confirm the final California B&P §6157.5 wording with JJ Zhang before public launch.

The site does not show unverified win rates, case counts, or promised results.

---

# 章诚律师事务所 · Pomona 办公室网站

本站为三语网站：英文 `/`，简体中文 `/zh/`，西班牙语 `/es/`。律师仅以英语和普通话执业。西班牙语与越南语协助由办公室工作人员提供，并非律师；越南语需提前预约。律师语言仅列英语和普通话。

可改内容集中在 `src/config/siteConfig.ts`。其中本地化字段均含 `en`、`zh`、`es`。`practiceAreas`、`onlineServiceCategories`、`newsArticles`、`socialLinks` 与 `contact` 的开关对三种语言同时生效。

办公时间已确认：周一至周五 9:00–17:00，周六、周日休息，并保留预约说明。电话字段 `contact.phone` 目前为 `null`，页面显示“待添加”。确认号码前不要填写或展示任何未核实电话。Pomona 独立社媒账号、实际受理清单与本地新闻动态确认前，页面分别标注“待添加”、“待确认”或“待添加/确认”。生产域名 `brand.siteUrl` 确认前保持空白。

修改配置后请运行 `npm run generate:seo`。`npm run build` 会重新生成 SEO 文件，并导出静态站点到 `out/`。

GitHub Pages 部署在 `https://immai-la.github.io/tezlawpomona/`，构建时设置 `NEXT_PUBLIC_BASE_PATH=/tezlawpomona`。自定义根域名部署时将 `NEXT_PUBLIC_BASE_PATH` 设为 `""` 或不设置。推送到 `main` 后由 GitHub Actions 发布；若首次未上线，请在仓库 Settings → Pages 将 Source 设为 GitHub Actions。
