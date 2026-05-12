<template>
  <div class="chat-image-wrap" :class="{ self: isSelf }">
    <img ref="imgRef" :src="imgSrc" class="chat-img" @load="handleImgLoad" @click="openPreview" />
    <el-image-viewer
      v-if="showPreview"
      :url-list="[props.url]"
      show-progress
      :initial-index="0"
      @close="showPreview = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  url: string; // 图片地址即可，不需要宽高
  isSelf: boolean;
}>();

const imgRef = ref<HTMLImageElement | null>(null);
const imgSrc = ref(props.url);
const showPreview = ref(false);

// 微信气泡最大限制
const MAX_BUBBLE_WIDTH = 220;
const MAX_BUBBLE_HEIGHT = 300;

// 图片加载完成后自动获取真实宽高、自动缩放
const handleImgLoad = () => {
  if (!imgRef.value) return;
  const img = imgRef.value;

  // 图片原始真实宽高
  let w = img.naturalWidth;
  let h = img.naturalHeight;

  // 比例缩放
  if (w > MAX_BUBBLE_WIDTH) {
    const ratio = MAX_BUBBLE_WIDTH / w;
    w = MAX_BUBBLE_WIDTH;
    h = h * ratio;
  }
  if (h > MAX_BUBBLE_HEIGHT) {
    h = MAX_BUBBLE_HEIGHT;
  }

  // 赋值给元素宽高
  img.style.width = w + 'px';
  img.style.height = h + 'px';
};

// 打开Element Plus大图预览
const openPreview = () => {
  showPreview.value = true;
};
</script>

<style scoped>
.chat-image-wrap {
  margin: 4px 0;
}
.chat-img {
  border-radius: 10px;
  cursor: pointer;
  background: #f5f5f5;
}
.self {
  display: flex;
  justify-content: flex-end;
}
</style>
