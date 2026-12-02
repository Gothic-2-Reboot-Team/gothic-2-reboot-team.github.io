<template>
  <footer>
    <div
      class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-6 sm:flex-row sm:justify-between"
    >
      <p class="text-muted-foreground text-center">
        Copyright © G2R Team 2021-{{ currentYear }}
      </p>
      <LanguageSwitcher />
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>
