<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-image-upload :form-conf="formConf" :field-path="activeData" field="src" />
              <div id="@design-Image-width" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="宽" tooltip="属性：width" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-number-control">
                      <el-input-number v-model="activeData.width" :min="0" :max="3000" size="mini" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="widthBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-autoWidth" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="auto" tooltip="属性：autoWidth" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.autoWidth" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="autoWidthBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-height" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="高" tooltip="属性：height" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-number-control">
                      <el-input-number v-model="activeData.height" :min="0" :max="3000" size="mini" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="heightBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-autoHeight" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="auto" tooltip="属性：autoHeight" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.autoHeight" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="autoHeightBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-fit" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="摆放方式" tooltip="属性：fit" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-select-control" tabindex="1">
                      <div class="ve-select-entry">
                        <el-select v-model="activeData.objectFit" class="width-flex">
                          <el-option v-for="item in imageFilList" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                      </div>
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="objectFitBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-round" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="圆角" tooltip="属性：round" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-select-control" tabindex="1">
                      <div class="ve-select-entry">
                        <el-select v-model="activeData.round" class="width-flex">
                          <el-option v-for="item in imageRoundList" :key="item.value" :label="item.label" :value="item.value" />
                        </el-select>
                      </div>
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="roundBind" />
                  </div>
                </div>
              </div>
              <div v-if="activeData.round==='custom'" id="@design-Image-roundRadius" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="圆角大小" tooltip="属性：roundRadius" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-number-control">
                      <el-input-number v-model="activeData.roundRadius" :min="0" :max="100" size="mini" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="roundRadiusBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-title" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="title" tooltip="属性：title" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.title" class="ve-input" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="titleBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-alt" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="替代文本" tooltip="属性：alt" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control">
                      <input v-model="activeData.alt" class="ve-input" type="text">
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="altBind" />
                  </div>
                </div>
              </div>
              <div id="@design-Image-preview" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="开启图片预览" tooltip="属性：preview" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-bool-control">
                      <el-switch v-model="activeData.preview" />
                    </div>
                    <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData" name="previewBind" />
                  </div>
                </div>
              </div>
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" type="div" />
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { ImageRoundList, ImageFitList } from "@/components/SFormDesign/config/basic/Image";
import { toggleClass } from "@/utils";
import SImageUpload from "@/components/SFormDesign/design/rightarea/ui/ImageUpload";

export default {
  name: 'SImageProp',
  components: {
    SImageUpload
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      activeTab: 'prop',
      imageFilList: ImageFitList,
      imageRoundList: ImageRoundList
    }
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
