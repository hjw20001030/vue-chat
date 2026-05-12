//格式化时间
export function formatDate(date: Date | string, fmt?: string) {
  if (!fmt) {
    fmt = 'yyyy-MM-dd hh:mm:ss';
  }
  if (typeof date === 'string') {
    date = new Date(date.replace(/-/g, '/'));
  }
  const o = {
    'M+': date.getMonth() + 1, //月份
    'd+': date.getDate(), //日
    'h+': date.getHours(), //小时
    'm+': date.getMinutes(), //分
    's+': date.getSeconds(), //秒
    'q+': Math.floor((date.getMonth() + 3) / 3), //季度
    S: date.getMilliseconds(), //毫秒
  };
  if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (date.getFullYear() + '').substr(4 - RegExp.$1.length));
  for (const k in o) {
    if (new RegExp('(' + k + ')').test(fmt)) {
      fmt = fmt.replace(
        RegExp.$1,
        RegExp.$1.length == 1 ? (o as any)[k] : ('00' + (o as any)[k]).substr(('' + (o as any)[k]).length),
      );
    }
  }
  return fmt;
}
// 将十六进制颜色转换为 rgba 格式
export function hexToRgba(hex: string, alpha: number) {
  // 去掉 "#" 符号，如果有的话
  hex = hex.replace('#', '');

  // 获取 RGB 值
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // 返回 rgba 格式的颜色值
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function displaySex(sex: string) {
  if (sex == '-' || !sex) return '-';
  return sex == 'M' || sex == '男' ? '男' : '女';
}
//患者年龄显示脱敏
export function displayAge(age: string) {
  if (!age) return '-';
  const newage = age.toString();
  if (newage.indexOf('岁') != -1) {
    const val = newage.slice(0, newage.indexOf('岁'));
    if (val.length === 1) {
      return '<10岁';
    } else if (val.length > 1) {
      let str = val.substr(0, 1);
      for (let i = 0; i < val.length - 1; i++) {
        str += '*';
      }
      return str + '岁';
    }
  } else {
    if (newage.length === 1 && newage != '-') {
      return '<10';
    } else if (newage.length > 1) {
      let str = newage.substr(0, 1);
      for (let i = 0; i < newage.length - 1; i++) {
        str += '*';
      }
      return str;
    } else {
      return newage;
    }
  }
}

export function fillDisplay(d: number | string): string | number {
  if (d !== undefined && d !== '' && d !== null) {
    return d;
  } else {
    return '-';
  }
}
export function fillBedDisplay(d: string) {
  if (d !== undefined && d !== '' && d !== null) {
    if (d[d.length - 1] !== '床') {
      d += '床';
    }
    return d;
  } else {
    return '-';
  }
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function compressImage(
  file: File,
  maxW: number,
  maxH: number,
  quality: number
): Promise<File> {
  return new Promise((resolve) => {
    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {
      let width = img.width
      let height = img.height

      // 等比例缩放
      if (width > maxW) {
        height = (maxW / width) * height
        width = maxW
      }
      if (height > maxH) {
        width = (maxH / height) * width
        height = maxH
      }

      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')

      if (!ctx) return resolve(file)
      ctx.drawImage(img, 0, 0, width, height)

      // 压缩输出
      canvas.toBlob(
        (blob) => {
          if (!blob) return resolve(file)
          const compressedFile = new File([blob], file.name, {
            type: file.type,
          })
          resolve(compressedFile)
        },
        file.type,
        quality
      )
    }
  })
}

/**
 * 压缩头像
 */
export function compressAvatar(file: File): Promise<File> {
  return compressImage(file, 500, 500, 0.7)
}

/**
 * 压缩聊天图片
 */
export function compressChatImage(file: File): Promise<File> {
  return compressImage(file, 1280, 1280, 0.8)
}

export function formatChatTime(timestamp: number | Date): string {
  const date = typeof timestamp === 'number' ? new Date(timestamp) : timestamp;
  const now = new Date();

  // 清零 时:分:秒:毫秒，只保留日期
  const getDayTime = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

  const nowDay = getDayTime(now);
  const targetDay = getDayTime(date);

  // 相差天数
  const diffDay = Math.floor((nowDay.getTime() - targetDay.getTime()) / (1000 * 60 * 60 * 24));

  // 今天
  if (diffDay === 0) {
    const h = date.getHours().toString().padStart(2, '0');
    const m = date.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  // 昨天
  if (diffDay === 1) {
    return '昨天';
  }

  // 7天内 星期几
  if (diffDay < 7) {
    const weekArr = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return weekArr[date.getDay()]?.toString() || '';
  }

  // 同一年
  if (date.getFullYear() === now.getFullYear()) {
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${month}-${day}`;
  }

  // 跨年 完整年月日
  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
}
