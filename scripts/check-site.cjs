/**
 * Browser checks on the built site: `npm run build && npm test`.
 * Covers what has broken before: enquiry forms confirming a failed send, deep links
 * missing their section, and private or draft material reaching dist.
 *
 * Serves dist the way Netlify does and blocks every outside request, so no real
 * enquiry can leave. Set PUPPETEER_EXECUTABLE_PATH to use an installed browser.
 */
const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer');

const DIST = path.resolve(process.argv[2] || path.join(__dirname, '..', 'dist'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = [url === '/' ? '/index.html' : url, `${url}.html`]
    .map((p) => path.join(DIST, p))
    .find((p) => p.startsWith(DIST) && fs.existsSync(p) && fs.statSync(p).isFile());
  res.writeHead(file ? 200 : 404, { 'Content-Type': TYPES[path.extname(file || '.html')] || 'application/octet-stream' });
  fs.createReadStream(file || path.join(DIST, '404.html')).pipe(res);
});

let browser;
let base;

async function open(url, { width = 1440, reduced = false, enquiryStatus, noWebGL = false, block } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width, height: width < 768 ? 812 : 900 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }]);
  if (noWebGL) {
    await page.evaluateOnNewDocument(() => {
      const real = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
        return /webgl/.test(type) ? null : real.call(this, type, ...rest);
      };
    });
  }
  await page.setRequestInterception(true);
  page.sent = [];
  page.on('request', (r) => {
    if (block?.test(r.url())) return r.abort();
    if (r.method() === 'POST' && enquiryStatus && /\/api\/enquiry$|\/webhook\//.test(r.url())) {
      page.sent.push(r.url());
      return r.respond({ status: enquiryStatus, contentType: 'application/json', body: '{}' });
    }
    return r.url().startsWith(base) || /^(data|blob):/.test(r.url()) ? r.continue() : r.abort();
  });
  await page.goto(base + url, { waitUntil: 'load' });
  return page;
}

/** Distance between the section's top and where it should sit under the fixed header. */
const landing = (page, id) =>
  page.evaluate((target) => {
    const el = document.getElementById(target);
    const focused = document.activeElement;
    return {
      off: Math.round(el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop)),
      focusInside: el.contains(focused) && /^H[12]$/.test(focused.tagName),
    };
  }, id);

const checks = [];
const check = (name, run) => checks.push({ name, run });

for (const [route, fields, button] of [
  ['/contact', { name: 'Test Person', email: 'test@example.com', project: 'Test project' }, 'Send message'],
  ['/restaurant-direct', { restaurant: 'Test Grill', name: 'Test Person', phone: '0000000000', email: 'test@example.com' }, 'Get my free review'],
]) {
  for (const enquiryStatus of [200, 503]) {
    check(`${route} form, enquiry returns ${enquiryStatus}`, async () => {
      const page = await open(route, { reduced: true, enquiryStatus });
      await page.waitForSelector('main form [name=email]:enabled');
      await wait(2600); // the form treats anything faster as a bot
      for (const [name, value] of Object.entries(fields)) await page.type(`main form [name=${name}]`, value);
      await page.evaluate((label) => {
        [...document.querySelectorAll('main form button[type=submit]')].find((b) => b.textContent.includes(label)).click();
      }, button);
      await page.waitForFunction(() => /Got it|didn’t send/.test(document.querySelector('main').innerText), { timeout: 8000 });
      const text = await page.$eval('main', (m) => m.innerText);
      assert.deepStrictEqual(page.sent, [`${base}/api/enquiry`]);
      assert.strictEqual(/Got it/.test(text), enquiryStatus === 200, 'confirmation must match the reply');
      assert.strictEqual(/didn’t send/.test(text), enquiryStatus !== 200, 'failure message must match the reply');
    });
  }
}

for (const [route, id] of [['/hosting', 'rent-to-own'], ['/hosting', 'maintenance'], ['/restaurant-direct', 'review']]) {
  for (const width of [1440, 375]) {
    for (const reduced of [false, true]) {
      check(`${route}#${id} lands at ${width}px${reduced ? ', reduced motion' : ''}`, async () => {
        const page = await open(`${route}#${id}`, { width, reduced });
        await wait(6000);
        const { off, focusInside } = await landing(page, id);
        assert.ok(Math.abs(off) <= 4, `section is ${off}px from its landing point`);
        assert.ok(focusInside, 'focus should be on the section heading');
      });
    }
  }
}

check('pricing shortcut moves focus, and works twice', async () => {
  const page = await open('/hosting');
  await wait(1500);
  for (let i = 0; i < 2; i += 1) {
    await page.focus('a[href$="#buy-outright"]');
    await page.keyboard.press('Enter');
    await wait(2500);
    const { off, focusInside } = await landing(page, 'buy-outright');
    assert.ok(Math.abs(off) <= 4 && focusInside, `use ${i + 1}: ${off}px off, focus inside: ${focusInside}`);
  }
});

check('demo shortcut moves focus', async () => {
  const page = await open('/restaurant-direct');
  await wait(1500);
  await page.focus('a[href="#demo"]');
  await page.keyboard.press('Enter');
  await wait(3000);
  const { off, focusInside } = await landing(page, 'demo');
  assert.ok(Math.abs(off) <= 90 && focusInside, `${off}px off, focus inside: ${focusInside}`);
});

for (const route of ['/', '/systems', '/hosting']) {
  check(`${route} survives a browser without WebGL`, async () => {
    const page = await open(route, { noWebGL: true });
    for (let i = 0; i < 12; i += 1) {
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await wait(250);
    }
    assert.ok(await page.$('main h1'), 'page was replaced by the error screen');
  });
}

for (const [route, required] of [['/contact', ['name', 'email', 'project']], ['/restaurant-direct', ['restaurant', 'name', 'phone', 'email']]]) {
  check(`${route} form filled instantly never claims a send that did not happen`, async () => {
    const page = await open(route, { reduced: true, enquiryStatus: 200 });
    await page.waitForSelector('main form [name=email]:enabled');
    await page.evaluate((names) => {
      for (const n of names) {
        const el = document.querySelector(`main form [name=${n}]`);
        const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement;
        Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, 'test@example.com');
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }, required);
    const send = () => page.evaluate(() => document.querySelector('main form button[type=submit]').click());
    await send();
    await wait(300);
    assert.deepStrictEqual(page.sent, []);
    assert.match(await page.$eval('main', (m) => m.innerText), /press send once more/);
    await wait(2500);
    await send();
    await page.waitForFunction(() => /Got it/.test(document.querySelector('main').innerText), { timeout: 5000 });
    assert.strictEqual(page.sent.length, 1);
  });
}

for (const route of ['/contact', '/restaurant-direct']) {
  check(`${route} form cannot be sent before the page code loads`, async () => {
    const page = await open(route, { block: /\/assets\/.*\.js$/ });
    assert.strictEqual(await page.$('main form :is(input, textarea, select, button):enabled'), null);
    await page.$$eval('main form button[type=submit]', (all) => all.forEach((b) => b.click()));
    await wait(500);
    assert.strictEqual(page.url(), base + route, 'details must not reach the URL');
  });
}

check('a failed page download shows the reload screen', async () => {
  const page = await open('/contact', { block: /\/SiteApp[^/]*\.js$/ });
  await page.waitForFunction(() => /Reload page/.test(document.body.innerText), { timeout: 5000 });
});

check('/lab shows its still version without WebGL', async () => {
  const page = await open('/lab', { noWebGL: true });
  await wait(1500);
  assert.match(await page.evaluate(() => document.body.innerText), /engine/);
});

check('private captures and drafts stay out of dist', async () => {
  const files = fs.readdirSync(DIST, { recursive: true }).map(String);
  // Client screens may only ship once names, contact details and figures are covered.
  const held = files.filter((f) => /clients.(blom|recklessbear).(admin|account|whatsapp)(?!.*-redacted)/.test(f));
  assert.deepStrictEqual(held, []);
  assert.deepStrictEqual(files.filter((f) => /gift-issuing/.test(f)), []);
  const leaks = files.filter((f) => /\.(html|js|xml)$/.test(f) && /african-nomad-gift-issuing|Draft showcase/.test(fs.readFileSync(path.join(DIST, f), 'utf8')));
  assert.deepStrictEqual(leaks, []);
});

(async () => {
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
  browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  let failed = 0;
  const queue = [...checks];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let c = queue.shift(); c; c = queue.shift()) {
        try {
          await c.run();
          console.log(`ok    ${c.name}`);
        } catch (e) {
          failed += 1;
          console.log(`FAIL  ${c.name}: ${e.message.split('\n')[0]}`);
        }
      }
    }),
  );
  await browser.close();
  server.close();
  console.log(`${checks.length - failed}/${checks.length} checks passed`);
  process.exit(failed ? 1 : 0);
})();
