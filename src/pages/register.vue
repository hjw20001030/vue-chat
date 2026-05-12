<template>
  <div class="login-container">
    <div>
      <div class="logo">
        <el-upload class="avatar-uploader" action="#" :show-file-list="false" :before-upload="beforeAvatarUpload">
          <img v-if="userInfo.avatar" :src="userInfo.avatar" class="avatar" />
          <i-ep-Plus v-else />
        </el-upload>
      </div>
      <div class="optName">{{ route.meta.title }}</div>

      <el-form
        ref="ruleFormRef"
        label-position="top"
        :model="userInfo"
        status-icon
        :rules="rules"
        label-width="auto"
        class="ruleForm"
      >
        <el-form-item label="账号" prop="account">
          <el-input v-model="userInfo.account" type="text" autocomplete="off" />
        </el-form-item>
        <el-form-item label="昵称" prop="username">
          <el-input v-model="userInfo.username" type="text" autocomplete="off" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="userInfo.password" type="password" autocomplete="off" />
        </el-form-item>
        <el-form-item label="确认密码" prop="password2">
          <el-input v-model="userInfo.password2" type="password" autocomplete="off" />
        </el-form-item>
        <el-form-item class="submitBtn">
          <el-button type="primary" @click="submitForm(ruleFormRef)"> Submit </el-button>
        </el-form-item>
      </el-form>
      <div class="Register"><span @click="goBack">返回登录</span></div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { Register, checkAccountAjax, uploadAvatar } from '@/api/login';
import { ref, reactive } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import type { FormInstance, FormRules } from 'element-plus';
import type { UploadProps } from 'element-plus';
import { compressAvatar } from '@/utils/tool';
const ruleFormRef = ref<FormInstance>();
const route = useRoute();

const validatePass = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码'));
  } else {
    callback();
  }
};

const validatePass2 = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'));
  } else if (value !== userInfo.password) {
    callback(new Error('两次输入密码不一致'));
  } else {
    callback();
  }
};

const beforeAvatarUpload: UploadProps['beforeUpload'] = async (rawFile) => {
  if (!rawFile.type.includes('image')) {
    ElMessage.error('请上传图片格式的文件');
    return false;
  }

  const formData = new FormData();
  formData.append('file', await compressAvatar(rawFile));

  const res = (await uploadAvatar(formData)) as any;
  if (res.code == 200) {
    userInfo.avatar = res.data;
    return false;
  } else {
    return false;
  }
};

const validateAccount = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入账号'));
  } else {
    checkAccountExists((msg: string) => {
      if (msg) {
        callback(new Error(msg));
      } else {
        callback();
      }
    });
  }
};
const goBack = () => {
  router.push('/login');
};
const rules = reactive<FormRules<typeof userInfo>>({
  account: [
    { required: true, validator: validateAccount, trigger: 'blur' },
    { min: 6, max: 12, message: '账号长度 6-20 位', trigger: 'blur' },
    { pattern: /^[A-Za-z0-9]+$/, message: '账号只能包含字母和数字', trigger: 'blur' },
  ],
  password: [
    { required: true, validator: validatePass, trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度 6-20 位', trigger: 'blur' },
    { pattern: /^(?=.*[A-Za-z])(?=.*\d)/, message: '必须包含字母+数字', trigger: 'blur' },
  ],
  username: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 3, max: 20, message: '昵称长度在 3 到 6 个字符', trigger: 'blur' },
    { pattern: /^[\u4e00-\u9fa5a-zA-Z]+$/, message: '昵称只能输入中文、英文字母', trigger: 'blur' },
  ],
  password2: [{ required: true, validator: validatePass2, trigger: 'blur' }],
});

interface UserInfo {
  username: string;
  password: string;
  account: string;
  password2: string;
  avatar: string;
}

const userInfo = reactive<UserInfo>({
  username: '',
  password: '',
  account: '',
  password2: '',
  avatar: '',
});
const router = useRouter();
const submitForm = (formEl: FormInstance | undefined) => {
  if (!userInfo.avatar) {
    ElMessage.error('请上传头像');
    return;
  }
  if (!formEl) return;
  formEl.validate().then((valid) => {
    if (valid) {
      RegisterClick();
    }
  });
};

const RegisterClick = () => {
  Register(userInfo).then((res: any) => {
    if (res.msg == 'success') {
      sessionStorage.setItem('account', userInfo.account);
      ElMessage({ message: '注册成功,请登录。', type: 'success', duration: 1000 });
      goBack();
    }
  });
};

const checkAccountExists = (callBack: Function) => {
  checkAccountAjax(userInfo).then((res: any) => {
    if (res.msg != 'success') {
      callBack(res.msg);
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
    box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.5);
    padding-top: 50px;
    position: relative;
    text-align: center;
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
      .avatar-uploader {
        .avatar {
          width: 100px;
          height: 100px;
          border-radius: 100%;
        }
      }
    }
    .optName {
      width: 100%;
      height: 70px;
      text-align: center;
      line-height: 70px;
      font-size: 30px;
    }
    .ruleForm {
      margin-top: 0px;
      width: calc(100% - 40px);
      margin-left: 20px;
      .el-form-item {
        // height: 60px;
        width: 100%;
        .el-input {
          height: 40px;
        }
      }
      .el-form-item__label-wrap {
        align-items: center;
      }
      .submitBtn {
        margin-top: 40px;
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
      bottom: 20px;
      user-select: none;
    }
  }
}
</style>
