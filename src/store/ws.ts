import { defineStore } from 'pinia';
interface UserWs {
  msg: object | any;
}
export const useWsStore = defineStore('ws', {
  state: () :UserWs => ({
    msg: null, // 最新收到的消息
  }),
  actions: {
    // 保存最新消息
    setMsg(data: object | null) {
      this.msg = data
    },
  },
})