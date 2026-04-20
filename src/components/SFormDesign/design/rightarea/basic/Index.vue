<template>
  <div v-if="isBasicTag" style="height: 100%;" v-bind="$attrs" v-on="$listeners">
    <s-text v-if="isText" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-image v-if="isImage" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-icon v-if="isIcon" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-button v-if="isButton" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-linkage v-if="isLinkage" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-video v-if="isVideo" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-dialog v-if="isDialog" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <s-qrcode v-if="isQrcode" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
  </div>
</template>
<script>
import SText from "./Text";
import SImage from "./Image";
import SIcon from "./Icon";
import SButton from "./Button";
import SLinkage from "./Linkage";
import SVideo from "./Video";
import SDialog from "./Dialog";
import SQrcode from "./QrCode";

import { isTag, isBasicTag } from "@/components/SFormDesign/config/Tags";

export default {
  components: {
    SText,
    SImage,
    SIcon,
    SButton,
    SLinkage,
    SVideo,
    SDialog,
    SQrcode
  },
  props: {
    activeData: {
      type: Object,
      default: null
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    type: {
      type: String,
      default: 'form-item'
    },
    entity: {
      type: Object,
      default: null
    }
  },
  computed: {
    isBasicTag() {
      return isBasicTag(this.activeData.__config__.tagKey);
    },
    isText() {
      return isTag(this.activeData, 'text');
    },
    isImage() {
      return isTag(this.activeData, 'image');
    },
    isIcon() {
      return isTag(this.activeData, 'icons');
    },
    isButton() {
      return isTag(this.activeData, 'button');
    },
    isLinkage() {
      return isTag(this.activeData, 'link', 'link-block');
    },
    isVideo() {
      return isTag(this.activeData, 'video');
    },
    isDialog() {
      return isTag(this.activeData, 'dialog', 'drawer');
    },
    isQrcode() {
      return isTag(this.activeData, 'qrcode');
    }
  },
  mounted() {
  }
}
</script>
