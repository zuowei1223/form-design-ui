<template>
  <div v-if="!!activeData" class="lc-settings-tabs" v-bind="$attrs" v-on="$listeners">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <s-component-id :form-conf="formConf" :active-data="activeData" />
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">标题</div>
                <div class="lc-field-body">
                  <el-input v-model="activeData.__config__.label" size="mini" />
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">宽度</div>
                <div class="lc-field-body">
                  <el-input-number
                    v-model="activeData.width"
                    :min="0"
                    :max="activeData.widthUnit==='%' ? 100 : 4000"
                    :controls="false"
                    size="mini"
                  />
                  <el-select v-model="activeData.widthUnit" size="mini" style="width: 90px; margin-left: 2px;">
                    <el-option label="px" value="px" />
                    <el-option label="%" value="%" />
                  </el-select>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">最小高度</div>
                <div class="lc-field-body">
                  <el-input-number
                    v-model="activeData.height"
                    :min="0"
                    :max="activeData.heightUnit==='%' ? 100 : 4000"
                    :controls="false"
                    size="mini"
                  />
                  <el-select v-model="activeData.heightUnit" size="mini" style="width: 90px; margin-left: 2px;">
                    <el-option label="px" value="px" />
                    <el-option label="%" value="%" />
                  </el-select>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">对话框类型</div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.type" class="ve-choice-control ve-compact">
                    <el-radio-button label="selector" class="ve-option">选择器</el-radio-button>
                    <el-radio-button label="form" class="ve-option">表单</el-radio-button>
                    <el-radio-button label="normal" class="ve-option">通用</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示关闭按钮</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.showClose" />
                </div>
              </div>
              <div class="lc-field lc-inline-field">
                <div class="lc-field-head">显示遮罩层</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.modal" />
                </div>
              </div>
              <div v-if="false" class="lc-field lc-inline-field">
                <div class="lc-field-head">默认显示</div>
                <div class="lc-field-body">
                  <el-switch v-model="activeData.visible" />
                </div>
              </div>
              <!--<div class="lc-field lc-inline-field">
                <div class="lc-field-head">关闭方式</div>
                <div class="lc-field-body">
                  <el-checkbox-group v-model="activeData.closeable" class="ve-choice-control ve-compact">
                    <el-checkbox-button label="CLICKMODAL" class="ve-option">点击遮罩</el-checkbox-button>
                    <el-checkbox-button label="PRESSESC" class="ve-option">ESC</el-checkbox-button>
                  </el-checkbox-group>
                </div>
              </div>-->
              <div v-if="isDrawer" class="lc-field lc-inline-field">
                <div class="lc-field-head">弹出位置</div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.direction" class="ve-choice-control ve-compact">
                    <el-radio-button label="ttb" class="ve-option">顶部</el-radio-button>
                    <el-radio-button label="rtl" class="ve-option">右侧</el-radio-button>
                    <el-radio-button label="btt" class="ve-option">底部</el-radio-button>
                    <el-radio-button label="ltr" class="ve-option">左侧</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="lc-field lc-block-field">
                <div class="lc-field-head">底部按钮配置</div>
                <div class="lc-field-body">
                  <div class="lc-field lc-inline-field">
                    <div class="lc-field-head">是否显示</div>
                    <div class="lc-field-body">
                      <el-switch v-model="activeData.hasFooter" />
                    </div>
                  </div>
                  <div id="@design-Dialog-footerAlign" class="lc-field lc-inline-field">
                    <div class="lc-field-head">对齐方式</div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.footerAlign" class="ve-choice-control ve-compact">
                        <el-radio-button label="left" class="ve-option">左</el-radio-button>
                        <el-radio-button label="center" class="ve-option">中</el-radio-button>
                        <el-radio-button label="right" class="ve-option">右</el-radio-button>
                      </el-radio-group>
                    </div>
                  </div>
                  <div id="@design-Dialog-footerActions" class="lc-field lc-inline-field">
                    <div class="lc-field-head">排列方式</div>
                    <div class="lc-field-body">
                      <el-select v-model="activeData.footerActions">
                        <el-option label="确定，取消" value="confirm,cancel">确定，取消</el-option>
                        <el-option label="取消，确定" value="cancel,confirm">取消，确定</el-option>
                        <el-option label="确定" value="confirm">确定</el-option>
                        <el-option label="取消" value="cancel">取消</el-option>
                      </el-select>
                    </div>
                  </div>
                  <div id="@design-Dialog-confirmText" class="lc-field lc-inline-field">
                    <div class="lc-field-head">确认按钮</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.confirmText" size="mini" placeholder="请输入" />
                    </div>
                  </div>
                  <div id="@design-Dialog-cancelText" class="lc-field lc-inline-field">
                    <div class="lc-field-head">取消按钮</div>
                    <div class="lc-field-body">
                      <el-input v-model="activeData.cancelText" size="mini" placeholder="请输入" />
                    </div>
                  </div>
                  <div id="@design-Dialog-confirmStyle" class="lc-field lc-inline-field">
                    <div class="lc-field-head">确认风格</div>
                    <div class="lc-field-body">
                      <el-select v-model="activeData.confirmStyle" size="mini">
                        <el-option v-for="type in ButtonTypeList" :key="type" :label="type" :value="type">
                          <el-button size="mini" :type="type" class="button-type-select-item">{{ type }}</el-button>
                        </el-option>
                      </el-select>
                    </div>
                  </div>
                  <div id="@design-Dialog-confirmState" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <lc-field-label title="确认状态" tooltip="属性：confirmState" />
                    </div>
                    <div class="lc-field-body">
                      <el-radio-group v-model="activeData.confirmState" class="ve-choice-control ve-compact">
                        <el-radio-button label="NORMAL" class="ve-option">普通</el-radio-button>
                        <el-radio-button label="DISABLED" class="ve-option">禁用</el-radio-button>
                        <el-radio-button label="LOADING" class="ve-option">加载中</el-radio-button>
                      </el-radio-group>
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
import { ImageRoundList, ImageFitList } from "@/components/SFormDesign/config/basic/Image";
import { ButtonTypeList } from "@/components/SFormDesign/config/basic/Button";
// import SImageUpload from "@/components/SFormDesign/design/rightarea/ui/ImageUpload";

export default {
  name: 'SDialogProp',
  components: {
    // SImageUpload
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
      imageRoundList: ImageRoundList,
      ButtonTypeList: ButtonTypeList
    }
  },
  computed: {
    isDrawer() {
      return this.activeData && this.activeData.__config__.tagKey === 'drawer'
    }
  },
  mounted() {
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
