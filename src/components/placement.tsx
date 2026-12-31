import { Fragment, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Bar } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { BuildStep, ChoiceStep } from '@/components/player/steps';
import { Button, Push } from '@/components/push';
import { usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { firstNode, isNodeDone, reachedStage, stages, units } from '@/data/curriculum';
import { readLevel } from '@/data/level';
import { levelOf, levels } from '@/data/levels';
import { levelQuestions } from '@/data/session';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

const ignore = () => {};

/** The five stages to choose from, and a short check that finds the right one. `checking` begins with the check. `onDone` runs once the start is stored. */
export function Placement({ checking = false, onDone, onBack }: { checking?: boolean; onDone?: () => void; onBack: () => void }) {
  const { stage, start, progress, stats, setStart } = useProgress();
  const { insets, gutter } = usePageLayout();
  const [questions, setQuestions] = useState(() => (checking ? levelQuestions() : null));
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [current, setCurrent] = useState<boolean | null>(null);
  const [picked, setPicked] = useState<number | null>(null);

  const level = readLevel(answers);
  const suggested = questions ? level.stage : undefined;
  const selected = picked ?? suggested ?? stage;
  /** The unit that the check has found, in its own stage. */
  const place = questions && selected === level.stage ? units.find((unit) => unit.stage === level.stage && unit.place === level.unit) : undefined;
  const highest = Math.max(reachedStage(start, { progress, stats }), suggested ?? 0);
  const step = questions?.[answers.length];
  const next = (ok: boolean) => { setAnswers([...answers, ok]); setCurrent(null); };
  const restart = () => { setQuestions(null); setAnswers([]); setCurrent(null); setPicked(null); };
  const back = questions && !checking ? restart : onBack;

  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top + 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: gutter }}>
        <Push onPress={back} accessibilityLabel={t('Orqaga')} border={theme.line} radius={14} style={{ width: 46, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="arrow" size={22} color={theme.brand} /></View>
        </Push>
        {questions && !level.finished && <View accessible accessibilityRole="progressbar" accessibilityLabel={t('{a}-savol', { a: answers.length + 1 })} style={{ flex: 1 }}><Bar value={answers.length / questions.length} /></View>}
      </View>
      <ScrollView key={questions ? level.finished ? 'result' : answers.length : 'list'} style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, width: '100%', maxWidth: 640, alignSelf: 'center', justifyContent: 'center', gap: 18, paddingHorizontal: 20, paddingVertical: 16 }}>
        {questions && !level.finished && step?.kind === 'choice' ? (
          <ChoiceStep step={step} status="idle" instant={false} paused={false} onAnswer={(ok) => setCurrent(ok)} onMistake={ignore} />
        ) : questions && !level.finished && step?.kind === 'build' ? (
          <BuildStep step={step} status="idle" instant={false} paused={false} onAnswer={(ok) => setCurrent(ok)} onMistake={ignore} />
        ) : <>
          {questions && <View style={{ alignItems: 'center' }}><Mascot size={130} happy /></View>}
          <Text accessibilityRole="header" style={{ fontSize: 26, lineHeight: 34, fontWeight: '900' }}>{questions ? t('Senga mos bosqichni topdik') : t('Bosqichni tanla')}</Text>
          <View style={{ gap: 9 }}>
            {stages.map((item, index) => {
              const group = levelOf(index);
              const on = selected === index;
              const locked = index > highest;
              const nodes = item.units.flatMap((unit) => unit.nodes);
              const finished = nodes.filter((node) => isNodeDone(node, { progress, stats })).length;
              const all = finished === nodes.length;
              return (
                <Fragment key={item.title}>
                {levels[group].stages[0] === index && <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '900', color: theme.brand, marginTop: index ? 8 : 0 }}>{t('{n}-daraja', { n: group + 1 })}: {t(levels[group].title)} ({levels[group].cefr})</Text>}
                <Push onPress={() => setPicked(index)} disabled={locked} accessibilityState={{ selected: on, disabled: locked }}
                  accessibilityLabel={locked ? `${index + 1}. ${t(item.title)}, ${t('hali yopiq')}` : undefined} face={on ? theme.actionSoft : theme.card} border={on ? theme.actionEdge : theme.line}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 11 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 17, lineHeight: 24, fontWeight: '900', color: locked ? theme.muted : theme.ink }}>{index + 1}. {t(item.title)}</Text>
                    <Text style={{ fontSize: 14, lineHeight: 19, color: theme.muted }}>{t(item.detail)}</Text>
                    {index === suggested && place && <Text style={{ fontSize: 14, lineHeight: 19, fontWeight: '800', color: theme.brand }}>{t('{n}-bo‘limdan: {title}', { n: place.place + 1, title: t(place.title) })}</Text>}
                    {!questions && !locked && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6 }}>
                      <View style={{ flex: 1 }}><Bar value={finished / nodes.length} color={all ? theme.brand : undefined} /></View>
                      <Text style={{ fontSize: 14, lineHeight: 19, fontWeight: '800', color: theme.muted }}>{finished}/{nodes.length}</Text>
                    </View>}
                  </View>
                  {index === suggested && <Text style={{ fontSize: 13, lineHeight: 18, fontWeight: '900', color: theme.brand }}>{t('Tavsiya')}</Text>}
                  {locked && <Icon name="lock" size={20} color={theme.muted} />}
                </Push>
                </Fragment>
              );
            })}
          </View>
        </>}
      </ScrollView>
      <View style={{ borderTopWidth: 2, borderTopColor: theme.line, paddingTop: 14, paddingBottom: Math.max(insets.bottom, 14) }}>
        <View style={{ width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, gap: 9 }}>
          {!questions || level.finished ? <>
            <Button label={t('Shu yerdan boshlash')} onPress={() => { setStart(place ? place.nodes[0].id : firstNode(selected)); onDone?.(); }} />
            {!questions && <Button label={t('Bosqichimni aniqlash')} look="quiet" onPress={() => { setPicked(null); setQuestions(levelQuestions()); }} />}
          </> : <>
            <Button label={t('Davom etish')} disabled={current === null} onPress={() => { if (current !== null) next(current); }} />
            <Button label={t('Bilmayman')} look="quiet" onPress={() => next(false)} />
          </>}
        </View>
      </View>
    </View>
  );
}
