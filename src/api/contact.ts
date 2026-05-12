import { http } from '@/utils/axios'

export const getContact = (params:{account:string}) => {
    return http.get('/user/searchUserByAccount',params);
}
export const acceptFriendAjax = (params:{friend_id:number;}) => {
    return http.get('/user/acceptFriend',params);
}
