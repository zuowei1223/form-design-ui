<template>
  <div v-bind="$attrs" v-on="$listeners">
    <el-dropdown trigger="click" size="medium" placement="bottom-start" @command="handleCommand">
      <el-button type="text" plain :border="false" size="mini" class="dt-term-filter dt-term-item">
        {{ selected.name }}<i class="el-icon-arrow-down el-icon&#45;&#45;right" />
      </el-button>
      <el-dropdown-menu slot="dropdown" class="dt-term-menu">
        <el-dropdown-item class="dt-term-menu-item" :class="selected.id==='all' ? 'active' : 'inactive'" command="all">
          <div class="menu-slot"><i :class="selected.id==='all' ? 'el-icon-check' : ''" />全部</div>
        </el-dropdown-item>
        <el-dropdown-item
          v-for="item in conList"
          :key="item.id"
          :command="item.id"
          :class="['dt-term-menu-item', selected.id===item.id ? 'active' : 'inactive']"
        >
          <div class="menu-slot">
            <i :class="selected.id===item.id ? 'el-icon-check' : ''" />{{ item.name }}
          </div>
        </el-dropdown-item>
        <el-dropdown-item v-if="conf && layoutId && isDesign" divided class="dt-term-menu-item" command="edit">
          <div class="menu-slot"><i class="el-icon-setting" />设置</div>
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
    <EmTermConditionModal v-if="filterVisible" :visible.sync="filterVisible" :form-code="formCode" :layout-id="layoutId" :is-design="isDesign" @change="loadData" />
  </div>
</template>

<script>
import EmTermConditionModal from "@/views/components/EmTermConditionModal";
import TermConditionFilterApi from "@/api/data/TermConditionFilterApi";

const conDefault = {
  id: 'all',
  code: 'all',
  name: '全部',
  content: null,
  enabled: true
}

export default {
  name: 'EmTermFilter',
  components: {
    EmTermConditionModal
  },
  props: {
    formCode: {
      type: String,
      default: ''
    },
    layoutId: {
      type: String,
      default: null
    },
    conf: {
      type: Object,
      default: () => {
      }
    },
    isDesign: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      conList: [],
      selected: { ...conDefault },
      filterVisible: false
    }
  },
  mounted() {
    this.onPageLoad()
  },
  methods: {
    onPageLoad() {
      this.loadData()
    },
    loadData() {
      if (this.isDesign) {
        TermConditionFilterApi.queryByDesign(this.formCode, this.layoutId).then(res => {
          this.conList = res.data.rows || []
          this.conList.forEach(x => {
            if (x.content) {
              x.conData = JSON.parse(x.content)
            }
          })
        })
      } else {
        TermConditionFilterApi.queryByOwner(this.formCode, this.layoutId).then(res => {
          this.conList = res.data.rows || []
          this.conList.forEach(x => {
            if (x.content) {
              x.conData = JSON.parse(x.content)
            }
          })
        })
      }
    },
    handleCommand(command) {
      if (command === 'edit') {
        // 显示编辑对话框
        this.filterVisible = true
      } else if (command === 'all') {
        this.selected = { ...conDefault }
        this.$emit('change', command, { ...conDefault })
      } else {
        this.selected = this.conList.find(x => x.id === command)
        this.$emit('change', command, this.selected)
      }
    }
  }
}
</script>

<style lang="scss">
  .dt-term-menu {
    margin-top: 5px;
    width: 200px;

    .dt-term-menu-item {
      padding-left: 22px;

      &.active {
        color: #1890ff;
      }

      &.inactive {
        padding-left: 36px;
      }
    }
  }

  .dt-term-filter.dt-term-item {
    position: relative;
    height: 40px;
    font-size: 14px;
    padding: 0;
  }

  .my-caption-condition[x-placement^=bottom] {
    margin-top: 0;

    .popper__arrow {
      display: none;
    }
  }

  .ref-button {
    font-size: 16px;
  }
</style>
