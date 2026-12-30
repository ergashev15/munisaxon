import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Bar } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { ChoiceStep } from '@/components/player/steps';
import { Button, Push } from '@/components/push';
import { usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { curriculum } from '@/data/curriculum';
import { levelChecks, readLevel } from '@/data/level';
import { levelStep, type Step } from '@/data/session';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

const ignore = () => {};

/** Finds the lesson to start from: a question, a short check for those who know some English, and a choice. `onDone` runs once the start is stored. */
export function Placement({ onDone, onBack }: { onDone?: () => void; onBack?: () => void }) {
  const { ageGroup, setStart } = useProgress();
  const { insets, gutter } = usePageLayout();
  const check = levelChecks[ageGroup];
  const units = curriculum[ageGroup];
  const [questions, setQuestions] = useState<Step[] | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [current, setCurrent] = useState<boolean | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  if (!check) return null;

  const choose = (nodeId: string) => { setStart(ageGroup, nodeId); onDone?.(); };
  const level = readLevel(check, answers);
  const first = (unitId: string) => units.find((unit) => unit.id === unitId)!.nodes[0].id;
  const suggested = units.find((unit) => unit.nodes.some((node) => node.id === level.start))!.id;
  const selected = picked ?? suggested;
  const step = questions?.[answers.length];
  const next = (ok: boolean) => { setAnswers([...answers, ok]); setCurrent(null); };
  const restart = () => { setQuestions(null); setAnswers([]); setCurrent(null); setPicked(null); };
  const back = questions ? restart : onBack;

  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top + 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: gutter }}>
        {back && <Push onPress={back} accessibilityLabel={t('Orqaga')} border={theme.line} radius={14} style={{ width: 46, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="arrow" size={22} color={theme.brand} /></View>
        </Push>}
        {questions && !level.finished && <View accessible accessibilityRole="progressbar" accessibilityLabel={t('{a}-savol', { a: answers.length + 1 })} style={{ flex: 1 }}><Bar value={answers.length / questions.length} /></View>}
      </View>
      <ScrollView key={questions ? level.finished ? 'result' : answers.length : 'ask'} style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, width: '100%', maxWidth: 640, alignSelf: 'center', justifyContent: 'center', gap: 18, paddingHorizontal: 20, paddingVertical: 16 }}>
        {!questions ? <>
          <View style={{ alignItems: 'center' }}><Mascot size={170} /></View>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900' }}>{t('Ingliz tilini bilasanmi?')}</Text>
          <Push onPress={() => choose(units[0].nodes[0].id)} border={theme.line} style={{ paddingHorizontal: 18, paddingVertical: 14, gap: 2 }}>
            <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{t('Hali bilmayman')}</Text>
          </Push>
          <Push onPress={() => setQuestions(check.stages.flatMap((stage) => stage.questions).map(levelStep))} border={theme.line} style={{ paddingHorizontal: 18, paddingVertical: 14, gap: 2 }}>
            <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{t('Biroz bilaman')}</Text>
            <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{t('12 ta savolgacha')}</Text>
          </Push>
        </> : !level.finished && step?.kind === 'choice' ? (
          <ChoiceStep step={step} status="idle" instant={false} paused={false} onAnswer={(ok) => setCurrent(ok)} onMistake={ignore} />
        ) : <>
          <View style={{ alignItems: 'center' }}><Mascot size={130} happy /></View>
          <Text accessibilityRole="header" style={{ fontSize: 26, lineHeight: 34, fontWeight: '900' }}>{t('Senga mos bo‘limni topdik')}</Text>
          <View style={{ gap: 9 }}>
            {units.map((unit, index) => {
              const on = selected === unit.id;
              return (
                <Push key={unit.id} onPress={() => setPicked(unit.id)} accessibilityState={{ selected: on }} face={on ? theme.actionSoft : theme.card} border={on ? theme.actionEdge : theme.line}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 11 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 17, lineHeight: 24, fontWeight: '900' }}>{index + 1}. {t(unit.title)}</Text>
                    <Text style={{ fontSize: 14, lineHeight: 19, color: theme.muted }}>{t(unit.detail)}</Text>
                  </View>
                  {unit.id === suggested && <Text style={{ fontSize: 13, lineHeight: 18, fontWeight: '900', color: theme.brand }}>{t('Tavsiya')}</Text>}
                </Push>
              );
            })}
          </View>
        </>}
      </ScrollView>
      {questions && <View style={{ borderTopWidth: 2, borderTopColor: theme.line, paddingTop: 14, paddingBottom: Math.max(insets.bottom, 14) }}>
        <View style={{ width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, gap: 9 }}>
          {level.finished ? <Button label={t('Shu yerdan boshlash')} onPress={() => choose(first(selected))} /> : <>
            <Button label={t('Davom etish')} disabled={current === null} onPress={() => { if (current !== null) next(current); }} />
            <Button label={t('Bilmayman')} look="quiet" onPress={() => next(false)} />
          </>}
        </View>
      </View>}
    </View>
  );
}
