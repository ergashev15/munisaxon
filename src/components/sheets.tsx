import { usePathname } from 'expo-router';
import { useRef } from 'react';
import { Settings } from '@/components/settings';
import { backSheet, closeSheets, Sheet, useCloseSheet, useSheets } from '@/components/sheet';
import { LanguageChoice } from '@/components/welcome';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

/** The sheet to show now. A page opened from a sheet covers it; going back shows the sheet again. */
export function useSheet() {
  const sheets = useSheets();
  const pathname = usePathname();
  const from = useRef(pathname);
  if (!sheets.length) from.current = pathname;
  return pathname === from.current ? sheets : [];
}

function LanguageSheet({ under }: { under: boolean }) {
  const { language, setLanguage } = useProgress();
  const close = useCloseSheet();
  return <LanguageChoice value={language} onPick={(id) => { setLanguage(id); if (under) backSheet(); else close(); }} />;
}

export function Sheets({ sheets, covered }: { sheets: ReturnType<typeof useSheet>; covered: boolean }) {
  const name = sheets.at(-1);
  if (!name) return null;
  const under = sheets.length > 1;
  return (
    <Sheet covered={covered} title={name === 'language' ? t('Til') : t('Sozlamalar')} onClose={closeSheets} onBack={under ? backSheet : undefined}>
      {name === 'language' ? <LanguageSheet under={under} /> : <Settings />}
    </Sheet>
  );
}
