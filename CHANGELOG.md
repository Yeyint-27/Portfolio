# Site update log

## site-update-14 (2026-12-12)
- Turbojet: 3 photos (Test setup), cover, 2 YouTube Shorts; old placeholder figure and video removed
- Text fixes: date brackets removed, Manufacturing list commas, caption capitalization, Outcomes sentence, "3D-printed"
- content.js built on your copy from 01:43

## site-update-13 (2026-12-12)
- content.js: your latest version, plus combat robot photos (5 CAD, 3 physical), weight data and 2 YouTube Shorts
- Includes everything from site-update-12 (combat robot images, data label color)

## site-update-12 (2026-12-12)
- Combat robot: 5 CAD renders, 3 physical assembly photos, cover photo, weight data, 2 YouTube Shorts
- Data labels now the same dark color as their values
- content.js not included (protects your own edits): paste the combat-robot block from COMBAT-ROBOT-PASTE.txt

## site-update-11 (2026-12-10)
- Project pages restructured: Overview (one continuous write-up) → Data → Photos → Videos → Documents (PDFs) → Outcomes → Links
- Removed: tags under the title, "Problem and constraints", Design decision boxes, Results table, Lessons learned
- New "Data" bullet list (label: value, no divider lines) and "Outcomes" section in content.js for every project
- PDFs in Documents open in the on-page viewer with Download
- Tighter spacing between section headings
- Photos grouped into sections (CAD model, Analysis, Physical assembly, Electronics ...) stacked in chronological order; each section's photos sit in a neat stack in order (01 in front, the rest lined up behind); clicking spreads them into a horizontal scrollable row (arrows, swipe, "Stack photos" to close); empty sections hidden
- Small headline above each photo; captions under photos removed
- Videos use the same neat stack: thumbnails in order (01 in front), click spreads them into a row of players; "Stack videos" closes and stops playback
- Cycloidal actuator: parts layout moved into Physical assembly (as its first photo); Parts section removed
- Cycloidal actuator: CAD model section added (full assembly, exploded view, cross section)
- Cycloidal actuator data started (torque test reading, motor/driver, manufacturing)
Files: js/content.js, js/main.js, css/style.css

## site-update-10 (2026-12-10)
- Cycloidal actuator: torque test video embedded from YouTube (ID au-p88gxFvg), player sized to the video's exact shape (1080 / 1208)
- Cycloidal actuator: endurance test video embedded from YouTube (ID bUauHHagNB8, portrait)
- Removed placeholder videos from the actuator page
- YouTube embeds now size to the video's shape (shape: "portrait", "square", landscape, or an exact "width / height"), so there are no black bars
- Uploaded MP4 videos also show whole at their own shape
- Videos use the same neat stack as the photos: thumbnails in order (01 in front), click spreads them into a row of players; "Stack videos" closes and stops playback
Files: js/content.js, js/main.js, css/style.css

## site-update-9 (2026-12-09)
- Removed the CAD section (3D viewer and CAD downloads) and the Code section (code viewer) from project pages
- New "Links" section on project pages for GitHub / other platforms holding CAD and code
- Drawings section shows a placeholder until the PDF is added
- Removed raw CSV data from documents; site now holds only photos, videos and PDFs
- Removed the code-highlighting and 3D-viewer libraries (faster page loads)
- README updated
- Project pages: removed the spec cards (ratio, torque, backlash, mass) and the section jump buttons under the title
- Design photos: one large framed photo per row (same width as the main image), top to bottom in chronological order, shown whole at their own shape (never cropped, up to 85% of screen height); numbered "01 / 04" with a title and one-line caption; gentle fade-in; click enlarges
- Main project image and home-page project cards show the whole photo (never cropped)
- Cycloidal actuator: real photos added (cover, parts layout, cycloid stage, assembled output, control electronics)
- All projects: no Drawings or Documents for now (actuator drawings, design report, FEA summary and turbojet failure analysis report removed until the files exist)
Files: index.html, project.html, css/style.css, js/main.js, js/content.js, README.md

## site-update-8 (2026-12-09)
- New intro headline: "Hi, I'm Zay, a mechanical engineering student."
- New intro paragraph (De Anza → SJSU Fall 2027; mechanical systems, automation, manufacturing)
- Headshot photo added (assets/img/headshot.png)
Files: js/content.js, assets/img/headshot.png (zip includes every file changed since the original template)

## site-update-7 (2026-12-09)
- LinkedIn link set to https://www.linkedin.com/in/zay-thaw/
Files: js/content.js (zip includes every file changed since the original template)

## site-update-6 (2026-12-09)
- Top bar shows the email address (zay.yy.thaw@gmail.com) instead of "Email"
- LinkedIn link always shown in the top bar (paste your profile URL in js/content.js)
Files: index.html, project.html, css/style.css, js/main.js, js/content.js

## site-update-5 (2026-12-09)
- Full name "Zay Ye Yint Thaw" moved into the top bar (replaces "Zay Thaw"), on every page
- Removed the "PORTFOLIO" tag and the name line from the intro
- Removed "San Jose, CA" from the intro
Files: index.html, project.html, css/style.css, js/main.js, js/content.js

## site-update-4 (2026-12-09)
- "Zay Ye Yint Thaw  PORTFOLIO" title added at the very top of the intro
- Headshot path is now assets/img/headshot.jpg (.jpeg, .png and .webp also work)
- Skills: CAD and design = SolidWorks, CAD, 3D modeling, Tolerance stack-up analysis, GD&T
- Skills: removed Hand calculations (Analysis) and Hand fabrication (Manufacturing)
- Skills: Programming = Python, Arduino
Files: index.html, project.html, css/style.css, js/main.js, js/content.js

## site-update-3 (2026-12-09)
- Removed "SolidWorks CSWP (in progress)" from Certifications
- SolidWorks CSWA is now a button that opens the certificate PDF (assets/certs/cswa.pdf) with Download and Open in new tab
- Top-bar highlight now only appears while the cursor is on a link; Resume is no longer filled by default
- CSWA button turns violet-navy only on hover
Files: index.html, project.html, css/style.css, js/main.js, js/content.js

## site-update-2 (2026-12-09)
- Removed the Email / LinkedIn / GitHub / Resume links from the footer (they're in the top bar)
Files: js/main.js (zip includes every file changed since the original template)

## site-update-1 (2026-12-09)
- White background with deep space violet-navy accents (#2E2A85)
- Email, GitHub, LinkedIn and Resume moved to the top bar; LinkedIn hidden until filled in
- Removed the "View projects" and "Download resume" hero buttons
- Resume opens a viewer with Download PDF and Open in new tab
- Sliding violet-navy highlight follows the cursor across the top bar
- Real email and GitHub filled in
Files: index.html, project.html, css/style.css, js/main.js, js/content.js
