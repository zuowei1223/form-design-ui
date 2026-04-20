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
          <span :title="entity.title" class="legaoBrand-title brand-link">{{ entity.title }}</span>
          <span class="legaoBrand-title">
            <svg-icon class-name="lc-icon" icon-class="lt-arrow-right" />
          </span>
          <span class="legaoBrand-title legaoBrand-title-clickable" :title="entity.title">{{ entity.title }}</span>
        </div>
      </div>
    </div>
    <div class="lc-top-area-center">
      <div class="engine-actionitem">
        <div class="ve-simulator-pane">
          <span class="ve-simulator-pane-item" :class="{ 'actived': isDesktopMode }" @click="changeSimulatorMode('desktop')">
            <svg-icon class-name="lc-icon" icon-class="lt-desktop" />
          </span>
          <span class="ve-simulator-pane-item" :class="{ 'actived': isMobileMode }" @click="changeSimulatorMode('mobile')">
            <svg-icon class-name="lc-icon" icon-class="lt-mobile" />
          </span>
        </div>
      </div>
    </div>
    <div class="lc-top-area-right">
      <!--<div class="engine-actionitem" v-if="entity.isReport===true" @click="reportSetting($event)">
        <div class="ve-icon-button ve-icon-button-default help-button">
          <span class="ve-icon-contents">配置报表</span>
        </div>
      </div>-->
      <div class="engine-actionitem" @click="formSetting($event)">
        <div class="ve-icon-button ve-icon-button-default help-button">
          <span class="ve-icon-contents">表单设置</span>
        </div>
      </div>
      <!--<div class="engine-actionitem" @click="pageSetting($event)">
        <div class="setting-cont">
          <div class="ve-icon-button ve-icon-button-default help-button">
            <span class="ve-icon-contents">页面设置</span>
          </div>
        </div>
      </div>-->
      <div class="engine-actionitem" @click="submitSave($event)">
        <el-button class="save-button" type="primary" size="mini" data-tip="保存 Cmd+S">保存</el-button>
      </div>
      <div v-if="isDrawer" class="engine-actionitem" @click="onClose($event)">
        <el-button class="save-button" type="default" size="mini" data-tip="保存 Cmd+ESC">退出</el-button>
      </div>
    </div>
  </div>
</template>
<script>
import { buildDesignData } from "@/components/SFormDesign/config/EntityUtils";

export default {
  props: {
    formConf: {
      type: Object,
      default: () => {}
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
    }
  },
  data() {
    return {
      simulatorMode: 'desktop',
      isChanged: false
    }
  },
  computed: {
    isDesktopMode() {
      return this.simulatorMode === 'desktop'
    },
    isMobileMode() {
      return this.simulatorMode === 'mobile'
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
    changeSimulatorMode(simulatorMode) {
      if (this.simulatorMode !== simulatorMode) {
        this.simulatorMode = simulatorMode
        // 修改样式
        this.$emit('change', { simulatorMode: simulatorMode })
      }
    },
    reportSetting() {
      this.$emit('report-set')
    },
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
      buildDesignData(this.formConf, this.drawingList);
      this.entity.formConf = JSON.stringify(this.formConf);
      this.entity.fields = JSON.stringify(this.drawingList);
      this.entity.sql = JSON.stringify(this.entity.sqlData);
      this.entity.name = this.entity.title;
      this.$request.post(`/report/def/save/design`, {}, this.entity).then(res => {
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
    },

    onClose() {
      if (this.isChanged === true) {
        this.$confirm('您还没有保存数据，确定要取消保存吗？', '退出', {
          confirmButtonText: ' 保存后退出 ',
          cancelButtonText: ' 不保存直接退出 ',
          type: 'warning'
        }).then(() => {
          this.submitSave(true);
        }, () => {
          this.$emit('close', true);
        });
      } else {
        this.$emit('close', true);
      }
    }
  }
}
</script>
