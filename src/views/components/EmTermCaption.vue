<template>
  <div v-bind="$attrs" :class="['dt-caption', 'clearfix']" v-on="$listeners">
    <h2 class="dt-title line">{{ title }}</h2>
    <EmTermFilter
      v-if="conf && formConf && formConf.isForm"
      :form-code="formCode"
      :layout-id="layout && layout.id"
      :conf="conf"
      :is-design="isDesign"
      @change="handleTermFilter"
    />
    <div :class="['dt-op-box', isDesign ? 'none-event' : '']">
      <div v-if="config ? config.showButtons===true : true" class="dt-btn-groups">
        <template v-for="(item, index) in config.buttonItems">
          <el-button
            v-if="!item.hidden && config.showButtonSize > index && checkBtnAuthority(item)"
            :key="index"
            :type="item.buttonStyle || ''"
            class="pms-button-primary"
            size="mini"
            :loading="toolbarLoading"
            @click.stop="handleClick(item.code)"
          >{{ item.name }}
          </el-button>
        </template>
        <el-dropdown v-if="config.buttonItems.length > config.showButtonSize" trigger="click" size="medium" @command="handleClick">
          <el-button size="mini" type="default" style="margin-left: 5px;"><i class="el-icon-more" /></el-button>
          <el-dropdown-menu slot="dropdown">
            <template v-for="(item, index) in config.buttonItems">
              <el-dropdown-item
                v-if="!item.hidden && config.showButtonSize <= index && checkBtnAuthority(item)"
                :key="index"
                :command="item.code"
                :divided="item.divided === true"
              >{{ item.name }}
              </el-dropdown-item>
            </template>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>
<script>
import ToolbarConf from "@/utils/ToolbarConf";
import FormAplApi from "@/api/metadata/FormAplApi";
import EMScript from "@/components/ui/comp/js/EMScript";
import EmTermFilter from "@/views/components/EmTermFilter";

export default {
  name: 'EmTermCaption',
  components: {
    EmTermFilter
  },
  mixins: [EMScript],
  props: {
    formCode: {
      type: String,
      default: ''
    },
    layout: {
      type: Object,
      default: null
    },
    title: {
      type: String,
      default: ''
    },
    formConf: {
      type: Object,
      default: () => {}
    },
    conf: {
      type: Object,
      default: () => {}
    },
    authorities: {
      type: Array,
      default: () => []
    },
    isDesign: {
      type: Boolean,
      default: false
    },
    isFinalForm: Boolean
  },
  data() {
    return {
      searchField: null,
      searchText: '',
      commandName: null,
      actionButton: null,
      eventName: 'click',

      lockItems: []
    }
  },
  computed: {
    config() {
      return this.conf || ToolbarConf;
    },
    toolbarLoading() {
      return this.lockItems.find(button => button.loading === true) > -1
    }
  },
  mounted() {
    this.onInitToolbar()
  },
  methods: {
    onInitToolbar() {
      // console.log(this.formConf.isReport)
      const that = this
      const buttonItems = that.config.buttonItems || []
      buttonItems.forEach(button => {
        if (button.hasLoading === true) {
          button.loading = false
          that.lockItems.push(button)
        }
      })
    },
    checkBtnAuthority(buttonItem) {
      let hasAuth = false;
      if (this.authorities && this.authorities[0] && this.authorities[0].children) {
        this.authorities[0].children.forEach(item => {
          if (buttonItem.code === item.buttonCode) {
            hasAuth = item.authorized;
          }
        })
      } else {
        // 若无 authorities 默认有权限
        hasAuth = true;
      }
      return hasAuth;
    },
    handleTermFilter(command, data) {
      this.$emit('term-filter', command, data);
    },
    handleClick(command) {
      const vm = this
      vm.eventName = 'click'
      vm.commandName = command
      const btn = vm.config.buttonItems.find(e => e.code === command)
      vm.actionButton = btn
      const codeId = btn && btn.events && btn.events.execute && btn.events.execute.id || undefined
      if (codeId) {
        FormAplApi.getById(codeId).then(res => {
          if (res.data.success) {
            const code = res.data.model.aplCode || undefined;
            if (code) {
              vm.executeScript(code)
            } else {
              vm.$message.error('你没有正确定义按钮执行代码')
            }
          } else {
            vm.$error(res.data.errorCode, res.data.errorMessage)
          }
        })
      } else {
        vm.nextEvent()
      }
    },
    nextEvent() {
      this.$emit(this.eventName, this.commandName, this.actionButton);
    }
  }
}
</script>
<style lang="less">
  .my-tb-frame {
    .dt-caption {
      .none-event {
        pointer-events: none;
      }

      height: 42px;
      background-color: #fff;
      position: relative;
      // z-index: 600;
      display: flex;

      .dt-title {
        padding: 5px 16px 5px 5px;
        margin: 0 8px 0 0;
        font-size: 16px;
        line-height: 30px;
        position: relative;
        color: #181c25;

        &.line:after {
          content: '';
          display: block;
          width: 1px;
          height: 16px;
          background-color: #dee1e6;
          position: absolute;
          right: 0;
          top: 13px;
        }
      }
    }

    .dt-op-box {
      flex: 1;
      // margin-top: 5px;
      margin-right: 10px;
      text-align: right;
      align-items: center;
      justify-content: flex-end;
      margin-left: 10px;
      .dt-btn-groups {
        font-size: 13px;

        .el-button + .el-button {
          margin-left: 5px;
        }
      }

      .dt-control-groups {
        .icon-button {
          font-size: 18px;
          padding: 5px;
        }
      }
    }

    .my-tb-info {
      height: 44px;
      line-height: 44px;
      padding: 0 20px;
      background-color: #F0F2F5;
      color: #999;
    }

  }
</style>
