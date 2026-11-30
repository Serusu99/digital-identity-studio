# Digital Identity Studio

A free, private, browser-based tool where students build a **fictional** social media profile, switch between imagined audiences, and reflect on how language, images, emojis, hashtags, and design construct identity.

Designed for the *Digital Self-Presentation* module (first-year ESL writing, B1–B2). It supports Activity 2 as an alternative route: students create and analyze their own fictional profile instead of a public one.

## What's new: Persona Lab, voices and generated images
- **Persona Lab**: 17 fictional *types of online voices* (competitive gamer, pop performer, lifestyle influencer, football star, tech founder, professional networker, food creator, travel vlogger, fandom account, study-with-me student, poet, fitness coach, meme page, community organizer, indie musician, local news reporter, academic researcher). One click creates a detailed persona: story, personality, goals, daily routine, a bio and three posts, all in that voice.
- **Voice engine**: gamer slang (gg, clutch, ngl), influencer-style multilingual captions, formal news style, hedged academic style, and more. Each persona comes with a "How this voice is written" explanation and a glossary.
- **Language mixing**: choose up to two extra languages (Spanish, Turkish, Korean, Japanese, Arabic, French, Portuguese, Chinese, Hindi) and a mixing level from none to everywhere. Phrases used are listed with their meanings.
- **Post ideas + generated images**: every post has an idea (e.g. "Clutch moment", "GRWM morning", "Match day"), a suggested caption, and an original photo-style image drawn in the browser (19 scene types, 6 photo filters) or an AI photo.
- **Not real people**: archetypes describe how *kinds* of public figures communicate. No real names, photos, likenesses or invented quotes are used.

## New in v3: voice + background + AI photos
- **Pick three things**: a voice (e.g. Fitness coach), a cultural background (14 regions: Korea, Japan, China, India, Türkiye, Arab world, Brazil, Spain, Mexico, France, Nigeria, USA, UK, Germany) and optionally a gender. The Lab invents a fictional adult with region-appropriate name, city, language mix and **posts that follow common local patterns** (for example Korean fitness posts with #오운완 and #헬스타그램, Brazilian "sextou", Nigerian Pidgin phrases).
- **AI photos**: a portrait and post photos are generated for the persona (e.g. a Korean woman fitness trainer in a gym, then her posts). Prompts are built only from fixed menu vocabulary, never from student text. All personas are adults.
- **Simpler Step 3**: persona users see ready-made posts with *Another post* and *New photo* buttons. Full customization (scene, filter, avatar, colors, cover) sits in collapsed "Customize" sections, open by default only when a profile is built from scratch.
- Posts reflect *patterns*, not facts about a culture; students are prompted to treat them as hypotheses.

## AI photo settings (`config.js`)
Photos come from a free, key-less image service (default: Pollinations). Such services can be slow (up to a minute), rate-limited, add watermarks, start requiring keys, or disappear. If a request fails the tool keeps its built-in illustrations, so the activity never breaks.
- To **turn AI photos off** for everyone: set `imageUrl:''` in `config.js`.
- To **use another service** (or your own key/proxy): change `imageUrl`. Tokens: `{prompt}`, `{w}`, `{h}`, `{seed}`.
- Privacy: when AI photos are on, a short menu-based description (no student text) is sent to the service, which can see the visitor's IP address. The About dialog says so. The rest stays on the device.
- PNG export embeds photos only if the service allows it (CORS). Otherwise use *Save as PDF*, which includes them.
- Please test on the live site before class; the service's behavior could not be checked from the build environment.

## Files
`index.html` (app), `config.js` (AI photo settings), `scenes.js` (illustrations), `data.js` (voices, regions, phrasebook), `images.js` (photo prompts and loader). Keep all together in one folder.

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
No build step, no dependencies. Double-click `index.html` to run it locally.

## Put it online for free (GitHub Pages)
1. Create a free account at github.com.
2. Click **New repository**, name it `digital-identity-studio`, set it to **Public**, and create it.
3. Click **Add file → Upload files**, drag in `index.html`, `config.js`, `scenes.js`, `data.js`, `images.js` and `README.md`, and click **Commit changes**.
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
