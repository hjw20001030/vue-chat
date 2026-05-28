<template>
  <div class="addGroup-container">
    <headers>
      <template #left>
        <i-ep-ArrowLeftBold @click="router.back()" />
      </template>
    </headers>
    <div class="addGroup_info">
      <div>
        <div><el-input v-model="groupName" placeholder="Please input Group Name" /></div>
        <div><el-button type="primary" @click="addGroup">添加群聊</el-button></div>
      </div>
      <div class="list">
        <el-checkbox-group v-model="checkedFiendList">
          <el-checkbox v-for="item in fiendList" :key="item.id" :value="item.friend_id">
            <div class="item">
              <div><img :src="item.avatar" class="avatar" /></div>
              <div>
                <div>{{ item.username }}</div>
                <div>{{ item.account }}</div>
              </div>
              <div></div>
            </div>
          </el-checkbox>
        </el-checkbox-group>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { searchUserByAccount, addFriendAjax } from '@/api/addFriend';
import { getOrCreateGroupChat } from '@/api/addGroup';
import { watch, ref, onMounted } from 'vue';
import headers from '@/components/header.vue';
import { useRouter } from 'vue-router';
import { useUserState } from '@/store/userState';
import { useWsStore } from '@/store/ws';
const wsStore = useWsStore();
const router = useRouter();
const userStore = useUserState();
const groupName = ref('');
const checkedFiendList = ref<number[]>([]);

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
      }
    }
  },
);
onMounted(() => {
  searchUserByAccount({ account: '' }).then((res: any) => {
    if (res.code == 200) {
      fiendList.value = res.data as UserInfo[];
    }
  });
});
const fiendList = ref<UserInfo[]>([]);
const addGroup = () => {
  let new_groupName = groupName.value;
  if (new_groupName == '') {
    for (let item of checkedFiendList.value) {
      item = Number(item);
      for (let index = 0; index < fiendList.value.length; index++) {
        const element = fiendList.value[index] as UserInfo;
        if (element.friend_id == item) {
          new_groupName += element.username + ',';
          break;
        }
      }
    }
  }
  getOrCreateGroupChat({
    group_ids: checkedFiendList.value.map((item) => Number(item)),
    group_name: new_groupName,
  }).then((res: any) => {
    if (res.code == 200) {
      router.push({
        name: '/conversations',
        query: {
          conversation_id: res.data.conversation_id,
          pageTitle: res.data.conversation_name,
          conversation_Type: 2,
        },
      });
    }
  });
};
</script>
<style scoped lang="scss">
.addGroup-container {
  width: calc(100%);
  height: 100%;
  .addGroup_info {
    width: calc(100% - 20px);
    height: calc(100% - 50px - 20px);
    padding: 0px 10px;
    padding-top: 10px;
    > div:first-child {
      display: flex;
      height: 30px;
      justify-content: space-between;
      align-items: center;
      > div:nth-child(1) {
        flex: 1;
      }
      > div:nth-child(2) {
        width: 70px;
        padding-left: 10px;
        text-align: right;
        .el-button {
          width: 100%;
        }
      }
    }

    .list {
      width: 100%;
      height: calc(100% - 30px - 10px);
      padding-top: 10px;
      .el-checkbox-group {
        width: 100%;
        height: 100%;

        .el-checkbox {
          width: 100%;
          height: 60px;

          border-bottom: 1px solid #ddd;
          :deep(.el-checkbox__label) {
            width: 100%;
            height: 100%;
          }
        }
      }
      .item {
        height: 100%;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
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
