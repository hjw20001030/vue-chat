// utils/socket.ts
type MessageCallback = (data: any) => void

import { useUserState } from '@/store/userState';
import { useWsStore } from '@/store/ws';
let socket: WebSocket | null = null
let heartTimer: number | null = null
let reconnectTimer: number | null = null
let messageCallbacks: MessageCallback[] = []
// 配置
const config = {
  url: '', // 你的Go后端地址
  heartInterval: 30000, // 心跳30秒
  reconnectDelay: 5000, // 重连5秒
}

// 初始化 WebSocket
export function initSocket() {
  if (socket?.readyState === WebSocket.OPEN) return
  const userStore = useUserState();
  
  // 使用 window.location.host 自动获取当前域名和端口，确保在不同环境下都能正确连接到代理服务器
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  config.url = `${protocol}//${window.location.host}/ws?userId=${userStore.userInfo.id}`;
  
  console.log('🔌 正在连接 WebSocket:', config.url)
  socket = new WebSocket(config.url)

  // 连接成功
  socket.onopen = () => {
    console.log('✅ WebSocket 连接成功')
    startHeartBeat()
    if (reconnectTimer) clearTimeout(reconnectTimer)
  }

  const wsStore = useWsStore();

  // 接收消息
  socket.onmessage = (event: MessageEvent) => {
    try {
      const data = JSON.parse(event.data)
      if (data.type === 'heart') {
        return
      }else if(data.type === "error"){
        console.error(data.content);
        return
      }
      wsStore.setMsg(data);
      messageCallbacks.forEach(cb => cb(data))
    } catch (err) {
      messageCallbacks.forEach(cb => cb(event.data))
    }
  }

  // 关闭
  socket.onclose = () => {
    console.log('❌ WebSocket 断开')
    stopHeartBeat()
    reconnect()
  }

  // 错误
  socket.onerror = (err) => {
    console.error('⚠️ WebSocket 错误', err)
  }
}

// 心跳
function startHeartBeat() {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: 'heart' }))
  }
  heartTimer = setTimeout(() => {
    startHeartBeat();
  }, config.heartInterval)
}

function stopHeartBeat() {
  if (heartTimer) clearTimeout(heartTimer)
  heartTimer = null
}

// 重连
function reconnect() {
  if (reconnectTimer) return
  reconnectTimer = window.setTimeout(() => {
    initSocket()
    reconnectTimer = null
  }, config.reconnectDelay)
}

// 发送消息
export function sendSocketMsg(data: any) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    console.warn('WebSocket 未连接')
    return
  }
  const msg = typeof data === 'string' ? data : JSON.stringify(data)
  socket.send(msg)
}

// 监听消息
export function onSocketMessage(callback: MessageCallback) {
  messageCallbacks = [callback];
}

// 关闭连接
export function closeSocket() {
  stopHeartBeat()
  if (reconnectTimer) clearTimeout(reconnectTimer)
  socket?.close()
  socket = null
  messageCallbacks.length = 0
}