# SERAPHINE OSINT CRAWLER

**Public Reddit evidence collection · Playwright · v1.0.0**

A standalone browser capture tool for the Seraphine Lore investigation. Supply a list of Reddit post URLs and receive one timestamped evidence ZIP: post and comment screenshots, extracted text, source metadata, HTML snapshots and SHA-256 provenance. No Reddit credentials or API key are used, and nothing is uploaded or committed automatically.

The tool captures evidence; it does **not** decide which claims are false. That cross-examination belongs in the subsequent fact-finding work.

## 1. Windows setup

Install [Python 3.10 or newer](https://www.python.org/downloads/windows/) if needed. Open PowerShell in this extracted folder. The tested dependency is Playwright 1.57.0; installation downloads its Chromium browser.

```powershell
.\setup.cmd
```

Open `reddit-urls.txt` in Notepad. Add one direct HTTPS Reddit post URL per line. The current eight-post investigation queue is stored in that file, outside the website source and published assets. The queue is not linked from the project introduction. A public Git repository does not make committed URLs private.

Run:

```powershell
.\run.cmd
```

A fresh, logged-out Chromium window opens. The crawler visits the supplied posts sequentially, collects visible evidence, scrolls down the discussion, and clicks recognised public in-place comment expansion controls. It saves each successful viewport as a PNG. It does not enter credentials, use your normal browser profile, vote, comment, or follow links to users' profiles.

## 2. Bulk input and larger threads

Plain-text files are easiest. CSV input is supported too, with a column called `url`. Empty lines and comments starting with `#` in text inputs are ignored. Direct Reddit thread and comment permalinks are accepted; resolve short share links manually first. The original submitted URL is preserved in the manifest. Tracking queries are removed from the requested URL, and a recognised `sort` parameter is retained.

```powershell
.\run.cmd --input my-reddit-list.csv
```

For long discussions, increase the per-post capture limits:

```powershell
.\run.cmd --max-scrolls 200 --max-expansions 150 --max-minutes 15
```

Other options:

| Option | Default | Purpose |
|---|---:|---|
| `--input` | `reddit-urls.txt` | TXT or CSV URL list |
| `--output` | `captures` | Local output directory |
| `--max-scrolls` | 80 | Maximum scroll steps per post |
| `--max-expansions` | 60 | Maximum clicks on recognised reply-expansion controls |
| `--max-minutes` | 6 | Approximate capture-loop time limit per post |
| `--settle-ms` | 1100 | Wait after scrolling or expanding |
| `--delay-seconds` | 5 | Delay between posts (minimum 3 seconds) |
| `--headless` | Off | Hide the Chromium window |
| `--width`, `--height` | 1440, 1000 | Screenshot viewport dimensions |

Use `--max-expansions 0` to record the existing loaded discussion without clicking reply controls. Run `run.cmd --help` for all options. Access restrictions are recorded and the remaining batch is stopped on authentication/security denial or rate limiting; the tool does not attempt to get around them.

## 3. Evidence output

```text
captures/
├── reddit-evidence-<UTC timestamp>/
│   ├── index.html
│   ├── evidence-register.json
│   ├── evidence-register.csv
│   └── reddit-example-post--abc123/
│       ├── post.png
│       ├── post-viewport.png
│       ├── comments-001.png
│       ├── comments-002.png
│       ├── full-page.png
│       ├── original.html
│       ├── final-dom.html
│       ├── visible-text.txt
│       ├── discussion.json
│       ├── capture-log.json
│       └── manifest.json
├── reddit-evidence-<UTC timestamp>.zip
└── reddit-evidence-<UTC timestamp>.zip.sha256
```

Open the generated `index.html` to review the captured threads, displayed score text and evidence links. Upload the timestamped **evidence ZIP**, not the crawler installation ZIP, for analysis.

- **Screenshots:** original browser-rendered PNGs, not AI reconstructions. The overlapping viewport series records the discussion as it is scrolled and expanded. `post.png` is an element capture when the post selector resolves. `full-page.png` is produced when the final loaded document is short enough; long threads retain the viewport series.
- **`discussion.json`:** post title and body where exposed, raw score/count candidates, distinct comment records, timestamps, parent IDs when available and viewport screenshot filenames. DOM attributes are separated from displayed values; null means not extracted, not zero. Comment IDs are used to deduplicate; a labelled fallback hash is used when IDs are unavailable.
- **`capture-log.json`:** scroll screenshot locations, captured comment keys, expansion events and capture warnings. Inspect the referenced screenshots before quoting an exact score.
- **`manifest.json`:** original URL, final URL, capture timestamps, HTTP response status, stop reason, coverage counts and SHA-256 of each captured file. The batch register hashes each manifest; a separate checksum verifies the ZIP itself.
- **HTML:** initial and final rendered DOM serialisations, not a byte-for-byte original network response. HTML can contain site scripts or non-public identifiers such as session metadata; retain privately and do not execute or publish it unchanged.

Screenshots can contain publicly displayed usernames. Preserve the original capture privately. For published evidence exhibits, use only the relevant quotations and necessary context; remove unnecessary personal identifiers from publication copies without modifying the originals.

## 4. Reading capture results

| Status | Meaning |
|---|---|
| `captured` | The bounded browser pass finished; the observed content was archived. |
| `partial` | A capture limit, missing post selector, or count mismatch indicates additional content may be unavailable. |
| `blocked` | The page returned an access failure, login gate, rate limit or other non-success status. The result is recorded; no bypass is attempted. |
| `error` | Browser or extraction failure; see the manifest and any files saved. |

Reddit can change its markup, hide scores, require a login for some content, or unload comments as the page scrolls. Deleted and restricted comments cannot be recovered by this tool. A stable bottom or a large full-page screenshot does not prove every comment was captured. The displayed post count may include unavailable replies; a Reddit net score is not a raw upvote total or a count of distinct people.

## 5. Fact-finding workflow

1. Add a set of public discussion URLs to the input list.
2. Capture and review the archive. Select relevant claims and the screenshots showing them, including dates and displayed engagement.
3. Share the ZIP for cross-examination against Riot's original publications. Use the stable post ID to distinguish similarly named discussions.
4. Draft a dedicated `reddit-<post-slug>` evidence page with claim, original quotation, dated observation, classification, primary-source rebuttal and provenance. Review before any publication or repository commit.

## 6. Technical verification

The implementation was tested against synthetic modern and legacy Reddit-style pages in Chromium, using Python Playwright. Tests cover post/body extraction, nested replies, visible expansion, screenshot generation and mapping, HTTP access denial, URL handling and ZIP checksums. A live Reddit session and Windows installation have not been tested in the delivery environment; the supplied selectors may require adjustment after the first real capture. For a first live run, use a one-post input file to confirm coverage before running the full queue.

After setup, run the local test suite:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

Playwright reference: https://playwright.dev/python/docs/screenshots

**This package is standalone. It runs locally, not during website builds.**
