<template>
  <div>
    <NuxtLink v-if="logo.light && logo.dark" to="/" class="flex items-center gap-2.5 pl-1.5">
      <NuxtImg alt="" :src="logo.light" class="dark:hidden h-7 !shadow-none" />
      <NuxtImg alt="" :src="logo.dark" class="hidden dark:block h-7 !shadow-none" />
      <span v-if="showTitle && title" class="font-medium">
        {{ title }}
      </span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const { logo, title, showTitle } = useConfig().value.header;
</script>
