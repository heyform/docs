<template>
  <div class="flex items-start">
    <aside v-show="sidebarOpen" class="docs-sidebar sticky top-0 hidden h-dvh w-[248px] shrink-0 flex-col border-r pt-2 min-[900px]:flex">
      <div class="mb-2 flex h-12 shrink-0 items-center px-2">
        <LayoutHeaderLogo />
      </div>
      <div v-if="config.search.inAside" class="flex flex-col px-2">
        <LayoutSearchButton @click="searchOpen = true" />
      </div>
      <LayoutAside :is-mobile="false" />
    </aside>

    <div class="docs-center min-w-0 flex-1">
      <LayoutHeader v-model:sidebar-open="sidebarOpen" v-model:toc-open="tocOpen" @search="searchOpen = true" />
      <main class="docs-main-content">
        <LayoutBreadcrumb v-if="page?.body && config.main.breadCrumb" />
        <template v-if="config.main.showTitle">
          <ProseH1>{{ page?.title }}</ProseH1>
          <p v-if="page?.description" class="docs-lede">
            {{ page.description }}
          </p>
        </template>
        <Alert v-if="!page?.body?.children?.length" title="Empty Page" icon="lucide:circle-x">
          Start writing in <ProseCodeInline>content/{{ page?._file }}</ProseCodeInline> to see this page taking shape.
        </Alert>
        <ContentRenderer v-else :key="page._id" :value="page" class="docs-content" />
        <LayoutPrevNext />
        <LayoutFooter />
      </main>
    </div>

    <aside v-if="config.toc.enable" v-show="tocOpen" class="sticky top-0 hidden h-dvh w-[272px] shrink-0 overflow-y-auto border-l pl-[15px] pr-4 py-6 min-[1152px]:block">
      <LayoutToc :key="page?._id" />
    </aside>
  </div>
  <LayoutSearchDialog v-if="config.search.enable" v-model:open="searchOpen" />
</template>

<script setup lang="ts">
const { page } = useContent();
const config = useConfig();
const searchOpen = ref(false);
const sidebarOpen = ref(true);
const tocOpen = ref(true);
</script>
