# EduBridge Ethiopia | Website blueprint

## Positioning and audience

**Exam preparation and U.S. college application guidance for Ethiopian students.**

EduBridge Ethiopia is a student-led platform that shares knowledge, encourages peer support and makes learning more accessible. Its introductory post names math, biology, chemistry and English notes, Grade 12 exam strategies and scholarship information. [3]

Design for secondary students revising for national exams, especially Grade 12, and high school and gap-year students exploring scholarships and U.S. applications. A student looking for a physics sheet should reach it without reading about admissions first. [3, 7, 24, 59, 90]

Official contact supplied by the project owner is [Edubridgeethiopia@gmail.com](mailto:Edubridgeethiopia@gmail.com). The recurring channel link is [EduBridge Ethiopia on Telegram](https://t.me/EduBridge_Ethiopia). [26, 59, 105]

## Evidence and editorial rules

Numbers in brackets identify message IDs in the repository's `result.json`. The export covers October 4, 2025 through December 2, 2026. Use publication dates for posts and separate event dates for schedules. Treat the export as an archive. It establishes neither current availability nor partnerships. Links below are transcribed from posts and need a live check before publication.

### College Application Bootcamp 2026

EduBridge announced its free virtual program July 5, opened registration July 10 and closed the form July 19. Sessions ran July 20 to 24 on Google Meet, scheduled daily for 6:00 to 7:20 PM East Africa Time. The July 24 recap confirms completion. Omit the old form and meeting URL. [59, 63, 65, 67, 82]

| July 2026 | Session evidence | Posts |
| --- | --- | --- |
| 20 | Opening session and completion notice. No specific lesson title in those messages. | 68, 70 |
| 21 | Extracurricular profiles and guest experience from Ms. Kaku | 71, 73 |
| 22 | Common App and supplemental essays | 74, 76 |
| 23 | Application logistics, financial aid, interviews and F-1 visas | 77, 78 |
| 24 | Extended Q&A announced, bootcamp concluded | 81, 82 |

The announcement also listed building a college list, recommendations, SAT and English proficiency, scholarships and deadlines. Describe these as advertised topics. [59]

### FAQ copy grounded in posts

- **Who could attend?** Ethiopian high school and gap-year students interested in U.S. college applications. Attendance was free and online. [59]
- **Was registration required?** The organizers still welcomed students after the form closed. That applied to the July 2026 event. [67]
- **Where are the materials?** The channel shared [bootcamp slides](https://t.me/EduBridge_Ethiopia/83), [Ms. Kaku's slides](https://t.me/EduBridge_Ethiopia/84) and the [2026 to 2027 senior roadmap](https://t.me/EduBridge_Ethiopia/87). [83, 84, 87]
- **When is the next bootcamp?** No subsequent date appears in the export. Follow the channel for announcements. [82, 105]
- **Where can I ask questions?** The channel invited comments and chat group feedback. Use the official email for direct contact. No verified group URL is supplied. [46, 99]

### Study resources and announcements

| Published | What students can find | Posts |
| --- | --- | --- |
| Oct to Nov 2025 | Projectile motion formula sheets, entrance exam guidance and condensed revision materials attributed by the channel to the Addis Ababa Education Bureau | 5 to 7, 16, 18, 24 to 40 |
| May 29 and June 7, 2026 | Predicted practice questions at `successdoor.vercel.app` and final revision advice. Keep predicted questions distinct from official exams. | 50, 55 |
| June 21, 2026 | [2018 E.C. Grade 12 timetable](https://t.me/EduBridge_Ethiopia/56). Computer rounds 1 to 3 covered natural science and 4 to 6 social science. Paper sittings were assigned to rounds 3 and 4 respectively. Preserve the Ethiopian calendar label. | 56, 57 |
| July 24 to Aug 8, 2026 | SAT fee waiver notice, [Khan Academy Digital SAT](https://www.khanacademy.org/digital-sat), senior roadmap, August checklist, college selection advice and SAT reading, writing and math resources | 80, 85, 87, 89 to 95 |
| Aug 22, 2026 | Grade 12 results announcement expected that day. Avoid implying that EduBridge hosts results. | 97 |
| Nov 2, 2026 | Channel recommended [MatricMate Ethiopia](https://matricmateethiopia.netlify.app) for free Grade 12 practice. Ownership is unspecified. | 99 |
| Dec 1 to 2, 2026 | SAT question PDFs and test-day advice, followed by a message to UWC applicants | 103 to 105 |

**External opportunity archive.** Attribute each listing to its provider. Never label an archived application as open based on the original headline.

- October 2025 coverage included AddisCoder 2026, [Yale Young Global Scholars](https://globalscholars.yale.edu/how-to-apply) and [Yale Young African Scholars](https://apply.yale.edu/YYAS), with sample applications. YYGS listed October 15, 2025 and January 7, 2026 as early and regular deadlines. YYAS listed October 20, 2025 and January 21, 2026. All four deadlines were at 11:59 PM ET. [4, 8 to 10, 12 to 14]
- November 2025 covered [UWC Ethiopia's 2026 cycle](https://apply.uwc.org/prog/nc_ethiopia_2026). The November 2, 2026 [2027 cycle post](https://apply.uwc.org/prog/nc_ethiopia_2027) gave November 30, 2026 as the deadline. [22, 23, 100, 105]
- March 2026 highlighted [EducationUSA Scholars Program](https://sites.google.com/amspaceseth.net/educationusaesp2026/home) for Grade 11. May covered Romania’s ARICE scholarship and a Grade 8 scholarship in Addis Ababa. CTP Ethiopia Summer Sessions listed June 15, 2026 as the deadline. [44, 46, 51, 52, 54]
- July featured [African Leadership Academy](https://www.africanleadershipacademy.org/apply/) for the class of 2027. The post listed October 15, 2026 for early decision and January 15, 2027 for regular decision. Verify the latter with the provider before displaying a deadline. [86]

## What the prototype tried

`their local try.html` is a single-page concept with mobile navigation, a gradient hero and upcoming event panel, impact counters, program cards, a searchable resource grid with category filters and an empty state, testimonials, a participation modal and newsletter footer. Its download handler displays a toast. Form feedback does not establish a working signup service.

Keep the clear section links and resource browsing pattern. Exclude the alternate name “Kenga Lenga”, metrics, quotes, one-to-one mentorship, solar mesh libraries, community workshops, volunteer intake and newsletter signup. The export does not substantiate those claims or services. Essay guidance belongs in the bootcamp archive.

## Proposed sitemap and page sections

| Route | Reading order and actions |
| --- | --- |
| `/` Home | Name and positioning line, **Find study resources**, **Explore college applications**, dated announcement links, short mission and contact footer |
| `/resources` Study resources | Grade 12 revision, physics formula sheets, SAT preparation. Reuse prototype search and subject filters only for listed resources. Show title, grade where known, source and PDF or external link. Offer a clear filter reset for no matches. |
| `/college` College applications | Senior roadmap first, August checklist, college list guidance, completed bootcamp schedule, slides and FAQ |
| `/updates` Announcements | Newest publication first. Separate exam notices, external opportunities and EduBridge events with text labels. Show expired deadlines beside the relevant title. Link to the source post. |
| `/#about` About and contact | Student-led mission, who the channel serves, email and Telegram. Repeat both links in the footer. |

**Visual direction.** Use Linear's compact navigation, Vercel's sharp contrast and Notion's readable document hierarchy. Start with a white canvas, near-black type, thin dividers and a single dark teal accent for links and focus. Keep the hero typographic. Use left-aligned headings, a narrow reading column and generous space between topics. Stack dated rows on small screens. Use visible keyboard focus, underlined links, text status labels and at least 4.5:1 contrast for body text. Pair image-based schedules with accessible text. Avoid ornamental dashboards, stock student portraits, countdowns and generic slogans.

## Exact proposed copy manifest

Paths on the left are relative to the repository root. Destinations are relative to `web/public/`. This is a plan only. Confirm the logo and redistribution rights before copying. Until cleared, use the name in text and source links for documents.

| Source | Destination | Purpose |
| --- | --- | --- |
| `logo.jpg` | `brand/logo.jpg` | Proposed circular emblem alongside the written name |
| `photos/photo_3@10-10-2025_22-44-53.jpg` | `study/projectile-motion-1.jpg` | Physics sheet 1 [5] |
| `photos/photo_4@10-10-2025_22-44-53.jpg` | `study/projectile-motion-2.jpg` | Physics sheet 2 [6] |
| `photos/photo_5@10-10-2025_22-44-53.jpg` | `study/projectile-motion-3.jpg` | Physics sheet 3 [7] |
| `files/EduBridge Ethiopia College Application Bootcamp 2026 (1).pdf` | `guides/bootcamp-2026.pdf` | Archived slides [83] |
| `files/EduBridge_Ethiopia_College_Application_Roadmap.pdf` | `guides/senior-roadmap-2026-2027.pdf` | Monthly Grade 12 and U.S. application guide [87] |
| `smart_prep_extracted/` | None | No verified EduBridge web asset or standalone curriculum JSON |

### Reviewed material outside the copy list

- **Photos.** Photo 1 is a blue book and sunrise avatar. Photos 2, 7 to 12, 16 and 17 are opportunity graphics or notices. Photos 6, 13 and 14 document exam announcements and timetables. Photo 15 advertises open registration for the completed bootcamp. Keep these in their dated source context.
- **PDFs.** The other files include YYGS and YYAS sample applications, Grade 11 and 12 materials for biology, chemistry, economics, English, geography, history, mathematics and physics, and November 2026 math and reading/writing question banks. Link to posts [10, 14, 25 to 40, 103, 104] pending permission and content review.
- **Smart Prep.** `assets/public/index.html` bundles a separate Grade 9 to 12 and EUEE app. Embedded JavaScript includes `noteSubjectsCatalog`, `mockSets`, `eueeUnitPacks`, `formulaSubjectsData`, `examQuestionBank` and `visualImageAssets`. It uses local storage and network requests. Review provenance and accuracy before considering individual lessons or diagrams. Both Cordova scripts in that folder are empty. The only JSON files found are `assets/capacitor.config.json` and `assets/capacitor.plugins.json`, for mobile configuration. Exclude native bridges and Android XML, icons, splash images and nine-patch resources in `res/`. Sampled `res/YH.png` and `res/pu.png` are a splash graphic and a pattern.
- **Telegram.** Keep `result.json` private to editorial work. Publish selected facts and public post links only.

## Open questions before launch

1. Which mark is official? The circular “From Us To Us” emblem differs from the channel avatar.
2. Which PDFs, formula images and Smart Prep materials may be republished? Obtain accessible originals where possible. The export omitted the attachments for posts 84 and 93 to 95 due to size.
3. Are there newer announcements, confirmed future dates or updated provider links? Verify those and the public contact links before launch.
