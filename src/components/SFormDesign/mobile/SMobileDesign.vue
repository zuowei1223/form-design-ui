<template>
  <div v-if="isLoaded" id="engine" class="lc-workbench engine-main">
    <s-top
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      :is-drawer="isPopover"
      @form-set="activeForm()"
      @page-set="activePage()"
      @change="changeFormConfig"
      @close="onClose"
    />
    <div class="lc-workbench-body">
      <s-left
        v-if="entity"
        :form-conf="formConf"
        :entity="entity"
        :drawing-list="drawingList"
        :product-list="productList"
        @end="onEnd"
        @clone="onClone"
        @add="onAddElement"
      />
      <div class="lc-workbench-center">
        <div class="lc-main-area engine-workspacepane">
          <div class="lc-designer lowcode-plugin-designer">
            <div class="lc-project">
              <div class="lc-simulator-shell">
                <div class="lc-simulator">
                  <div
                    :id="'@design-item-' + formConf.componentId"
                    class="lc-simulator-canvas"
                    :class="{'lc-simulator-device-mobile': isMobileMode, 'lc-simulator-device-default': !isMobileMode, 'active': isActiveForm || isActivePage}"
                    @click="activeForm"
                  >
                    <div class="lc-simulator-canvas-viewport">
                      <s-bem-tools
                        ref="bemTools"
                        :form-conf="formConf"
                        :active-data="activeData"
                        :active-list="activeDrawingList"
                        :active-id="activeId"
                        @copyItem="drawingItemCopy"
                        @deleteItem="drawingItemDelete"
                        @hideItem="drawingItemHide"
                        @saveComponent="saveComponent"
                      />
                      <div id="@design-lc-simulator-content" class="lc-simulator-content">
                        <el-scrollbar id="simulatorContentScroll" ref="contentScroll" class="center-scrollbar" style="height: calc(100% - 48px); overflow-x: hidden;">
                          <div class="vc-document" :style="documentStyle" style="overflow: hidden; height: auto;">
                            <el-form
                              ref="sDesignForm"
                              component="form"
                              class="mt-form deep-form vc-form-container form-empty"
                              :size="formConf.size"
                              :label-position="formConf.labelPosition"
                              :disabled="formConf.disabled"
                              :label-width="formConf.labelWidth + 'px'"
                              :style="formStyle"
                            >
                              <template v-if="activeMenu === 'home'">
                                <draggable
                                  class="drawing-board vc-page"
                                  :list="drawingList"
                                  :animation="340"
                                  :group="{ name: 'SComponentsGroup', pull: 'move', put: true }"
                                  draggable=".draggable-item"
                                  @update="onUpdateItem"
                                >
                                  <div v-if="homeList.length === 0" class="lc-container-placeholder page">拖拽组件或模板到这里</div>
                                  <template v-for="(item, index) in drawingList">
                                    <draggable-item
                                      v-if="item && item.dock==='home'"
                                      :key="item.componentId"
                                      :drawing-list="drawingList"
                                      :current-item="item"
                                      :index="index"
                                      :active-id="activeId"
                                      :entity="entity"
                                      :form-conf="formConf"
                                      :list="drawingList"
                                      class="draggable-item"
                                      @renderItem="renderItem"
                                      @activeItem="activeFormItem"
                                    />
                                  </template>
                                </draggable>
                              </template>
                              <template v-else-if="activeMenu === 'apps'">
                                <draggable
                                  class="drawing-board vc-page"
                                  :list="drawingList"
                                  :animation="340"
                                  :group="{ name: 'SComponentsGroup', pull: 'move', put: true }"
                                  draggable=".draggable-item"
                                  @update="onUpdateItem"
                                >
                                  <div v-if="appList.length === 0" class="lc-container-placeholder page">拖拽组件或模板到这里</div>
                                  <template v-for="(item, index) in drawingList">
                                    <draggable-item
                                      v-if="item && item.dock==='apps'"
                                      :key="item.componentId"
                                      :drawing-list="drawingList"
                                      :current-item="item"
                                      :index="index"
                                      :active-id="activeId"
                                      :entity="entity"
                                      :form-conf="formConf"
                                      :list="drawingList"
                                      class="draggable-item"
                                      @renderItem="renderItem"
                                      @activeItem="activeFormItem"
                                    />
                                  </template>
                                </draggable>
                              </template>
                              <div class="vc-rootfooter" :draggable="false" />
                            </el-form>
                          </div>
                        </el-scrollbar>
                        <s-mobile-nav :value.sync="activeMenu" :form-conf="formConf" :entity="entity" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <s-right :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :type="activeItemType" :entity="entity" />
    </div>
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import STop from './layout/Top'
import SLeft from './layout/Left'
import SRight from '../design/layout/Right'
import SMobileNav from './ui/MobileNav'
import { getDocumentStyle, getFormStyle } from "@/components/SFormDesign/config/form/form";
import { Creator as LayoutCreator } from "@/components/SFormDesign/config/layout/index";
import { deepClone } from "@/components/SFormDesign/packages/utils";
import { saveComponent, findParentElement } from "@/components/SFormDesign/config/Utils";
import { mobileLayoutConf as globalConf, defaultMobileForm } from "@/components/SFormDesign/config/mobile/MobileLayout";
import DraggableItem from "@/components/SFormDesign/design/content/DraggableItem";
import SBemTools from '@/components/SFormDesign/design/content/BemTools';

let tempActiveData;

export default {
  components: {
    draggable,
    DraggableItem,
    SBemTools,
    STop,
    SLeft,
    SRight,
    SMobileNav
  },
  props: {
    layoutId: {
      type: String,
      default: null
    },
    isDrawer: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: false,
      dataId: null,
      formId: null,
      entity: null,
      drawingList: [],
      drawingData: {},
      activeId: 0,
      activeData: null,
      activeDrawingList: [],
      activeItemType: '',
      drawerVisible: false,
      formData: {},
      formConf: null,
      productList: [],
      activeMenu: 'home',
      isRootComponent: true
    }
  },
  computed: {
    isPopover() {
      return this.isDrawer === true;
    },
    isDesktopMode() {
      return this.formConf && this.formConf.simulatorMode === 'desktop';
    },
    isMobileMode() {
      return this.formConf && this.formConf.simulatorMode === 'mobile';
    },
    isActiveForm() {
      return this.formConf && this.activeItemType === 'form';
    },
    isActivePage() {
      return this.formConf && this.activeItemType === 'page';
    },
    formStyle() {
      return getFormStyle(this.formConf);
    },
    documentStyle() {
      return getDocumentStyle(this.formConf.contentStyleProp);
    },
    componentList() {
      return this.getComponentList(this.drawingList);
    },
    homeList() {
      return this.drawingList.filter(e => e.dock === 'home')
    },
    appList() {
      return this.drawingList.filter(e => e.dock === 'apps')
    }
  },
  mounted() {
    const layoutId = this.layoutId || this.$route.params.layoutId;
    this.dataId = layoutId;
    this.getEntity(layoutId);
  },
  beforeDestroy() {
    this.entity = null
    this.formConf = null
    this.dataId = null
    this.drawingList = []
  },
  methods: {
    getEntity(layoutId) {
      const that = this
      that.isLoaded = false
      that.$request.post(`/mobile/layout/loadDesignById/${layoutId}`).then(res => {
        if (res.data.success === true) {
          const entity = res.data.model
          entity.isMobileLayout = true
          entity.form = defaultMobileForm
          that.formData = {}
          try {
            const loadConfig = JSON.parse(entity.formConf)
            that.formConf = Object.assign({}, globalConf, loadConfig, {
              id: entity.id,
              name: entity.code,
              title: entity.name,
              simulatorMode: 'mobile'
            })
            that.drawingList = JSON.parse(entity.fields) || []
          } catch (err) {
            that.disabled = true
            console.error('未找到表单对象')
            return false
          }
          that.formConf.title = '移动端布局'
          that.formConf.formId || (that.formConf.formId = 100)
          that.formConf.componentId = `form-${that.formConf.formId}`
          that.entity = entity
          that.scrollTimer = null
          that.isLoaded = true
          that.$nextTick(() => {
            document.getElementById("simulatorContentScroll").addEventListener("scroll", that.handleContentScroll, true)
            that.activeForm()
          })
        } else {
          that.disabled = true
          that.$error(res.data.errorCode, res.data.errorMessage)
          return false
        }
      })
    },
    handleContentScroll() {
      clearTimeout(this.scrollTimer);
      this.scrollTimer = setTimeout(() => {
        this.$refs.bemTools.renderItem();
      }, 100);
    },
    changeFormConfig(conf) {
      Object.assign(this.formConf, conf);
      if (this.formConf.simulatorMode === 'mobile') {
        this.formConf.labelPosition = "top";
      }
    },
    onClone(origin) {
      // add to drawingList
      if (origin && origin.__config__) {
        const clone = deepClone(origin)
        const config = clone.__config__
        clone.dock = this.activeMenu
        config.span = config._compnent_span_ || this.formConf.span // 生成代码时，会根据span做精简判断
        delete config._compnent_span_
        this.createIdAndKey(clone);
        if (clone.isField) {
          clone.placeholder !== undefined && (clone.placeholder += config.label)
        }
        tempActiveData = clone
        return tempActiveData
      }
    },
    onAddElement(item) {
      if (item) {
        let list = this.drawingList;
        let index = 0;
        const clone = this.onClone(item);
        if (!this.isDialog(clone)) {
          if (this.activeData && !this.activeData.isForm) {
            if (this.activeData.isContainer === true && clone.isFormField) {
              list = this.activeData.__config__.children;
              index = this.activeData.__config__.children.length - 1;
            } else {
              list = findParentElement(this.activeData, list) || list;
              index = list.findIndex(e => e.__config__.componentId === this.activeData.__config__.componentId) || 0;
            }
          } else {
            index = list.length - 1;
          }
        }
        list.splice(index + 1, 0, clone);
        this.activeFormItem(clone, list);
        return clone;
      }
    },
    onEnd(event) {
      let targetList = this.drawingList;
      if (!tempActiveData || !tempActiveData.__config__) {
        return
      }
      if (tempActiveData.__config__.tagKey === 'dialog' ||
          tempActiveData.__config__.tagKey === 'drawer') {
        targetList.splice(0, 0, tempActiveData);
      } else {
        const newIndex = event.newIndex;
        const toComponentId = event.to.id ? event.to.id.replace('@design-item-', '') : '';
        if (toComponentId) {
          const target = this.findById(toComponentId);
          if (target) {
            target.__config__.children = target.__config__.children || []
            targetList = target.__config__.children;
            tempActiveData.__config__.parentId = target.__config__.componentId;
          }
        }
        if (newIndex > -1 && newIndex < targetList.length) {
          targetList.splice(newIndex, 0, tempActiveData);
        } else {
          targetList.push(tempActiveData);
        }
      }
      this.activeFormItem(tempActiveData, targetList);
    },
    onUpdateItem(event) {
      let targetList = this.drawingList
      targetList = targetList.filter(e => e !== undefined);
      const movings = targetList.splice(event.oldIndex, 1);
      if (movings && movings[0]) {
        const oldComponent = movings[0];
        const toComponentId = event.to.id ? event.to.id.replace('@design-item-', '') : '';
        let targetList = targetList;
        if (toComponentId) {
          const target = this.findById(toComponentId);
          if (target) {
            target.__config__.children = target.__config__.children || []
            targetList = target.__config__.children;
          }
        }
        const newIndex = event.newIndex;
        if (newIndex > -1 && newIndex < targetList.length) {
          targetList.splice(newIndex, 0, oldComponent);
        } else {
          targetList.push(oldComponent);
        }
      }
    },
    activePage() {
      this.activeData = this.formConf;
      this.activeId = this.formConf.formId;
      this.activeItemType = 'page';
    },
    activeForm() {
      this.activeData = this.formConf;
      this.activeId = this.formConf.formId;
      this.activeItemType = 'form';
      this.$nextTick(() => {
        if (this.$refs.bemTools) {
          this.$refs.bemTools.renderItem();
        }
      });
    },
    activeFormItem(currentItem, activeDrawingList) {
      this.activeData = currentItem;
      this.activeDrawingList = activeDrawingList || this.drawingList;
      this.activeId = currentItem.__config__.formId;
      this.activeItemType = 'form-item';
      this.$nextTick(() => {
        if (this.isDialog(currentItem)) {
          this.drawingList.forEach(e => {
            if (this.isDialog(e) && e.__config__.componentId !== currentItem.__config__.componentId) {
              e.isDrawing = false;
            }
          });
        }
      });
    },
    renderItem(activeId) {
      if (activeId === this.activeId) {
        this.$nextTick(() => {
          if (this.$refs.bemTools) {
            this.$refs.bemTools.renderItem();
          }
        });
      }
    },
    isDialog(currentItem) {
      const tagKey = currentItem && currentItem.__config__ && currentItem.__config__.tagKey;
      return tagKey === 'dialog' || tagKey === 'drawer';
    },
    drawingItemCopy(item, list) {
      const clone = this.onClone(item);
      const index = list.findIndex(e => {
        return e === item
      });
      list.splice(index, 0, clone);
      this.activeFormItem(clone, list);
    },
    drawingItemDelete(item, list) {
      this.$confirm('确定删除该组件？删除后已填写的数据无法展示', '提示', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(() => {
        const index = list.findIndex(e => e.__config__.componentId === item.__config__.componentId)
        if (index > -1) {
          list.splice(index, 1)
          this.$nextTick(() => {
            const len = this.drawingList.length
            if (len) {
              this.activeFormItem(this.drawingList[len - 1], list)
            } else {
              this.activeData = null
            }
          })
        }
      }).catch(() => {
      })
    },
    drawingItemHide(item, drawingList) {
      item.isDrawing = false;
      this.activeForm();
    },
    saveComponent(item, drawingList) {
      const component = deepClone(item);
      this.$prompt('', '请输入组件名称', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputValue: component.__config__.label,
        inputPattern: /^[a-zA-Z0-9\u4e00-\u9fa5()（）]+$/,
        inputErrorMessage: '组件名称不能为空'
      }).then(({ value }) => {
        if (value) {
          component.__config__.label = value;
          saveComponent(component, this.formConf, drawingList).then(e => {
            this.productList.push(e);
          });
        }
      }).catch(() => {

      });
    },
    createIdAndKey(item) {
      const config = item.__config__;
      switch (config.layout) {
        case 'flowLayout':
          return LayoutCreator.createFlowLayout(item, this.formConf, this.entity);
        case 'borderLayout':
          return LayoutCreator.createBorderLayout(item, this.formConf, this.entity);
        case 'tabsLayout':
          return LayoutCreator.createTabsLayout(item, this.formConf, this.entity)
        case 'formContainerLayout':
          return LayoutCreator.createFormContainerLayout(item, this.formConf, this.entity)
        case 'containerLayout':
          return LayoutCreator.createContainerLayout(item, this.formConf, this.entity)
        case 'groupLayout':
          return LayoutCreator.createGroupLayout(item, this.formConf, this.entity);
        case 'columnsLayout':
          // TODO:暂时不用
          // return LayoutCreator.createColumnsLayout(item, this.formConf, entity);
          return new Error('不支持的Layout');
        default:
          break;
      }

      // 设置通用属性
      const formId = this.newIdGlobal()
      config.formId = formId;
      config.componentId = `${config.tagKey}-${formId}`;
      config.renderKey = config.componentId;

      if (config.layout === 'formItemLayout' || config.layout === 'colFormItem') {
        item.__vModel__ = item.__field__ && item.__field__.column_name || `field${formId}`;
        item.name = item.__vModel__;
      } else if (config.layout === 'rowFormItem') {
        config.componentName = `row${formId}`
        !Array.isArray(config.children) && (config.children = [])
        delete config.label // rowFormItem无需配置label属性
      } else {
        // Emplty
      }
      if (Array.isArray(config.children)) {
        config.children = config.children.map(childItem => this.createIdAndKey(childItem))
      }
      return item
    },
    newIdGlobal() {
      !this.formConf.sequenceId && (this.formConf.sequenceId = 100)
      return ++this.formConf.sequenceId
    },
    findById(componentId) {
      const componentList = this.getComponentList(this.drawingList);
      if (componentList && componentList.length > 0) {
        return componentList.find(item => item.__config__.componentId === componentId);
      }
      return null;
    },
    getComponentList(drawingList, componentList) {
      componentList = componentList || [];
      if (drawingList && drawingList.length > 0) {
        drawingList.forEach(item => {
          if (item) {
            componentList.push(item)
            const config = item.__config__;
            if (config.children && config.children.length > 0) {
              this.getComponentList(config.children, componentList);
            }
          }
        });
      }
      return componentList;
    },
    onClose() {
      this.$emit('close', true)
    }
  }
}
</script>

<style lang="scss" scoped>
  .lc-simulator-device-mobile {
    #simulatorContentScroll {
      ::v-deep {
        .el-scrollbar__wrap {
          overflow-x: hidden;
        }
      }
    }
  }
</style>
