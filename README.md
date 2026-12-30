# Chikoma Sakala's portfolio

The code behind **https://chikoma-portfolio.vercel.app**

![The home page](docs/screenshot.png)

A small site with five pages: home, projects, experience, skills and contact. The four roles on the home page are tabs, and each one shows what backs it up.

## How it is arranged

| Folder | What is in it |
| --- | --- |
| [`src/data`](src/data) | All the words: roles, projects, work history and certificates. To update the site, edit these files. |
| [`src/app`](src/app) | One folder for each page, and one stylesheet |
| [`src/components`](src/components) | The navigation, the tabs and the copy button |

The site follows the light or dark setting of the device, works with a keyboard, and uses no interface library.

## Run it

```bash
npm install
npm run dev     # then open http://localhost:3000
```

Built with Next.js, React and TypeScript.

## How it was built

Redesigned in December 2026 with help from Claude, an AI assistant.
