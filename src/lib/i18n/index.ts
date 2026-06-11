import type { Locale, Messages, TheorySection, TopicMessages } from "./types";
import hy from "@/messages/hy.json";
import en from "@/messages/en.json";

const catalogs: Record<Locale, Messages> = { hy: hy as Messages, en: en as Messages };

export type { Locale, Messages, TheorySection, TopicMessages };

export const locales: Locale[] = ["hy", "en"];

export const localeLabels: Record<Locale, string> = {
  hy: "Հայերեն",
  en: "English",
};

export function getMessages(locale: Locale): Messages {
  return catalogs[locale] ?? catalogs.hy;
}

export function getTheory(locale: Locale, slug: string): TheorySection | undefined {
  return getMessages(locale).theoryContent[slug];
}

export function getTopicMessages(locale: Locale, slug: string): TopicMessages | undefined {
  return getMessages(locale).topics[slug];
}
