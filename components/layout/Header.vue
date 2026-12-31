<template>
  <header class="docs-header sticky top-0 z-40 flex items-center gap-2 border-b bg-background">
    <LayoutMobileNav />
    <button
      class="docs-control max-[899px]:hidden"
      :aria-label="sidebarOpen ? 'Hide navigation' : 'Show navigation'"
      :aria-expanded="sidebarOpen"
      @click="sidebarOpen = !sidebarOpen"
    >
      <Icon name="lucide:panel-left" size="16" />
    </button>
    <LayoutHeaderLogo :class="{ 'min-[900px]:hidden': sidebarOpen }" />
    <div class="ml-auto flex items-center gap-1">
      <button
        v-if="config.search.enable"
        class="docs-control"
        :class="{ 'min-[900px]:hidden': config.search.inAside && sidebarOpen }"
        aria-label="Search"
        @click="$emit('search')"
      >
        <Icon name="lucide:search" size="16" />
      </button>
      <ThemePopover v-if="config.theme.customizable" />
      <DarkModeToggle v-if="config.header.darkModeToggle" />
      <NuxtLink
        v-for="link in config.header.links"
        :key="link.to"
        :to="link.to"
        :target="link.target"
        :aria-label="link.title || link.icon"
        class="docs-control min-[600px]:w-auto min-[600px]:gap-2 min-[600px]:rounded-[14px] min-[600px]:border min-[600px]:px-3"
      >
        <Icon v-if="link.icon" :name="link.icon" size="16" />
        <span class="max-[599px]:hidden">{{ link.title }}</span>
      </NuxtLink>
      <button
        v-if="config.toc.enable"
        class="docs-control max-[1151px]:hidden"
        :aria-label="tocOpen ? 'Hide on this page' : 'Show on this page'"
        :aria-expanded="tocOpen"
        @click="tocOpen = !tocOpen"
      >
        <Icon name="lucide:panel-right" size="16" />
      </button>
      <UiSheet v-if="config.toc.enable" v-model:open="mobileToc">
        <UiSheetTrigger class="docs-control min-[1152px]:hidden" :aria-label="config.toc.title">
          <Icon name="lucide:panel-right" size="16" />
        </UiSheetTrigger>
        <UiSheetContent side="bottom" class="max-h-[92dvh] overflow-y-auto rounded-t-[20px] px-4">
          <UiSheetTitle class="sr-only">
            {{ config.toc.title }}
          </UiSheetTitle>
          <LayoutToc @navigate="mobileToc = false" />
        </UiSheetContent>
      </UiSheet>
    </div>
  </header>
</template>

<script setup lang="ts">
defineEmits<{ search: [] }>();
const sidebarOpen = defineModel<boolean>('sidebarOpen', { default: true });
const tocOpen = defineModel<boolean>('tocOpen', { default: true });
const config = useConfig();
const mobileToc = ref(false);
</script>
