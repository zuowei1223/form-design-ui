<template>
  <div style="width: 100%;">
    <div id="@design-Placeholder" class="lc-field lc-inline-field">
      <div class="lc-field-head">
        <lc-field-label title="占位提示" tooltip="属性：placeholder" :underline="false" />
      </div>
      <div class="lc-field-body">
        <el-input v-model="activeData.placeholder" size="mini" placeholder="请输入" type="text" maxlength="100" show-word-limit />
      </div>
    </div>
    <div id="@design-description" class="lc-field lc-inline-field">
      <div class="lc-field-head">
        <lc-field-label title="说明信息" tooltip="属性：showDescription" :underline="false" />
      </div>
      <div class="lc-field-body">
        <el-input v-model="activeData.description" size="mini" placeholder="请输入" type="textarea" autosize maxlength="255" show-word-limit />
      </div>
    </div>
    <div id="@design-description-theme" class="lc-field lc-inline-field">
      <div class="lc-field-head">
        <lc-field-label title="显示风格" tooltip="属性：descriptionTheme" :underline="false" />
      </div>
      <div class="lc-field-body">
        <el-select v-model="activeData.descriptionTheme" size="mini" placeholder="请输入" type="textarea" autosize maxlength="255" show-word-limit>
          <el-option v-for="theme in AlertThemes" :key="theme" :value="theme" :label="theme">
            <span :class="theme">示例数据</span>
          </el-option>
        </el-select>
      </div>
    </div>
  </div>
</template>
<script>
import handleClipboard from "@/utils/clipboard";
import { AlertThemes } from "@/components/SFormDesign/config/BasicStyle";

export default {
  name: 'SPlaceholder',
  components: {
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      AlertThemes
    }
  },
  computed: {},
  methods: {
    copyClipboard(event) {
      const componentId = this.activeData && this.activeData.__config__.componentId || '';
      handleClipboard(componentId, event);
    }
  }
}
</script>
