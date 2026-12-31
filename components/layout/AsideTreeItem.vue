<template>
  <li :data-aside-section="link.children && level === 0 ? '' : undefined">
    <template v-if="link.children && level === 0">
      <div class="docs-nav-heading sticky top-0 z-10">
        {{ link.title }}
      </div>
      <LayoutAsideTree :links="link.children" :level="level + 1" />
    </template>
    <UiCollapsible v-else-if="link.children" v-model:open="isOpen">
      <UiCollapsibleTrigger
        class="docs-nav-link"
      >
        <Icon :name="link.icon || 'lucide:folder'" size="16" class="shrink-0" />
        {{ link.title }}
        <Icon :name="isOpen ? 'lucide:chevron-down' : 'lucide:chevron-right'" size="14" class="ml-auto shrink-0 text-muted-foreground" />
      </UiCollapsibleTrigger>
      <UiCollapsibleContent>
        <LayoutAsideTree :links="link.children" :level="level + 1" class="mt-px pl-6" />
      </UiCollapsibleContent>
    </UiCollapsible>
    <NuxtLink
      v-else
      :to="link._path"
      class="docs-nav-link"
    >
      <Icon v-if="level <= 1" :name="link.icon || 'lucide:book-open'" size="16" class="shrink-0" />
      {{ link.title }}
    </NuxtLink>
  </li>
</template>

<script setup lang="ts">
import type { NavItem } from '@nuxt/content';

const props = defineProps<{
  link: NavItem;
  level: number;
}>();

const route = useRoute();

// Folders stay closed unless they contain the current page
const isInside = computed(() => route.path.startsWith(`${props.link._path}/`));
const collapsed = useCollapsedMap();
const isOpen = ref(collapsed.value.get(props.link._path) || isInside.value);
watch(isOpen, (v) => {
  collapsed.value.set(props.link._path, v);
});
watch(isInside, (v) => {
  if (v)
    isOpen.value = true;
});
</script>
