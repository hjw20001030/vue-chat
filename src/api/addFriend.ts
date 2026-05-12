import { http } from '@/utils/axios'

export const info = () => {
    return http.get('/user/info');
}

export const searchUserByAccount = (params:{account:string}) => {
    return http.get('/user/searchUserByAccount',params);
}

export const addFriendAjax = (params:{friend_id:number}) => {
    return http.get('/user/addFriend',params);
}

export const acceptFriendAjax = (params:{friend_id:number}) => {
    return http.get('/user/acceptFriend',params);
}
