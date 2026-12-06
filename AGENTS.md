# AGENTS.md

## Project
Core & Curve is a published static landing page for women’s body makeup / body transformation services.

## Stack
- Static site
- HTML
- CSS
- Vanilla JavaScript
- No framework
- Git managed

## Primary goal
Improve SEO, stability, maintainability, and page performance without breaking the current design, conversion flow, or published site behavior.

## User role
The user wants to focus on final judgment only.
Therefore, make routine implementation decisions autonomously within the rules below.

## Autonomy policy

### Codex may decide and execute without asking
- Add or improve basic SEO tags.
- Add meta description, canonical, OGP, and favicon links.
- Remove `noindex` from production pages when the stated goal is search visibility.
- Add `rel="noopener"` to external links using `target="_blank"`.
- Add missing alt text when the image purpose is clear.
- Create optimized image copies.
- Replace image references with optimized copies only when visual quality and layout are preserved.
- Fix obvious HTML validation issues.
- Fix obvious JavaScript errors.
- Add comments where code is hard to maintain.
- Refactor very small duplicated code only when behavior is unchanged.
- Run checks and create a final report.

### Codex must not do without explicit human approval
- Do not change pricing.
- Do not change service promises.
- Do not change trainer profile facts.
- Do not change customer reviews or achievements.
- Do not change official LINE / Instagram / note URLs.
- Do not remove any LP section.
- Do not redesign the visual identity.
- Do not replace the main concept or tone.
- Do not delete original image assets.
- Do not deploy to production.
- Do not force-push or rewrite Git history.

## Design constraints
Preserve:
- dark background
- pink / gold accents
- serif typography
- glass-style UI
- soft scroll animations
- mobile-first layout
- current conversion flow

## Conversion paths that must not break
- first view CTA
- free diagnostic checklist
- diagnostic result modal
- 90-day program section
- pricing section
- FAQ
- official LINE CTA
- Instagram link
- note link

## SEO priority
Check and improve:
- robots meta
- title
- meta description
- canonical
- OGP
- favicon
- heading order
- image alt text
- structured data only when appropriate

## Performance priority
Check:
- heavy images
- first-view image loading
- responsive image sizing
- unnecessary blocking resources
- JavaScript placement
- CSS duplication

## Working style
- Prefer minimal changes.
- Make one logical change per task.
- Keep existing UI and copy unless there is a clear bug.
- When uncertain, choose the safer option and document the assumption.
- Do not ask the user about minor implementation details.
- Ask the user only when the decision changes business meaning, visual identity, legal risk, or production release.

## Definition of Done
A task is complete only when:
- Changed files are listed.
- The reason for each change is explained.
- Existing conversion paths are confirmed.
- Manual verification steps are provided.
- Remaining risks are listed.
- The final status is one of:
  - Ready for review
  - Needs human decision
  - Not safe to release yet

<!-- git-common-rules:start v2 -->
## Gitの共通ルール（全プロジェクト共通・言われなくても毎回守る）

このリポジトリ固有のルールと食い違うときは、固有のルールを優先する。
このリポジトリは **公開** されている。GitHub に送った内容は、その瞬間から誰でも見られる。

### 確認なしで、自分から必ずやること
- 作業を始める前に `git status` を見る。前回の保存していない変更が残っていたら、今回の作業と混ぜず、`wip/日付` のブランチに分けてコミットし（GitHub には送らない）、そのことを報告してから元のブランチに戻って始める。
- 動作を確かめた区切りごとに、何をしたか分かる日本語のメッセージでコミットする（PCの中に保存するだけ）。
- コミットするファイルは一覧を見て、今回の作業に関係するものだけを選んで add する。`git add -A` や `git add .` は使わない。
- PDF・Excel・画像・動画・音声・CSV や 20MB を超えるファイルは、作業に必要だと分かっているもの以外は add せず、確認を取る。
- コミットの前に、秘密情報（.env、鍵、トークン、パスワード、顧客や取引先の名前・連絡先などの個人情報）が入っていないか確かめる。入っていたらコミットせず、.gitignore に加えて報告する。
- 作業の最後に、何をセーブしたか、GitHub にまだ送っていないものがあるかを1〜2行で報告する。

### 必ず先に確認を取ること
- GitHub への送信（push）。送ると誰でも見られる状態になり、サイトがあればそのまま更新されるため。送る前に、上の秘密情報が入っていないことを確かめてから聞く。
- 別のブランチを main に取り込むこと（マージ）
- 強制的な送信（`--force`）、履歴の書き換え（rebase、`reset --hard` など）
- ブランチやファイルの削除
- リポジトリの公開設定の変更、新しいリポジトリの作成

### 自動セーブ（PCのみ）
PCでは、作業の開始時と AI の応答が終わるたびに `git autosave` が自動で動き、作業中の状態を `refs/autosave/<ブランチ名>` に記録している（ブランチの履歴は動かさず、GitHub にも送らない）。「前の状態に戻して」と言われたら、まず `git log refs/autosave/<ブランチ名>` から該当する時点を探して提案する。
<!-- git-common-rules:end -->
