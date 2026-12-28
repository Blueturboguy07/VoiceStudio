import type { MenuItemConstructorOptions } from 'electron';

export function setupReport(options: {
  slug: string;
  app: string;
  version?: string;
  url?: string;
  key?: () => string | null;
  createWindow?: () => void;
}): void;
export function openReport(): void;
export function openWaiting(): void;
export function reportItem(): MenuItemConstructorOptions;
