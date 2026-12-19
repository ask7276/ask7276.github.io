# Personal website - build brief

Build my personal website as an **Astro** static site, hosted free on **GitHub Pages**.
The finished designs are in `designs/`. Match them closely.

## The design files

`designs/*.dc.html` are design mockups from Claude's design canvas. They are HTML with a small template layer:

- `{{name}}` is a value filled in from the `renderVals()` function in the `<script type="text/x-dc">` block at the bottom.
- `<sc-for list="{{items}}" as="item">` repeats its content for each item.
- `<sc-if value="{{cond}}">` shows its content only when the condition is true.
- `<helmet>` holds the fonts and base styles.
- Links like `LiveWriting.dc.html` are links between pages.

Treat them as the visual spec: layout, spacing, fonts, colors and copy. The sample data in `renderVals()` shows the content shape. Do not ship the template syntax, rebuild it as Astro components.

| File | Page | Route |
|---|---|---|
| `home.dc.html` | Home | `/` |
| `writing.dc.html` | Writing (blog list) | `/writing` |
| `books.dc.html` | Books | `/books` |
| `experience.dc.html` | Experience (resume) | `/experience` |
| `about.dc.html` | About | `/about` |

## Design system

- Background: `#f8f2ea` with faint circle outlines and soft circles in the corners
- Text: `#2a1d15`, secondary `#5a4436`, muted `#6b5242`, label `#7a5f4d`, accent `#8a4724`
- Fonts: Playfair Display (headings, with one italic word per headline) and Inter (body), from Google Fonts
- Page pattern: small spaced-out uppercase label, serif headline, one main visual block, then a list
- Header: name on the left, tabs on the right (Home, Writing, Books, Experience, About), active tab underlined
- Footer: `© <year> Anket Kotkar`
- No extra buttons on Home beyond the tabs and the post links

Shared components (reuse them on every page):
- Number tile: big serif number on a soft tint
- Timeline: vertical line with colored dots (Writing and Experience)
- Book cover: colored rectangle with title and author, slight shadow
- Progress bar
- Tag/chip: small rounded label on a tint

Color meaning, same on every page:

| Meaning | Dot / strong | Tint |
|---|---|---|
| Tech | `#7f93b0` (text `#3f5a80`) | `#e1e6ee` |
| Books | `#b5673f` (text `#8a4724`) | `#f0e0d2` |
| Work | `#6f8f6a` | `#e4e9df` |
| Education / achievements | `#c9a44c` | `#f2e8cf` |

## Content: I write files, the site picks them up

Use Astro content collections:

- `src/content/posts/*.md`: one file per blog post. Frontmatter: `title`, `date`, `category` (`tech` or `books`), `summary` (one line), optional `featured`. Body is the post.
- `src/content/books/*.md`: one file per book. Frontmatter: `title`, `author`, `status` (`reading` or `finished`), `finished` (date), `rating` (1-5), `progress` (0-100, for the current book), `coverColor`, optional `post` (slug of a related post). Body is optional notes.
- `src/data/experience.yaml`: jobs, education, projects, skills, achievements, and the headline numbers. Fill it from `Resume.pdf`.
- `src/data/site.yaml`: name, role, bio lines, photo path, email, GitHub, LinkedIn, interests.

Pages read from these, so adding a Markdown file is all I need to do to publish.

Behaviour:
- Home: latest 4 posts, current book from `books` with status `reading`
- Writing: timeline of all posts, newest first, with All / Tech / Books filters (a small script or separate routes), count tiles at the top
- Books: current book as the big tilted cover with progress, then the shelf of finished books with ratings
- Experience: number tiles, then the timeline; "Show details" expands each role's bullets
- Each post gets its own page at `/writing/<slug>` in the same style, readable body width, code blocks with syntax highlighting
- RSS feed at `/rss.xml`
- Mobile friendly: everything stacks on narrow screens

## Hosting

- GitHub Pages via the official Astro GitHub Actions workflow
- Set `site` and `base` in `astro.config.mjs` for my repo name (ask me if unsure)

## Placeholders to ask me about

Photo, email, GitHub and LinkedIn URLs, hobbies/interests, and real posts and books (keep 2-3 sample posts and books so the pages are not empty).
