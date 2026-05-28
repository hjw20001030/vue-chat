<template>
  <div class="contact-container">
    <div class="contact_info">
      <div class="list">
        <div class="item" v-for="item in fiendList" :key="item.id">
          <div> <img :src="item.avatar" class="avatar" /></div>
          <div>
            <div>{{ item.username }}<span v-if="item.status == 3 && item.applicant_id != userStore.userInfo.id"">申请中</span> <span v-else-if="item.status == 3">新申请</span></div>
            <div>{{ item.account }}</div>
          </div>
          <div v-if="item.status == 3 && item.applicant_id == userStore.userInfo.id"><i-ep-More /></div>
          <div v-else-if="item.status == 3" class="CircleCheck" @click="acceptFriend(item.friend_id)"><i-ep-CircleCheck /></div>
          <div v-else-if="item.status == 2" class="ChatLineRound"><i-ep-ChatLineRound @click="sendMsg(item.friend_id)" /></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { getContact ,acceptFriendAjax} from '@/api/contact';
import { getOrCreateChat } from '@/api/conversations';
import { onMounted, reactive, ref, watch } from 'vue';
import { useUserState } from '@/store/userState';
import { useWsStore } from '@/store/ws';
const wsStore = useWsStore();
const userStore = useUserState();
import { useRouter } from 'vue-router';
const router = useRouter();
interface FiendList {
  username: string;
  password: string;
  account: string;
  id: number;
  status: number;
  user_id: number;
  friend_id: number;
  applicant_id: number;
  avatar:string;
}
const fiendList = ref<FiendList[]>([]);
const sendMsg = (friend_id:number) => {
  getOrCreateChat({ friend_id: friend_id }).then((res: any) => {
    if (res.code == 200) {
      router.push({ name: '/conversations', query: { conversation_id:res.data.conversation_id,pageTitle:res.data.conversation_name,conversation_Type:1 } });
    }
  });
};
onMounted(() => {
  getContactList();
});

watch(
  () => wsStore.msg,
  (newMsg) => {
    if (newMsg) {
      if (newMsg.type == 'friend_add' || newMsg.type == 'friend_addOk') {
        getContactList();
      }
    }
  },
);

const acceptFriend = (friend_id:number) => {
  acceptFriendAjax({friend_id:friend_id}).then((res: any) => {
    if (res.code == 200) {
      getContactList();
    }
  });
}

const getContactList = () => {
  getContact({ account: '' }).then((res: any) => {
    if (res.code == 200) {
      const newFiendList = (res.data as UserInfo[]).filter((item) => item.status == 3);
      const fiendLists = (res.data as UserInfo[]).filter((item) => item.status == 2);
      fiendList.value = [...newFiendList, ...fiendLists];
    }
  });
};
</script>
<style scoped lang="scss">
.contact-container {
  width: calc(100%);
  height: 100%;
  .contact_info {
    width: calc(100%);
    height: calc(100%);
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
          > div:first-child {
            > span {
              margin-left: 10px;
              font-size: 10px;
              color: rgb(196, 86, 86);
            }
          }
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
