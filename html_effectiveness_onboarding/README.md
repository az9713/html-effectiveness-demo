# HTML Effectiveness Onboarding

Open `00-index.html` in a browser to start.

This local pack synthesizes the linked Thariq HTML-effectiveness examples, the two local YouTube transcripts, and the public companion gallery. The pages are deliberately plain `.html` files with inline CSS and JavaScript so you can inspect, tweak, and reuse them without a build step.

Plain-English version: the pack shows when it is better to ask an AI for a small web page instead of a long text answer. A web page can arrange ideas visually, put choices side by side, highlight important risks, and give you controls like sliders or buttons.

## Files

- `00-index.html` - curriculum map and operating rule.
- `01-effective-html-principles.html` - when HTML beats Markdown and when it does not.
- `02-decision-comparison.html` - side-by-side planning artifact.
- `03-code-review-map.html` - annotated diff, module map, and reviewer guide.
- `04-prototype-playground.html` - interactive checkout-button playground with copyable CSS.
- `05-report-timeline.html` - incident/status report layout.
- `06-export-editor.html` - editor that exports a clean agent prompt.
- `verify_html_pack.mjs` - optional Playwright smoke test for rendering and interactions.

## Source Basis

- `transcript_jay_E.txt`
- `transcript_ai_coding_daily.txt`
- `sources.txt`
- `https://thariqs.github.io/html-effectiveness/`
- Public pages discussing the X article were used where X itself did not expose readable text to the browser.

## Core Takeaway

HTML effectiveness is not token efficiency. It is decision efficiency: use HTML when layout, visual emphasis, diagrams, controls, or export buttons make a human more likely to read carefully and choose well.

In simpler terms: HTML is useful when it helps you avoid skimming past something important. It is not automatically better than Markdown. It is better when seeing, comparing, clicking, or copying the result makes the work easier.
