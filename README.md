# Windows Sky

**Your PC, by voice or text.** Say what you want, or type it. Windows Sky sees your screen, tells you the answer, shows you where to click, or does the clicking for you.

![The Windows Sky landing page](docs/screenshots/00-landing-page.jpg)

Windows Sky is a redesigned build of [Opensky](https://github.com/saadkamal/opensky), the open-source desktop agent by Saad Kamal and contributors, with a liquid glass look and blue soft-3D buttons. It is free and MIT licensed.

## What it does

| | |
| --- | --- |
| **Ask about your screen** | No buttons to learn. Ask a question and Windows Sky reads what is in front of you and answers. |
| **See where to click** | Lost in a menu? It puts a label on the exact button, so you learn the app as you go. |
| **Let it do the clicking** | It opens apps, clicks, scrolls and types across windows while you watch every step. |
| **It asks first** | Before sending, buying, moving or deleting anything, it stops and waits for your "Allow". |

## How it works

The pictures below come from the program's own screen designs (`desktop/design/prototype.html`), shown with sample data.

### 1. Open it and set it up

Extract the ZIP, open `Windows Sky.exe`, and a short setup walks you through the microphone, your AI and the shortcut.

![Welcome screen](docs/screenshots/01-welcome.jpg)

### 2. Choose your AI

Sign in with ChatGPT, keep everything on your PC, paste an API key (OpenAI, Google, OpenRouter, Vercel and more), or connect your own OpenAI-compatible server. You can switch any time.

![Choose your AI](docs/screenshots/02-choose-ai.jpg)

### 3. Press Ctrl + Space and ask

A small glass bar appears at the top of the screen. Speak or type. Windows Sky looks at the window in front of you and answers in plain words.

![Windows Sky answering a question about a budget sheet](docs/screenshots/03-answer.jpg)

### 4. "Show me where"

Ask where something is and it marks the exact spot on your screen.

![Windows Sky pointing at a cell](docs/screenshots/04-show-where.jpg)

### 5. It asks before anything that matters

Sending a message, paying, deleting: Windows Sky writes it out and waits. Press or say **Allow**, or **Don't send**. Press or say **Stop** at any time.

![Windows Sky asking before it sends a message](docs/screenshots/05-asks-first.jpg)

### 6. Settings in one place

Your AI, voice, what it must ask about, the shortcut, and where it lives (tray, taskbar or both).

![Settings](docs/screenshots/06-settings.jpg)

## Get Windows Sky

1. Download `WindowsSky-0.9.9-win-x64.zip` (164 MB, Windows 10 and 11, 64-bit) with the **Download for Windows** button on the landing page.
2. Extract the ZIP anywhere.
3. Open `Windows Sky.exe`. Windows may show a "protected your PC" notice because the build is not signed yet: choose **More info**, then **Run anyway**.
4. Press **Ctrl + Space** and ask.

### What this build includes

- Typing, and every online AI choice, work out of the box.
- Built-in offline speech recognition and the offline AI are **not** bundled yet: they have to be compiled on a Windows PC (`npm run servers` in `desktop/`).
- There is no setup installer and no automatic updates yet.

## What is in this repository

| Folder | What it is |
| --- | --- |
| `src/` | The landing page (TanStack Start, React, Tailwind CSS). |
| `desktop/` | The Windows program (Electron, plain JavaScript), forked from Opensky. |
| `desktop/design/` | Design tokens, screen list and the clickable prototype of every screen. |
| `docs/screenshots/` | The pictures used in this README. |

The two parts ship separately and do not import each other.

## Run it yourself

### Landing page

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

### Windows program

You need [Node.js](https://nodejs.org) on a Windows PC.

```sh
cd desktop
npm install
npm start        # run the program
npm test         # run its checks
npm run design   # rebuild app/tokens.css after editing design/tokens.json
```

Colours, sizes and corner radii live in `desktop/design/tokens.json`. The tests reject raw values and check text contrast, so change the look there.

## You stay in charge

- **It asks before a costly mistake.** Before it sends, buys, deletes or moves something, you see exactly what it is about to do and choose Allow.
- **Stop is always there.** Say "Stop" or press it. Windows Sky uses its own pointer, so your mouse stays yours.
- **Your keys stay on your PC.** Keys are encrypted on your computer and only sent to the AI service you picked.
- **No account needed to try it.** Choose "Decide later" in setup and type `label Hello` or `open downloads`.
- **It is free.** If you connect an AI service, that company bills you under its own prices.

## Credits and licence

Windows Sky is based on [Opensky](https://github.com/saadkamal/opensky) by Saad Kamal and the Opensky contributors, used under the MIT licence. The original licence is kept in [`desktop/LICENSE`](desktop/LICENSE).

"Windows" is a trademark of Microsoft. Windows Sky is an independent project and is not affiliated with or endorsed by Microsoft.
