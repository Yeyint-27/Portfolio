# Engineering portfolio: how to use this template

## 1. Edit your content (one file)

Open `js/content.js` in VS Code. Everything on the site comes from this file:

- `SITE`: your name, intro, links, education, skills
- `PROJECTS`: one block per project (text, stats, videos, CAD, code, PDFs)

Replace every `[bracketed placeholder]`. If you delete a section from a project (or set it to `null` / `[]`), it disappears from that page.

Until you add real files, the site shows striped "Add image / Add video" boxes, so you can always see what's still missing.

## 2. Add your files

Each project has its own folder:

```
projects/<project-id>/
  img/     photos, renders, ANSYS plots   (.webp or .jpg, ~1600px wide, <300 KB)
  videos/  short clips                    (.mp4, 720p, <10 MB each)
  cad/     STEP, SolidWorks zip, STL, GLB
  code/    .py .ino .cpp .m files          (shown in the code viewer)
  docs/    PDFs, CSV data
```

Put `resume.pdf` and `img/headshot.webp` in `assets/`.

Make sure the file names match the paths in `content.js` exactly (they're case-sensitive once online).

## 3. CAD files

| Format | Why include it | How to make it in SolidWorks |
|---|---|---|
| **STEP** | Opens in any CAD program | File → Save As → STEP AP214 |
| **SolidWorks zip** | Full feature tree for reviewers | File → Pack and Go → Save to Zip |
| **STL** | Printable parts | File → Save As → STL |
| **GLB** | The rotating 3D viewer on the page | SolidWorks Visualize → Export → glTF/GLB, or open the STEP in Blender (with a CAD import add-on) or a free online STEP-to-GLB converter |
| **PDF drawings** | GD&T drawing set | Drawing → File → Save As → PDF |

Keep GLB files under ~15 MB. Reduce detail (hide fasteners and internal hardware) if a file is too big.

Alternative to GLB: make the model public in Onshape and paste its embed link into `cad.onshape`.

## 4. Code files

Drop source files into the project's `code/` folder and list them under `code.files` in `content.js`.
Supported highlighting: `python`, `cpp` (use it for `.ino` too), `c`, `matlab`. For larger codebases, put the code on GitHub and set `code.repo` to the link.

The three example code files are placeholders. Replace them with your own code.

## 5. Preview on your computer

The code viewer loads files from the site's folders, and browsers block that when you double-click `index.html`. Preview through a local server instead:

- **VS Code:** install the "Live Server" extension → right-click `index.html` → "Open with Live Server"
- **Or in a terminal** in this folder: `python -m http.server 8000`, then open http://localhost:8000

## 6. Tailor it per application

Each profile in `SITE.profiles` is a list of projects in a chosen order:

- `yoursite.com/?for=robotics` → actuator, Q-rot, combat robot
- `yoursite.com/?for=aerospace` → turbojet first

Add new profiles for specific companies, then send that link in your email.

## 7. Change the look

Edit the colors at the top of `css/style.css` (`--accent` is the main color). Dark mode switches on automatically with the visitor's system setting.

## 8. Publish (no GitHub interface needed)

**Fastest: Netlify Drop**
1. Go to app.netlify.com/drop and sign up for free.
2. Drag this whole folder onto the page. The site is live right away.
3. To update it: Site → Deploys → drag the folder in again.

**Cloudflare Pages (direct upload)**: Workers & Pages → Create → Pages → Upload assets → drag the folder in.

**Later, with Git (recommended):** use the Source Control panel in VS Code (commit → push), and connect the repo to Netlify or Cloudflare Pages. Every push then updates the site automatically.

**Custom domain:** buy one (Cloudflare Registrar or Namecheap), then in Netlify/Cloudflare go to Domain settings → Add custom domain and follow the DNS steps. HTTPS is free and automatic.

## Size limits

- Single files: keep under 25 MB. Put long videos on YouTube (unlisted) and use `type: "youtube"`.
- Compress images with squoosh.app and PDFs with any free PDF compressor.
