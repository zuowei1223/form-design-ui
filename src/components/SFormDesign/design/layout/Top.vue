<template>
  <div class="lc-top-area engine-actionpane lc-area-visible">
    <div class="lc-top-area-left">
      <div class="engine-actionitem">
        <div class="legaoBrand">
          <a href="" target="_blank" rel="noopener noreferrer">
            <img src="../../../../assets/logo-dev.png" alt="开发平台" title="开发平台">
          </a>
          <span class="legaoBrand-title">
            <svg-icon class-name="lc-icon" icon-class="lt-arrow-right" />
          </span>
          <span :title="entity.form?.name || '表单设计'" class="legaoBrand-title brand-link">{{ entity.form?.name || '表单设计' }}</span>
          <span class="legaoBrand-title">
            <svg-icon class-name="lc-icon" icon-class="lt-arrow-right" />
          </span>
          <span class="legaoBrand-title legaoBrand-title-clickable" :title="entity.title || '表单设计'">{{ entity.title || '表单设计' }}</span>
        </div>
      </div>
    </div>
    <div class="lc-top-area-center">
      <div class="engine-actionitem">
        <div class="ve-simulator-pane">
          <span v-if="isDesktopMode" class="ve-simulator-pane-item actived">
            <svg-icon class-name="lc-icon" icon-class="lt-desktop" />
          </span>
          <span v-if="isMobileMode" class="ve-simulator-pane-item actived">
            <svg-icon class-name="lc-icon" icon-class="lt-mobile" />
          </span>
        </div>
      </div>
    </div>
    <div class="lc-top-area-right">
      <template v-if="!isWorkflow">
        <div class="engine-actionitem" @click="formSetting($event)">
          <el-button type="text" size="mini">表单设置</el-button>
        </div>
        <!--<div class="engine-actionitem" @click="pageSetting($event)">
        <div class="setting-cont">
          <div class="ve-icon-button ve-icon-button-default help-button">
            <span class="ve-icon-contents">页面设置</span>
          </div>
        </div>
      </div>-->
        <!--<div class="engine-actionitem" @click="intoPreviewCode($event)">
        <el-button class="preview-button" type="default" size="mini" data-tip="预览 Cmd+C">查看源码</el-button>
      </div>-->
        <div v-if="entity.type === 'Edit'" class="engine-actionitem" @click="submitSaveFieldLabel($event)">
          <el-button class="save-button" type="text" size="mini" data-tip="保存 Cmd+S">同步字段显示名称</el-button>
        </div>
      </template>
      <div class="engine-actionitem" @click="submitSave($event)">
        <el-button class="save-button" type="primary" size="mini" data-tip="保存 Cmd+S">保存</el-button>
      </div>
      <!--<div v-if="entity.terminal==='web'" class="engine-actionitem" @click="submitSaveAs($event)">
        <el-button class="save-button" type="primary" size="mini" data-tip="保存 Cmd+S">另存为</el-button>
      </div>-->
      <div class="engine-actionitem" @click="intoPreview($event)">
        <el-button class="preview-button" type="primary" size="mini" data-tip="预览 Cmd+P">预览</el-button>
      </div>
      <div v-if="isDrawer" class="engine-actionitem" @click="onClose($event)">
        <el-button class="save-button" type="default" size="mini" data-tip="保存 Cmd+ESC">退出</el-button>
      </div>
    </div>
    <FormLayoutAsMobile v-if="isSaveAs" :visible.sync="isSaveAs" :form-conf="formConf" :drawing-list="drawingList" :src-entity="entity" />
  </div>
</template>
<script>
import { buildDesignData } from "@/components/SFormDesign/config/EntityUtils";
import FormLayoutAsMobile from "@/views/admin/form/FormLayoutAsMobile";
import FormFieldApi from "@/api/metadata/FormFieldApi";

export default {
  components: {
    FormLayoutAsMobile
  },
  props: {
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      default: () => {
      }
    },
    isDrawer: {
      type: Boolean,
      default: false
    },
    isWorkflow: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isChanged: false,
      isSaveAs: false
    }
  },
  computed: {
    isDesktopMode() {
      return this.entity.terminal === 'web' || !this.entity.terminal
    },
    isMobileMode() {
      return this.entity.terminal === 'app'
    }
  },
  watch: {
    'formConf': {
      handler() {
        this.isChanged = true;
      },
      deep: true
    },
    'drawingList': {
      handler() {
        this.isChanged = true;
      },
      deep: true
    }
  },
  methods: {
    formSetting() {
      this.$emit('form-set')
    },
    pageSetting() {
      this.$emit('page-set')
    },
    help() {
      console.log('help')
    },
    submitSave(close) {
      if (this.isWorkflow) {
        this.$emit('save')
        return
      }
      buildDesignData(this.formConf, this.drawingList)
      this.entity.formConf = JSON.stringify(this.formConf)
      this.entity.fields = JSON.stringify(this.drawingList)
      // 修复：使用 request 而不是 this.$request
      import('@/utils/request').then(({ default: request }) => {
        request.post(`/form/null/layout/save/design`, this.entity).then(res => {
          if (res.data.success === true) {
            this.$message({
              message: '数据保存成功',
              showClose: true,
              type: 'success',
              duration: 2000
            });
            this.isChanged = false
            if (close === true) {
              this.$emit('close', true);
            }
          } else {
            this.$message({
              message: res.data.errorMessage,
              showClose: true,
              type: 'error',
              duration: 2000
            })
          }
        }, (e) => {
          console.error(e);
        });
      });
    },
    submitSaveFieldLabel() {
      const that = this
      that.$confirm('将表单设置的字段显示名称同步到字段定义', '退出', {
        confirmButtonText: ' 保存 ',
        cancelButtonText: ' 取消 ',
        type: 'warning'
      }).then(() => {
        const fields = []
        that.getFieldAndLabel(fields, that.drawingList)
        if (fields.length > 0) {
          // 修复：添加错误处理
          FormFieldApi.batchUpdateLabel(fields).then(res => {
            if (res.data.success) {
              that.$message.success('保存成功')
            } else {
              that.$message.error(res.data.errorMesasge || '保存失败')
            }
          }).catch(err => {
            console.error(err)
            that.$message.error('保存失败：' + (err.message || '网络错误'))
          })
        }
      }, () => {
        // Empty
      })
    },
    getFieldAndLabel(fields, list) {
      const that = this
      list.forEach(x => {
        const conf = x.__config__ && x.__config__
        const field = x.__field__
        // 修复：添加安全检查
        if (conf.layout === "formItemLayout" && field && field.form && field.form.id && that.entity.form && that.entity.form.id && field.form.id === that.entity.form.id && conf.label !== field.label) {
          fields.push({
            id: field.id,
            name: field.name,
            label: conf.label
          })
        }
        if (Array.isArray(conf.children) && conf.children.length > 0) {
          that.getFieldAndLabel(fields, conf.children)
        }
      })
    },
    submitSaveAs() {
      buildDesignData(this.formConf, this.drawingList)
      this.isSaveAs = true
    },
    onClose() {
      if (this.isChanged === true) {
        this.$confirm('您还没有保存数据，确定要取消保存吗？', '退出', {
          confirmButtonText: ' 保存后退出 ',
          cancelButtonText: ' 不保存直接退出 ',
          type: 'warning'
        }).then(() => {
          this.submitSave(true)
        }, () => {
          this.$emit('close', true)
        })
      } else {
        this.$emit('close', true)
      }
    }
  }
}
</script>
