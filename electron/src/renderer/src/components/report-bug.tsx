import { useTranslation } from 'react-i18next';
import { openReportBug } from '@/lib/report-bug';
import { Button } from './ui/button';

/** Opens the page "Report a Bug" of publik. It shows all that it sends. */
export function ReportBug({ error }: { error?: Error | string }) {
  const { t } = useTranslation();
  return (
    <Button variant="outline" size="sm" onClick={() => openReportBug(error)}>
      {t('publikReport.title')}
    </Button>
  );
}
