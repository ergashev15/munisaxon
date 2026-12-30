import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Switch, View } from 'react-native';
import { AccountPanel } from '@/components/account';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { closeSheets, openSheet } from '@/components/sheet';
import { Text } from '@/components/text';
import { languages } from '@/components/welcome';
import { levelChecks } from '@/data/level';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { canRemind } from '@/state/reminders';
import { theme, ui } from '@/theme';

type RowIcon = 'calendar' | 'letters' | 'speaker' | 'chat' | 'parent' | 'eye' | 'bell';

function Group({ title, bare, children }: { title?: string; bare?: boolean; children: ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      {title && <Text accessibilityRole="header" style={{ fontSize: 16, lineHeight: 22, fontWeight: '800', color: theme.muted, paddingLeft: 4 }}>{title}</Text>}
      {bare ? children : <View style={{ backgroundColor: theme.card, borderRadius: 18, borderWidth: 2, borderColor: theme.line, overflow: 'hidden' }}>{children}</View>}
    </View>
  );
}

function RowBody({ icon, title, detail, end }: { icon: RowIcon; title: string; detail?: string; end: ReactNode }) {
  return <>
    <Icon name={icon} size={24} color={theme.brand} />
    <View style={{ flex: 1, minWidth: 0 }}>
      <Text style={{ ...ui.type.body, fontWeight: '700' }}>{title}</Text>
      {detail && <Text style={{ fontSize: 14, lineHeight: 19, color: theme.muted }}>{detail}</Text>}
    </View>
    {end}
  </>;
}

const row = { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 8 } as const;
const divider = <View style={{ height: 1, marginLeft: 54, backgroundColor: theme.line }} />;

function LinkRow({ icon, title, detail, value, onPress }: { icon: RowIcon; title: string; detail?: string; value?: string; onPress: () => void }) {
  return (
    <Push onPress={onPress} accessibilityRole="link" accessibilityLabel={value ? `${title}: ${value}` : title} radius={0} style={row}>
      <RowBody icon={icon} title={title} detail={detail} end={<>
        {value && <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '800', color: theme.muted }}>{value}</Text>}
        <Icon name="chevron" size={19} color={theme.muted} />
      </>} />
    </Push>
  );
}

/** Everything in the settings; shown in a sheet, and as a page for the address /settings. */
export function Settings() {
  const { age, ageGroup, sounds, setSounds, language, canSignIn, reminders, setReminders } = useProgress();
  return (
    <>
      {canSignIn && <Group title={t('Hisob')} bare><AccountPanel /></Group>}
      <Group>
        <LinkRow icon="calendar" title={t('Yosh')} value={String(age ?? '')} onPress={() => openSheet('age')} />
        {levelChecks[ageGroup] && <>{divider}<LinkRow icon="letters" title={t('Daraja')} onPress={() => { closeSheets(); router.push('/level'); }} /></>}
        {divider}
        <View style={row}>
          <RowBody icon="speaker" title={t('Javob ovozlari')} end={<Switch value={sounds} onValueChange={setSounds} accessibilityLabel={t('Javob ovozlari')}
            trackColor={{ true: theme.success, false: '#A9BA93' }} thumbColor={theme.card} {...(process.env.EXPO_OS === 'web' ? { activeThumbColor: theme.card } : null)} />} />
        </View>
        {canRemind && <>{divider}
          <View style={row}>
            <RowBody icon="bell" title={t('Eslatmalar')} detail={t('Har kuni 18:00 da')} end={<Switch value={!!reminders} onValueChange={(on) => { void setReminders(on, true); }} accessibilityLabel={t('Eslatmalar')}
              trackColor={{ true: theme.success, false: '#A9BA93' }} thumbColor={theme.card} />} />
          </View></>}
        {divider}
        <LinkRow icon="chat" title={t('Til')} value={languages.find(({ id }) => id === language)?.name} onPress={() => openSheet('language')} />
      </Group>
      <Group>
        <LinkRow icon="parent" title={t('Ota-ona uchun')} onPress={() => router.push('/parent')} />
        {divider}
        <LinkRow icon="eye" title={t('Maxfiylik siyosati')} onPress={() => router.push('/privacy')} />
      </Group>
    </>
  );
}
