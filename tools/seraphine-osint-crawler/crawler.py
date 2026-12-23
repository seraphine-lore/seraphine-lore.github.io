"""Public Reddit evidence capture with Playwright. No login, private APIs or posting."""
from __future__ import annotations

import argparse
import csv
import hashlib
import html
import json
import re
import sys
import time
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit, urlunsplit

from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout, Error as PlaywrightError

VERSION = "1.0.0"
ALLOWED_HOSTS = {"reddit.com", "www.reddit.com", "old.reddit.com"}
SORTS = {"top", "best", "new", "old", "controversial", "qa", "confidence"}
THREAD = re.compile(r"^/(?:r/([A-Za-z0-9_]+)/)?comments/([A-Za-z0-9]+)(?:/([^/]+))?(?:/.*)?/?$", re.I)
POST_SELECTOR = 'shreddit-post, .thing.link, [data-testid="post-container"]'
MORE_RE = re.compile(r"^\s*(?:(?:view|show|load|see)\s+(?:(?:\d+\s+)?more\s+)?(?:\d+\s+)?(?:comments?|repl(?:y|ies))(?:\s*\(\d+\))?|\d+\s+more\s+(?:comments?|replies)|more\s+(?:comments?|replies)|load more(?:\s*\(\d+\s+comments?\))?)(?:\s*[.…]+)?\s*$", re.I)
DENIAL = re.compile(r"blocked by (?:network security|a security policy)|you(?:'|’)ve been blocked|access denied|too many requests|verify (?:that )?you are human|captcha|just a moment|request blocked|your request has been blocked", re.I)
LOGIN_GATE = re.compile(r"(?:log in|sign in|sign up)\s+(?:to continue|to view|to see|to read)|you must (?:be logged in|log in|sign in)", re.I)

# Use visible text and preserve raw DOM attributes separately. No profile visits.
EXTRACT_JS = r"""() => {
 const postSel = 'shreddit-post, .thing.link, [data-testid="post-container"]';
 const commentSel = 'shreddit-comment, .thing.comment, [data-testid="comment"]';
 const all = (root, sel) => {
   const out = [];
   function visit(r) {
     if (!r || !r.querySelectorAll) return;
     out.push(...r.querySelectorAll(sel));
     for (const e of r.querySelectorAll('*')) if (e.shadowRoot) visit(e.shadowRoot);
   }
   visit(root); return [...new Set(out)];
 };
 const rendered = e => {
   if (!e || !e.isConnected || !e.getClientRects().length) return false;
   for (let n=e; n && n.nodeType===1; n=n.parentElement || n.getRootNode()?.host) {
     const s=getComputedStyle(n);
     if (s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse'||n.hidden) return false;
   }
   const r=e.getBoundingClientRect(); return r.width>0 && r.height>0;
 };
 const clean = v => (v||'').replace(/\r\n/g,'\n').trim();
 const text = e => rendered(e) ? clean(e.innerText ?? e.textContent) : '';
 const ancestors = (e, selector) => {
   for (let n=e; n && n.nodeType===1; n=n.parentElement || n.getRootNode()?.host) if(n.matches(selector))return n;
   return null;
 };
 const own = (root, sel, ownerSel) => all(root,sel).filter(e=>rendered(e) && (!ownerSel || ancestors(e,ownerSel)===root));
 const first = (root, selectors, ownerSel) => {
   for (const s of selectors) { const e=own(root,s,ownerSel).find(x=>text(x)||x.getAttribute('aria-label')); if(e)return e; }
   return null;
 };
 const labels = (root, selectors, ownerSel) => [...new Set(selectors.flatMap(s=>own(root,s,ownerSel)).map(e=>clean(text(e)||e.getAttribute('aria-label'))).filter(Boolean))];
 const attrs = (e, names) => Object.fromEntries(names.map(n=>[n,e?.getAttribute(n)]).filter(([,v])=>v!==null&&v!==undefined));
 const rect = e => {if(!e||!rendered(e))return null;const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y),width:Math.round(b.width),height:Math.round(b.height),intersects_viewport:b.bottom>0&&b.top<innerHeight&&b.right>0&&b.left<innerWidth};};
 const link = e => {const h=e?.getAttribute('href');if(!h)return null;try{const u=new URL(h,location.href);return ['http:','https:'].includes(u.protocol)?u.href:null;}catch{return null;}};
 const post = all(document,postSel).find(rendered);
 const postOwner=post ? postSel : null;
 const root = post || document;
 const title = first(root,['[slot="title"]','h1','a.title','[data-testid="post-title"]'],postOwner) || first(document,['h1']);
 const postBody=first(root,['[slot="text-body"]','[data-testid="post-content"]','.usertext-body .md','[id$="-post-rtjson-content"]','[slot="post-media-container"]'],postOwner);
 const postTime=first(root,['time','faceplate-timeago','[slot="timestamp"]'],postOwner);
 const postData = post ? {
   title:text(title)||post.getAttribute('post-title')||document.title,
   title_source:text(title)?'rendered text':'DOM attribute or page title',
   body_text:text(postBody)||null,
   body_selector_matched:!!postBody,
   rendered_post_text:text(post)||null,
   displayed_timestamp:text(postTime)||null,
   timestamp_attributes:attrs(postTime,['datetime','title','ts']),
   displayed_score_candidates:labels(post,['[slot="vote-count"]','[data-testid="vote-count"]','.score.unvoted','.score','[aria-label*="vote" i] faceplate-number'],postOwner),
   displayed_comment_count_candidates:labels(post,['[slot="comment-count"]','[data-testid="comment-count"]','a.comments','a[aria-label*="comment" i]','shreddit-post-comment-count'],postOwner),
   dom_attributes:attrs(post,['id','post-id','thingid','data-fullname','post-title','score','comment-count','created-timestamp','subreddit-prefixed-name','permalink','author']),
   media:own(post,'img, video',postOwner).map(e=>({alt:e.getAttribute('alt'),src:e.currentSrc||e.getAttribute('src')||null})),
   viewport_rect:rect(post)
 } : {title:text(title)||document.title, title_source:'page heading or title', body_text:null, body_selector_matched:false, rendered_post_text:null, displayed_score_candidates:[], displayed_comment_count_candidates:[], dom_attributes:{}};
 const commentRoot=all(document,'shreddit-comment-tree, .commentarea, #comment-tree, [data-testid="comment-tree"], [data-testid="comments-section"]').find(rendered);
 const commentNodes=all(commentRoot||document,commentSel).filter(rendered);
 const comments=commentNodes.map(e=>{
   const body=first(e,['[slot="comment"]','[id$="-comment-rtjson-content"]','[data-testid="comment-content"]','.usertext-body .md','.md'],commentSel);
   const time=first(e,['time','faceplate-timeago','[slot="timestamp"]','.tagline time'],commentSel);
   const author=first(e,['[slot="authorName"]','[slot="author"]','a.author','[data-testid="comment-author"]','a[href^="/user/"]'],commentSel);
   const perm=first(e,['a[slot="permalink"]','a.bylink','a[href*="/comments/"][aria-label*="permalink" i]','a[href*="/comments/"] time'],commentSel);
   const id=e.getAttribute('thingid')||e.getAttribute('comment-id')||e.getAttribute('data-fullname')||e.id||null;
   const a=attrs(e,['thingid','comment-id','data-fullname','id','parentid','parent-id','depth','score','created-timestamp','permalink','author']);
   const parent=ancestors(e.parentElement||e.getRootNode()?.host,commentSel);
   const parentId=parent?.getAttribute('thingid')||parent?.getAttribute('comment-id')||parent?.getAttribute('data-fullname')||parent?.id||null;
   // No generic whole-thread innerText fallback: nested replies would be attributed to the wrong comment.
   return {comment_id:id, parent_comment_id:a.parentid||a['parent-id']||parentId, depth:a.depth||null,
      body_text:text(body)||null, body_selector_matched:!!body, displayed_author:text(author)||null,
      displayed_timestamp:text(time)||null,timestamp_attributes:attrs(time,['datetime','title','ts']),
      permalink:link(perm?.closest('a')||perm)||a.permalink||null,
      displayed_score_candidates:labels(e,['[slot="vote-count"]','[data-testid="vote-count"]','.score.unvoted','.score','[aria-label*="vote" i] faceplate-number'],commentSel),
      dom_attributes:a, viewport_rect:rect(body||e)};
 });
 return {page_title:document.title,post_found:!!post,post:postData,comments,
         viewport:{x:scrollX,y:scrollY,width:innerWidth,height:innerHeight,document_height:Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight||0)},
         visible_text:clean(document.body?.innerText), captured_at_browser:new Date().toISOString()};
}"""


def utcnow():
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def slugify(value):
    value = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return value[:110].strip("-") or "untitled"


def normalise_url(raw):
    u = urlsplit(raw.strip())
    if u.scheme != "https" or u.hostname not in ALLOWED_HOSTS or u.username or u.password or u.port not in (None, 443):
        raise ValueError("Expected a direct HTTPS Reddit post URL (www.reddit.com or old.reddit.com).")
    m = THREAD.fullmatch(u.path)
    if not m:
        raise ValueError("Expected /r/<subreddit>/comments/<post-id>/...; expand share links manually first.")
    # Preserve the exact post or comment permalink path, stripping only tracking/query noise.
    sort = parse_qs(u.query).get("sort", [None])[0]
    query = urlencode({"sort": sort}) if sort in SORTS else ""
    normal = urlunsplit(("https", u.hostname, u.path.rstrip("/") + "/", query, ""))
    return {"input_url": raw.strip(), "url": normal, "subreddit": m.group(1), "post_id": m.group(2).lower(), "slug_hint": m.group(3)}


def read_urls(path):
    with path.open(encoding="utf-8-sig", newline="") as f:
        if path.suffix.lower() == ".csv":
            reader = csv.DictReader(f)
            if not reader.fieldnames or "url" not in reader.fieldnames:
                raise ValueError("CSV must have a column named url.")
            values = [row.get("url", "") or "" for row in reader]
        else:
            values = f.read().splitlines()
    out, seen, invalid = [], set(), []
    for value in values:
        value = value.strip()
        if not value or value.startswith("#"):
            continue
        try:
            info = normalise_url(value)
            if info["url"] not in seen:
                seen.add(info["url"]); out.append(info)
        except ValueError as e:
            invalid.append({"input_url":value,"error":str(e)})
    return out, invalid


def save_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def file_inventory(folder):
    return [{"path": p.relative_to(folder).as_posix(), "bytes": p.stat().st_size, "sha256": sha256(p)}
            for p in sorted(folder.rglob("*")) if p.is_file() and p.name != "manifest.json"]


def same_thread(url, post_id):
    try:
        u = urlsplit(url)
        m = THREAD.fullmatch(u.path)
        return u.scheme == "https" and u.hostname in ALLOWED_HOSTS and bool(m and m.group(2).lower() == post_id)
    except ValueError:
        return False


def gate(page, data, status=None):
    if status in (401, 403, 429, 451):
        return f"http_{status}"
    if status is not None and status >= 400:
        return f"http_{status}"
    title_and_start = (data.get("page_title", "") + "\n" + data.get("visible_text", "")[:1300])
    if not data.get("post_found") and DENIAL.search(title_and_start):
        return "access_challenge_or_denial"
    if not data.get("post_found") and LOGIN_GATE.search(title_and_start):
        return "login_required"
    # Never remove a blocking overlay or submit a login form.
    try:
        for dialog in page.locator('[role="dialog"], dialog[open], [aria-modal="true"]').all()[:12]:
            if dialog.is_visible():
                s = dialog.inner_text(timeout=1000)
                if LOGIN_GATE.search(s) or DENIAL.search(s):
                    return "login_or_access_dialog"
    except PlaywrightError:
        pass
    return None


def consent_if_available(page, events):
    # Normal visible cookie controls only; no forced clicks or overlay removal.
    try:
        choices = page.get_by_role("button", name=re.compile(r"^(?:Reject all|Reject optional cookies|Reject non-essential cookies|Decline optional cookies|Only necessary cookies|Continue without accepting)$", re.I))
        for candidate in choices.all()[:5]:
            if candidate.is_visible() and candidate.is_enabled():
                candidate.click(timeout=2500)
                events.append({"at":utcnow(),"action":"cookie_preference","choice":"reject optional cookies"})
                page.wait_for_timeout(400)
                return
    except PlaywrightError as e:
        events.append({"at":utcnow(),"action":"cookie_control_unavailable","detail":str(e).splitlines()[0]})


def candidate_info(locator):
    return locator.evaluate(r"""e => {
       const r=e.getBoundingClientRect();
       const parent=e.closest('shreddit-comment, .thing.comment, [data-testid="comment"]');
       const tree=e.closest('shreddit-comment-tree, shreddit-comment, #comment-tree, #comments, .commentarea, .morecomments, [data-testid="comment-tree"], [data-testid="comments-section"]');
       const label=(e.innerText||e.getAttribute('aria-label')||e.textContent||'').trim();
       const href=e.closest('a')?.getAttribute('href')||null;
       return {label,href,in_view:r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth,
               inside_comments:!!tree, key:[parent?.getAttribute('thingid')||parent?.id||'',label,Math.round((r.top+scrollY)/20),href||''].join('|')};
    }""")


def expand_one(page, seen, events):
    candidates = []
    for role in ("button", "link"):
        candidates.extend(page.get_by_role(role, name=MORE_RE).all()[:100])
    # Older Reddit uses in-place links in .morecomments. Do not follow comment/profile links.
    candidates.extend(page.locator('.morecomments a').all()[:100])
    for candidate in candidates:
        try:
            if not candidate.is_visible() or not candidate.is_enabled():
                continue
            info = candidate_info(candidate)
            if not info["inside_comments"] or not info["in_view"] or not MORE_RE.fullmatch(info["label"]):
                continue
            href = info["href"]
            if href and not (href.startswith("#") or href.lower().startswith("javascript:") or href.strip()==""):
                continue  # avoid external navigation / subthread browsing
            if seen.get(info["key"], 0) >= 1:
                continue
            seen[info["key"]] = seen.get(info["key"], 0) + 1
            candidate.click(timeout=2200)
            events.append({"at":utcnow(),"action":"expand_visible_comments","label":info["label"]})
            return True
        except PlaywrightError:
            continue
    return False


def merge_comments(known, data, image_name):
    for row in data["comments"]:
        id_ = row.get("comment_id")
        if id_:
            key = "id:" + id_
        else:
            # Explicit fallback; not guaranteed unique if Reddit exposes no comment identifier.
            signature = [row.get(k) for k in ("permalink","parent_comment_id","displayed_author","displayed_timestamp","body_text","depth")]
            if not any(signature):
                continue
            key = "fallback:" + hashlib.sha256(json.dumps(signature,ensure_ascii=False).encode()).hexdigest()
        timestamp = data["captured_at_browser"]
        view = row.pop("viewport_rect", None)
        visible = bool(view and view.get("intersects_viewport"))
        if key not in known:
            known[key] = {**row,"capture_key":key,"first_seen_at":timestamp,"last_seen_at":timestamp,"viewport_screenshots":[],"observations":[]}
        record = known[key]
        record["last_seen_at"] = timestamp
        if visible and image_name and image_name not in record["viewport_screenshots"]:
            record["viewport_screenshots"].append(image_name)
        # Keep changes in observed score/body instead of silently overwriting them.
        obs = {"at":timestamp,"image":image_name if visible else None,"displayed_score_candidates":row.get("displayed_score_candidates",[]),"score_attribute":row.get("dom_attributes",{}).get("score"),"body_text":row.get("body_text")}
        prev = record["observations"][-1] if record["observations"] else None
        if not prev or any(obs[k]!=prev[k] for k in ("displayed_score_candidates","score_attribute","body_text")):
            record["observations"].append(obs)
        # Fill previously absent fields only; original observations remain unchanged.
        for k,v in row.items():
            if not record.get(k) and v:
                record[k]=v


def screenshot(page, target, *, full_page=False):
    try:
        page.screenshot(path=str(target), full_page=full_page, animations="disabled", timeout=15000)
        return target.name
    except PlaywrightError:
        return None


def capture_loaded(page, folder, info, args, http_status=None):
    """Capture a loaded browser page. Kept separate for offline fixture tests."""
    started = utcnow(); clock = time.monotonic()
    events, captures, known = [], [], {}
    notes = []; scrolls=expansions=0; reason="completed_observed_page"; blocked=None
    original_data = page.evaluate(EXTRACT_JS)
    (folder/"original.html").write_text(page.content(),encoding="utf-8")
    blocked = gate(page,original_data,http_status)
    if blocked:
        reason=blocked
        name=screenshot(page,folder/"access-result.png")
        if name: captures.append({"file":name,"at":utcnow(),"viewport":original_data["viewport"]})
        final=original_data
    else:
        consent_if_available(page,events)
        initial=page.evaluate(EXTRACT_JS)
        if not initial["post_found"]:
            notes.append("Known post container not found. Captured page text and viewport only; review manually.")
        post=page.locator(POST_SELECTOR).first
        try:
            if post.count() and post.is_visible():
                box=post.bounding_box()
                if box and box["height"]<=12000 and box["width"]<=6000:
                    post.screenshot(path=str(folder/"post.png"),animations="disabled",timeout=10000)
                    captures.append({"file":"post.png","at":utcnow(),"type":"post element"})
        except PlaywrightError as e:
            notes.append("Post element screenshot unavailable: "+str(e).splitlines()[0])
        page.evaluate("window.scrollTo(0,0)")
        page.wait_for_timeout(250)
        name=screenshot(page,folder/"post-viewport.png")
        if name: captures.append({"file":name,"at":utcnow(),"viewport":initial["viewport"]})
        merge_comments(known,initial,name)
        final=initial; seen={}; bottom_stable=0; last_bottom=None; n=0
        # A bounded loop: one screenshot per distinct scroll/expansion state.
        while True:
            n+=1
            if time.monotonic()-clock>args.max_minutes*60:
                reason="time_limit";break
            if not getattr(args,"fixture",False) and not same_thread(page.url,info["post_id"]):
                reason="navigation_left_thread";break
            data=page.evaluate(EXTRACT_JS); final=data
            blocked=gate(page,data)
            if blocked:
                reason=blocked
                name=screenshot(page,folder/"access-result.png")
                if name:captures.append({"file":name,"at":utcnow(),"viewport":data["viewport"]})
                break
            name=screenshot(page,folder/f"comments-{n:03d}.png")
            if name:
                captures.append({"file":name,"at":utcnow(),"viewport":data["viewport"],"visible_comment_keys":[]})
            else:
                notes.append(f"Viewport screenshot {n} failed; text capture retained.")
            merge_comments(known,data,name)
            if name:
                captures[-1]["visible_comment_keys"]=[key for key,record in known.items() if name in record["viewport_screenshots"]]
            if expansions<args.max_expansions and expand_one(page,seen,events):
                expansions+=1; bottom_stable=0; page.wait_for_timeout(args.settle_ms);continue
            v=data["viewport"]
            bottom=v["y"]+v["height"]>=v["document_height"]-8
            if bottom:
                signature=(v["document_height"],len(known))
                bottom_stable=bottom_stable+1 if signature==last_bottom else 0
                last_bottom=signature
                if bottom_stable>=2:
                    reason="reached_stable_observed_bottom";break
            else:
                bottom_stable=0
            if scrolls>=args.max_scrolls:
                reason="scroll_limit";break
            page.evaluate("window.scrollBy(0, Math.max(240, Math.floor(innerHeight * 0.78)))")
            scrolls+=1
            page.wait_for_timeout(args.settle_ms)
        # Capture a full-page overview only if Chromium can safely render its height.
        if not blocked and reason!="navigation_left_thread":
            final=page.evaluate(EXTRACT_JS)
            if final["viewport"]["document_height"]<=16000:
                name=screenshot(page,folder/"full-page.png",full_page=True)
                if name:captures.append({"file":name,"at":utcnow(),"type":"full page of final loaded DOM"})
            else:
                notes.append("Full-page image skipped because the document exceeded 16,000 px; overlapping viewport screenshots retained.")
    (folder/"final-dom.html").write_text(page.content(),encoding="utf-8")
    # Preserve the final viewport and the first observed post record; avoid relabelling a gate as evidence.
    (folder/"visible-text.txt").write_text(final.get("visible_text", ""),encoding="utf-8")
    comments=list(known.values())
    discussion={"source":info,"initial_page":{k:v for k,v in original_data.items() if k not in ("comments","visible_text")},
                "final_post":final.get("post"),"comments":comments,"comment_elements_captured":len(comments),
                "comments_with_text":sum(bool(c.get("body_text")) for c in comments),
                "comments_with_viewport_evidence":sum(bool(c.get("viewport_screenshots")) for c in comments),
                "note":"DOM attributes are separately labelled and are not necessarily visible scores. Missing fields are null or empty, not zero. Screenshot association is viewport-based; inspect originals."}
    save_json(folder/"discussion.json",discussion)
    status="blocked" if blocked else ("partial" if reason in {"time_limit","scroll_limit","navigation_left_thread"} or not original_data.get("post_found") else "captured")
    if expansions>=args.max_expansions and args.max_expansions>0:
        notes.append("Expansion limit reached; additional replies may remain unloaded.")
        if status=="captured":status="partial"
    if not args.max_expansions:notes.append("Reply expansion disabled by configuration.")
    expected=original_data.get("post",{}).get("dom_attributes",{}).get("comment-count")
    if expected and str(expected).isdigit() and int(expected)>len(comments) and not blocked:
        notes.append(f"The post DOM advertises {expected} comments; {len(comments)} distinct comment elements were captured. This difference can include unavailable or unloaded replies.")
        status="partial"
    if any(not c.get("body_text") for c in comments):
        notes.append("Some comment containers did not expose extractable text; consult the original screenshots.")
    save_json(folder/"capture-log.json",{"events":events,"screenshots":captures,"notes":notes})
    manifest={"tool":"Seraphine OSINT Crawler","version":VERSION,"source_url":info["input_url"],"requested_url":info["url"],"final_url":page.url,
              "post_id":info["post_id"],"subreddit":info["subreddit"],"title":original_data.get("post",{}).get("title"),
              "capture_started_utc":started,"capture_finished_utc":utcnow(),"http_status":http_status,"status":status,"stop_reason":reason,
              "scrolls":scrolls,"reply_expansions":expansions,"viewport":{"width":args.width,"height":args.height},
              "displayed_post_score_candidates":original_data["post"].get("displayed_score_candidates",[]),
              "displayed_post_comment_count_candidates":original_data["post"].get("displayed_comment_count_candidates",[]),
              "post_dom_attributes":original_data["post"].get("dom_attributes",{}),
              "captured_comment_count":len(comments),"comments_with_text":discussion["comments_with_text"],"comments_with_viewport_evidence":discussion["comments_with_viewport_evidence"],
              "screenshots":len(captures),"notes":notes,
              "coverage":"Observed public content only. Deleted, restricted, collapsed, virtualised or unrecognised content may be absent. Stable bottom is not proof that every comment was captured.",
              "html_provenance":"original.html and final-dom.html are browser DOM serialisations, not raw HTTP responses or complete shadow-DOM archives. Keep locally; do not execute archived scripts.",
              "files":file_inventory(folder)}
    save_json(folder/"manifest.json",manifest)
    return manifest


def capture_one(context, root, info, args):
    folder=root/f"reddit-{slugify(info['slug_hint'] or info['post_id'])}--{info['post_id']}"
    # Separate independent captures of different sort orders/permalinks.
    original=folder; i=2
    while folder.exists():folder=Path(str(original)+f"-{i}");i+=1
    folder.mkdir()
    page=context.new_page(); page.set_default_timeout(6000)
    began=utcnow(); status=None
    try:
        response=page.goto(info["url"],wait_until="domcontentloaded",timeout=35000)
        status=response.status if response else None
        page.wait_for_timeout(max(args.settle_ms,1000))
        if not same_thread(page.url, info["post_id"]):
            raise RuntimeError("navigation_left_thread: the supplied URL did not resolve to the same public Reddit post")
        if status is None or status < 400:
            try: page.locator(POST_SELECTOR).first.wait_for(state="visible",timeout=8000)
            except PlaywrightTimeout: pass
        manifest=capture_loaded(page,folder,info,args,status)
    except Exception as exc:
        msg=str(exc).splitlines()[0]
        try:screenshot(page,folder/"access-result.png")
        except Exception:pass
        manifest={"tool":"Seraphine OSINT Crawler","version":VERSION,"source_url":info["input_url"],"requested_url":info["url"],"final_url":page.url,"post_id":info["post_id"],"subreddit":info["subreddit"],"title":None,"capture_started_utc":began,"capture_finished_utc":utcnow(),"http_status":status,"status":"error","stop_reason":msg,"captured_comment_count":0,"files":file_inventory(folder)}
        save_json(folder/"manifest.json",manifest)
    finally:
        page.close()
    # Rename short permalink folders using the observed title, while retaining the post ID.
    if not info["slug_hint"] and manifest.get("title") and manifest["status"] in ("captured","partial"):
        desired=root/f"reddit-{slugify(manifest['title'])}--{info['post_id']}"
        if desired!=folder and not desired.exists():folder.rename(desired);folder=desired
    return {"folder":folder.name,"source_url":manifest["source_url"],"requested_url":manifest["requested_url"],"title":manifest.get("title"),"status":manifest["status"],"stop_reason":manifest["stop_reason"],"http_status":manifest.get("http_status"),"captured_comments":manifest.get("captured_comment_count",0),"comments_with_text":manifest.get("comments_with_text",0),"screenshots":manifest.get("screenshots",0),"post_score_text":" | ".join(manifest.get("displayed_post_score_candidates",[])),"post_comment_count_text":" | ".join(manifest.get("displayed_post_comment_count_candidates",[])),"capture_utc":manifest["capture_finished_utc"],"manifest_sha256":sha256(folder/"manifest.json")}


def report_index(root,register):
    rows=[]
    for x in register["threads"]:
        folder=html.escape(x["folder"],quote=True)
        source=html.escape(x["source_url"],quote=True)
        links=[]
        for filename,label in [("post.png","Post screenshot"),("post-viewport.png","Post viewport"),("full-page.png","Full page"),("discussion.json","Discussion JSON"),("manifest.json","Manifest"),("capture-log.json","Screenshot register"),("access-result.png","Access result")]:
            if (root/x["folder"]/filename).exists():links.append(f'<a href="{folder}/{filename}">{label}</a>')
        rows.append(f'<tr><td><a href="{source}">{html.escape(x.get("title") or x["source_url"])}</a><br><small>{html.escape(x["source_url"])}</small></td><td>{html.escape(x["status"])}<br><small>{html.escape(x["stop_reason"])}</small></td><td>{x["captured_comments"]}</td><td>{html.escape(x["post_score_text"] or "Not extracted")}</td><td>{" · ".join(links)}</td></tr>')
    invalid="".join(f'<li>{html.escape(x["input_url"])}: {html.escape(x["error"])}</li>' for x in register["invalid_inputs"])
    skipped="".join(f'<li>{html.escape(x["url"])}</li>' for x in register["not_attempted"])
    doc=f'''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Reddit evidence register</title><style>body{{font:15px/1.55 system-ui,sans-serif;background:#f5f6f8;color:#182334;margin:0;padding:30px}}main{{max-width:1250px;margin:auto}}h1{{font-size:28px;margin-bottom:0}}p{{max-width:85ch}}table{{border-collapse:collapse;width:100%;background:white}}th,td{{padding:12px;border-bottom:1px solid #dce0e7;text-align:left;vertical-align:top;overflow-wrap:anywhere}}th{{background:#25374d;color:white}}a{{color:#18598a}}small{{color:#526171}}.wrap{{overflow:auto}}</style></head><body><main><h1>Reddit evidence register</h1><p>Captured {html.escape(register["finished_utc"])} · {len(rows)} attempted threads. This is a local review index, not a factual verdict on the claims. The original images and manifest hashes are retained.</p><div class="wrap"><table><thead><tr><th>Original post</th><th>Capture result</th><th>Comments observed</th><th>Displayed score text</th><th>Evidence files</th></tr></thead><tbody>{''.join(rows)}</tbody></table></div><h2>Invalid inputs</h2><ul>{invalid or '<li>None</li>'}</ul><h2>Not attempted</h2><ul>{skipped or '<li>None</li>'}</ul><p><a href="evidence-register.json">JSON register</a> · <a href="evidence-register.csv">CSV register</a>. Screenshots of comments are in each thread folder. Do not treat observed comment counts as complete or as evidence of a unique audience.</p></main></body></html>'''
    (root/"index.html").write_text(doc,encoding="utf-8")


def write_batch(root, register):
    save_json(root/"evidence-register.json",register)
    fields=["folder","source_url","requested_url","title","status","stop_reason","http_status","captured_comments","comments_with_text","screenshots","post_score_text","post_comment_count_text","capture_utc","manifest_sha256"]
    with (root/"evidence-register.csv").open("w",encoding="utf-8-sig",newline="") as f:
        writer=csv.DictWriter(f,fieldnames=fields,extrasaction="ignore");writer.writeheader()
        # Spreadsheet formula injection guard; raw values remain in the JSON register.
        for row in register["threads"]:
            safe={k:("'"+v if isinstance(v,str) and v.startswith(("=","+","-","@","\t","\r")) else v) for k,v in row.items()}
            writer.writerow(safe)
    report_index(root,register)
    archive=root.with_suffix(".zip")
    with zipfile.ZipFile(archive,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=5) as z:
        for p in sorted(root.rglob("*")):
            if p.is_file():z.write(p,p.relative_to(root))
    archive.with_suffix(".zip.sha256").write_text(f"{sha256(archive)}  {archive.name}\n",encoding="ascii")
    return archive


def parse_args(argv=None):
    p=argparse.ArgumentParser(description="Archive visible public Reddit posts and comments with Playwright.")
    p.add_argument("--input",type=Path,default=Path("reddit-urls.txt"))
    p.add_argument("--output",type=Path,default=Path("captures"))
    p.add_argument("--headless",action="store_true",help="Run without showing the browser. Default: visible browser.")
    p.add_argument("--max-scrolls",type=int,default=80)
    p.add_argument("--max-expansions",type=int,default=60)
    p.add_argument("--max-minutes",type=float,default=6)
    p.add_argument("--settle-ms",type=int,default=1100)
    p.add_argument("--delay-seconds",type=float,default=5,help="Delay between posts, minimum 3 seconds.")
    p.add_argument("--width",type=int,default=1440)
    p.add_argument("--height",type=int,default=1000)
    p.add_argument("--browser-executable",default=None,help="Optional path to an installed Chromium binary.")
    a=p.parse_args(argv)
    if not (0<=a.max_scrolls<=500 and 0<=a.max_expansions<=500 and 0<a.max_minutes<=30 and 500<=a.settle_ms<=15000 and 3<=a.delay_seconds<=120 and 800<=a.width<=2400 and 600<=a.height<=1600):p.error("Capture limits out of range. Use --help for options; delay must be at least 3 seconds.")
    return a


def main(argv=None):
    args=parse_args(argv)
    try:urls,invalid=read_urls(args.input)
    except (OSError,ValueError) as e:print(f"Input error: {e}",file=sys.stderr);return 2
    if not urls:
        print("No valid post URLs. Fill reddit-urls.txt with one direct HTTPS post URL per line.",file=sys.stderr)
        for x in invalid:print(x["input_url"],x["error"],file=sys.stderr)
        return 2
    root=args.output/('reddit-evidence-'+datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ'));root.mkdir(parents=True)
    register={"tool":"Seraphine OSINT Crawler","version":VERSION,"started_utc":utcnow(),"configuration":{k:str(v) if isinstance(v,Path) else v for k,v in vars(args).items()},"threads":[],"invalid_inputs":invalid,"not_attempted":[]}
    print(f"Capturing {len(urls)} public post URL(s) with a fresh, logged-out browser.")
    attempted=0
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=args.headless,executable_path=args.browser_executable)
            context=browser.new_context(viewport={"width":args.width,"height":args.height},device_scale_factor=1,locale="en-GB",timezone_id="UTC",accept_downloads=False)
            try:
                for i,info in enumerate(urls):
                    print(f"[{i+1}/{len(urls)}] {info['url']}",flush=True)
                    row=capture_one(context,root,info,args);register["threads"].append(row);attempted=i+1
                    print(f"  {row['status']}: {row['captured_comments']} observed comments; {row['stop_reason']}",flush=True)
                    # Stop on access restrictions/rate limits. Do not retry via other sessions/hosts.
                    if row["http_status"] in (401,403,429,451) or row["stop_reason"] in {"access_challenge_or_denial","login_or_access_dialog","login_required"}:
                        print("  Access restriction encountered. Remaining URLs not attempted.",flush=True);break
                    if i+1<len(urls):time.sleep(args.delay_seconds)
            finally:context.close();browser.close()
    except KeyboardInterrupt:
        register["batch_note"]="Interrupted by operator; retained completed thread folders."
    except Exception as e:
        register["batch_note"]=str(e)
        print(f"Browser error: {e}",file=sys.stderr)
        print("Run setup.cmd (Windows) or python -m playwright install chromium.",file=sys.stderr)
    register["not_attempted"]=urls[attempted:]
    register["finished_utc"]=utcnow()
    archive=write_batch(root,register)
    print(f"\nReview index: {root/'index.html'}\nEvidence ZIP: {archive}\nSHA-256: {archive.with_suffix('.zip.sha256')}")
    if len(register["threads"])!=len(urls) or any(row["status"] in ("blocked","error") for row in register["threads"]):return 1
    return 0


if __name__=="__main__":
    sys.exit(main())
