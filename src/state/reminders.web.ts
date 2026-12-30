/** The website has no reminders. */
export const canRemind = false;
export const planReminders = async (_on: boolean, _lastDay: string | null) => true;
export const allowReminders = async (_openSettings: boolean) => false;
export const followReminders = (_inLesson: () => boolean) => () => {};
