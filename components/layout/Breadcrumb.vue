<template>
  <UiBreadcrumb class="mb-[14px] max-[899px]:mb-1">
    <UiBreadcrumbList class="text-[13px] leading-[1.45]">
      <template v-for="(crumb, index) in breadcrumbs" :key="crumb._path">
        <UiBreadcrumbSeparator v-if="index" class="opacity-70" />
        <UiBreadcrumbItem class="min-h-[23px] max-[899px]:min-h-11">
          <NuxtLink :to="crumb._path" class="hover:text-foreground">
            {{ crumb.title }}
          </NuxtLink>
        </UiBreadcrumbItem>
      </template>
    </UiBreadcrumbList>
  </UiBreadcrumb>
</template>

<script setup lang="ts">
const route = useRoute();
const { navigation } = useContent();

const breadcrumbs = computed(() => {
  const parents = [];
  let items = navigation.value;
  while (items?.length) {
    const parent = items.find(item => item.children && route.path.startsWith(`${item._path}/`));
    if (!parent?.children)
      break;
    parents.push({ title: parent.title, _path: parent.children[0]?._path || parent._path });
    items = parent.children;
  }
  return parents.length ? parents : [{ title: route.path === '/rest-api' ? 'REST API' : 'Getting started', _path: route.path === '/rest-api' ? '/rest-api' : '/' }];
});
</script>
