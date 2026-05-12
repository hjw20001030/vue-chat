<template>
  <div class="full-screen-container"><RouterView /></div>
</template>
<script lang="ts" setup></script>

<style>
html,
body,
#app,
.full-screen-container {
  width: calc(100%);
  height: 100%;
  margin: 0;
  padding: 0;
}
p {
  margin: 0;
}
/* 全局隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
}
html,
body {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
</style>
