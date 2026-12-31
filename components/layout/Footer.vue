<template>
  <footer class="mt-10 flex items-center justify-between gap-2 border-t pt-5 text-xs text-muted-foreground">
    <span>{{ footer.credits }}</span>
    <NuxtLink
      v-for="link in footer.links"
      :key="link.to"
      :to="link.to"
      :target="link.target"
      :aria-label="link.title || link.icon"
      class="flex min-h-8 items-center gap-2 rounded-[14px] border px-3 text-foreground hover:bg-muted max-[899px]:min-h-11"
    >
      <Icon v-if="link.icon" :name="link.icon" size="16" />
      {{ link.title }}
    </NuxtLink>
  </footer>
</template>

<script setup lang="ts">
const { footer } = useConfig().value;
</script>
