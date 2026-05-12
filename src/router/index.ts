import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useUserState } from '@/store/userState';
import { closeSocket } from '@/utils/socket';
const routes: Array<RouteRecordRaw> = [
  {
    path: '/test',
    name: '/test',
    meta: {
      title: '测试',
    },
    component: () => import('@/pages/test.vue'),
  },
  {
    path: '/login',
    name: '/login',
    meta: {
      title: '登录',
    },
    component: () => import('@/pages/login.vue'),
  },
  {
    path: '/register',
    name: '/register',
    meta: {
      title: '注册',
    },
    component: () => import('@/pages/register.vue'),
  },
  {
    path: '/addFriend',
    name: '/addFriend',
    meta: {
      title: '添加朋友',
    },
    component: () => import('@/pages/main/addFriend.vue'),
  },
  {
    path: '/addGroup',
    name: '/addGroup',
    meta: {
      title: '添加群聊',
    },
    component: () => import('@/pages/main/addGroup.vue'),
  }
  ,
  {
    path: '/conversations',
    name: '/conversations',
    meta: {
      title: '会话',
    },
    component: () => import('@/pages/main/conversations.vue'),
  },
  {
    path: '/',
    name: '/',
    meta: {
      title: '主页',
    },
    children: [
      {
        path: '/message',
        name: '/message',
        meta: {
          title: '消息',
        },
        component: () => import('@/pages/main/message.vue'),
      },
      {
        path: '/contact',
        name: '/contact',
        meta: {
          title: '联系人',
        },
        component: () => import('@/pages/main/contact.vue'),
      },{
        path: '/find',
        name: '/find',
        meta: {
          title: '发现',
        },
        component: () => import('@/pages/main/find.vue'),
      },{
        path: '/mine',
        name: '/mine',
        meta: {
          title: '我的',
        },
        component: () => import('@/pages/main/mine.vue'),
      }
    ],
    component: () => import('@/pages/main/main.vue'),
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach((to, from, next) => {
  const userStore = useUserState();
  if (to.path == '/register' && from.path == '/login') {
    next();
  } else if (to.path !== '/login' && !userStore.token) {
    ElMessage({ message: '登录过期，请重新登录', type: 'warning', duration: 1000 });
    closeSocket();
    next('/login');
  } else {
    next();
  }
});
export default router;
