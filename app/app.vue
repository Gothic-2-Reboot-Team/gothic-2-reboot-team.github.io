<template>
  <div class="flex min-h-dvh flex-col lg:h-dvh">
    <main class="flex flex-1 flex-col lg:min-h-0 lg:overflow-hidden">
      <div
        class="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:overflow-hidden"
      >
        <div class="flex-1 flex flex-col lg:flex-row overflow-hidden lg:gap-16">
          <div
            class="w-full lg:w-1/2 flex items-center justify-center lg:justify-end p-6 lg:p-0 overflow-y-auto"
          >
            <div
              class="flex flex-col lg:flex-row p-0 lg:p-6 w-full gap-4 lg:gap-8"
            >
              <div
                class="flex justify-center items-center lg:justify-between mb-0 shrink-0"
              >
                <img
                  alt="G2R logo"
                  src="assets/images/logo.webp"
                  width="125"
                  height="125"
                />
              </div>

              <div class="flex flex-col text-center lg:text-left">
                <h1 class="text-3xl lg:text-4xl font-medium mb-2">
                  {{ t('home.header') }}
                </h1>
                <p class="text-muted-foreground text-lg lg:text-xl">
                  {{ t('home.description') }}
                </p>

                <nav class="mt-4 flex justify-center lg:justify-start">
                  <ButtonGroup>
                    <Button
                      v-for="item in items"
                      :key="item.to"
                      as-child
                      variant="outline"
                      class="min-h-11 px-2 text-sm aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground sm:px-3"
                    >
                      <NuxtLink :to="item.to">
                        {{ translate(item.label, item.label) }}
                      </NuxtLink>
                    </Button>
                  </ButtonGroup>
                </nav>
              </div>
            </div>
          </div>

          <div
            class="w-full lg:w-1/2 flex items-center justify-center lg:justify-start p-6 lg:p-0 overflow-y-auto"
          >
            <NuxtPage />
          </div>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';

const { t } = useI18n();
const localePath = useLocalePath();

const items = computed(() => [
  {
    label: 'navigation.home',
    to: localePath('/'),
  },
  {
    label: 'navigation.about',
    to: localePath('/about'),
  },
  {
    label: 'FAQ',
    to: localePath('/faq'),
  },
]);

useHead({
  titleTemplate: (titleChunk) => {
    if (!titleChunk) return 'GOTHIC 2 Reboot';
    return `${titleChunk} - GOTHIC 2 Reboot`;
  },
  title: `GOTHIC 2 Reboot`,
});
</script>
