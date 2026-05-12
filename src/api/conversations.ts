import { http } from '@/utils/axios'

export const getOrCreateChat = (params:{friend_id:number}) => {
    return http.get('/user/getOrCreateChat',params);
}
export const retrieveChatRecords = (params:{conversation_id:number}) => {
    return http.get('/user/retrieveChatRecords',params);
}
export const markConversationRead = (params:{conversation_id:number}) => {
    return http.get('/user/markConversationRead',params);
}
export const uploadMessagePhoto = (params:{file:any}) => {
    return http.post('/user/uploadMessagePhoto',params);
}