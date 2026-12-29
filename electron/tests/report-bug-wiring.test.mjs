// publik build: "Report a Bug" goes to publik, from every place, with no log lines. Run: node --test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (file) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');

test('the old report form is replaced by the publik page, and no log lines go out', () => {
  const form = read('renderer/src/components/report-bug.tsx');
  assert.match(form, /openReportBug\(error\)/);
  assert.doesNotMatch(form, /composeBugReportUrl|system\/logs|logTail|openExternal/);
});

test('the menus, the sign-in window and the title bar have it', () => {
  assert.match(read('main/index.ts'), /setupReport\(\{\s+slug: APP_SLUG/);
  assert.match(read('main/native-capture.ts'), /reportItem\(\)/);
  assert.match(read('main/publik-gate.ts'), /PublikReport\.mount/);
  assert.match(read('renderer/src/components/app-shell/account-corner.tsx'), /<BugButton \/>/);
  assert.match(read('renderer/src/lib/publik-report.js'), /const APP_SLUG = .voicestudio./);
});

// publik-gate.ts puts this file into the main process as text. The build (electron-vite, ESMStaticImportRe)
// takes an import statement in that text for a real one, and then writes an empty out/main/index.js.
test('the page file has no words that look like an import statement', () => {
  assert.doesNotMatch(
    read('renderer/src/lib/publik-report.js'),
    /(?<=\s|^|;)import\s*([\s"']*[\p{L}\p{M}\w\t\n\r $*,/{}@.]+from\s*)?["'][^"']+["']/mu,
  );
});

test('the onboarding step is on the last setup page and on the first quiet main page', () => {
  assert.match(read('renderer/src/components/setup-gate.tsx'), /<FeedbackSetupCard \/>/);
  assert.match(read('renderer/src/components/setup-gate.tsx'), /PublikReport\.stepSeen\(\)/);
  assert.match(read('renderer/src/components/app-shell/app-shell.tsx'), /PublikReport\.step\(/);
  assert.match(read('renderer/src/lib/publik-report.js'), /Found a bug\? Have an idea\?/);
});
