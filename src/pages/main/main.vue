<template>
  <div class="login-container">
    <headers>
      <template #left>
        <i-ep-SwitchButton @click="logoutClick" />
        {{ userStore.userInfo.username }}{{ userStore.userInfo.id }}
      </template>
      <template #right>
        <el-popover placement="bottom-end" ref="popoverRef" popper-class="add_box" trigger="click">
          <template #reference>
            <i-ep-CirclePlus />
          </template>
          <div class="list">
            <div @click="AddClick">添加好友</div>
            <div @click="AddGroupClick">发起群聊</div>
          </div>
        </el-popover>
      </template>
    </headers>
    <div class="main_info"><RouterView /></div>
    <TabBar></TabBar>
  </div>
</template>
<script lang="ts" setup>
import headers from '@/components/header.vue';
import TabBar from '@/components/tabBar.vue';
import { logout } from '@/api/login';
import { onMounted, ref, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUserState } from '@/store/userState';
import { initSocket, onSocketMessage, closeSocket } from '@/utils/socket';
import type { PopoverInstance } from 'element-plus';

const popoverRef = ref<PopoverInstance>();
const router = useRouter();
const userStore = useUserState();
onMounted(() => {
  initSocket();
});

const AddClick = () => {
  popoverRef.value?.hide();
  router.push('/addFriend');
};
const AddGroupClick = () => {
  popoverRef.value?.hide();
  router.push('/addGroup');
};
const logoutClick = () => {
  logout().then((res: any) => {
    userStore.logout(() => {
      router.push('/login');
    });
  });
};
</script>
<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100%;
  > div {
    padding: 0 10px;
    width: calc(100% - 20px);
  }
  > .main_info {
    height: calc(100% - 100px);
  }
}
</style>

<style lang="scss">
.add_box {
  width: calc(100px - 20px) !important;
  height: 100px !important;
  padding: 10px !important;
  min-width: 100px !important;
  .list {
    height: 100%;
    width: 100%;
    > div {
      height: 30px;
      line-height: 30px;
    }
    > div:hover {
      background-color: #ccc;
    }
  }
}
</style>
