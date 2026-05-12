<template>
  <div class="tab-bar">
    <div
      class="tab-item"
      v-for="item in tabList"
      :key="item.path"
      @click="goPath(item.path)"
      :class="{ active: route.path === item.path }"
    >
      <div class="counts" v-if="item.path === '/message' && allUnreadCount > 0">{{ allUnreadCount }}</div>
      <div class="icon">
        <component :is="item.icon"></component>
      </div>
      <div class="text">{{ item.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import ChatLineRound from '~icons/ep/chat-line-round';
import User from '~icons/ep/user';
import Search from '~icons/ep/search';
import House from '~icons/ep/house';
import { useWsStore } from '@/store/ws';
import { onMounted, ref, watch } from 'vue';
import { getAllUnreadCount } from '@/api/main';
const wsStore = useWsStore();
const router = useRouter();
const route = useRoute();
const allUnreadCount = ref(0);
onMounted(() => {
  getAllUnreadCountFunc();
});

const getAllUnreadCountFunc = () => {
  getAllUnreadCount().then((res: any) => {
    console.log(res);
    allUnreadCount.value = res.data;
  });
};
watch(
  () => wsStore.msg,
  (newMsg) => {
    if (newMsg) {
      if (newMsg.type == 'message') {
        getAllUnreadCountFunc();
      }
    }
  },
);
// 底部导航 —— 直接放组件，不是字符串
const tabList = [
  { path: '/message', name: '消息', icon: ChatLineRound },
  { path: '/contact', name: '联系人', icon: User },
  { path: '/find', name: '发现', icon: Search },
  { path: '/mine', name: '我的', icon: House },
];
const goPath = (path: string) => {
  router.push(path);
};
</script>

<style scoped lang="scss">
.tab-bar {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 50px;
  background: #ffffff;
  display: flex;
  box-shadow: 0 -1px 6px rgba(0, 0, 0, 0.08);
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 999;
}

.tab-item {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #666;
  font-size: 12px;
  position: relative;
  .counts {
    position: absolute;
    top: 0px;
    left: 50%;
    margin-left: -20px;
    color: red;
    font-size: 12px;
  }
}

.tab-item.active {
  color: #409eff;
}

.icon {
  font-size: 18px;
  margin-bottom: 2px;
}

.text {
  font-size: 11px;
}
</style>
