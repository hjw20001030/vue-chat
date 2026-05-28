<template>
  <div class="message-container">
    <div class="message_info">
      <div class="list">
        <div
          class="item"
          v-for="item in messageList"
          :key="item.conversation_id"
          @click="sendMsg(item.conversation_id, item.username, item.type)"
        >
          <div :class="{ group_avatar: item.type == 2 }">
            <img v-for="(url, i) in item.avatar.slice(0, 9)" :src="url" :key="i" class="avatar" />
            <div class="unread_count" v-if="item.unread_count > 0">未读：{{ item.unread_count }}</div>
          </div>
          <div>
            <div>{{ item.username }}</div>
            <div v-if="item.last_msg_type == 2">[照片]</div>
            <div v-else>{{ item.last_msg_content }}</div>
          </div>
          <div>{{ formatChatTime(new Date(item.last_msg_time)) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { getUserConversationListEx } from '@/api/message';
import { onMounted, ref, watch } from 'vue';
import { useUserState } from '@/store/userState';
import { useWsStore } from '@/store/ws';
import { formatChatTime } from '@/utils/tool';
const wsStore = useWsStore();
const userStore = useUserState();
import { useRouter } from 'vue-router';
const router = useRouter();
interface MessageList {
  username: string;
  unread_count: number;
  conversation_id: number;
  last_msg_content: string;
  last_msg_time: string;
  avatar: string[];
  last_msg_type: number;
  type: number;
}
const messageList = ref<MessageList[]>([]);
onMounted(() => {
  getUserConversationListExFunc();
});
const sendMsg = (conversation_id: number, username: string, type: number) => {
  router.push({
    name: '/conversations',
    query: { conversation_id: conversation_id, pageTitle: username, conversation_Type: type },
  });
};
watch(
  () => wsStore.msg,
  (newMsg) => {
    if (newMsg) {
      if (newMsg.type == 'message') {
        getUserConversationListExFunc();
      }
    }
  },
);

const getUserConversationListExFunc = () => {
  getUserConversationListEx().then((res: any) => {
    if (res.code == 200) {
      messageList.value = res.data as MessageList[];
    }
  });
};
</script>
<style scoped lang="scss">
.message-container {
  width: calc(100%);
  height: 100%;
  .message_info {
    width: calc(100%);
    height: calc(100%);
    .list {
      width: 100%;
      height: calc(100% - 30px - 10px);
      padding-top: 10px;
      .item {
        height: 40px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #ddd;
        > div:first-child {
          width: 35px;
          height: 35px;
          border-radius: 100%;
          background-color: #ccc;
          text-align: center;
          line-height: 35px;
          position: relative;
          gap: 2px;
          > .unread_count {
            position: absolute;
            right: -1px;
            top: -20px;
            font-size: 10px;
            color: red;
            font-weight: 600;
          }
        }
        > div:nth-child(2) {
          flex: 1;
          padding: 0px 10px;
          font-size: 12px;
          > div:nth-child(2) {
            font-size: 10px;
          }
        }
        > div:last-child {
          width: 50px;
          font-size: 10px;
          height: 100%;
          text-align: right;
        }
      }
    }
  }
  .group_avatar {
    display: grid;
    grid-template: 1fr 1fr 1fr / 1fr 1fr 1fr;
  }

  .avatar {
    width: 100%;
    height: 100%;
    border-radius: 100%;
    object-fit: cover;
  }
}
</style>
