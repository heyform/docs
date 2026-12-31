<template>
  <ul class="space-y-px" :class="{ 'pl-3': level }">
    <li v-for="link in links" :key="link.id">
      <NuxtLink
        :to="`#${link.id}`"
        class="flex min-h-7 items-center rounded-lg px-2 py-1 transition-colors hover:bg-muted hover:text-foreground max-[899px]:min-h-11"
        :class="activeId === link.id ? 'bg-foreground/[0.07] text-foreground' : 'text-muted-foreground'"
        @click="$emit('navigate')"
      >
        {{ link.text }}
      </NuxtLink>
      <LayoutTocTree
        v-if="link.children"
        :links="link.children"
        :level="level + 1"
        :active-id="activeId"
        @navigate="$emit('navigate')"
      />
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content';

defineProps<{
  links: TocLink[];
  level: number;
  activeId: string;
}>();
defineEmits<{ navigate: [] }>();
</script>
