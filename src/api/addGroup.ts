import { http } from '@/utils/axios'

export const getOrCreateGroupChat = (params:{group_ids:number[],group_name:string}) => {
    return http.post('/user/getOrCreateGroupChat',params);
}
