<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";

interface HomePost {
  title: string;
  url: string;
  date?: string;
  translation?: boolean;
  standalone?: boolean;
}

const { page } = useData();
const posts = computed<HomePost[]>(() => page.value.frontmatter.posts ?? []);

function displayDate(date?: string) {
  return date?.replaceAll("-", ".") ?? "—";
}
</script>

<template>
  <ol class="home-index">
    <li v-for="(post, index) in posts" :key="post.url">
      <a :href="post.url" :class="{ 'vp-raw': post.standalone }">
        <span class="home-index-number" aria-hidden="true">
          {{ String(index + 1).padStart(2, "0") }}
        </span>
        <span class="home-index-title">
          {{ post.title }}<span v-if="post.translation" class="home-index-translation">译文</span>
        </span>
        <time v-if="post.date" :datetime="post.date">{{ displayDate(post.date) }}</time>
        <span v-else class="home-index-undated" aria-label="未标注日期">—</span>
      </a>
    </li>
  </ol>
</template>
