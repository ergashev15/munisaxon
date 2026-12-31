import { router } from 'expo-router';
import { Placement } from '@/components/placement';

export default function LevelScreen() {
  return <Placement onDone={() => router.dismissTo('/')} onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))} />;
}
