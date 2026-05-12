import { http } from '@/utils/axios'

export const getUserConversationListEx = () => {
    return http.get('/user/getUserConversationListEx');
}

