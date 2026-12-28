<script setup lang="ts">
import { computed } from "vue";
import { useData, useRoute } from "vitepress";

import ArticleToc from "./ArticleToc.vue";
import HomeIndex from "./HomeIndex.vue";
import { profile } from "./options";
import { isExternal } from "./links";

const { page } = useData();
const route = useRoute();
const isHome = computed(() => route.path === "/");
const isResume = computed(() => route.path === "/resume/");
const isTool = computed(() => Boolean(page.value.frontmatter.tool));
const isArticle = computed(
  () => !isHome.value && route.path !== "/about/" && !isResume.value && !isTool.value,
);
const dates = computed(() => {
  const { date, updated } = page.value.frontmatter;
  return {
    published: typeof date === "string" ? date : undefined,
    modified: typeof updated === "string" ? updated : undefined,
  };
});
</script>

<template>
  <div
    class="flex min-h-dvh justify-center p-[clamp(20px,4vw,48px)]"
    :class="{ 'resume-layout': isResume }"
  >
    <div class="flex w-full flex-col" :class="isArticle ? 'max-w-[700px]' : 'max-w-[600px]'">
      <main
        class="site-main"
        :class="{
          'is-home': isHome,
          'is-article': isArticle,
          'is-tool': isTool,
        }"
      >
        <ArticleToc v-if="isArticle" />
        <Content :class="{ 'vp-doc': isArticle }" />
        <HomeIndex v-if="isHome" />
        <p v-if="!isHome && !isResume" class="article-meta">
          <a href="/" rel="author">{{ profile.name }}</a>
          <template v-if="dates.published">
            · 发布于 <time :datetime="dates.published">{{ dates.published.slice(0, 10) }}</time>
          </template>
          <template v-if="dates.modified && dates.modified !== dates.published">
            · 更新于 <time :datetime="dates.modified">{{ dates.modified.slice(0, 10) }}</time>
          </template>
        </p>
      </main>

      <nav
        v-if="!isResume"
        class="rise-in site-nav flex gap-6 pt-5 text-xs tracking-[0.04em] text-muted"
        aria-label="Elsewhere"
      >
        <a
          v-for="item in profile.nav"
          :key="item.link"
          :href="item.link"
          :target="isExternal(item.link) ? '_blank' : undefined"
          :rel="isExternal(item.link) ? 'noopener' : undefined"
        >
          {{ item.text }}
          <span v-if="isExternal(item.link)" class="sr-only"> (opens in a new tab)</span>
        </a>
      </nav>
    </div>
  </div>
</template>
