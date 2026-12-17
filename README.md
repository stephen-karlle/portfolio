# Stephen Karlle's portfolio

Live at [karlle.vercel.app](https://karlle.vercel.app). Next.js 16, React 19, Tailwind 4 and Motion.

```bash
bun install
bun dev
```

`bun run typecheck` and `bun run lint` check the code.

## Where things live

The code follows the same style guide as the Astral frontend.

```
src/
  app/                  pages, each renders one section
  components/
    ui/ animations/ effects/ icons/
  features/
    layout/ home/ hero/ skills/ about/ testimonials/ contact/
    projects/
      board/            the floating board on the home page
      details/          the page every project gets
      astral/           the full breakdown of Astral
      shared/           project data, logos and breakdown parts
  hooks/ lib/ providers/ stores/
```

Inside a feature: `components/`, `constants/`, `hooks/ui/`, `types/`, `utils/` and an `index.ts`. Other features import only from that `index.ts`.

## Add a project

1. Add it to `src/features/projects/shared/constants/projects.ts`. It gets a tile on the board and its own page.
2. Add its logo in `src/features/projects/shared/components/logos/`.

For a full breakdown like Astral:

1. Copy `src/features/projects/astral` and change the text in `constants/`.
2. Add a page in `src/app/(home)/project/<name>/page.tsx`.
