import type { Messages } from './getMessages';

function getByPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

export function createTranslator(messages: Messages) {
  return function t(key: string, vars?: Record<string, string | number>) {
    const raw = getByPath(messages, key);
    if (typeof raw !== 'string') return key;

    if (!vars) return raw;

    return raw.replace(/\{(\w+)\}/g, (_, name: string) => {
      const v = vars[name];
      return v === undefined ? `{${name}}` : String(v);
    });
  };
}
