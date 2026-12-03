# Aukarapong Jaroensong — Resume Portfolio

Single-page resume portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

## Project structure

```text
app/
  globals.css             Global tokens and reusable styles
  layout.tsx              Root layout, metadata, and Inter font
  page.tsx                Single-page resume UI
components/
  icons.tsx               Inline SVG icons
  navigation.tsx          Responsive sticky navigation
  section-heading.tsx     Shared section heading component
data/
  resume.ts               All editable resume content
```

## Run locally

1. Install Node.js 18.17 or newer.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Updating the resume

Edit only `data/resume.ts` to update personal details, work history, education, skills, certificates, or activities. The page reads all content from that module.

## Deploy on Vercel

1. Push this directory to a GitHub, GitLab, or Bitbucket repository.
2. Visit [Vercel](https://vercel.com/new) and import the repository.
3. Vercel detects Next.js automatically; keep the default build settings.
4. Select **Deploy**. Add a custom domain later from **Settings → Domains** if needed.
