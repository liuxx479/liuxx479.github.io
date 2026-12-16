# Jia Liu's research website

Static, single-page website for GitHub Pages. Open `index.html` directly or run `python3 -m http.server 8765` from this folder. No build step or package installation is required.

## Editing

- Edit content in `index.html`. Sections retain the original `home`, `research`, `teaching`, `service`, `travel`, and `media` anchors, with `mentoring` and `talks` added.
- External HTTP(S) links open in new tabs with `noopener noreferrer`; section navigation stays in the same tab.
- Styling is in `css/editorial.css`. JavaScript enhancements are in `js/site.js`.
- The full content, navigation, default hero image and expandable archives remain usable without JavaScript.
- Talk history before 2025 is in a native `details` element. Move completed talks into the past list when editing; remove canceled engagements instead of treating them as delivered talks.
- Travel entries with a known `data-end` date automatically move to “Past commitments” after that day in Asia/Tokyo. Leave the end date empty when unknown. Tentative schedules still require editorial confirmation.

## Images and fonts

The hero randomly selects one of five HalfDome simulation images on load. “Another view” cycles through them. These are optimized JPEG versions of the original embedded images on slides 50–54 of the user-supplied presentation, with a decorative crop implemented in SVG. The scientific images are not regenerated. Attribution links to https://halfdomesims.github.io/ appear beside the hero and in the footer.

Source presentation: https://docs.google.com/presentation/d/1zJ4WdeTNzu02nTjmm0J1Ls2FAFYmgw4iGlma1vsy6ZY/edit

Portrait: Kavli IPMU, retained from the published website.

Libre Caslon Text is self-hosted with its SIL Open Font License in `fonts/OFL.txt`. The editorial direction is inspired by the Caslon body typography associated with The New Yorker; this site does not use or copy its proprietary Irvin font.

## Content review, 2026/12/16

- Current roles are grouped into six bullets under “My current efforts”; Referee is first in Service.
- Research Support travel correspondence was audited across available years and cross-checked against seminar announcements and post-trip reports. Eight missing talks/remarks and one teaching lecture were added.
- Intro includes HSC non-Gaussian statistics and The New Physicists, co-led with Hiromi Yokoyama and Shan Wang.
- Research websites or verified institutional profiles are linked for 20 mentees; names without verified matches remain plain text.
- Dates use YYYY/MM/DD, retaining month/year or season precision when exact days are unknown. Copy uses US spelling; official institution names are preserved.
- Seminar and colloquium titles are omitted; the discussion-lead topic remains. The canceled Cosmic Rhythms engagement is removed. The 2026/04/29 simulation lecture is under Teaching.
- GUC: 2026/06/15–19; 2027/06/14–18 planned.
- SGS: 2027/01/27–29 at IRAP, Toulouse. LiteBIRD collaboration meeting: 2027/02/01 at Ax-les-Thermes.
- IFCA: 2027/02/08–09, Santander, per Jia's correction.
- Backlighting the Universe: 2027/05/18–21, Nagoya.
- A3Net: 2027/08/30–09/03, Beijing, tentative.
- College of Design: Natural Science, starting 2027/10; timetable to be announced.
- Instagram: @jiasimulated.
- Mentoring entries show the next position after an arrow, with later roles appended as “; now …” where applicable. Wording was vetted by Jia: faculty, PD, and PhD labels are concise, while verified named fellowships retain their specific titles; Akira’s GMO role and Geoffrey’s U Chicago PhD are shown as their next positions. Career text is smaller, muted, and unlinked.
- Publications and the collapsed Talks archive are subsections of Research. Research subsections are collapsed disclosures ordered Appointments & education, Publications, Talks, Public data, then Observing runs. Service follows Travel; teaching headings use compact sizing. Hiromi Yokoyama and Shan Wang have profile links.
- The footer groups email and @jiasimulated together, with image credits, update date, and the Skies & Universes acknowledgment in one compact block. The hero uses a larger centered headline; a single identity line overlays the top-left corner, and a three-bar dropdown menu sits at the top right. The simulation cover extends to the top edge.
