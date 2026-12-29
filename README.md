# Howdy website

The product site for Howdy, a personal relationship manager for iPhone. Live at [howdy.saaryan.com](https://howdy.saaryan.com).

<img src="public/howdy-logo.png" alt="Howdy app icon" width="76" />

You talk after you meet someone. Howdy sorts the note into a page for each person it was about, shows you what it understood before anything is saved, and reminds you before you see them again. The app is in internal TestFlight testing and not public yet.

| Check a note | One page per person | Search a group |
| --- | --- | --- |
| <img src="public/media/review-light.webp" alt="Howdy review screen for a note about Jane Doe" width="240" /> | <img src="public/media/profile-light.webp" alt="Jane Doe's page in Howdy" width="240" /> | <img src="public/media/search-light.webp" alt="Howdy search for VC with two people found" width="240" /> |

Every picture and the recording on the site come from the beta app in the iOS Simulator, using made-up people.

## How Howdy works

1. The app records a note, or takes a typed one. Siri or the Action button can start a recording on a locked iPhone. Offline notes wait in a queue on the phone.
2. A stateless FastAPI service has Google Gemini transcribe the note and sort it by person and pick out the details, checks them against a strict schema, and returns JSON. It keeps nothing.
3. The app matches each person to someone you know and shows a review screen. Nothing is stored until you save.
4. Profiles live in SwiftData on the iPhone, without iCloud sync for now. Search, Spotlight, the widget and meeting notifications all read from there.

The app and its server are in private repositories. `frontend-scaffold/` and `backend-scaffold/` hold short structural references only.

## The site

Next.js 16 with a static export, React 19, TypeScript and Tailwind CSS 4. It follows the device's light or dark setting, and the screenshots change with it.

```plaintext
app/                  Pages, metadata, sitemap and robots
components/home/      One file per section of the home page
components/           Navigation, footer, phone frame, recording and logo
lib/site.ts           Links, titles and the "Join the beta" address
public/media/         Screenshots and the recording, light and dark
public/llms*.txt      Plain-text descriptions for AI assistants
```

When the public TestFlight beta opens, change `betaLink` in `lib/site.ts` and every button follows.

```bash
npm install
npm run dev
```

Before publishing:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Built by [Aaryan Sharma](https://www.saaryan.com).
