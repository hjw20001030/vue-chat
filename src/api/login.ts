import { http } from '@/utils/axios'

export const login = (params:{account:string,password:string}) => {
    return http.post('/oauth2/login',params);
}

export const Register = (params:{username:string,password:string,account:string,avatar:string}) => {
    return http.post('/oauth2/register',params);
}

export const logout = () => {
    return http.get('/user/logout');
}
export const checkAccountAjax = (params:{account:string}) => {
    return http.post('/oauth2/checkAccount',params);
}

export const uploadAvatar = (fromData:any) => {
    return http.post('/upload/avatar',fromData);
}