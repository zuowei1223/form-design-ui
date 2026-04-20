<template>
  <div class="lc-field lc-accordion-field" v-bind="$attrs" v-on="$listeners">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      {{ title }}（{{ type }}）
      <div style="right: 16px; top: 6px; transform: none; position: absolute;">
        <el-button type="text" size="mini" @click="addMenuGroup">添加菜单分组</el-button>
      </div>
    </div>
    <div class="lc-field-body">
      <div class="vs-list">
        <ul class="vs-list-title" style="padding-left: 21px; padding-right: 45px;">
          <li class="vs-title-li" style="width: 50%;">名称</li>
          <li class="vs-title-li" style="width: 50%;">编码</li>
        </ul>
        <draggable class="ve-sortable vs-list-box" group="SGridColumnsGroup" :animation="340" :list="activeData.aside.items">
          <div v-for="menu in activeData.aside.items" :key="menu.id" class="ve-sortable-card">
            <div slot="reference" class="vs-listitem">
              <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
              </div>
              <div class="vs-listitem-body" style="margin-right: 45px;">
                <ul class="vs-list-title">
                  <li class="vs-text-control" style="width: 50%;">
                    <div class="engine-field-body">
                      <div class="ve-text-control">
                        <input v-model="menu.header" class="ve-input" placeholder="请输入" type="text">
                      </div>
                    </div>
                    <div class="engine-field-foot" />
                  </li>
                  <li class="vs-text-control" style="width: 50%;">
                    <div class="engine-field-body">
                      <div class="ve-text-control">
                        <input v-model="menu.code" class="ve-input" type="text">
                      </div>
                    </div>
                    <div class="engine-field-foot" />
                  </li>
                </ul>
              </div>
              <div class="vs-listitem-actions">
                <div class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑" @click="editMenuGroup(menu)">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                </div>
                <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="removeMenu($event, menu)">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                </div>
              </div>
            </div>
          </div>
        </draggable>
        <div style="padding: 10px;">
          <el-button type="primary" style="width: 100%;" @click="doSaveProjectMenu">同步项目菜单资源</el-button>
        </div>
      </div>
    </div>
    <MobileMenuGroupModal
      v-if="menuModalVisible"
      :visible.sync="menuModalVisible"
      :is-edit="isEdit"
      :menu="currentMenuGroup"
      :form-conf="formConf"
      :active-data="activeData"
      :entity="entity"
    />
  </div>
</template>

<script>
import draggable from 'vuedraggable'
import { toggleClass } from '@/utils'
import MobileMenuGroupModal from './MobileMenuGroupModal'
import PermissionApi from "@/api/system/PermissionApi";
import { Loading } from "element-ui";

export default {
  name: 'SMobileProjectMenu',
  components: {
    draggable,
    MobileMenuGroupModal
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
    },
    title: {
      type: String,
      default: '项目菜单配置'
    }
  },
  data() {
    return {
      type: 'web',
      isEdit: false,
      currentMenuGroup: null,
      menuModalVisible: false
    }
  },
  mounted() {
    this.type = this.entity.terminal
  },
  methods: {
    addMenuGroup() {
      this.isEdit = false
      this.menuModalVisible = true
      this.currentMenuGroup = null
    },
    editMenuGroup(menu) {
      this.isEdit = true
      this.menuModalVisible = true
      this.currentMenuGroup = menu
    },
    removeMenu($event, menu) {
      $event.stopPropagation();
      const aside = this.activeData.aside
      const index = aside.items.findIndex(item => item.componentId === menu.componentId)
      if (index > -1) {
        aside.items.splice(index, 1)
      }
    },
    doSaveProjectMenu() {
      // 同步菜单
      const menuObject = this.activeData.aside
      // 检查数据合法性
      const codeMap = {}
      const nameMap = {}
      const menuMap = {}
      const menuGroupList = []
      for (const item of menuObject.items) {
        if (!item.code || !item.header) {
          this.showError('分组编号，分组名称必填')
          return
        }
        if (item.code.length !== 2) {
          this.showError('分组编号必须为2位字母或者数字')
          return
        }
        if (item.header.length < 2 || item.header > 16) {
          this.showError('分组编号必须为2~16位字符')
          return
        }
        if (codeMap[item.code]) {
          this.showError('分组编号重复')
          return
        }
        if (nameMap[item.header]) {
          this.showError('分组名称重复')
          return
        }
        const { code, header, perm_id } = item
        codeMap[code] = item
        nameMap[header] = item
        const menuGroup = {
          code,
          name: header,
          perm_id,
          items: []
        }
        menuGroupList.push(menuGroup)
        for (const menuItem of item.__config__.children) {
          const { code, title, icon, type, formType, isMobileReport, perm_id } = menuItem
          const mItem = {
            code,
            name: title,
            icon,
            type,
            formType,
            isMobileReport,
            perm_id
          }
          if (menuMap[code] === true) {
            this.$message.error(`表单重复，分组=${menuGroup.code}，表单=${mItem.code}:${mItem.name}`)
            return
          }
          menuMap[code] = true
          menuGroup.items.push(mItem)
        }
      }
      // 同步数据
      const loading = Loading.service({
        lock: true,
        text: '保存中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      PermissionApi.saveOrUpdateProjectMenuMobile(menuGroupList).then(res => {
        if (res.data.success === true) {
          // refresh id
          const perms = res.data.rows || []
          menuObject.items.forEach(group => {
            const perm = perms.find(p => p.code.endsWith("_" + group.code))
            group.perm_id = perm.id
            group.__config__.children.forEach(menuItem => {
              const menu = perms.find(p => p.code.endsWith("_" + menuItem.code))
              menuItem.perm_id = menu.id
            })
          })
          this.$message.success('保存成功')
        } else {
          this.$error(res.data.errorCode, res.data.errorMessage)
        }
        loading.close()
      }).catch(() => {
        loading.close()
      })
    },
    showError(message) {
      this.$message.error(message)
    },
    disableClick($event) {
      $event.stopPropagation();
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
