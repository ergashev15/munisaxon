import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Icon } from '@/components/icon';
import { Button, Push } from '@/components/push';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { describeNode, isNodeDone, nextNode, pathNodes, stageOf, stages } from '@/data/curriculum';
import { gameList } from '@/data/session';
import { levelOf } from '@/data/levels';
import { t } from '@/i18n';
import { doneOf, loadAccounts, type Accounts, type Learner } from '@/state/admin';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

const date = (value: string) => value.slice(0, 10).split('-').reverse().join('.');

function Fact({ value, label }: { value: number; label: string }) {
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ flex: 1, minWidth: 90, backgroundColor: theme.card, borderRadius: 16, borderWidth: 2, borderColor: theme.line, padding: 12, gap: 2 }}>
      <Text style={{ ...ui.type.metric, fontWeight: '900', fontVariant: ['tabular-nums'] }}>{value}</Text>
      <Text style={{ ...ui.type.label, color: theme.muted }}>{label}</Text>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <Text style={{ flex: 1, fontSize: 15, lineHeight: 21, color: theme.muted }}>{label}</Text>
      <Text style={{ flexShrink: 1, maxWidth: '62%', fontSize: 15, lineHeight: 21, fontWeight: '800', textAlign: 'right' }}>{value}</Text>
    </View>
  );
}

function Details({ result }: { result: NonNullable<Learner['result']> }) {
  const done = doneOf(result);
  const start = result.start?.path;
  const next = nextNode(start, done);
  const games = gameList.map((game) => ({ title: t(game.title), count: result.games?.[`game-${game.id}`] ?? 0 })).filter((game) => game.count);
  return (
    <View style={{ gap: 7, borderTopWidth: 2, borderTopColor: theme.line, paddingTop: 10 }}>
      {stages.map((stage, index) => {
        const nodes = stage.units.flatMap((unit) => unit.nodes);
        const have = nodes.filter((node) => isNodeDone(node, done)).length;
        return have ? <Row key={stage.title} label={`${index + 1}. ${t(stage.title)}`} value={`${have}/${nodes.length}`} /> : null;
      })}
      {next && <Row label={t('Keyingi dars')} value={describeNode(next).title} />}
      <Row label={t('Jami yulduzlar')} value={result.xp ?? 0} />
      <Row label={t('Ketma-ket kunlar')} value={result.streak ?? 0} />
      {!!games.length && <Row label={t('O‘yinlar')} value={games.map((game) => `${game.title} (${game.count})`).join(', ')} />}
      {!!result.difficult?.length && <Row label={t('Qiyin so‘zlar')} value={result.difficult.slice(0, 12).map((key) => key.split(':')[1]).join(', ')} />}
    </View>
  );
}

function LearnerCard({ learner }: { learner: Learner }) {
  const [open, setOpen] = useState(false);
  const { result } = learner;
  const done = result && doneOf(result);
  const stage = done && stageOf(result.start?.path, done);
  const name = learner.name ?? learner.email ?? '?';
  return (
    <Push onPress={() => setOpen(!open)} disabled={!result} accessibilityState={{ expanded: open }} border={theme.line} style={{ padding: 14, gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={{ ...ui.type.card, fontWeight: '800' }}>{name}</Text>
          {learner.name && learner.email && <Text style={{ fontSize: 14, lineHeight: 19, color: theme.muted }}>{learner.email}</Text>}
          {done && stage !== null
            ? <Text style={{ fontSize: 15, lineHeight: 21, fontWeight: '700', color: theme.brand }}>{t('{n}-daraja', { n: levelOf(stage) + 1 })}, {t('{n}-bosqich', { n: stage + 1 })}: {t('{n} ta dars', { n: pathNodes.filter((node) => isNodeDone(node, done)).length })}</Text>
            : <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{learner.allowed ? t('Hali dars tugatmagan') : t('Ota-ona hali ruxsat bermagan')}</Text>}
          <Text style={{ fontSize: 14, lineHeight: 19, color: theme.muted }}>{t('Kirgan: {date}', { date: date(learner.joined) })}{result?.lastDay ? `, ${t('oxirgi dars: {date}', { date: date(result.lastDay) })}` : ''}</Text>
        </View>
        {result && <View style={{ transform: [{ rotate: open ? '90deg' : '0deg' }] }}><Icon name="chevron" size={20} color={theme.muted} /></View>}
      </View>
      {open && result && <Details result={result} />}
    </Push>
  );
}

/** For the owner of the app: who has an account, how far they are and what they do. The list comes from the server, which checks the owner again. */
export default function AdminScreen() {
  const { account } = useProgress();
  const admin = !!account?.admin;
  const [page, setPage] = useState(1);
  const [tries, setTries] = useState(0);
  const [list, setList] = useState<Accounts | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!admin) return;
    let here = true;
    setFailed(false);
    loadAccounts(page).then((found) => { if (here) setList((before) => (page > 1 && before ? { ...found, accounts: [...before.accounts, ...found.accounts] } : found)); }).catch(() => { if (here) setFailed(true); });
    return () => { here = false; };
  }, [admin, page, tries]);
  if (!admin) return <Redirect href="/" />;
  const accounts = [...(list?.accounts ?? [])].sort((a, b) => (b.result?.lastDay ?? '').localeCompare(a.result?.lastDay ?? '') || b.joined.localeCompare(a.joined));
  const waiting = !failed && (!list || accounts.length < (page - 1) * 50 + 1);

  return (
    <Screen back maxWidth={640} title={t('Boshqaruv')} detail={t('Hisobsiz o‘ynaganlar bu yerda ko‘rinmaydi.')}>
      {list && <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Fact value={list.total} label={t('Hisoblar')} />
        <Fact value={list.today} label={t('Oxirgi 24 soat')} />
        <Fact value={list.week} label={t('Oxirgi 7 kun')} />
      </View>}
      <View style={{ gap: 10 }}>{accounts.map((learner) => <LearnerCard key={learner.id} learner={learner} />)}</View>
      {waiting && <ActivityIndicator size="large" color={theme.brand} />}
      {failed && <View style={{ gap: 12 }}>
        <Text accessibilityLiveRegion="polite" style={{ ...ui.type.body, textAlign: 'center' }}>{t('Ro‘yxat ochilmadi. Internetni tekshir.')}</Text>
        <Button label={t('Qayta urinish')} onPress={() => setTries(tries + 1)} />
      </View>}
      {list?.more && !failed && !waiting && <Button look="quiet" label={t('Yana ko‘rsatish')} onPress={() => setPage(page + 1)} />}
    </Screen>
  );
}
