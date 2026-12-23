import argparse
import json
import os
from pathlib import Path
import tempfile
import unittest
import zipfile
import sys

sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import crawler
from playwright.sync_api import sync_playwright

# Synthetic page only; never represented as real Reddit evidence.
FIXTURE='''<!doctype html><html><head><title>Local synthetic test</title>
<style>body{font:18px Arial;margin:25px}shreddit-post,shreddit-comment,shreddit-comment-tree{display:block;}shreddit-post{height:210px}shreddit-comment{border:1px solid #888;padding:12px;min-height:140px;margin:8px;} .hidden{display:none} </style></head>
<body><shreddit-post post-id="t3_fixture" post-title="Local fixture post" score="1234" comment-count="4"><h1>Local fixture post</h1><div slot="text-body">Synthetic body for extraction.</div><span slot="vote-count">1.2K</span><a class="comments">4 comments</a><time datetime="2020-10-12T00:00:00Z">12 Oct 2020</time></shreddit-post>
<shreddit-comment-tree>
<shreddit-comment thingid="t1_first" depth="0" score="42"><a class="author">fixture-author</a><time datetime="2020-10-12T01:00:00Z">12 Oct 2020</time><div slot="comment">First synthetic comment.</div><span slot="vote-count">42</span>
<shreddit-comment thingid="t1_nested" depth="1" score="5"><div slot="comment">Nested synthetic reply.</div><span slot="vote-count">5</span></shreddit-comment>
<button id="more" onclick="document.getElementById('extra').classList.remove('hidden');this.remove()">Show more replies</button>
<shreddit-comment class="hidden" id="extra" thingid="t1_extra" depth="1" score="8"><div slot="comment">Expanded synthetic reply.</div></shreddit-comment>
</shreddit-comment><shreddit-comment thingid="t1_last" depth="0"><div slot="comment">Last synthetic comment.</div></shreddit-comment></shreddit-comment-tree></body></html>'''
OLD='''<html><body><div class="thing link" data-fullname="t3_old"><a class="title">Old fixture</a><div class="usertext-body"><div class="md">Old body</div></div><span class="score unvoted">12</span><a class="comments">2 comments</a></div><div class="commentarea"><div class="thing comment" data-fullname="t1_o"><div class="entry"><div class="usertext-body"><div class="md">Old parent</div></div></div><div class="child"><div class="thing comment" data-fullname="t1_c"><div class="entry"><div class="md">Old child</div></div></div></div></div></div></body></html>'''

class TestHelpers(unittest.TestCase):
    def test_url_validation(self):
        x=crawler.normalise_url('https://www.reddit.com/r/test/comments/abc123/example/?utm_source=x&sort=top')
        self.assertEqual(x['post_id'],'abc123')
        self.assertEqual(x['url'],'https://www.reddit.com/r/test/comments/abc123/example/?sort=top')
        for url in ['https://example.com/r/a/comments/abc/','https://www.reddit.com/r/a/s/abc','https://www.reddit.com@evil.example/r/a/comments/abc/']:
            with self.assertRaises(ValueError):crawler.normalise_url(url)
    def test_batch_zip_and_hash(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/'batch';root.mkdir();f=root/'sample.txt';f.write_text('sample',encoding='utf8')
            register={'threads':[],'invalid_inputs':[],'not_attempted':[],'finished_utc':crawler.utcnow()}
            archive=crawler.write_batch(root,register)
            with zipfile.ZipFile(archive) as z:self.assertEqual(z.read('sample.txt'),b'sample')
            self.assertTrue(archive.with_suffix('.zip.sha256').read_text().startswith(crawler.sha256(archive)))
    def test_read_csv_and_dedup(self):
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/'urls.csv';path.write_text('url\nhttps://www.reddit.com/r/test/comments/abc/\nhttps://www.reddit.com/r/test/comments/abc/?utm_source=abc\nhttps://example.com/\n')
            good,bad=crawler.read_urls(path);self.assertEqual(len(good),1);self.assertEqual(len(bad),1)

class TestBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.p=sync_playwright().start()
        cls.browser=cls.p.chromium.launch(headless=True,executable_path=os.environ.get('CHROMIUM_EXECUTABLE'))
    @classmethod
    def tearDownClass(cls):
        cls.browser.close();cls.p.stop()
    def test_modern_capture(self):
        page=self.browser.new_page(viewport={'width':1200,'height':900});page.set_content(FIXTURE)
        with tempfile.TemporaryDirectory() as tmp:
            folder=Path(tmp);info=crawler.normalise_url('https://www.reddit.com/r/test/comments/fixture/local_fixture_post/')
            args=argparse.Namespace(max_scrolls=10,max_expansions=10,max_minutes=1,settle_ms=500,width=1200,height=900,fixture=True)
            m=crawler.capture_loaded(page,folder,info,args,200)
            d=json.loads((folder/'discussion.json').read_text());rows={x['comment_id']:x for x in d['comments']}
            self.assertEqual(m['status'],'captured',m)
            self.assertEqual(m['reply_expansions'],1)
            self.assertEqual(len(rows),4)
            self.assertEqual(rows['t1_first']['body_text'],'First synthetic comment.')
            self.assertEqual(rows['t1_nested']['parent_comment_id'],'t1_first')
            self.assertEqual(rows['t1_extra']['body_text'],'Expanded synthetic reply.')
            self.assertEqual(m['displayed_post_score_candidates'],['1.2K'])
            self.assertEqual(m['displayed_post_comment_count_candidates'],['4 comments'])
            self.assertTrue((folder/'post.png').is_file())
            self.assertTrue((folder/'full-page.png').is_file())
            self.assertTrue(rows['t1_extra']['viewport_screenshots'])
            for f in m['files']:self.assertEqual(crawler.sha256(folder/f['path']),f['sha256'])
        page.close()
    def test_old_layout(self):
        page=self.browser.new_page();page.set_content(OLD);d=page.evaluate(crawler.EXTRACT_JS)
        self.assertEqual(d['post']['title'],'Old fixture')
        self.assertEqual(d['post']['body_text'],'Old body')
        self.assertEqual([r['body_text'] for r in d['comments']],['Old parent','Old child'])
        self.assertEqual(d['comments'][1]['parent_comment_id'],'t1_o');page.close()
    def test_access_denial(self):
        page=self.browser.new_page();page.set_content('<title>Access denied</title><h1>Access denied</h1>')
        with tempfile.TemporaryDirectory() as tmp:
            args=argparse.Namespace(max_scrolls=10,max_expansions=10,max_minutes=1,settle_ms=500,width=1200,height=900,fixture=True)
            m=crawler.capture_loaded(page,Path(tmp),crawler.normalise_url('https://www.reddit.com/r/test/comments/abc/'),args,403)
            self.assertEqual(m['status'],'blocked');self.assertEqual(m['stop_reason'],'http_403');self.assertTrue((Path(tmp)/'access-result.png').exists())
        page.close()

if __name__=='__main__':unittest.main()
