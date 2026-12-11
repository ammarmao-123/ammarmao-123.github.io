# Ammar Osman — personal website

Live at **https://ammarmao-123.github.io**. Built with [Jekyll](https://jekyllrb.com) and hosted free on GitHub Pages: every change pushed to the `main` branch rebuilds the site automatically within a minute or two.

---

## Everyday tasks

### Write a blog post
1. Copy `_drafts/post-template.md` into the `_posts` folder.
2. Rename it `YYYY-MM-DD-short-title.md`, e.g. `2027-01-15-what-openran-really-changes.md`.
3. Change the `title`, `description` and `tags` at the top, then write underneath in plain text ([Markdown basics](https://www.markdownguide.org/basic-syntax/)).
4. Publish it (see "Publishing changes" below). It appears on the Blog page, in "Latest writing" on the Home page, and in the RSS feed.

To hide a post, move it back to `_drafts`. A post dated in the future won't show until that date.

### Add your headshot
Save a photo as `assets/img/headshot.jpg` (portrait shape, about 800×1000 px, under 300 KB). Until it's there, the home page shows an "AO" monogram.

### Edit the content
- GBT description and areas: `_data/companies.yml`
- Projects: `_data/projects.yml` — `featured: 1`, `2`, `3` puts a project on the home page in that order (1 = the large card).
- Research and publications: `_data/research.yml`
- Career timeline: `_data/experience.yml`
- About page text: `about.html`. Home page text: `index.html`.

### Change name, email or add LinkedIn
Edit `_config.yml` — e.g. set `linkedin: https://www.linkedin.com/in/your-handle` and a LinkedIn link appears in the footer and on the Contact page.

### How the contact form works
It doesn't send anything itself. When a visitor clicks the button, their own email app opens with a message to the address in `_config.yml`, with their name, email, subject and message filled in. They just press Send. The address is also shown for people without an email app.

---

## Preview on your computer
From this folder in PowerShell:

```powershell
.\preview.ps1
```

Then open http://localhost:4000. Changes appear after a refresh (changes to `_config.yml` need a restart: Ctrl+C, then run it again).

On a new computer: install Ruby with `winget install RubyInstallerTeam.RubyWithDevKit.3.3`, open a new PowerShell window, run `gem install bundler`, then `.\preview.ps1`.

---

## Publishing changes
From this folder in PowerShell:

```powershell
git add -A
git commit -m "Describe the change"
git push
```

Or edit and upload files directly on GitHub (**Add file → Upload files**). Either way the live site updates in a minute or two.

**Custom domain later** (e.g. `ammarosman.com`): in the repository's **Settings → Pages → Custom domain**, enter it, follow GitHub's DNS instructions, tick "Enforce HTTPS", and update `url` in `_config.yml`.

---

## Files at a glance
```
_config.yml        site settings (name, email, LinkedIn, url)
_posts/            blog posts (one .md file each)
_drafts/           unpublished drafts + post template
_data/             companies, projects, research, experience
_layouts/, _includes/   page templates (header, footer, cards)
assets/css/site.css     all styling (colors at the top)
assets/js/contact.js    contact-form behavior
assets/img/        headshot.jpg, favicon, post images
index.html, about.html, projects.html, blog/, contact.html, 404.html
```
