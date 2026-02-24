import type { Locale } from './config';
import en from './messages/en';
import de from './messages/de';

export type Messages = typeof en;

export function getMessages(locale: Locale): Messages {
  switch (locale) {
    case 'de':
      return de;
    case 'en':
    default:
      return en;
  }
}
