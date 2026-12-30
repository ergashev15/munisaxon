import { router } from 'expo-router';
import { Fragment, useState, type ReactNode } from 'react';
import { Switch, View } from 'react-native';
import { AccountPanel } from '@/components/account';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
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

export default function SettingsScreen() {
  const { age, ageGroup, sounds, setSounds, language, setLanguage, canSignIn, reminders, setReminders } = useProgress();
  const { available } = usePageLayout();
  const wide = available >= 820;
  /** Whether the list of languages is open. */
  const [choosing, setChoosing] = useState(false);
  const languageName = languages.find(({ id }) => id === language)?.name ?? '';
  return (
    <Screen back title={t('Sozlamalar')}>
      {canSignIn && <Group title={t('Hisob')} bare><AccountPanel /></Group>}
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 24 : 16 }}>
        <View style={{ flex: wide ? 1 : undefined }}>
          <Group>
            <LinkRow icon="calendar" title={t('Yosh')} value={String(age ?? '')} onPress={() => router.push('/age')} />
            {levelChecks[ageGroup] && <>{divider}<LinkRow icon="letters" title={t('Daraja')} onPress={() => router.push('/level')} /></>}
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
            <Push onPress={() => setChoosing(!choosing)} accessibilityLabel={`${t('Til')}: ${languageName}`} accessibilityState={{ expanded: choosing }} radius={0} style={row}>
              <RowBody icon="chat" title={t('Til')} end={<>
                <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '800', color: theme.muted }}>{languageName}</Text>
                <View style={{ transform: [{ rotate: choosing ? '180deg' : '0deg' }] }}><Icon name="down" size={19} color={theme.muted} /></View>
              </>} />
            </Push>
            {choosing && <View accessibilityRole="radiogroup" accessibilityLabel={t('Til')}>
              {languages.map(({ id, name }) => <Fragment key={id}>
                {divider}
                <Push onPress={() => { setLanguage(id); setChoosing(false); }} accessibilityRole="radio" accessibilityState={{ checked: language === id }} radius={0}
                  face={language === id ? theme.actionSoft : theme.card} style={{ ...row, minHeight: 52, paddingLeft: 54 }}>
                  <Text style={{ flex: 1, minWidth: 0, ...ui.type.body, fontWeight: language === id ? '800' : '600' }}>{name}</Text>
                  {language === id && <Icon name="check" size={20} color={theme.success} />}
                </Push>
              </Fragment>)}
            </View>}
          </Group>
        </View>
        <View style={{ flex: wide ? 1 : undefined }}>
          <Group>
            <LinkRow icon="parent" title={t('Ota-ona uchun')} onPress={() => router.push('/parent')} />
            {divider}
            <LinkRow icon="eye" title={t('Maxfiylik siyosati')} onPress={() => router.push('/privacy')} />
          </Group>
        </View>
      </View>
    </Screen>
  );
}
