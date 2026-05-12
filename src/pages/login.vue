<template>
  <div class="login-container">
    <div>
      <div class="logo" :class="{ isLogo: avatar !== '' }">
        <img :src="avatar" alt="" v-if="avatar" />
      </div>
      <div class="optName">{{ route.meta.title }}</div>

      <el-form ref="ruleFormRef" :model="userInfo" status-icon :rules="rules" label-width="auto" class="ruleForm">
        <el-form-item label="" prop="account">
          <el-input v-model="userInfo.account" type="text" autocomplete="off" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="" prop="password">
          <el-input v-model="userInfo.password" type="password" autocomplete="off" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item class="submitBtn">
          <el-button type="primary" @click="submitForm(ruleFormRef)"> Submit </el-button>
        </el-form-item>
      </el-form>
      <div class="frameworkName">Vue3+Go</div>
      <div class="Register"><span @click="RegisterClick">快速注册</span></div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { login, checkAccountAjax } from '@/api/login';
import { onMounted, ref, reactive } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUserState } from '@/store/userState';
import type { FormInstance, FormRules } from 'element-plus';
const ruleFormRef = ref<FormInstance>();
const route = useRoute();
const avatar = ref<string>('');
const validatePass2 = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码'));
  } else {
    callback();
  }
};
const validateAccount = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入用户名'));
  } else {
    checkAccountExists((res: any) => {
      if (res.msg) {
        avatar.value = res.data.avatar ? res.data.avatar : '';
        callback();
      } else {
        avatar.value = '';
        callback(new Error('无此账号，请重新输入或者注册。'));
      }
    });
  }
};
const rules = reactive<FormRules<typeof userInfo>>({
  password: [{ required: true, validator: validatePass2, trigger: 'blur' }],
  account: [{ required: true, validator: validateAccount, trigger: 'blur' }],
});

interface UserInfo {
  account: string;
  password: string;
}

const userInfo = reactive<UserInfo>({
  account: '',
  password: '',
});
const router = useRouter();
const userStore = useUserState();
onMounted(() => {
  const account = sessionStorage.getItem('account');
  if (account) {
    userInfo.account = account;
    validateAccount('', userInfo.account, () => {});
    sessionStorage.removeItem('account');
  }
});

const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.validate().then((valid) => {
    if (valid) {
      loginClick();
    }
  });
};
const loginClick = () => {
  login(userInfo).then((res: any) => {
    console.log(res);
    if (res.token) {
      userStore.token = res.token;
      userStore.userInfo = res.data;
      router.push('/message');
    } else {
      ElMessage.error(res.msg);
    }
  });
};
const RegisterClick = () => {
  router.push('/register');
};
const checkAccountExists = (callBack: Function) => {
  checkAccountAjax(userInfo).then((res: any) => {
    if (res.msg != 'success') {
      callBack(res);
    } else {
      callBack('');
    }
  });
};
</script>
<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  > div {
    width: calc(100% - 20px);
    height: calc(100% - 50px - 30px - 50px);
    border-radius: 20px;
    margin-top: 50px;
    box-shadow: 1px 1px 50px rgba(0, 0, 0, 0.5);
    padding-top: 50px;
    position: relative;
    text-align: center;
    .isLogo {
      box-shadow: 1px 1px 50px rgba(82, 155, 46, 1) !important;
    }
    .logo {
      width: 100px;
      height: 100px;
      border-radius: 100%;
      box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.5);
      position: absolute;
      top: 0px;
      left: 50%;
      transform: translate(-50%, -50%);
      background: #fff;
      text-align: center;
      line-height: 100px;
      font-size: 50px;
      > img {
        width: 100px;
        height: 100px;
        border-radius: 100%;
      }
    }
    .frameworkName,
    .optName {
      width: 100%;
      height: 70px;
      text-align: center;
      line-height: 70px;
      font-size: 30px;
    }
    .frameworkName {
      box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.5);
      margin-top: 20px;
      width: calc(100% - 40px);
      margin-left: 20px;
      border-radius: 10px;
      height: 150px;
      line-height: 150px;
    }
    .ruleForm {
      margin-top: 20px;
      width: calc(100% - 40px);
      margin-left: 20px;
      .el-form-item {
        height: 60px;
        width: 100%;
        .el-input {
          height: 40px;
        }
      }
      .submitBtn {
        margin-top: 20px;
        .el-button {
          width: 100%;
          height: 40px;
        }
      }
    }
    .Register {
      width: 100%;
      height: 20px;
      line-height: 20px;
      font-size: 14px;
      color: #409eff;
      > span {
        cursor: pointer;
      }
      position: absolute;
      bottom: 10px;
      user-select: none;
    }
  }
}
</style>
