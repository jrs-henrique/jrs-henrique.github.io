# José Henrique: personal site

A blog-style site built with Jekyll and hosted free on GitHub Pages. The menu, breadcrumbs and "In this section" lists are built from the folder structure, so adding a page means adding one file.

## Structure

```
index.md                  home page
about/index.md
academics/
  index.md                section page
  physics/
    index.md
    special-relativity/
      index.md
      lorentz-transformations/index.md
  mathematics/ applied-maths/ computer-engineering/ miscellaneous/
hobbies/
  literature/ languages/ sports/ reflections/
_layouts/                 page templates
_includes/                menu, breadcrumbs, section lists
_templates/page.md        copy this to start a page by hand
assets/                   css and js
new.sh                    creates a new page
```

Every page is a folder containing an `index.md`. A page is the child of the folder it sits in.

## Add a page

```
./new.sh hobbies/literature/ernest-hemingway/a-farewell-to-arms "A Farewell to Arms"
```

This creates `hobbies/literature/ernest-hemingway/a-farewell-to-arms/index.md`. Edit it, commit, push. It appears in the menu under Hemingway and in his "In this section" list.

Without the script: create the folder and `index.md` yourself, starting from `_templates/page.md`.

Front matter:

| Field | Use |
|---|---|
| `title` | shown in the menu and as the page title |
| `description` | one line shown in the parent's list. Put it in quotes if it contains a colon |
| `date` | shows the date, and lists the page under "Recently added" on the home page |
| `order` | position among siblings, lowest first. Without it, pages are alphabetical |

## Maths

Write `$$x^2$$` inside a sentence for inline maths. Put `$$ ... $$` alone on its own lines for a display equation. Rendered with KaTeX.

## Preview on your computer (optional)

Install Ruby, then:

```
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000.

## Publish on GitHub

1. Create a repository on github.com. Name it `USERNAME.github.io` to get `https://USERNAME.github.io`. Any other name works, but then set `baseurl: "/REPOSITORY-NAME"` in `_config.yml`.
2. From this folder:
   ```
   git init
   git add .
   git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Build and deployment. Source: Deploy from a branch. Branch: `main`, folder `/ (root)`. Save.
4. Wait a minute or two. The site is live at the address shown on that page.

Every push to `main` republishes the site.
