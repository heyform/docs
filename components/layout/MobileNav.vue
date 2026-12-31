<template>
  <UiSheet v-model:open="open">
    <UiSheetTrigger class="docs-control min-[900px]:hidden" aria-label="Open navigation">
      <Icon name="lucide:menu" size="16" />
    </UiSheetTrigger>
    <UiSheetContent side="left" class="docs-sidebar flex flex-col gap-0 px-0 pt-2 pb-0">
      <UiSheetTitle class="sr-only">
        {{ config.header.title }}
      </UiSheetTitle>
      <LayoutHeaderLogo class="flex h-12 shrink-0 px-2" />
      <LayoutAside is-mobile />
    </UiSheetContent>
  </UiSheet>
</template>

<script setup lang="ts">
const open = ref(false);
const config = useConfig();
const route = useRoute();
watch(() => route.path, () => {
  open.value = false;
});
</script>
