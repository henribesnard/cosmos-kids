import type { Locale } from '../data/types';

const GREETING = /^(?:(?:bonjour|bonsoir|salut|coucou|hello|hi|hey|good morning|good evening)(?:[\s,]+nova)?|(?:bonjour|bonsoir|salut|coucou|hello|hi|hey)[\s,]+(?:à|a|to)\s+nova)[\s!?.…]*$/iu;

export function greetingResponse(question: string, locale: Locale) {
  if (!GREETING.test(question.trim())) return null;
  return {
    text: locale === 'fr'
      ? 'Bonjour ! Je suis Nova. Que voudrais-tu découvrir sur l’espace ?'
      : 'Hello! I’m Nova. What would you like to discover about space?',
    kind: 'answer' as const,
    claims: [],
    sources: [],
    followUps: [],
    actions: [],
    guessFirst: false,
  };
}
