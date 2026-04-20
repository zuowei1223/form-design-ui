<template>
  <div v-if="!!activeData" v-bind="$attrs" class="lc-settings-tabs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-model-name :form-conf="formConf" :active-data="activeData" />
              <s-field-label :form-conf="formConf" :active-data="activeData" />
              <s-label-show :form-conf="formConf" :active-data="activeData" />
              <s-label-position v-if="activeData.__config__.showLabel===true" :form-conf="formConf" :active-data="activeData" />
              <s-placeholder :form-conf="formConf" :active-data="activeData" />
              <!--<s-field-tips :form-conf="formConf" :active-data="activeData"></s-field-tips>-->
              <s-field-span :form-conf="formConf" :active-data="activeData" />
              <s-field-size :form-conf="formConf" :active-data="activeData" />
              <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
              <!--<s-label-tips :form-conf="formConf" :active-data="activeData"></s-label-tips>-->
              <div id="@design-EditorField-value" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="默认值" tooltip="属性：value" :underline="true" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-text-control">
                    <textarea v-model="activeData.__config__.defaultValue" class="ve-input" placeholder="请输入默认值" rows="3" />
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field lc-field-is-collapsed">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="上传图片配置" tooltip="属性：" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div id="@design-EditorField-inputName" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="上传名称" tooltip="属性：inputName" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control">
                        <input v-model="activeData.uploadImage.inputName" class="ve-input" type="text">
                      </div>
                    </div>
                  </div>
                  <div id="@design-EditorField-actionUrl" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="上传接口" tooltip="属性：actionUrl" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control">
                        <input v-model="activeData.uploadImage.actionUrl" class="ve-input" type="text" placeholder="http://">
                      </div>
                    </div>
                  </div>
                  <div id="@design-EditorField-onRichUploadSuccess" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="处理返回数据" tooltip="属性：onRichUploadSuccess" />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="处理返回数据"
                        action-title="编辑代码"
                        name="onRichUploadSuccess"
                        :events="activeData.uploadImage.events"
                      />
                    </div>
                  </div>
                  <div id="@design-EditorField-onRichUploadError" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="错误回调" tooltip="属性：onRichUploadError" />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="错误回调"
                        action-title="编辑代码"
                        name="onRichUploadError"
                        :events="activeData.uploadImage.events"
                      />
                    </div>
                  </div>
                  <div id="@design-EditorField-onRichProgressCallback" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="上传进度回调" tooltip="属性：onRichProgressCallback" />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="上传进度回调"
                        action-title="编辑代码"
                        name="onRichProgressCallback"
                        :events="activeData.uploadImage.events"
                      />
                    </div>
                  </div>
                  <div id="@design-EditorField-getRichUploadHeaders" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <lc-field-label title="图片上传请求头配置" tooltip="属性：getRichUploadHeaders" />
                    </div>
                    <div class="lc-field-body">
                      <s-action-button
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :active-data="null"
                        :form="entity.form"
                        title="图片上传请求头配置"
                        action-title="编辑代码"
                        name="getRichUploadHeaders"
                        :events="activeData.uploadImage.events"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <lc-field-label title="表单校验" tooltip="属性：validation" :underline="true" />
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="vs-validation">
                      <s-validate-required :form-conf="formConf" :active-data="activeData" field="required" title="必填" />
                      <s-validate-func :form-conf="formConf" :active-data="activeData" field="custom" title="自定义函数" />
                    </div>
                  </div>
                </div>
              </div>
              <s-component-events :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" field="events" />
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
import { toggleClass } from "@/utils";

export default {
  name: 'SRichtextProp',
  components: {},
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
      isLoaded: false,
      activeTab: 'prop',
      validationTypeList: [],
      scanTypeList: []
    }
  },
  mounted() {
    this.isLoaded = true
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
