<template>
  <el-dialog
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="780px"
    custom-class="fx-dialog"
    v-bind="$attrs"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">新增父子表关联关系</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 5px 10px;">
        <el-form
          ref="editForm"
          :model="model"
          :rules="rules"
          size="mini"
          label-width="120px"
          label-position="top"
        >
          <el-form-item label="主表" prop="parent" :required="true">
            <el-input v-model="model.parent.name" :disabled="true" />
          </el-form-item>
          <el-form-item label="主表字段" prop="pField" :required="true">
            <el-select v-model="model.pField" value-key="id" :disabled="isEdit" filterable style="width: 100%;" @change="changeParentField">
              <el-option v-for="item in pFieldList" :key="item.id" :label="getFieldLabel(item)" :value="item">{{ getFieldLabel(item) }}</el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="子表" prop="form" :required="true">
            <el-select v-model="model.form" value-key="id" :disabled="isEdit" filterable style="width: 610px" @change="changeAssociateForm">
              <el-option v-for="item in formList" :key="item.id" :label="getFormLabel(item)" :value="item">{{ getFormLabel(item) }}</el-option>
            </el-select>
            <el-button style="position: absolute; right: 0;" @click="showFormSub">添加子表</el-button>
          </el-form-item>
          <el-form-item label="子表字段" prop="field" :required="true">
            <el-select v-model="model.field" value-key="id" :disabled="isEdit" style="width: 100%;">
              <el-option v-for="item in fieldList" :key="item.id" :label="getFieldLabel(item)" :value="item">{{ getFieldLabel(item) }}</el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="备注" prop="comment" :required="false">
            <el-input v-model="model.comment" type="textarea" rows="3" />
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" @click="onConfirm()">保存</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
    <FormAddSub v-if="addVisible" :visible.sync="addVisible" :parent-id="form.id" @add="onAddFormSub" />
  </el-dialog>
</template>
<script>
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import FormAddSub from "@/views/admin/form/FormAddSub";

const initData = {
  parent: null,
  pField: null,
  form: null,
  field: null,
  comment: null
}

export default {
  name: "ReferenceEdit",
  components: {
    FormAddSub
  },
  props: {
    form: {
      required: true,
      type: Object
    },
    dataId: {
      type: String,
      default: null
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      pFieldList: [],
      formList: [],
      fieldList: [],
      disabled: false,
      model: null,
      rules: {},
      isLoaded: false,
      loading: false,

      addVisible: false
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      vm.isLoaded = false
      // 查找字段
      FormFieldApi.listFieldByCode(vm.form.id).then(res => {
        const list = res.data.rows || []
        vm.pFieldList = list.filter(e => e.type === 'ID' || e.associatedForm && e.associatedForm.name)
        vm.pFieldList.sort((o1, o2) => {
          if (o1.type === 'ID') {
            return -1
          }
          if (o2.type === 'ID') {
            return 1
          }
          return o1.orderNo - o2.orderNo
        })
        if (vm.isEdit) {
          vm.$request.get(`/form/associate/${vm.dataId}`).then(res => {
            vm.model = res.data.model
            // 查找子表字段
            if (vm.model.pField && vm.model.pField.associatedForm) {
              FormDefinitionApi.getExportForm(vm.model.pField.associatedForm.id).then(res => {
                vm.formList = res.data.rows || []
              })
            } else {
              FormDefinitionApi.getExportForm(vm.form.id).then(res => {
                vm.formList = res.data.rows || []
              })
            }
            vm.isLoaded = true
          })
        } else {
          FormDefinitionApi.getExportForm(vm.form.id).then(res => {
            vm.formList = res.data.rows || []
          })
          vm.model = Object.assign({}, initData, {
            parent: vm.form
          })
          vm.isLoaded = true
        }
      })
    },
    getFormLabel(item) {
      return `${item.name}(${item.code})`;
    },
    getFieldLabel(item) {
      return `${item.label}(${item.name})`;
    },
    showFormSub() {
      this.addVisible = true
    },
    onAddFormSub() {
      // 重新加载
      this.onLoad()
    },
    changeParentField() {
      // 查找
      const vm = this
      vm.model.form = null
      vm.model.field = null
      if (vm.model.pField.type === 'ID') {
        FormDefinitionApi.getExportForm(vm.model.parent.id).then(res => {
          vm.formList = res.data.rows || []
        })
      } else {
        FormDefinitionApi.getExportForm(vm.model.pField.associatedForm.id).then(res => {
          vm.formList = res.data.rows || []
        })
      }
    },
    changeAssociateForm() {
      const vm = this
      vm.fieldList = []
      if (vm.model.pField) {
        const associateFormId = vm.model.pField.type === 'ID' ? vm.model.parent.id : vm.model.pField.associatedForm.id
        vm.$request.post(`/form/null/field/getAssociateList/${vm.model.form.id}/${associateFormId}`).then(res => {
          vm.fieldList = res.data.rows || []
        })
      }
    },
    onConfirm() {
      // 销售合同->关联项目 对应 项目基本信息表
      this.$refs.editForm.validate((valid) => {
        if (valid) {
          this.$request.post(`/form/associate`, {}, this.model).then(res => {
            if (res.data.success === true) {
              this.$message.success('提交成功')
              this.$emit('change', true)
              this.onClose()
            } else {
              this.$error(res.data.errorCode, res.data.errorMessage)
            }
          })
        }
      })
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
