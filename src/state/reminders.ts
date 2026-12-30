import * as Notifications from 'expo-notifications';
import { router, type Href } from 'expo-router';
import { Linking } from 'react-native';
import { dateKey } from '@/data/review';
import { t } from '@/i18n';
import { theme } from '@/theme';

/** Reminders are planned on the phone itself; no server is asked and nothing is sent. */
export const canRemind = true;

const HOUR = 18;
/** Days from today. They grow apart and then stop, so a learner who left is not bothered for ever. */
const DAYS = [0, 1, 2, 3, 5, 7, 14];
const CHANNEL = 'reminders';

// Nothing pops up over the app while it is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }),
});

const lines = () => [
  { title: 'I am hungry.', body: t('Qornim och. Dars qilib, menga taom olib ber!') },
  { title: 'Where is my ball?', body: t('To‘pim qayerda? Kel, birga o‘ynaymiz!') },
  { title: 'Can you help me, please?', body: t('Menga yordam berasanmi? Seni kutyapman!') },
];

async function plan(on: boolean, lastDay: string | null) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!on) return true;
  if (!(await Notifications.getPermissionsAsync()).granted) return false;
  await Notifications.setNotificationChannelAsync(CHANNEL, { name: t('Eslatmalar'), importance: Notifications.AndroidImportance.DEFAULT });
  const now = new Date();
  const texts = lines();
  for (const [index, days] of DAYS.entries()) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, HOUR);
    if (date <= now || lastDay === dateKey(date)) continue;
    await Notifications.scheduleNotificationAsync({
      content: { ...texts[index % texts.length], color: theme.brand, data: { url: '/cat' } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL },
    });
  }
  return true;
}

let queue: Promise<unknown> = Promise.resolve();
/** Plans the next reminders anew, one call after another. False when the phone does not allow them. */
export function planReminders(on: boolean, lastDay: string | null): Promise<boolean> {
  const next = queue.then(() => plan(on, lastDay)).catch(() => true);
  queue = next;
  return next;
}

/** Asks the phone for permission. When it was refused for good, `openSettings` leads to the phone's settings. */
export async function allowReminders(openSettings: boolean): Promise<boolean> {
  // Android 13 only asks once there is a channel.
  await Notifications.setNotificationChannelAsync(CHANNEL, { name: t('Eslatmalar'), importance: Notifications.AndroidImportance.DEFAULT });
  const now = await Notifications.getPermissionsAsync();
  if (now.granted) return true;
  if (now.canAskAgain) return (await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } })).granted;
  if (openSettings) await Linking.openSettings();
  return false;
}

/** Opens the kitten's home when a reminder is tapped, unless a lesson is under way. */
export function followReminders(inLesson: () => boolean) {
  const open = (response: Notifications.NotificationResponse | null) => {
    if (!response) return;
    Notifications.clearLastNotificationResponse();
    if (response.notification.request.content.data?.url === '/cat' && !inLesson()) router.replace('/cat' as Href);
  };
  open(Notifications.getLastNotificationResponse());
  const listener = Notifications.addNotificationResponseReceivedListener(open);
  return () => listener.remove();
}
