<template>
  <div class="addFriend-container">
    <headers>
      <template #left>
        <i-ep-ArrowLeftBold @click="router.back()" />
      </template>
    </headers>
    <div class="addFriend_info">
      <el-input v-model="account" @input="inputChange" placeholder="Please input" />

      <div class="list">
        <div class="item" v-for="item in fiendList" :key="item.id">
          <div><img :src="item.avatar" class="avatar" /></div>
          <div>
            <div>{{ item.username }}</div>
            <div>{{ item.account }}</div>
          </div>
          <div v-if="item.status == 3 && item.applicant_id == userStore.userInfo.id"><i-ep-More /></div>
          <div v-else-if="item.status == 3" class="CircleCheck"><i-ep-CircleCheck /></div>
          <div v-else-if="item.status == 2" class="ChatLineRound">
            <i-ep-ChatLineRound @click="sendMsg(item.friend_id)" />
          </div>
          <div v-else><i-ep-Plus @click="addFriend(item.id)" /></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { debounce } from '@/utils/debounce';
import { searchUserByAccount, addFriendAjax } from '@/api/addFriend';
import { getOrCreateChat } from '@/api/conversations';
import { watch, ref } from 'vue';
import headers from '@/components/header.vue';
import { useRouter } from 'vue-router';
import { useUserState } from '@/store/userState';
import { useWsStore } from '@/store/ws';
const wsStore = useWsStore();
const router = useRouter();
const userStore = useUserState();
const account = ref('');
interface UserInfo {
  username: string;
  password: string;
  account: string;
  id: number;
  status: number;
  user_id: number;
  friend_id: number;
  applicant_id: number;
  avatar: string;
}
watch(
  () => wsStore.msg,
  (newMsg) => {
    if (newMsg) {
      if (newMsg.type == 'friend_add' || newMsg.type == 'friend_addOk') {
        inputChange();
      }
    }
  },
);
const fiendList = ref<UserInfo[]>([]);
const inputChange = debounce(() => {
  if (account.value == '') {
    fiendList.value = [];
    return;
  }
  searchUserByAccount({ account: account.value }).then((res: any) => {
    if (res.code == 200) {
      fiendList.value = res.data as UserInfo[];
      console.log(fiendList.value);
    }
  });
});

const sendMsg = (friend_id: number) => {
  getOrCreateChat({ friend_id: friend_id }).then((res: any) => {
    if (res.code == 200) {
      router.push({
        name: '/conversations',
        query: {
          conversation_id: res.data.conversation_id,
          pageTitle: res.data.conversation_name,
          conversation_Type: 1,
        },
      });
    }
  });
};
const addFriend = (friend_id: number) => {
  addFriendAjax({ friend_id: friend_id }).then((res: any) => {
    if (res.code == 200) {
      inputChange();
    }
  });
};
</script>
<style scoped lang="scss">
.addFriend-container {
  width: calc(100%);
  height: 100%;
  .addFriend_info {
    width: calc(100% - 20px);
    height: calc(100% - 50px - 20px);
    padding: 0px 10px;
    padding-top: 10px;

    .list {
      width: 100%;
      height: calc(100% - 30px - 10px);
      padding-top: 10px;
      .item {
        height: 60px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #ddd;
        .CircleCheck {
          color: rgb(121, 187, 255);
        }
        .ChatLineRound {
          color: rgb(149, 212, 117);
        }
        > div:first-child {
          width: 50px;
          height: 50px;
          border-radius: 100%;
          background-color: #ccc;
          text-align: center;
          line-height: 50px;
        }
        > div:nth-child(2) {
          flex: 1;
          padding: 0px 10px;
          font-size: 14px;
        }
        > div:last-child {
          width: 30px;
          font-size: 18px;
          height: 60px;
          line-height: 60px;
        }
      }
    }
  }
  .avatar {
    width: 100%;
    height: 100%;
    border-radius: 100%;
  }
}
</style>
