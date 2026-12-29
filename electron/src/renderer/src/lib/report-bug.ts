// "Report a Bug" in the app window: the page of publik (publik-report.js). The main process sends it.
import './publik-report.js';
import i18n from '@/i18n';
import { routeBreadcrumb } from '@/lib/report-breadcrumb';

/** Fixed names of the pages that the person opened. Never ids, titles or addresses. */
const pages: string[] = [];
const visit = () => {
  pages.push(routeBreadcrumb(window.location.hash).replace('view:', ''));
  if (pages.length > 8) pages.shift();
};

function words() {
  return {
    title: i18n.t('publikReport.title'),
    close: i18n.t('publikReport.close'),
    what: i18n.t('publikReport.what'),
    whatHint: i18n.t('publikReport.whatHint'),
    pictures: i18n.t('publikReport.pictures'),
    picture: i18n.t('publikReport.picture'),
    add: i18n.t('publikReport.add'),
    remove: i18n.t('publikReport.remove'),
    badPicture: i18n.t('publikReport.badPicture'),
    email: i18n.t('publikReport.email'),
    emailHint: i18n.t('publikReport.emailHint'),
    badEmail: i18n.t('publikReport.badEmail'),
    also: i18n.t('publikReport.also'),
    key: i18n.t('publikReport.key'),
    send: i18n.t('publikReport.send'),
    sending: i18n.t('publikReport.sending'),
    sent: i18n.t('publikReport.sent'),
    thanks: i18n.t('publikReport.thanks'),
    done: i18n.t('publikReport.done'),
    failed: i18n.t('publikReport.failed'),
    kept: i18n.t('publikReport.kept'),
    reply: i18n.t('publikReport.reply'),
    stepTitle: i18n.t('publikReport.stepTitle'),
    stepText: i18n.t('publikReport.stepText'),
    stepPlace: i18n.t('publikReport.stepPlace'),
    stepReply: i18n.t('publikReport.stepReply'),
    stepSend: i18n.t('publikReport.stepSend'),
    stepOk: i18n.t('publikReport.stepOk'),
  };
}

/**
 * The options of every mount. `errors: false`: an error of this app can quote what a person wrote for
 * speech or the name of a voice or a file, so the module collects no error text by itself.
 */
export const reportOptions = {
  app: 'VoiceStudio',
  errors: false,
  pages: () => pages,
  lang: words,
  colors: {
    bg: 'var(--background)',
    surface: 'var(--muted)',
    text: 'var(--foreground)',
    muted: 'var(--muted-foreground)',
    line: 'var(--border)',
  },
};

/** At the start of the app window: the menu of the app's icon can call before any button shows. */
export function setupReportBug() {
  visit();
  window.addEventListener('hashchange', visit);
  PublikReport.mount({ ...reportOptions, target: null });
}

/**
 * Opens the page. `error` is one that the app shows: only its kind goes with the report, and the
 * message of an error of the program itself. No log lines.
 */
export function openReportBug(error?: Error | string) {
  if (error instanceof Error) {
    const own = /^(TypeError|ReferenceError|RangeError)$/.test(error.name);
    PublikReport.note(own ? `${error.name}: ${error.message}` : error.name);
  } else if (error) PublikReport.note('The local backend failed to start');
  PublikReport.openReport();
}
