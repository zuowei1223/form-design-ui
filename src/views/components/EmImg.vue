<template>
  <img ref="img">
</template>
<script>
import { mapGetters } from "vuex";

export default {
  name: "AuthImg",
  props: {
    imgSrc: {
      type: String,
      required: true
    }
  },
  computed: {
    ...mapGetters([
      'token'
    ])
  },
  mounted() {
    const imgSrc = process.env.VUE_APP_BASE_API + this.imgSrc;
    Object.defineProperty(Image.prototype, "imgSrc", {
      writable: true,
      enumerable: true,
      configurable: true
    });
    const img = this.$refs.img;
    const request = new XMLHttpRequest();
    request.responseType = "blob";
    request.open("get", imgSrc, true);
    // 这里带上请求头
    request.setRequestHeader("Authorization", 'Bearer ' + this.token);
    request.onreadystatechange = (e) => {
      if (request.readyState === XMLHttpRequest.DONE && request.status === 201) {
        img.src = URL.createObjectURL(request.response);
        img.onload = () => {
          URL.revokeObjectURL(img.src);
        };
      }
    };
    request.send(null);
  }
};
</script>
