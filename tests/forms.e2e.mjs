/**
 * End-to-end checks for the two site forms, with the Web3Forms endpoint mocked.
 *
 * Run `npm run build` first, then `node tests/forms.e2e.mjs`.
 * The script serves dist/plint-limited/browser itself, so no other server runs.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const DIST = join(process.cwd(), 'dist', 'plint-limited', 'browser');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const results = [];

function check(name, ok, detail = '') {
  results.push({ name, ok: Boolean(ok), detail });
}

function startServer() {
  const server = createServer(async (request, response) => {
    const path = normalize(decodeURIComponent((request.url ?? '/').split('?')[0])).replace(
      /^(\.\.(\/|\\|$))+/,
      '',
    );
    let file = join(DIST, path);

    if (path.endsWith('/')) {
      file = join(file, 'index.html');
    }

    try {
      const body = await readFile(file);
      response.writeHead(200, {
        'content-type': MIME[extname(file)] ?? 'application/octet-stream',
      });
      response.end(body);
    } catch {
      response.writeHead(404, { 'content-type': 'text/plain' });
      response.end('not found');
    }
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ base: `http://127.0.0.1:${port}`, close: () => server.close() });
    });
  });
}

async function openPage(browser, base, path) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  return { context, page };
}

/** Captures every Web3Forms POST and answers with the given handler. */
async function mockEndpoint(page, handler) {
  const sent = [];

  await page.route('https://api.web3forms.com/submit', async (route) => {
    const body = route.request().postData() ?? '';
    sent.push(body.length > 0 ? JSON.parse(body) : {});
    await handler(route);
  });

  return sent;
}

async function fillWaitlist(page) {
  await page.fill('#waitlist-name', 'Ada Example');
  await page.fill('#waitlist-email', 'ada@example.com');
  await page.locator('label.chip', { hasText: 'Software and Web Development' }).click();
  await page.locator('label.chip', { hasText: 'Artificial Intelligence (AI)' }).click();
  await page.locator('label.chip', { hasText: 'Learner' }).click();
  await page.fill('#waitlist-phone', '+2348000000000');
}

async function submitWaitlist(page) {
  await page.getByRole('button', { name: 'Join the waitlist' }).click();
}

async function waitPassedFillTime(page) {
  await page.waitForTimeout(3100);
}

async function run() {
  const server = await startServer();
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
  });

  try {
    // 1. Success: the exact payload, then the confirmation block with focus.
    {
      const { context, page } = await openPage(browser, server.base, '/academy/');
      const sent = await mockEndpoint(page, (route) =>
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true, message: 'Form submitted successfully' }),
        }),
      );

      await fillWaitlist(page);
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__success', { timeout: 5000 });

      const payload = sent[0] ?? {};
      check('success: one request sent', sent.length === 1, `requests: ${sent.length}`);
      check(
        'success: subject',
        payload.subject === 'New PLINT Academy waitlist signup',
        payload.subject,
      );
      check(
        'success: from_name',
        payload.from_name === 'PLINT Academy waitlist',
        payload.from_name,
      );
      check('success: form_type', payload.form_type === 'academy-waitlist', payload.form_type);
      check('success: email', payload.email === 'ada@example.com', payload.email);
      check('success: name', payload.name === 'Ada Example', payload.name);
      check('success: joining_as', payload.joining_as === 'Learner', payload.joining_as);
      check(
        'success: interests is one comma string',
        payload.interests === 'Software and Web Development, Artificial Intelligence (AI)',
        payload.interests,
      );
      check(
        'success: botcheck is empty',
        payload.botcheck === '',
        JSON.stringify(payload.botcheck),
      );
      check('success: phone', payload.phone === '+2348000000000', payload.phone);
      check(
        'success: readable message',
        typeof payload.message === 'string' &&
          payload.message.includes('Joining as: Learner') &&
          payload.message.includes('Interests: Software and Web Development'),
        payload.message,
      );
      check(
        'success: access_key present',
        typeof payload.access_key === 'string' && payload.access_key.length > 10,
      );

      const state = await page.evaluate(() => ({
        successText: document
          .querySelector('.waitlist__success')
          ?.textContent?.replace(/\s+/g, ' ')
          .trim(),
        formGone: document.querySelector('.waitlist__form') === null,
        focused: document.activeElement?.classList.contains('waitlist__success') ?? false,
        cause: document.querySelector('.waitlist__cause')?.textContent ?? '',
      }));

      check(
        'success: confirmation copy',
        state.successText?.includes('You are on the list.'),
        state.successText,
      );
      check('success: form replaced', state.formGone === true);
      check('success: focus moved to the confirmation', state.focused === true);
      check('success: no cause line', state.cause === '', state.cause);

      await context.close();
    }

    // 2. Provider rejection: 200 with success false.
    {
      const { context, page } = await openPage(browser, server.base, '/academy/');
      await mockEndpoint(page, (route) =>
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: false, message: 'Invalid access key' }),
        }),
      );

      await fillWaitlist(page);
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__error', { timeout: 5000 });

      const state = await page.evaluate(() => ({
        error: document.querySelector('.waitlist__error')?.textContent?.replace(/\s+/g, ' ').trim(),
        cause: document.querySelector('.waitlist__cause')?.textContent?.trim(),
        name: document.querySelector('#waitlist-name')?.value,
        formStillThere: document.querySelector('.waitlist__form') !== null,
        mailto: document.querySelector('.waitlist__error a')?.getAttribute('href'),
      }));

      check(
        'rejection: error copy',
        state.error?.includes('Your details were not sent.'),
        state.error,
      );
      check('rejection: production hides the cause', !state.cause, state.cause);
      check('rejection: entered data kept', state.name === 'Ada Example', state.name);
      check('rejection: form still shown', state.formStillThere === true);
      check(
        'rejection: mailto subject',
        state.mailto === 'mailto:info@plintlimited.com?subject=Academy%20waitlist',
        state.mailto,
      );

      await context.close();
    }

    // 3. HTTP 4xx.
    {
      const { context, page } = await openPage(browser, server.base, '/academy/');
      await mockEndpoint(page, (route) =>
        route.fulfill({ status: 422, contentType: 'application/json', body: '{"success":false}' }),
      );

      await fillWaitlist(page);
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__error', { timeout: 5000 });

      const cause = await page.locator('.waitlist__cause').count();
      check('http 4xx: error shown', true);
      check('http 4xx: production hides the cause', cause === 0, `cause elements: ${cause}`);

      await context.close();
    }

    // 4. Network failure.
    {
      const { context, page } = await openPage(browser, server.base, '/academy/');
      await mockEndpoint(page, (route) => route.abort('connectionrefused'));

      await fillWaitlist(page);
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__error', { timeout: 5000 });

      const cause = await page.locator('.waitlist__cause').count();
      check('network: error shown', true);
      check('network: production hides the cause', cause === 0, `cause elements: ${cause}`);

      await context.close();
    }

    // 5. Timeout: the endpoint never answers, the 15 s abort fires.
    {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      await page.clock.install();
      await page.goto(server.base + '/academy/', { waitUntil: 'networkidle' });
      await mockEndpoint(page, () => new Promise(() => {}));

      await page.fill('#waitlist-name', 'Ada Example');
      await page.fill('#waitlist-email', 'ada@example.com');
      await page.clock.fastForward(4000);
      await submitWaitlist(page);
      await page.clock.fastForward(16000);
      await page.waitForSelector('.waitlist__error', { timeout: 5000 });

      const cause = await page.locator('.waitlist__cause').count();
      check('timeout: error shown', true);
      check('timeout: production hides the cause', cause === 0, `cause elements: ${cause}`);

      await context.close();
    }

    // 6. Honeypot: silent success, nothing leaves the browser.
    {
      const { context, page } = await openPage(browser, server.base, '/academy/');
      const sent = await mockEndpoint(page, (route) =>
        route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }),
      );

      await page.fill('#waitlist-name', 'Bot Example');
      await page.fill('#waitlist-email', 'bot@example.com');
      await page.evaluate(() => {
        const input = document.querySelector('#waitlist-botcheck');
        input.value = 'spam';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__success', { timeout: 5000 });

      check('honeypot: nothing sent', sent.length === 0, `requests: ${sent.length}`);
      check('honeypot: fake success shown', true);

      await context.close();
    }

    // 7. Duplicate signup: no second email, success shown again.
    {
      const { context, page } = await openPage(browser, server.base, '/academy/');
      const sent = await mockEndpoint(page, (route) =>
        route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }),
      );

      await fillWaitlist(page);
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__success', { timeout: 5000 });

      await page.goto(server.base + '/academy/', { waitUntil: 'networkidle' });
      await page.fill('#waitlist-name', 'Ada Example');
      await page.fill('#waitlist-email', 'ADA@example.com');
      await waitPassedFillTime(page);
      await submitWaitlist(page);
      await page.waitForSelector('.waitlist__success', { timeout: 5000 });

      check('duplicate: only one request sent', sent.length === 1, `requests: ${sent.length}`);

      await context.close();
    }

    // 8. Same service: the contact form posts to the same endpoint.
    {
      const { context, page } = await openPage(browser, server.base, '/contact/');
      const sent = await mockEndpoint(page, (route) =>
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true }),
        }),
      );

      await page.locator('label.service-chip', { hasText: 'Custom software' }).click();
      await page.getByRole('button', { name: 'Next' }).click();
      await page.selectOption('#contact-budget', { index: 1 });
      await page.selectOption('#contact-timeline', { index: 1 });
      await page.getByRole('button', { name: 'Next' }).click();
      await page.fill('#contact-name', 'Ada Example');
      await page.fill('#contact-email', 'ada@example.com');
      await page.fill('#contact-message', 'We need a portal for our staff.');
      await waitPassedFillTime(page);
      await page.getByRole('button', { name: 'Send enquiry' }).click();
      await page.waitForSelector('#success-heading', { timeout: 5000 });

      const payload = sent[0] ?? {};
      check('contact: same endpoint', sent.length === 1, `requests: ${sent.length}`);
      check(
        'contact: access_key present',
        typeof payload.access_key === 'string' && payload.access_key.length > 10,
      );
      check(
        'contact: subject built by the service',
        payload.subject === 'New project enquiry from Ada Example',
        payload.subject,
      );
      check(
        'contact: no waitlist fields',
        payload.form_type === undefined && payload.joining_as === undefined,
      );

      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  const failed = results.filter((entry) => !entry.ok);
  console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);

  for (const entry of failed) {
    console.log(`FAIL  ${entry.name}${entry.detail ? ` :: ${entry.detail}` : ''}`);
  }

  process.exitCode = failed.length === 0 ? 0 : 1;
}

await run();
