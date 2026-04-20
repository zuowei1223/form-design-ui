<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="580px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">分享链接</div>
    <div class="fx-body-wrap">
      <div class="fx-body-inner" style="padding: 5px 10px;">
        <div class="qrcode">
          <img :src="entity.qrcode" class="qrcode-img" alt="二维码">
        </div>
        <p class="dialog-instruction">提示：请将二维码或链接发送给您要分享的人</p>
        <p class="dialog-link"> {{ entity.url }}</p>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { mapGetters } from "vuex";
import ShareApi from "@/api/system/ShareApi";

export default {
  name: 'EMShareModal',
  props: {
    type: {
      type: String,
      required: true
    },
    formCode: {
      type: String,
      required: true
    },
    dataId: {
      type: String,
      default: '',
      required: false
    }
  },
  data() {
    return {
      entity: {
        url: '',
        qrcode: null
      }
    }
  },
  computed: {
    ...mapGetters([
      'user'
    ])
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      ShareApi.create({
        shareType: that.type,
        shareFormCode: that.formCode,
        shareDataId: that.dataId
      }).then(res => {
        that.entity.qrcode = "data:image/gif;base64," + res.data.model.qrcode;
        that.entity.url = res.data.model.qrtext;
      });
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss" scoped>
.qrcode {
  height: 200px;

  .qrcode-img {
    width: 200px;
    height: 200px;
    position: absolute;
    top: 20px;
    right: 0;
    bottom: 0;
    left: 0;
    margin: 0 auto;
  }
}

.dialog-instruction {
  margin-top: 20px;
}

.dialog-link {
  color: #007bff;
  text-decoration: none;
}
</style>
