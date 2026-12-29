import { useTranslation } from 'react-i18next';
import '@/lib/publik-report.js';
import { Button } from '@/components/ui/button';

/** The onboarding step of publik, on the last setup page. "Enter Studio" is its "Got It". */
export function FeedbackSetupCard() {
  useTranslation(); // draws again when the language changes
  const words = PublikReport.stepWords();
  return (
    <section
      data-slot="feedback-step"
      aria-labelledby="feedback-step-title"
      className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-5 text-center"
    >
      <span
        ref={(node) => node?.replaceChildren(PublikReport.icon(32))}
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-full bg-muted"
      />
      <h3 id="feedback-step-title" className="text-base font-semibold">
        {words.title}
      </h3>
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{words.text}</p>
      <p className="max-w-md text-sm font-semibold">{words.reply}</p>
      <Button
        variant="outline"
        className="h-auto min-h-11 whitespace-normal"
        onClick={() => {
          void PublikReport.stepSeen();
          PublikReport.openReport();
        }}
      >
        {words.send}
      </Button>
    </section>
  );
}
