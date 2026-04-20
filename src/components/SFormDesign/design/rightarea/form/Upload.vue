<template>
  <div v-if="!!activeData" class="lc-settings-tabs" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <s-model-name :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示类型</div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.renderTo" class="ve-choice-control ve-compact" @change="handleRenderTo">
                    <el-radio-button label="FormItem" class="ve-option">表单内</el-radio-button>
                    <!--<el-radio-button label="Table" class="ve-option">详细表格</el-radio-button>-->
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示上传按钮</div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.file.enabled" :disabled="activeData.renderTo==='FormItem'" />
                  </div>
                </div>
              </div>
              <template>
                <div class="lc-field lc-accordion-field">
                  <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                    <lc-field-label title="设置" :underline="true" />
                    <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                  </div>
                  <div class="lc-field-body">
                    <s-label-show :form-conf="formConf" :active-data="activeData" />
                    <s-field-label :form-conf="formConf" :active-data="activeData" />
                    <s-field-span :form-conf="formConf" :active-data="activeData" />
                    <s-label-position v-if="activeData.__config__.showLabel===true" :form-conf="formConf" :active-data="activeData" />
                    <s-field-size :form-conf="formConf" :active-data="activeData" />
                    <s-field-behavior :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :entity="entity" />
                  </div>
                </div>
                <div class="lc-field lc-accordion-field">
                  <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                    <lc-field-label title="表单校验" :underline="true" />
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
              </template>
              <div v-if="activeData.file.enabled===true" class="lc-field lc-accordion-field">
                <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
                  <div class="lc-field-head">上传详情设置</div>
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
                </div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">多选</div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.__field__.multiple" />
                      </div>
                    </div>
                  </div>
                  <div id="@design-AttachmentField-autoUpload" class="lc-field lc-inline-field">
                    <div class="lc-field-head">自动上传</div>
                    <div class="lc-field-body">
                      <el-switch v-model="activeData.file.autoUpload" />
                    </div>
                  </div>
                  <div id="@design-AttachmentField-uploadType" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="上传类型" tooltip="属性：uploadType" :underline="false" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.uploadType" class="ve-choice-control ve-compact">
                        <el-radio-button label="default" class="ve-option">默认</el-radio-button>
                        <el-radio-button v-if="activeData.type==='upload-image'" label="picture-card" class="ve-option">卡片</el-radio-button>
                        <!--<el-radio-button label="drag" class="ve-option">拖拽</el-radio-button>-->
                      </el-radio-group>
                    </div>
                  </div>
                  <div v-if="activeData.type==='upload-image'" id="@design-AttachmentField-uploadSource" class="lc-field lc-inline-field">
                    <div class="lc-field-head">图片来源</div>
                    <div class="lc-field-body">
                      <el-checkbox-group v-model="activeData.uploadSource" class="ve-choice-control ve-compact">
                        <el-checkbox-button label="album" class="ve-option">相册</el-checkbox-button>
                        <el-checkbox-button label="camera" class="ve-option">相机</el-checkbox-button>
                      </el-checkbox-group>
                    </div>
                  </div>
                  <div id="@design-AttachmentField-uploadWatermark" class="lc-field lc-inline-field">
                    <div class="lc-field-head">添加水印</div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <el-switch v-model="activeData.uploadWatermark" />
                      </div>
                    </div>
                  </div>
                  <div v-if="activeData.uploadWatermark === true" id="@design-AttachmentField-watermarkContent" class="lc-field lc-inline-field">
                    <div class="lc-field-head">水印内容</div>
                    <div class="lc-field-body">
                      <el-select v-model="activeData.watermarkContent" multiple>
                        <el-option label="日期" value="date" />
                        <el-option label="上传人" value="user" />
                        <el-option label="拍照地址" value="address" />
                      </el-select>
                    </div>
                  </div>
                  <div id="@design-AttachmentField-buttonText" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="按钮内容" tooltip="属性：buttonText" :underline="false" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control">
                        <input v-model="activeData.buttonText" class="ve-input" placeholder="请输入" type="text">
                      </div>
                    </div>
                  </div>
                  <div v-if="activeData.file.multiple===true" id="@design-AttachmentField-maxFiles" class="lc-field lc-inline-field">
                    <div class="lc-field-head">最多可上传<br>文件个数</div>
                    <div class="lc-field-body">
                      <el-input v-model.number="activeData.__field__.size" :readonly="false" type="number" size="mini" placeholder="请输入" />
                    </div>
                  </div>
                  <div id="@design-AttachmentField-timeout" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="上传超时" tooltip="属性：timeout" :underline="false" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-number-control">
                        <el-input v-model.number="activeData.file.timeout" size="mini">
                          <span slot="append">ms</span>
                        </el-input>
                      </div>
                    </div>
                  </div>
                  <div id="@design-AttachmentField-fileName" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="File name" tooltip="属性：fileName" :underline="false" />
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control">
                        <input v-model="activeData.file.name" class="ve-input" type="text" :readonly="true">
                      </div>
                    </div>
                  </div>
                  <!--<div class="lc-field lc-inline-field" id="@design-AttachmentField-headers">
                    <div class="lc-field-head">
                      <lc-field-label title="头部信息" tooltip="属性：headers" :underline="false"/>
                    </div>
                    <div class="lc-field-body">
                      <el-input size="mini" v-model="activeData.file.headers" :readonly="true"></el-input>
                    </div>
                  </div>-->
                  <!--<div class="lc-field lc-inline-field" id="@design-AttachmentField-beforeUpload">
                    <div class="lc-field-head">
                      <lc-field-label title="上传前处理" tooltip="属性：beforeUpload" :underline="false"/>
                    </div>
                    <div class="lc-field-body">
                      <div class="vs-action">
                        <button type="button" class="vs-action-button">绑定动作</button>
                      </div>
                    </div>
                  </div>
                  <div class="lc-field lc-inline-field" id="@design-AttachmentField-afterUpload">
                    <div class="lc-field-head">
                      <lc-field-label title="数据处理" tooltip="属性：afterUpload" :underline="false"/>
                    </div>
                    <div class="lc-field-body">
                      <div class="vs-action">
                        <button type="button" class="vs-action-button">绑定动作</button>
                      </div>
                    </div>
                  </div>-->
                  <!--<div class="lc-field lc-block-field" id="@design-AttachmentField-withCredentials">
                    <div class="lc-field-head">
                      <lc-field-label title="是否允许请求携带 cookie" tooltip="属性：withCredentials" :underline="false"/>
                    </div>
                    <div class="lc-field-body">
                      <div class="lc-setter-mixed">
                        <div class="ve-bool-control">
                          <el-switch v-model="activeData.file.withCredentials"></el-switch>
                        </div>
                        <set-action :form-conf="formConf" :active-data="activeData" :value-path="activeData.file" name="withCredentialsBind"/>
                      </div>
                    </div>
                  </div>
                  -->
                  <div id="@design-AttachmentField-accept" class="lc-field lc-block-field">
                    <div class="lc-field-head">上传文件类型(多个以英文逗号 , 分隔)</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.file.accept" size="mini" placeholder="如 .pdf" type="text" />
                    </div>
                  </div>
                </div>
              </div>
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
  name: 'SUpload',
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
      activeTab: 'prop',
      validationTypeList: [],
      scanTypeList: []
    }
  },
  mounted() {
    if (!Array.isArray(this.activeData.uploadSource)) {
      this.$set(this.activeData, 'uploadSource', ['album', 'camera'])
    }
    if (!Array.isArray(this.activeData.watermarkContent)) {
      this.$set(this.activeData, 'watermarkContent', ['date'])
    }
  },
  methods: {
    handleRenderTo() {
      if (this.activeData.renderTo === 'FormItem') {
        this.activeData.file.enabled = true
      }
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
