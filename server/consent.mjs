// A parent's permission by e-mail: the letter, the page behind its link, and the second letter that says how to take it back.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const SITE = 'https://jajji-english.vercel.app';
/** Changes whenever the text of the first letter changes; stored with each permission. */
export const NOTICE = '2026-12-31';
const LINK_DAYS = 7;

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const sign = (body, secret) => createHmac('sha256', `${secret}:jajji-consent`).update(body).digest('base64url');

/** `use` is "allow" or "withdraw"; a link for one never works for the other. */
export function makeToken(user, use, lang, secret, now = Date.now()) {
  const body = Buffer.from(JSON.stringify({ u: user, a: use, l: lang, ...(use === 'allow' ? { e: now + LINK_DAYS * 864e5 } : {}) })).toString('base64url');
  return `${body}.${sign(body, secret)}`;
}

export function readToken(token, secret, now = Date.now()) {
  const [body, mark, more] = String(token ?? '').split('.');
  if (!body || !mark || more !== undefined) return null;
  const a = Buffer.from(mark), b = Buffer.from(sign(body, secret));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const { u, a: use, l, e } = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (use !== 'allow' && use !== 'withdraw') return null;
  return { user: u, use, lang: l === 'ru' ? 'ru' : 'uz', expired: use === 'allow' && !(e > now) };
}

const words = {
  uz: {
    askSubject: 'Jajji English: farzandingiz uchun ruxsat',
    ask: ['Assalomu alaykum!',
      'Farzandingiz Jajji English ilovasida ingliz tilini o‘rganyapti. Ilovada shu e-pochta bilan hisob ochildi. Manzil va ism kirish paytida Google yoki Apple’dan olindi.',
      'Natijalarni hisobda saqlash uchun ota-onaning ruxsati kerak. Ruxsat bermaguningizcha farzandingizning ma’lumoti serverga yuborilmaydi. Darslar ruxsatsiz ham ochiq.'],
    list: 'Ruxsat bersangiz, saqlanadi:', items: ['farzandingizning ismi yoki taxallusi', 'dars natijalari'],
    after: ['Bu natijalarni saqlash va boshqa qurilmada davom ettirish uchun kerak. Darslarni yaxshilash uchun ularni ilova egasi ham ko‘radi. Ma’lumot sotilmaydi, reklama uchun ishlatilmaydi va boshqalarga berilmaydi. U hisob o‘chirilguncha saqlanadi.',
      '7 kun ichida ruxsat bermasangiz, hisob, ism va e-pochta manzili o‘chiriladi.'],
    allow: 'Ruxsat berish', privacy: 'Maxfiylik siyosati',
    doneSubject: 'Jajji English: ruxsat berildi',
    done: ['Siz Jajji English’ga farzandingizning ismi va dars natijalarini hisobda saqlashga ruxsat berdingiz.', 'Bu siz bo‘lmasangiz yoki fikringiz o‘zgarsa, ruxsatni istalgan vaqtda qaytarib oling. Hisob va undagi ma’lumotlar darhol o‘chadi.'],
    withdraw: 'Ruxsatni qaytarib olish',
    pageAllow: ['Farzandingizga ruxsat berasizmi?', 'Ismi yoki taxallusi va dars natijalari hisobda saqlanadi.', 'Men ota-onaman, ruxsat beraman'],
    pageAllowed: ['Rahmat! Ruxsat berildi', 'Endi ilovaga qaytishingiz mumkin.'],
    pageWithdraw: ['Ruxsatni qaytarib olasizmi?', 'Hisob va undagi natijalar butunlay o‘chadi.', 'Ha, hisobni o‘chirish'],
    pageWithdrawn: ['Hisob o‘chirildi', 'Ruxsat qaytarib olindi.'],
    pageBad: ['Havola ishlamaydi', 'Ilovadan yangi xat yuboring.'],
    pageGone: ['Hisob topilmadi', 'U allaqachon o‘chirilgan.'],
    pageError: ['Hozir bo‘lmadi', 'Birozdan keyin qayta urinib ko‘ring.'],
  },
  ru: {
    askSubject: 'Jajji English: разрешение для вашего ребёнка',
    ask: ['Здравствуйте!',
      'Ваш ребёнок учит английский в приложении Jajji English. В нём открыт аккаунт с этим адресом почты. Адрес и имя получены от Google или Apple при входе.',
      'Чтобы сохранять результаты в аккаунте, нужно разрешение родителя. Пока вы его не дадите, данные ребёнка не отправляются на сервер. Уроки открыты и без разрешения.'],
    list: 'Если вы разрешите, сохраняются:', items: ['имя или псевдоним ребёнка', 'результаты уроков'],
    after: ['Это нужно, чтобы сохранять результаты и продолжать на другом устройстве. Чтобы улучшать уроки, их видит и владелец приложения. Данные не продаются, не используются для рекламы и не передаются другим. Они хранятся, пока аккаунт не удалён.',
      'Если вы не дадите разрешение в течение 7 дней, аккаунт, имя и адрес почты будут удалены.'],
    allow: 'Разрешить', privacy: 'Политика конфиденциальности',
    doneSubject: 'Jajji English: разрешение получено',
    done: ['Вы разрешили Jajji English сохранять в аккаунте имя и результаты уроков вашего ребёнка.', 'Если это были не вы или вы передумали, разрешение можно отозвать в любое время. Аккаунт и его данные сразу удалятся.'],
    withdraw: 'Отозвать разрешение',
    pageAllow: ['Разрешить вашему ребёнку?', 'Имя или псевдоним и результаты уроков будут храниться в аккаунте.', 'Я родитель и разрешаю'],
    pageAllowed: ['Спасибо! Разрешение получено', 'Можно вернуться в приложение.'],
    pageWithdraw: ['Отозвать разрешение?', 'Аккаунт и результаты в нём удалятся навсегда.', 'Да, удалить аккаунт'],
    pageWithdrawn: ['Аккаунт удалён', 'Разрешение отозвано.'],
    pageBad: ['Ссылка не работает', 'Отправьте новое письмо из приложения.'],
    pageGone: ['Аккаунт не найден', 'Он уже удалён.'],
    pageError: ['Сейчас не получилось', 'Попробуйте ещё раз немного позже.'],
  },
};

function letter(lang, subject, parts, label, link) {
  const t = words[lang];
  const privacy = `${SITE}/privacy.html#${lang}`;
  const p = (text) => `<p style="margin:0 0 14px">${escape(text)}</p>`;
  const html = `<div lang="${lang}" style="max-width:560px;margin:auto;padding:24px;font:16px/1.55 Arial,sans-serif;color:#17352A"><p style="margin:0 0 18px;font-size:20px;font-weight:bold;color:#1B5E43">Jajji English</p>${
    parts.map((part) => (Array.isArray(part) ? `<ul style="margin:0 0 14px;padding-left:22px">${part.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>` : p(part))).join('')
  }<p style="margin:22px 0"><a href="${escape(link)}" style="display:inline-block;background:#1B5E43;color:#fff;font-weight:bold;text-decoration:none;padding:13px 22px;border-radius:24px">${escape(label)}</a></p><p style="margin:0"><a href="${privacy}" style="color:#1B5E43">${escape(t.privacy)}</a></p></div>`;
  const text = [...parts.map((part) => (Array.isArray(part) ? part.map((item) => `- ${item}`).join('\n') : part)), `${label}: ${link}`, `${t.privacy}: ${privacy}`].join('\n\n');
  return { subject, html, text };
}

export function askLetter(lang, token) {
  const t = words[lang];
  return letter(lang, t.askSubject, [...t.ask, t.list, t.items, ...t.after], t.allow, `${SITE}/api/permission?t=${token}`);
}
export function doneLetter(lang, token) {
  const t = words[lang];
  return letter(lang, t.doneSubject, t.done, t.withdraw, `${SITE}/api/permission?t=${token}`);
}

export function page(lang, name, token) {
  const [title, text, button] = words[lang][name];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Jajji English</title><style>body{margin:0;background:#EDF5D9;color:#17352A;font:17px/1.6 system-ui,sans-serif}main{max-width:440px;margin:auto;padding:72px 20px}h1{font-size:28px;line-height:1.25;margin:0 0 10px}p{margin:0 0 24px}button{width:100%;min-height:54px;border:0;border-radius:27px;padding:12px 20px;background:${name === 'pageWithdraw' ? '#C12A2B' : '#1B5E43'};color:#fff;font:700 17px/1.4 system-ui,sans-serif;cursor:pointer}</style></head><body><main><h1>${escape(title)}</h1><p>${escape(text)}</p>${
    button ? `<form method="post" action="/api/permission"><input type="hidden" name="t" value="${escape(token)}"><button>${escape(button)}</button></form>` : ''}</main></body></html>`;
}

/** The app asks for the letter. `db` and `send` are given from outside, so that the whole path can be tested. */
export async function requestPermission({ authorization, lang }, { db, send, secret }) {
  const jwt = /^Bearer (.+)$/.exec(authorization ?? '')?.[1];
  const user = jwt ? await db.userOf(jwt) : null;
  if (!user) return { status: 401, body: { state: 'signed-out' } };
  if (!user.email) return { status: 422, body: { state: 'no-email' } };
  const language = lang === 'ru' ? 'ru' : 'uz';
  const answer = await db.claim(user.id, NOTICE, language);
  if (answer !== 'send') return { status: 200, body: { state: answer } };
  try { await send(user.email, askLetter(language, makeToken(user.id, 'allow', language, secret))); } catch (error) {
    // The next try may go out at once.
    await db.release(user.id);
    throw error;
  }
  return { status: 200, body: { state: 'sent' } };
}

/** Opening the link only shows a page: mail programs open links by themselves, and that must not count as an answer. */
export async function answerPermission(method, token, { db, send, secret }) {
  let link = null;
  try { link = readToken(token, secret); } catch { /* not a link of ours */ }
  if (!link || link.expired) return { status: 400, html: page(link?.lang ?? 'uz', 'pageBad') };
  const { user, use, lang } = link;
  const email = await db.emailOf(user);
  if (!email) return { status: 404, html: page(lang, 'pageGone') };
  if (method !== 'POST') return { status: 200, html: page(lang, use === 'allow' ? 'pageAllow' : 'pageWithdraw', token) };
  if (use === 'withdraw') { await db.remove(user); return { status: 200, html: page(lang, 'pageWithdrawn') }; }
  if (await db.confirm(user)) {
    // The rules ask for this second letter. Without it the permission does not count.
    try { await send(email, doneLetter(lang, makeToken(user, 'withdraw', lang, secret))); } catch (error) { await db.unconfirm(user); throw error; }
  }
  return { status: 200, html: page(lang, 'pageAllowed') };
}
export const errorPage = (lang = 'uz') => page(lang, 'pageError');
