<template>
  <div class="header">
    <div><slot name="left"></slot></div>
    <div class="title">{{ pageTitle ? pageTitle : route.meta.title }}</div>
    <div><slot name="right"></slot></div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router';
import { computed } from 'vue';
const route = useRoute();
const props = defineProps({
  pageTitle: {
    type: String,
    default: '',
  },
});
</script>

<style scoped lang="scss">
/* 顶部导航 */
.header {
  height: 50px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  box-shadow: 0 1px 2px #eee;
  position: sticky;
  top: 0;
  z-index: 99;
  > div:first-child {
    font-size: 16px;
    display: flex;
    align-items: center;
  }
  > div:nth-child(2) {
    text-align: center;
    font-size: 16px;
  }
  > div:nth-child(3) {
    font-size: 16px;
    display: flex;
    text-align: right;
    justify-content: right;
    align-items: center;
  }
  > div {
    flex: 1;
    height: 30px;
    line-height: 30px;
  }
}
</style>
