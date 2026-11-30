# Digital Identity Studio

A free, private, browser-based tool where students build a **fictional** social media profile, switch between imagined audiences, and reflect on how language, images, emojis, hashtags, and design construct identity.

Designed for the *Digital Self-Presentation* module (first-year ESL writing, B1–B2). It supports Activity 2 as an alternative route: students create and analyze their own fictional profile instead of a public one.

## What's new: Persona Lab, voices and generated images
- **Persona Lab**: 17 fictional *types of online voices* (competitive gamer, pop performer, lifestyle influencer, football star, tech founder, professional networker, food creator, travel vlogger, fandom account, study-with-me student, poet, fitness coach, meme page, community organizer, indie musician, local news reporter, academic researcher). One click creates a detailed persona: story, personality, goals, daily routine, a bio and three posts, all in that voice.
- **Voice engine**: gamer slang (gg, clutch, ngl), influencer-style multilingual captions, formal news style, hedged academic style, and more. Each persona comes with a "How this voice is written" explanation and a glossary.
- **Language mixing**: choose up to two extra languages (Spanish, Turkish, Korean, Japanese, Arabic, French, Portuguese, Chinese, Hindi) and a mixing level from none to everywhere. Phrases used are listed with their meanings.
- **Post ideas + generated images**: every post has an idea (e.g. "Clutch moment", "GRWM morning", "Match day"), a suggested caption, and an original photo-style image drawn in the browser (19 scene types, 6 photo filters) or an AI photo (made by Cloudflare Workers AI).
- **Not real people**: archetypes describe how *kinds* of public figures communicate. No real names, photos, likenesses or invented quotes are used.

## New in v3: voice + background + AI photos
- **Pick three things**: a voice (e.g. Fitness coach), a cultural background (14 regions: Korea, Japan, China, India, Türkiye, Arab world, Brazil, Spain, Mexico, France, Nigeria, USA, UK, Germany) and optionally a gender. The Lab invents a fictional adult with region-appropriate name, city, language mix and **posts that follow common local patterns** (for example Korean fitness posts with #오운완 and #헬스타그램, Brazilian "sextou", Nigerian Pidgin phrases).
- **AI photos**: a portrait and post photos are generated for the persona (e.g. a Korean woman fitness trainer in a gym, then her posts). Prompts are built only from fixed menu vocabulary, never from student text. All personas are adults.
- **Simpler Step 3**: persona users see ready-made posts with *Another post* and *New photo* buttons. Full customization (scene, filter, avatar, colors, cover) sits in collapsed "Customize" sections, open by default only when a profile is built from scratch.
- Posts reflect *patterns*, not facts about a culture; students are prompted to treat them as hypotheses.

## AI photos: how they work
Photos are made by **Cloudflare Workers AI** (the free FLUX.1 schnell model) through a small relay run for this class: a *Cloudflare Worker* at `dis-images.aibu-serdarsen.workers.dev`. No third-party image service such as Pollinations is used, and no API key is needed.

How a photo is made: the student's browser sends a short description built only from the menus (for example "Korean woman aged 28, community organizer, in a community garden") to the Worker. The Worker passes it to Workers AI and sends the picture back. Photos usually take a few seconds. If anything fails, the tool keeps its built-in illustrations, so the activity never breaks.

### Settings (`config.js`)
- `imageUrl` is the Worker address with two tokens: `https://dis-images.aibu-serdarsen.workers.dev/?prompt={prompt}&seed={seed}`. Keep the quote marks exactly as they are: a missing quote stops the whole file from working and the site silently falls back to illustrations.
- To **turn AI photos off** for everyone: set `imageUrl:''`.
- Privacy: when AI photos are on, only the menu-based description (never student text) is sent to Cloudflare, which can see the visitor's IP address. The About dialog says so. Everything else stays on the device.
- PNG export includes the photos, because the Worker allows it (CORS).

### What is `worker.js`?
`worker.js` is a **copy** of the code that runs on Cloudflare. It is kept here for reference and safekeeping. GitHub Pages does not run it, and it contains no passwords or keys, so it does no harm in this repo. You only need it again if you ever rebuild the Worker:
1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Worker**, name it `dis-images`, and click **Deploy**.
2. Click **Edit code**, replace everything with the contents of `worker.js`, and click **Deploy**.
3. Go to **Settings → Bindings → Add → Workers AI**, set the variable name to `AI`, and deploy again.
4. Put the Worker address in `config.js` as shown above.

**Site lock:** `worker.js` sets `ALLOWED = "https://serusu99.github.io"`, so only this site can use the Worker and its free daily quota. Other websites get "forbidden". If the site moves to another address, change `ALLOWED` (or set it to `""` to allow any site) and deploy the Worker again. Because of the lock, AI photos do not work when `index.html` is opened from your own computer; the tool uses its illustrations there instead.

## Files
`index.html` (app), `config.js` (AI photo settings), `scenes.js` (illustrations), `data.js` (voices, regions, phrasebook), `images.js` (photo prompts and loader). Keep these together in one folder. `worker.js` is the Cloudflare Worker code (reference copy; it runs on Cloudflare, not on GitHub Pages).

## Features
- Four original, platform-inspired layouts: Snapshot (photo sharing), Linkwork (professional), Gather (community), Brief (short posts)
- Persona builder with multilingual input (no auto-translate, no spell-correct; right-to-left scripts display correctly)
- Live preview, emoji or uploaded avatars, theme colors, three posts per profile
- **Audience switch**: friend, professor, employer, someone from a different cultural background, each with guided prompts
- Reflection questions on design choices, plus an **evidence panel** (languages, scripts, emojis, hashtags) for the blog article
- Export as PNG, as a PDF (profile + notes), or save/open work as a file

## Privacy by design
No accounts, no server, no tracking, no analytics. Everything runs in the student's browser; the only external request is the optional AI photo call described above. Work is saved only in that browser (localStorage) and can be deleted with **Start over**. Uploaded pictures are resized and never leave the device.

## Running it
No build step, no dependencies. Double-click `index.html` to run it locally (with illustrations instead of AI photos; see *Site lock* above).

## Put it online for free (GitHub Pages)
1. Create a free account at github.com.
2. Click **New repository**, name it `digital-identity-studio`, set it to **Public**, and create it.
3. Click **Add file → Upload files**, drag in `index.html`, `config.js`, `scenes.js`, `data.js`, `images.js`, `worker.js` and `README.md`, and click **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. After 1–2 minutes your site is live at `https://YOUR-USERNAME.github.io/digital-identity-studio/`.

To change something later, edit `index.html` on GitHub (pencil icon) and commit. The site updates automatically.

Alternative: drag the folder onto <https://app.netlify.com/drop> for an instant free link.

## Notes for instructors
- Students can use a sample persona if they prefer not to invent one.
- Profiles are never published; there is no gallery.
- Suggested use: Step 1–3 in class (about 30 minutes), Step 4 as a pair discussion, then the blog article using the PNG and the evidence list.

## Notes on language examples
The phrasebook uses short, common phrases with English meanings. Please have a speaker of each language check them before classroom use, and invite students to correct or extend them.
