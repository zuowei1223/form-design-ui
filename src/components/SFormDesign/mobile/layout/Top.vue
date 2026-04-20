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
          <!--<span class="ve-simulator-pane-item" :class="{ 'actived': isDesktopMode }" @click="changeSimulatorMode('desktop')">
            <svg-icon class-name="lc-icon" icon-class="lt-desktop" />
          </span>-->
          <span class="ve-simulator-pane-item" :class="{ 'actived': isMobileMode }" @click="changeSimulatorMode('mobile')">
            <svg-icon class-name="lc-icon" icon-class="lt-mobile" />
          </span>
        </div>
      </div>
    </div>
    <div class="lc-top-area-right">
      <div class="engine-actionitem" @click="formSetting($event)">
        <div class="ve-icon-button ve-icon-button-default help-button">
          <span class="ve-icon-contents">表单设置</span>
        </div>
      </div>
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
      const vm = this
      buildDesignData(vm.formConf, vm.drawingList);
      vm.entity.formConf = JSON.stringify(vm.formConf);
      vm.entity.fields = JSON.stringify(vm.drawingList);
      vm.entity.forms = []
      vm.getFormComponents(vm.drawingList, vm.entity.forms)
      vm.$request.post(`/mobile/layout/save/design`, {}, vm.entity).then(res => {
        if (res.data.success === true) {
          vm.$message({
            message: '数据保存成功',
            showClose: true,
            type: 'success',
            duration: 2000
          })
          vm.isChanged = false
          if (close === true) {
            vm.$emit('close', true)
          }
        } else {
          vm.$message({
            message: res.data.errorMessage,
            showClose: true,
            type: 'error',
            duration: 2000
          })
        }
      }, (e) => {
        console.error(e)
      })
    },
    onClose() {
      const vm = this
      if (vm.isChanged === true) {
        vm.$confirm('您还没有保存数据，确定要取消保存吗？', '退出', {
          confirmButtonText: ' 保存后退出 ',
          cancelButtonText: ' 不保存直接退出 ',
          type: 'warning'
        }).then(() => {
          vm.submitSave(true)
        }, () => {
          vm.$emit('close', true)
        })
      } else {
        vm.$emit('close', true)
      }
    },
    getFormComponents(drawingList, list) {
      drawingList.forEach(item => {
        const conf = item.__config__
        const form = item.__associate_form__
        if (!item.isMobileReport && form && form.id) {
          const { id, code, name } = form
          list.push({
            id,
            code,
            name,
            icon: item.icon || 'default'
          })
        }
        if (Array.isArray(conf.children)) {
          this.getFormComponents(conf.children, list)
        }
      })
      return list
    }
  }
}
</script>
