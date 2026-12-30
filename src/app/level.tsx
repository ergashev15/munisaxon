import { Redirect, router } from 'expo-router';
import { Placement } from '@/components/placement';
import { levelChecks } from '@/data/level';
import { useProgress } from '@/state/progress';

export default function LevelScreen() {
  const { ageGroup } = useProgress();
  if (!levelChecks[ageGroup]) return <Redirect href="/" />;
  return <Placement onDone={() => router.dismissTo('/')} onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;
}
