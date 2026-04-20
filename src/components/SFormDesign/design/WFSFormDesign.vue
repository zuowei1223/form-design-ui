<template>
  <div v-if="formConf" id="engine" ref="engine" class="lc-workbench engine-main">
    <s-top
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      :is-drawer="isPopover"
      :is-workflow="true"
      @form-set="activeForm()"
      @page-set="activePage()"
      @change="changeFormConfig"
      @close="onClose"
      @save="onSaveProp"
    />
    <div class="lc-workbench-body">
      <s-left
        v-if="false"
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
                        <el-scrollbar id="simulatorContentScroll" ref="contentScroll" class="center-scrollbar">
                          <div class="vc-document" :style="documentStyle">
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
                              <div
                                class="drawing-board vc-page"
                                :list="drawingList"
                                :animation="340"
                                :group="{ name: 'SComponentsGroup', pull: 'move', put: true }"
                                draggable=".draggable-item"
                                @update="onUpdateItem"
                              >
                                <div v-if="!drawingList.length" class="lc-container-placeholder page">拖拽组件或模板到这里</div>
                                <draggable-item
                                  v-for="(item, index) in drawingList"
                                  v-if="item !== undefined"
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
                              </div>
                              <div class="vc-rootfooter" :draggable="false" />
                            </el-form>
                          </div>
                        </el-scrollbar>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <s-right :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" :type="activeItemType" :entity="entity" :form-prop="formPropData" :is-workflow="true" />
    </div>
  </div>
</template>
<script>
import DraggableItem from './content/DraggableItem'
import SBemTools from './content/BemTools';
import STop from './layout/Top'
import SLeft from './layout/Left'
import SRight from './layout/Right'
import { formConf as globalConf, setFormLayout, getDocumentStyle, getFormStyle } from "@/components/SFormDesign/config/form/form";
import { Creator as LayoutCreator } from "@/components/SFormDesign/config/layout/index";
import { deepClone } from "@/components/SFormDesign/packages/utils";
import { saveComponent, findParentElement } from "@/components/SFormDesign/config/Utils";

let tempActiveData;

export default {
  name: 'WFSFormDesign',
  components: {
    DraggableItem,
    SBemTools,
    STop,
    SLeft,
    SRight
  },
  props: {
    layoutId: {
      type: String,
      default: null
    },
    isDrawer: {
      type: Boolean,
      default: false
    },
    formProp: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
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
      isRootComponent: true,

      formPropData: null,
      formItemList: []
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
    this.formPropData = null
    this.drawingList = []
  },
  methods: {
    getEntity(layoutId) {
      const that = this
      that.formPropData = deepClone(that.formProp)
      that.$request.post(`/form/null/layout/load/design/${layoutId}`).then(res => {
        if (res.data.success) {
          that.entity = res.data.model || {}
          that.entity.isForm = true
          that.formData = {}
          try {
            const loadConfig = JSON.parse(that.entity.formConf || null)
            that.formConf = Object.assign({}, globalConf, loadConfig, {
              id: that.entity.id,
              name: that.entity.name,
              title: that.entity.title,
              simulatorMode: that.entity.terminal === 'app' ? 'mobile' : 'desktop'
            })
            that.drawingList = JSON.parse(that.entity.fields) || []
            that.formItemList = []
            that.getFormItemList(that.drawingList, that.formItemList)
            that.formItemList.forEach(item => {
              const conf = item.__config__
              const findIndex = that.formPropData.formItems.findIndex(prop => prop.id === conf.componentId)
              if (findIndex > -1) {
                item.disabled = false
                item.hidden = false
              } else {
                item.disabled = true
              }
            })
            if (that.entity.type === 'View') {
              setFormLayout(that.formConf, that.drawingList)
            }
            that.activeForm()
          } catch (err) {
            that.disabled = true
            console.error('未找到表单对象')
            return false
          }
          that.formConf.title = '表单'
          that.formConf.formId || (that.formConf.formId = 100)
          that.formConf.componentId = `form-${that.formConf.formId}`
          that.scrollTimer = null
          that.$nextTick(() => {
            document.getElementById("simulatorContentScroll").addEventListener("scroll", that.handleContentScroll, true)
          })
        } else {
          that.$error(res.data.errorCode, res.data.errorMessage)
          that.onClose()
        }
      })
    },
    getFormItemList(drawingList, formItemList) {
      drawingList.forEach(item => {
        const conf = item.__config__
        if (item.isFormField === true && conf.layout === 'formItemLayout') {
          formItemList.push(item)
        } else if (conf.children && conf.children.length > 0) {
          this.getFormItemList(conf.children, formItemList)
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
      const clone = deepClone(origin)
      const config = clone.__config__
      config.span = config._compnent_span_ || this.formConf.span // 生成代码时，会根据span做精简判断
      delete config._compnent_span_
      this.createIdAndKey(clone);
      if (clone.isField) {
        clone.placeholder !== undefined && (clone.placeholder += config.label)
      }
      tempActiveData = clone
      return tempActiveData
    },
    onAddElement(item, targetList) {
      if (item) {
        let list = this.drawingList;
        let index = 0;
        const clone = this.onClone(item);
        if (this.isDialog(clone)) {
          list.splice(index, 0, clone);
          this.activeFormItem(clone, list);
        } else {
          if (this.activeData && !this.activeData.isForm) {
            if (this.activeData.isContainer === true && clone.isFormField) {
              list = this.activeData.__config__.children;
              index = this.activeData.__config__.children.length - 1;
            } else {
              list = targetList || findParentElement(this.activeData, this.drawingList) || this.drawingList;
              index = list.findIndex(e => e.__config__.componentId === this.activeData.__config__.componentId) || 0;
            }
          } else {
            index = list.length - 1;
          }
          list.splice(index + 1, 0, clone);
          this.activeFormItem(clone, list);
        }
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
        this.drawingList.splice(0, 0, tempActiveData);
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
      this.drawingList = this.drawingList.filter(e => e !== undefined);
      const movings = this.drawingList.splice(event.oldIndex, 1);
      if (movings && movings[0]) {
        const oldComponent = movings[0];
        const toComponentId = event.to.id ? event.to.id.replace('@design-item-', '') : '';
        let targetList = this.drawingList;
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
      this.$message.error('当前页面不允许操作')
    },
    drawingItemDelete(item, list) {
      this.$message.error('当前页面不允许删除操作')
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
    onSaveProp() {
      this.$emit('save', this.formPropData)
      this.$emit('close', true)
    },
    onClose() {
      this.$emit('close', true)
    }
  }
}
</script>

<style lang="less">

</style>
