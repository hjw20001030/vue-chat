<template>
  <div class="find-container"></div>
</template>
<script lang="ts" setup>
import { info, logout } from '@/api/login';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserState } from '@/store/userState';
const router = useRouter();
const userStore = useUserState();
</script>
<style scoped lang="scss">
.find-container {
  width: 100%;
  height: 100%;
}
</style>
