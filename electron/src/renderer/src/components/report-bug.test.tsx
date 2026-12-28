import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

vi.mock('@/lib/report-breadcrumb', () => ({ routeBreadcrumb: () => 'view:home' }));
import { ReportBug } from './report-bug';

afterEach(cleanup);

it('opens the publik page and sends no log lines or message text of the person', () => {
  const open = vi.spyOn(PublikReport, 'openReport').mockImplementation(() => {});
  const note = vi.spyOn(PublikReport, 'note');
  const popup = vi.spyOn(window, 'open');
  render(<ReportBug error={new Error('Voice Anna not found')} />);
  fireEvent.click(screen.getByRole('button'));
  expect(open).toHaveBeenCalledOnce();
  expect(note).toHaveBeenCalledWith('Error');
  expect(popup).not.toHaveBeenCalled();
});
