import { http } from '@/utils/axios'

export const getAllUnreadCount = () => {
    return http.get('/user/getAllUnreadCount');
}

