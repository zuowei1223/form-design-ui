<template>
  <div class="demo">
    <video-player
      ref="videoPlayer"
      class="video-player vjs-custom-skin"
      :playsinline="true"
      :options="options"
    />
  </div>
</template>
<script>
import { videoPlayer } from 'vue-video-player';
// import 'vue-video-player/src/custom-theme.css';
import 'video.js/dist/video-js.css';

export default {
  components: {
    videoPlayer
  },
  props: {
    options: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {}
  }
}
</script>
<style lang="less">
</style>
