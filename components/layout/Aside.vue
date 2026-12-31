<template>
  <nav ref="scrollArea" class="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
    <LayoutHeaderNavMobile v-if="isMobile && config.header.nav?.length" class="border-b pb-2 mb-4" />
    <ul v-if="config.aside.useLevel" class="mb-4 space-y-0.5">
      <li v-for="link in navigation" :key="link.id">
        <NuxtLink
          :to="link._path"
          class="block w-full rounded-lg px-3 py-1.5 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
          :class="[path.startsWith(link._path) && 'bg-muted !text-foreground']"
        >
          {{ link.title }}
        </NuxtLink>
      </li>
    </ul>
    <div v-if="tree[0] && !tree[0].children" class="docs-nav-heading mt-4">
      Getting started
    </div>
    <LayoutAsideTree :links="tree" :level="0" />
  </nav>
</template>

<script setup lang="ts">
defineProps<{ isMobile: boolean }>();

const { navDirFromPath } = useContentHelpers();
const { navigation } = useContent();
const config = useConfig();

const tree = computed(() => {
  const route = useRoute();
  const path = route.path.split('/');
  if (config.value.aside.useLevel) {
    const leveledPath = path.splice(0, 2).join('/');

    const dir = navDirFromPath(leveledPath, navigation.value);
    return dir ?? [];
  }

  return navigation.value;
});

const path = useRoute().path;

const route = useRoute();
const scrollArea = ref<HTMLElement>();
function scrollToActive() {
  const viewport = scrollArea.value;
  const active = viewport?.querySelector<HTMLElement>('a[aria-current="page"]');
  if (!viewport || !active)
    return;

  const top = active.getBoundingClientRect().top - viewport.getBoundingClientRect().top;
  if (top < 32 || top + active.offsetHeight > viewport.clientHeight)
    viewport.scrollTop += top - viewport.clientHeight / 3;
}
onMounted(() => nextTick(scrollToActive));
watch(() => route.path, () => nextTick(scrollToActive));
</script>
