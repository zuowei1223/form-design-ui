<template>
  <div class="s-qrcode">
    <div ref="qrCodeRef" />
    <div v-if="isShowBtn" class="s-qrcode-btns">
      <a href="javascript:;" style="margin-bottom: 10px;" @click="drawQrCode">刷新</a>
      <a :href="imgSrc" download="qrcode.png">下载</a>
    </div>
  </div>
</template>
<script>
import QRCode from 'qrcode-generator';
export default {
  props: {
    value: {
      type: String,
      default: ''
    },
    size: {
      type: Number,
      default: 2
    },
    margin: {
      type: Number,
      default: 0
    },
    isShowBtn: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      imgSrc: ''
    }
  },
  watch: {
    value(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.drawQrCode()
      }
    },
    size(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.drawQrCode()
      }
    },
  },
  mounted() {
    this.drawQrCode()
  },
  methods: {
    drawQrCode() {
      // ***确保数据已经UTF-8编码 解决中文乱码***
      const utf8Encoded = unescape(encodeURIComponent(this.value))
      const qr = QRCode(0, 'L');
      qr.addData(utf8Encoded);
      qr.make();
      const qrCode = qr.createImgTag(this.size, this.margin);
      // 定义正则表达式
      const regex = /<img[^>]*src="([^"]*)"[^>]*>/i;

      // 执行匹配
      const match = qrCode.match(regex);
      if (match) {
        // 提取 src 属性的值
        const src = match[1];
        this.imgSrc = src;
      }
      this.$refs.qrCodeRef.innerHTML = qrCode;
    }
  }

}
</script>
<style scoped lang="less">
.s-qrcode {
  width: 100%;
  height: 100%;
  display: flex;
  .s-qrcode-btns {
    margin-left: 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}
</style>
