<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="680px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">项目菜单设置</div>
    <div class="fx-body-wrap">
      <div v-if="isLoaded" class="fx-body-inner" style="padding: 5px 10px;">
        <el-form
          v-if="menuData"
          ref="form"
          :model="menuData"
          :rules="{}"
          size="mini"
          label-width="100px"
          label-position="right"
        >
          <el-form-item label="菜单编码" prop="code" :rules="[{required: true, message: '菜单编码必填', trigger: 'blur'}]">
            <el-input v-model="menuData.code" />
          </el-form-item>
          <el-form-item label="菜单名称" prop="header" :rules="[{required: true, message: '菜单名称必填', trigger: 'blur'}]">
            <el-input v-model="menuData.header" />
          </el-form-item>
          <el-form-item label="显示状态" prop="enabled" :rules="[{required: true, message: '请选址显示状态', trigger: 'blur'}]">
            <el-switch v-model="menuData.enabled" />
          </el-form-item>
          <el-form-item label="备注" prop="comments">
            <el-input v-model="menuData.comments" type="textarea" :autosize="{ minRows: 2 }" resize="none" show-word-limit maxlength="50" />
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" @click="onSave()">保存</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { deepClone } from "@/utils";
import { createProjectMenuGroupLayout } from "@/components/SFormDesign/config/advance/ProjectHome";

export default {
  name: 'MenuGroupModal',
  components: {
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false
    },
    menu: {
      type: Object,
      default: null
    },
    formConf: {
      required: true,
      type: Object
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
      menuData: {
        code: '',
        name: '',
        header: '',
        comments: '',
        enabled: true,
        showHeader: true
      },
      loading: false,
      isLoaded: false
    }
  },
  mounted() {
    const that = this
    that.selected = []
    if (that.isEdit) {
      that.menuData = deepClone(that.menu)
    }
    that.isLoaded = true
  },
  methods: {
    onSave() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            Object.assign(this.menu, this.menuData)
          } else {
            const menuGroup = createProjectMenuGroupLayout(this.menuData, this.formConf)
            this.activeData.aside.items.push(menuGroup)
          }
          this.onClose()
        }
      })
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>

<style lang="scss" scoped>
  .vs-listitem_header {
    display: flex;
    padding: 5px 0;
    background: #e0e0e0;
  }

  .ve-input {
    border: none;
  }

  .vs-listitem-icon-actions {
    width: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
