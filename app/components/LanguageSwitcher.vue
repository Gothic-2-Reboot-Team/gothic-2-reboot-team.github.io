<script setup lang="ts">
import czechFlag from '@/assets/images/flags/cz.png';
import germanFlag from '@/assets/images/flags/de.png';
import britishFlag from '@/assets/images/flags/gb.png';
import italianFlag from '@/assets/images/flags/it.png';
import japaneseFlag from '@/assets/images/flags/jp.png';
import polishFlag from '@/assets/images/flags/pl.png';
import russianFlag from '@/assets/images/flags/ru.png';
import thaiFlag from '@/assets/images/flags/th.png';
import ukrainianFlag from '@/assets/images/flags/ua.png';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const flags: Partial<Record<string, string>> = {
  cs: czechFlag,
  de: germanFlag,
  en: britishFlag,
  it: italianFlag,
  ja: japaneseFlag,
  pl: polishFlag,
  ru: russianFlag,
  th: thaiFlag,
  uk: ukrainianFlag,
};

const { locale, locales, setLocale, t } = useI18n();

const currentLanguage = computed(
  () =>
    locales.value.find(({ code }) => code === locale.value)?.name ??
    locale.value,
);

async function changeLanguage(value: unknown) {
  const nextLocale = locales.value.find(({ code }) => code === value)?.code;
  if (nextLocale) {
    await setLocale(nextLocale);
  }
}
</script>

<template>
  <Select :model-value="locale" @update:model-value="changeLanguage">
    <SelectTrigger
      :aria-label="t('common.language')"
      class="min-h-11 w-48 text-sm"
    >
      <SelectValue>
        <img
          v-if="flags[locale]"
          :src="flags[locale]"
          alt=""
          width="20"
          height="15"
          class="ring-border shrink-0 rounded-sm ring-1"
        />
        {{ currentLanguage }}
      </SelectValue>
    </SelectTrigger>
    <SelectContent position="popper" side="top">
      <SelectItem
        v-for="language in locales"
        :key="language.code"
        :value="language.code"
      >
        <img
          v-if="flags[language.code]"
          :src="flags[language.code]"
          alt=""
          width="20"
          height="15"
          class="ring-border shrink-0 rounded-sm ring-1"
        />
        {{ language.name ?? language.code }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
