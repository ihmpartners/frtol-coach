# FRTOL coaching app (prototype)

A mobile web app that coaches students through the theory for the UK Flight Radiotelephony Operator's Licence (FRTOL), then puts them forward to an invigilator once they pass a practice exam.

## What a student does

1. **Course.** Swipes through cue cards, section by section (12 sections, 61 cards, based on CAP413). Progress is saved, so they can stop and pick up at the same card later.
2. **Section checks.** Each section ends with 3 questions. All must be answered correctly to unlock the next section. Questions and answers are reshuffled on every try.
3. **Practice exam.** Opens once the course is finished. Sat in one go: leaving part-way voids the attempt. Questions and answer options are reshuffled every sitting. Wrong answers are reviewed at the end.
4. **Certificate.** On reaching the presenter's pass mark (never below 85%), the student gets a downloadable certificate naming the presenter's invigilator.

## White-label branding

Each presenter is one entry in [`brands/brands.js`](brands/brands.js): name, presenter, colours, logo, pass mark, number of exam questions, time limit and invigilator. The brand is picked from the address, for example `index.html#northfield`, falling back to `DEFAULT_BRAND`. Progress is saved separately per brand.

For a presenter's own deployment, set `DEFAULT_BRAND` to their id (and optionally delete the other brands so the preview links disappear).

## Content

- [`content/course.js`](content/course.js): sections, cue cards and section check questions.
- [`content/exam.js`](content/exam.js): the 36-question practice exam bank, transcribed from the RTC multiple choice PDFs. In the source, question 4 had two identical options, so one was replaced with a distinct distractor.

Each question is `{ q, o: [four options], c: index of the correct option }`.

## Running it

There is no build step. Serve the folder with any static web server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 on a phone or in a browser's mobile view. It can be hosted as-is on GitHub Pages, Netlify or any static host, and students can add it to their home screen.

## Not in this prototype

- Student accounts and a presenter dashboard (progress lives on the student's device).
- Emailing the invigilator automatically (the certificate carries their contact details instead).
- App Store / Play Store packaging.
