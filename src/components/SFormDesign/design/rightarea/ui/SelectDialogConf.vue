<template>
  <div
    v-if="isLoad"
    id="@design-ObjectDialogConf"
    class="lc-field lc-block-field"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <div class="lc-field-head">
      <span>设置选择框（属性：chooseDialog)</span>
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示选择框</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.showDialog" size="mini" />
        </div>
      </div>
      <template v-if="activeData.showDialog">
        <!--<div class="lc-field lc-inline-field">
          <div class="lc-field-head">对话框配置</div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.useCustomDialog" size="mini">
              <el-radio-button :label="false" v-if="useCommonDialog">使用通用对话框</el-radio-button>
              <el-radio-button :label="true">使用自定义对话框</el-radio-button>
            </el-radio-group>
          </div>
        </div>-->
        <div v-if="!isDict" class="lc-field lc-inline-field">
          <div class="lc-field-head">对话框配置</div>
          <div class="lc-field-body">
            <el-button size="mini" type="primary" @click="addNewDialog">新增自定义对话框</el-button>
          </div>
        </div>
        <div v-if="activeData.showDialog" class="lc-field lc-inline-field">
          <div class="lc-field-head">关联对话框</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.chooseDialogId" size="mini" clearable>
              <el-option
                v-for="(dialog, index) in dialogList"
                :key="index"
                :label="dialog.__config__.label"
                :value="dialog.__config__.componentId"
              />
            </el-select>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { deepClone } from "@/utils";
import Dialog from "@/components/SFormDesign/config/basic/Dialog";
import { getInputForm, getInputGridSelector } from "@/components/SFormDesign/config/Utils";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  name: 'SelectDialogConf',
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
    multiple: {
      type: Boolean,
      default: false
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isLoad: false,
      isDict: false,
      useCommonDialog: false,
      dialogList: []
    }
  },
  watch: {
    "activeData.__config__.componentId": {
      handler() {
        this.onPageLoad()
      }
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      const that = this
      that.useCommonDialog = false
      that.dialogList = []
      that.$set(that.activeData, 'chooseDialogId', that.activeData.chooseDialogId || null)
      // 通用对话框
      const field = that.activeData.__field__
      const { code } = field && field.associatedForm || {}
      switch ((code || "").toLowerCase()) {
        case "user":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '用户选择',
              componentId: 'user'
            }
          })
          break
        case "role":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '角色选择',
              componentId: 'role'
            }
          })
          break
        case "organ":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '部门选择',
              componentId: 'organ'
            }
          })
          break
        case "project":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '项目选择',
              componentId: 'project'
            }
          })
          break
        case "customer":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '客户选择',
              componentId: 'customer'
            }
          })
          break
        case "supplier":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '供应商选择',
              componentId: 'supplier'
            }
          })
          break
        case "dictionarylist":
          that.useCommonDialog = true
          that.dialogList.push({
            __config__: {
              label: '字典选择',
              componentId: 'dict'
            }
          })
          that.isDict = true
          break
      }
      // 自定义对话框
      if (!that.isDict) {
        const customList = that.drawingList.filter(x => x.__config__ && x.__config__.tag === 'dialog')
        that.dialogList.push(...customList)
      }
      this.isLoad = true
    },
    addNewDialog() {
      const that = this
      const field = that.activeData.__field__
      const { id } = field && field.associatedForm || {}
      if (!id) {
        this.$message.error('输入框没有关联的表单')
        return
      }
      that.$confirm(`创建选择对话框`, '提示', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(() => {
        FormDefinitionApi.getById(id).then(res => {
          if (res.data.success) {
            const $engine = that.getRootComponent()
            const dialog = $engine.onAddElement(deepClone(Dialog))
            if (dialog) {
              dialog.__config__.label = `选择${that.activeData.__config__.label}`
              that.activeData.chooseDialogId = dialog.__config__.componentId
              // 添加选择器样式、查询条件等如何共享？
              const form = res.data.model
              const selector = getInputGridSelector()
              const input = getInputForm(form, selector)
              // 行选择器
              input.selection.selectOnClickRow = true
              // 是否允许多选
              input.selection.mode = field.multiple ? 'multiple' : 'single'
              $engine.onAddElement(input, dialog.__config__.children)
            }
          } else {
            this.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      }).catch(() => {})
    },
    getRootComponent() {
      let thatComponent = this;
      let isRootComponent = false;
      while (!isRootComponent && thatComponent) {
        if (thatComponent.isRootComponent) {
          isRootComponent = true;
        } else {
          thatComponent = thatComponent.$parent;
        }
      }
      return thatComponent;
    }
  }
}
</script>
