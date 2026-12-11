import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { cardTags, injectCard, partnerQuery, previewQuery, readCard } from './openCard.ts';

describe('openCard: which links get a card', () => {
  it('places and events, nothing else', () => {
    assert.equal(previewQuery(new URLSearchParams('place=ChIJ5z-14h1ZwokRIcNtKHDkFGA')), 'place=ChIJ5z-14h1ZwokRIcNtKHDkFGA');
    assert.equal(previewQuery(new URLSearchParams('event=tm:G5vYZb8b7Nv')), 'event=tm%3AG5vYZb8b7Nv');
    assert.equal(previewQuery(new URLSearchParams('vouch=ChIJ5z-14h1ZwokRIcNtKHDkFGA&name=x')), null);
    assert.equal(previewQuery(new URLSearchParams('guide=abc')), null);
    assert.equal(previewQuery(new URLSearchParams('place=<script>')), null);
    assert.equal(previewQuery(new URLSearchParams('')), null);
  });
  it('a partner Polaroid link asks partner-link for its card', () => {
    assert.equal(partnerQuery(new URLSearchParams('partner=ccm-flatiron&ref=dntdmkrn8s')), 't=dntdmkrn8s&s=ccm-flatiron&format=card');
    assert.equal(partnerQuery(new URLSearchParams('partner=ccm-flatiron')), null);
    assert.equal(partnerQuery(new URLSearchParams('partner=<x>&ref=dntdmkrn8s')), null);
    assert.equal(partnerQuery(new URLSearchParams('place=ChIJ5z-14h1ZwokRIcNtKHDkFGA')), null);
    assert.equal(readCard({ kind: 'partner', title: 'Dani sent you $1 off Cha Cha Matcha', subtitle: 'Open it in Vouch', image: null })!.kind, 'partner');
  });
});

describe('openCard: reading the function', () => {
  it('keeps a well-formed card, drops the rest', () => {
    assert.deepEqual(readCard({ kind: 'place', title: ' Lilia ', subtitle: 'Food · Williamsburg', image: 'https://x.test/p.jpg' }), { kind: 'place', title: 'Lilia', subtitle: 'Food · Williamsburg', image: 'https://x.test/p.jpg' });
    assert.equal(readCard({ error: 'not_found' }), null);
    assert.equal(readCard({ kind: 'post', title: 'x' }), null);
    assert.equal(readCard(null), null);
    assert.equal(readCard({ kind: 'place', title: 'x', image: 'javascript:alert(1)' })!.image, null);
  });
});

describe('openCard: the tags', () => {
  const page = '<html><head><meta charset="utf-8" />\n<title>Opening Vouch…</title>\n<meta name="robots" content="noindex" /></head><body>x</body></html>';
  it('replaces the title with the card and keeps the rest of the page', () => {
    const out = injectCard(page, { kind: 'place', title: 'Lilia', subtitle: 'Food · Williamsburg', image: 'https://x.test/p.jpg' }, 'https://www.get-vouch.com/open?place=abc');
    assert.ok(out.includes('<title>Lilia</title>'));
    assert.ok(!out.includes('Opening Vouch…</title>'));
    assert.ok(out.includes('<meta property="og:image" content="https://x.test/p.jpg" />'));
    assert.ok(out.includes('<meta property="og:description" content="Food · Williamsburg" />'));
    assert.ok(out.includes('content="noindex"'));
    assert.ok(out.endsWith('<body>x</body></html>'));
  });
  it('escapes what it writes', () => {
    const t = cardTags({ kind: 'event', title: 'Tom & Jerry "Live" <3', subtitle: null, image: null }, 'https://www.get-vouch.com/open?event=tm:1&x="y"');
    assert.ok(t.includes('Tom &amp; Jerry &quot;Live&quot; &lt;3'));
    assert.ok(t.includes('An event on Vouch'));
    assert.ok(t.includes('summary"'));
    assert.ok(!t.includes('"y"'));
  });
  it('leaves a page with no title alone', () => {
    assert.equal(injectCard('<html></html>', { kind: 'place', title: 'x', subtitle: null, image: null }, 'u'), '<html></html>');
  });
});
