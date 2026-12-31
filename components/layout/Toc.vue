<template>
  <nav ref="navEl" :aria-label="title">
    <p class="px-2 pb-2 font-display text-xs font-medium leading-[1.1] tracking-[-0.03em] text-muted-foreground">
      {{ title }}
    </p>
    <LayoutTocTree
      v-if="toc?.links.length"
      :links="toc.links"
      :level="0"
      :active-id="activeId || toc.links[0]?.id || ''"
      @navigate="$emit('navigate')"
    />
    <div v-if="links.length" class="mt-6 space-y-px border-t pt-4">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        :target="link.target"
        class="flex min-h-[30px] items-center gap-2.5 rounded-lg px-2 text-[var(--docs-secondary)] hover:bg-muted hover:text-foreground max-[899px]:min-h-11"
      >
        <Icon v-if="link.icon" :name="link.icon" size="16" />
        {{ link.title }}
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import type { TocLink } from '@nuxt/content';

defineEmits<{ navigate: [] }>();
const { toc } = useContent();
const { title, links } = useConfig().value.toc;
const { activeId, updateHeadings } = useScrollspy();
const navEl = ref<HTMLElement>();

function collectTocIds(items: TocLink[] = []): string[] {
  return items.flatMap(item => [item.id, ...collectTocIds(item.children)]);
}

function refreshHeadings() {
  const ids = collectTocIds(toc.value?.links);
  const elements = ids
    .map(id => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));
  updateHeadings(elements);
}

onMounted(() => nextTick(refreshHeadings));
watch(() => toc.value?.links, () => nextTick(refreshHeadings));

watch(activeId, (id) => {
  if (!id || !navEl.value)
    return;
  const container = navEl.value.closest('aside');
  const activeEl = navEl.value.querySelector<HTMLElement>(`a[href="#${CSS.escape(id)}"]`);
  if (!container || !activeEl)
    return;
  const cRect = container.getBoundingClientRect();
  const aRect = activeEl.getBoundingClientRect();
  if (aRect.top < cRect.top + 32 || aRect.bottom > cRect.bottom - 32)
    container.scrollTop += aRect.top - cRect.top - cRect.height / 3;
});
</script>
