# evan-luo-jpg.github.io

My personal site: a mid-2000s-portal-style portfolio built with Next.js and deployed to GitHub Pages.

## Updating content

**Everything lives in [`src/data/site.ts`](src/data/site.ts).** No database, no CMS.

| To change…                  | Edit in `site.ts`             |
| --------------------------- | ----------------------------- |
| Bio, links, email           | `profile`                     |
| School, GPA, courses, clubs | `education`                   |
| Sidebar boxes               | `news`, `awards`, `teaching`  |
| Jobs / programs             | `experience`, `programs`      |
| Papers                      | `publications`                |
| Projects table              | `projects` (images → `/public`) |
| Skills                      | `skills`                      |

The email is stored as two parts (`emailUser`, `emailDomain`) and shown as `evan_luo [at] brown.edu`, so the
full address never appears in the HTML. The "copy" buttons assemble it in the browser on click.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static site and publishes it to GitHub Pages.

## Where things are

- `src/app/page.tsx`: page layout (sidebar + main column)
- `src/app/globals.css`: all styling; the palette is the handful of variables at the top
- `src/components/Header.tsx`: header banner + nav bar
- `src/components/Box.tsx`: the bordered panels with the green title tab
- `src/components/Footer.tsx`: 88x31 badges (keep them truthful) + copyright
- `src/components/CopyEmail.tsx`: obfuscated email with a copy button
