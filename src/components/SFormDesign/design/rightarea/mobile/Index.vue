<template>
  <div v-if="isMobileTag" style="height: 100%;">
    <!-- 轮播图 -->
    <s-mobile-banner v-if="isBanner" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 菜单组 -->
    <s-mobile-menu v-if="isMenu" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 菜单组（公用） -->
    <s-mobile-menu-comm v-if="isMenuComm" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 菜单项 -->
    <s-mobile-menu-item v-if="isMenuItem" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 菜单项 -->
    <s-mobile-addons v-if="isAddons" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
  </div>
</template>
<script>
import SMobileBanner from "./MobileBanner"
import SMobileMenu from "./MobileMenu"
import SMobileMenuComm from "./MobileMenuComm"
import SMobileMenuItem from "./MobileMenuItem"
import SMobileAddons from "./MobileAddons"

import { isMobileTag } from "@/components/SFormDesign/config/mobile";

export default {
  name: "SMobileLayout",
  components: {
    SMobileBanner,
    SMobileMenu,
    SMobileMenuComm,
    SMobileMenuItem,
    SMobileAddons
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
  data() {
    return {}
  },
  computed: {
    isMobileTag() {
      return isMobileTag(this.activeData.__config__.tagKey)
    },
    isBanner() {
      return this.activeData.__config__.tagKey === 'mobile-banner'
    },
    isMenu() {
      return this.activeData.__config__.tagKey === 'mobile-menu'
    },
    isMenuComm() {
      return this.activeData.__config__.tagKey === 'mobile-menu-comm'
    },
    isMenuItem() {
      return this.activeData.__config__.tagKey === 'mobile-menu-item'
    },
    isAddons() {
      return this.activeData.__config__.tagKey === 'mobile-menu-addons'
    }
  }
}
</script>
