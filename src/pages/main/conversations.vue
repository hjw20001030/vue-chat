<template>
  <div class="conversations-container">
    <headers :pageTitle="pageTitle">
      <template #left>
        <i-ep-ArrowLeftBold @click="router.back()" />
      </template>
    </headers>
    <div class="conversations_info">
      <div class="list" ref="listRef">
        <div v-for="item in conversationsList" :key="item.id">
          <div v-if="conversation_Type == '2'">{{ item.username }}</div>
          <div v-if="item.sender_id != userStore.userInfo.id" class="item">
            <div><img :src="item.avatar" class="avatar" /></div>
            <div :class="{ b_color: item.msg_type == 1 }">
              <span v-if="item.msg_type == 1">{{ item.content }}</span>
              <ChatImage v-else-if="item.msg_type == 2" :url="item.content" :isSelf="false" />
            </div>
            <div></div>
          </div>
          <div v-else class="item_me" v-loading="item.loading">
            <div :class="{ b_color: item.msg_type == 1 }">
              <span v-if="item.msg_type == 1">{{ item.content }}</span>
              <ChatImage v-else-if="item.msg_type == 2" :url="item.content" :isSelf="true" />
            </div>
            <div><img :src="item.avatar" class="avatar" /></div>
            <div></div>
          </div>
        </div>
      </div>
    </div>

    <div class="conversations_btn">
      <div><el-input v-model="msgInfo" placeholder="Please input" /></div>
      <div>
        <i-ep-Position v-if="msgInfo" @click="sendMsg(1, msgInfo)" />
        <el-upload
          v-else
          class="avatar-uploader"
          action="#"
          :show-file-list="false"
          :before-upload="beforeAvatarUpload"
        >
          <i-ep-CirclePlus />
        </el-upload>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { debounce } from '@/utils/debounce';
import { retrieveChatRecords, markConversationRead, uploadMessagePhoto } from '@/api/conversations';
import { watch, ref, onMounted, nextTick } from 'vue';
import headers from '@/components/header.vue';
import { useRouter } from 'vue-router';
import { useUserState } from '@/store/userState';
import { useWsStore } from '@/store/ws';
import { sendSocketMsg } from '@/utils/socket';
import { generateUUID } from '@/utils/tool';
import ChatImage from '@/components/chatImage.vue';
import { compressChatImage } from '@/utils/tool';
import type { UploadProps } from 'element-plus';
const wsStore = useWsStore();
const router = useRouter();
const userStore = useUserState();
const msgInfo = ref('');
interface ConversationsList {
  content: string;
  id: string;
  sender_id: number;
  loading: boolean;
  username?: string;
  avatar?: string;
  msg_type?: number;
}
const pageTitle = ref('');
const listRef = ref<any>(null);
watch(
  () => wsStore.msg,
  (newMsg) => {
    if (newMsg) {
      if (newMsg.type == 'friend_add' || newMsg.type == 'friend_addOk') {
      } else if (newMsg.type == 'sending_message_success') {
        const target = conversationsList.value.find((item) => item.id === newMsg.temp_id);
        if (target) {
          target.loading = false;
        }
      } else if (newMsg.type == 'message') {
        conversationsList.value.push(newMsg);
        markConversationReadFunc();
        setScrollTop();
      }
    }
  },
);
const conversationsList = ref<ConversationsList[]>([]);
const conversation_id = ref<string>('');
const conversation_Type = ref<string>('');
onMounted(() => {
  conversation_id.value = router.currentRoute.value.query.conversation_id as string;
  pageTitle.value = router.currentRoute.value.query.pageTitle as string;
  conversation_Type.value = router.currentRoute.value.query.conversation_Type as string;
  retrieveChatRecordsFun();
  markConversationReadFunc();
});

const beforeAvatarUpload: UploadProps['beforeUpload'] = async (rawFile) => {
  if (!rawFile.type.includes('image')) {
    ElMessage.error('请上传图片格式的文件');
    return false;
  }

  const formData = new FormData();
  formData.append('file', await compressChatImage(rawFile));

  const res = (await uploadMessagePhoto(formData)) as any;
  if (res.code == 200) {
    sendMsg(2, res.data);
    return false;
  } else {
    return false;
  }
};

const setScrollTop = () => {
  nextTick(() => {
    listRef.value.scrollTop = listRef.value?.scrollHeight || 0;
  });
};
const markConversationReadFunc = () => {
  markConversationRead({ conversation_id: Number(conversation_id.value) }).then((res: any) => {
    if (res.code == 200) {
    }
  });
};
const retrieveChatRecordsFun = () => {
  retrieveChatRecords({ conversation_id: Number(conversation_id.value) }).then((res: any) => {
    if (res.code == 200) {
      conversationsList.value = res.data as ConversationsList[];
      setScrollTop();
    }
  });
};
const sendMsg = debounce((msg_type: number, content: string) => {
  if (content) {
    const temp_id = generateUUID();
    conversationsList.value.push({
      content: content,
      id: temp_id,
      sender_id: userStore.userInfo.id,
      loading: true,
      avatar: userStore.userInfo.avatar,
      msg_type: msg_type,
    });
    sendSocketMsg({
      conversation_id: Number(conversation_id.value),
      sender_id: userStore.userInfo.id,
      type: 'single',
      content: content,
      msg_type: msg_type,
      temp_id: temp_id,
    });
    msgInfo.value = '';
    setScrollTop();
  }
}, 300);
</script>
<style scoped lang="scss">
.conversations-container {
  width: calc(100%);
  height: 100%;
  .conversations_info {
    width: calc(100% - 20px);
    height: calc(100% - 50px - 10px - 30px);
    padding: 0px 10px;

    .list {
      width: 100%;
      height: calc(100% - 10px);
      padding-top: 10px;
      overflow-y: auto;
      .item_me {
        display: flex;
        position: relative;
        margin-bottom: 5px;
        justify-content: flex-end;
        .b_color {
          background-color: rgb(51, 126, 204);
        }
        > div:nth-child(2) {
          width: 35px;
          height: 35px;
          border-radius: 8px;
          background-color: rgb(51, 126, 204);
          text-align: center;
          line-height: 35px;
        }
        > div:nth-child(1) {
          font-size: 14px;
          min-height: 25px;
          max-width: calc(100% - 35px - 12px - 10px - 35px - 12px);
          border-radius: 8px;
          padding: 5px;
          margin-right: 12px;
          display: flex;
          align-items: center;
          word-wrap: break-word;
          word-break: break-all;
          white-space: normal;
        }
        > div:nth-child(3) {
          width: 0;
          height: 0;
          border-top: 5px solid transparent;
          border-bottom: 5px solid transparent;
          border-left: 7px solid rgb(51, 126, 204);
          position: absolute;
          top: calc(35px / 2);
          right: 40px;
          transform: translateY(-50%);
        }
      }
      .item {
        display: flex;
        position: relative;
        margin-bottom: 5px;
        > div:first-child {
          width: 35px;
          height: 35px;
          border-radius: 8px;
          background-color: #ccc;
          text-align: center;
          line-height: 35px;
        }
        .b_color {
          background-color: #ccc;
        }
        > div:nth-child(2) {
          font-size: 14px;
          min-height: 25px;
          max-width: calc(100% - 35px - 12px - 10px - 35px - 12px);
          border-radius: 8px;
          padding: 5px;
          margin-left: 12px;
          display: flex;
          align-items: center;
          word-wrap: break-word;
          word-break: break-all;
          white-space: normal;
        }
        > div:nth-child(3) {
          width: 0;
          height: 0;
          border-top: 5px solid transparent;
          border-bottom: 5px solid transparent;
          border-right: 7px solid #ccc;
          position: absolute;
          top: calc(35px / 2);
          left: 40px;
          transform: translateY(-50%);
        }
      }
    }
  }
  .conversations_btn {
    width: calc(100% - 20px);
    padding: 0px 10px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > div:first-child {
      flex: 1;
    }
    > div:last-child {
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      margin-left: 10px;
      font-size: 25px;
      .avatar-uploader {
        display: flex;
      }
    }
  }
  .avatar {
    width: 100%;
    height: 100%;
    border-radius: 8px;
  }
}
</style>
