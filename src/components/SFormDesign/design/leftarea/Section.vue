<template>
  <div v-show="visible" class="lc-left-fixed-pane lc-area-visible" style="width: 275px;">
    <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-close" @click="onClose()">
      <i class="next-icon next-icon-close next-xs next-btn-icon next-icon-alone" />
    </button>
    <div class="lc-titled-panel left-sections">
      <div class="lc-panel-title">
        <span class="lc-title">表单字段</span>
      </div>
      <div class="lc-panel-body lc-sections-panel-body" style="margin-bottom: 5px;">
        <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;" :stretch="true" size="mini">
          <el-tab-pane label="表单字段" name="field" style="height: 90%; overflow-y: auto; overflow-x: hidden;">
            <div class="ve-section-pane">
              <div class="ve-section-pane-search">
                <el-input v-model="fieldSearch" suffix-icon="el-icon-search" size="mini" />
              </div>
              <div style="margin: 8px 10px;">
                <el-button size="mini" type="primary" style="width: 100%;" @click="getAllFieldList">刷新</el-button>
              </div>
              <!--<div style="margin: 8px 10px;">
                <el-button size="mini" type="primary" style="width: 100%;" @click="addReference">添加关联表单</el-button>
              </div>-->
              <div class="section-group-list">
                <div v-for="(group) in fieldList" :key="group.id" class="section-group-item">
                  <div class="section-group-list-title">
                    <a href="javascript:void(0);" @click="clickFormDetail(group)">{{ group.name }}({{ group.tableName }})</a>
                  </div>
                  <draggable
                    tag="div"
                    class="section-group-list-body fn-clear section-group-private"
                    draggable=".section-private-item"
                    :list="group.items"
                    :group="{ name: 'SComponentsGroup', pull: 'clone', put: false }"
                    v-bind="{ sort: false, animation: 180 }"
                    :sort="false"
                    :set-data="setDragData"
                    :clone="cloneData"
                    @end="endDrag"
                  >
                    <div v-for="(item, index) in group.items" :key="index" class="sectionItem section-private-item" @click="onClick(item)">
                      <div class="section-private-item-title" :title="item.__config__.label">
                        <span><svg-icon :icon-class="item.__config__.tagIconSmall || 'lt-components'" class-name="ve-svgicon" /></span>
                        <span :class="isNotNull(item) ? 'is-required' : ''">{{ isNotNull(item) ? '*' : '' }}{{ item.__config__.label }}</span>
                      </div>
                      <span v-show="isSelectedItem(item, drawingList)" class="tag"><i class="el-icon-check" /></span>
                      <div class="section-private-item-operation">
                        <!--<svg-icon icon-class="lt-setting" class-name="ve-svgicon operation-icon" @click="editComponent(item)"></svg-icon>
                        <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon operation-icon" @click="deleteComponent(item)"></svg-icon>-->
                      </div>
                    </div>
                  </draggable>
                </div>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane v-if="formConf.isForm" label="关联明细表" name="detail" style="height: 90%; overflow-y: auto; overflow-x: hidden;">
            <div class="ve-section-pane">
              <div class="ve-section-pane-search">
                <el-input v-model="detailSearch" suffix-icon="el-icon-search" size="mini" />
              </div>
              <div style="margin: 8px 10px; display: flex;">
                <el-button size="mini" type="primary" style="flex: 1" @click="addReference" @change="getAssociateList()">设置明细表</el-button>
                <el-button size="mini" type="primary" style="flex: 1" @click="getAssociateList">刷新</el-button>
              </div>
              <div class="section-group-list">
                <div class="section-group-item">
                  <div class="section-group-list-title" style="display: flex;">
                    <span style="flex: 1;">
                      <a href="javascript:void(0);">明细表</a>
                    </span>
                    <!--<span style="flex: 1;">
                        <el-checkbox v-model="isShowDetailList">显示明细表字段</el-checkbox>
                      </span>-->
                  </div>
                  <draggable
                    tag="div"
                    class="section-group-list-body fn-clear section-group-private"
                    draggable=".section-item"
                    :list="associateList"
                    :group="{ name: 'SComponentsGroup', pull: 'clone', put: false }"
                    v-bind="{ sort: false, animation: 180 }"
                    :sort="false"
                    :set-data="setDragData"
                    :clone="cloneData"
                    @end="endDrag"
                  >
                    <div
                      v-for="(item, index) in associateList"
                      :key="index"
                      class="section-private-item"
                      :class="{'is-disabled': isSelectedItem(item, drawingList), 'section-item': !isSelectedItem(item, drawingList)}"
                      @click="onClick(item)"
                    >
                      <div class="section-private-item-title" :title="item.__config__.label">
                        <span><svg-icon :icon-class="item.__config__.tagIconSmall || 'lt-components'" class-name="ve-svgicon" /></span>
                        <span>{{ item.__config__.label }}</span>
                      </div>
                      <span v-show="isSelectedItem(item, drawingList)" class="tag"><i class="el-icon-check" /></span>
                      <div class="section-private-item-operation">
                        <!--<svg-icon icon-class="lt-setting" class-name="ve-svgicon operation-icon" @click="editComponent(item)"></svg-icon>
                          <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon operation-icon" @click="deleteComponent(item)"></svg-icon>-->
                      </div>
                    </div>
                  </draggable>
                </div>
              </div>
              <div class="section-group-list">
                <div v-for="(group) in detailList" v-show="isShowDetailList" :key="group.id" class="section-group-item">
                  <div class="section-group-list-title">
                    <a href="javascript:void(0);" @click="clickFormDetail(group)">{{ group.name }}({{ group.tableName }})</a>
                  </div>
                  <draggable
                    tag="div"
                    class="section-group-list-body fn-clear section-group-private"
                    draggable=".section-private-item"
                    :list="group.items"
                    :group="{ name: 'SComponentsGroup', pull: 'clone', put: false }"
                    v-bind="{ sort: false, animation: 180 }"
                    :sort="false"
                    :set-data="setDragData"
                    :clone="cloneData"
                    @end="endDrag"
                  >
                    <div v-for="(item, index) in group.items" :key="index" class="sectionItem section-private-item" @click="onClick(item)">
                      <div class="section-private-item-title" :title="item.__config__.label">
                        <span><svg-icon :icon-class="item.__config__.tagIconSmall || 'lt-components'" class-name="ve-svgicon" /></span>
                        <span>{{ item.__config__.label }}</span>
                      </div>
                      <span v-show="isSelectedItem(item, drawingList)" class="tag"><i class="el-icon-check" /></span>
                      <div class="section-private-item-operation">
                        <!--<svg-icon icon-class="lt-setting" class-name="ve-svgicon operation-icon" @click="editComponent(item)"></svg-icon>
                          <svg-icon icon-class="vs-action-delete" class-name="ve-svgicon operation-icon" @click="deleteComponent(item)"></svg-icon>-->
                      </div>
                    </div>
                  </draggable>
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
    <ReferenceModal
      v-if="referenceModalVisible"
      :visible.sync="referenceModalVisible"
      :form-conf="formConf"
      :drawing-list="drawingList"
      :entity="entity"
      @change="changeReference"
    />
  </div>
</template>
<script>
import draggable from "vuedraggable";
import {
  getInputForm,
  getInputWorkflow,
  getInputAttachment,
  getInputDetailForm,
  getInputDetailSubject,
  getInputDetail,
  // getGantt,
  getInputSubForm,
  getInputGridSelector,
  getInputTreeSelector,
  getInputField,
  getInputProjectHome,
  getChartTimeline,
  getInputChartProgressBars,
  getInputChartBar,
  getInputChartPies,
  getInputImageGroups,
  getGridDataLog
} from "@/components/SFormDesign/config/Utils";
import { deepClone } from "@/components/SFormDesign/packages/utils";
import ReferenceModal from "@/components/SFormDesign/design/form/ReferenceModal"
import request from "@/utils/request"

export default {
  components: {
    draggable,
    ReferenceModal
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      type: Array,
      default: () => []
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      detailSearch: "",
      fieldSearch: "",
      activeTab: 'field',
      isShowDetailList: false,
      associateList: [],
      allFieldList: [],
      allDetailList: [],
      activeForm: null,
      referenceModalVisible: false,
      formModalVisible: false,
      isShowForm: false
    }
  },
  computed: {
    fieldList() {
      const allTags = deepClone(this.allFieldList);
      const value = this.fieldSearch || "";
      if (value) {
        allTags.forEach(group => {
          const items = [];
          group.items.forEach(item => {
            if (item.__config__.label.indexOf(value) > -1) {
              items.push(item);
            }
          });
          group.items = items;
        });
      }
      return allTags;
    },
    detailList() {
      const allTags = deepClone(this.allDetailList);
      const value = this.fieldSearch || "";
      if (value) {
        allTags.forEach(group => {
          const items = [];
          group.items.forEach(item => {
            if (item.__config__.label.indexOf(value) > -1) {
              items.push(item);
            }
          });
          group.items = items;
        });
      }
      return allTags;
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      // 加载表单字段
      this.allFieldList = [];
      this.getAllFieldList();
      this.getAssociateList();
    },
    getAllFieldList() {
      const that = this
      that.allFieldList = [];
      // 修复：使用 request 而不是 this.$request
      if (that.entity.form && that.entity.form.id) {
        request.post(`/form/null/field/queryDesignList/${that.entity.form.id}?isDetail=false`).then(res => {
        const list = res.data.rows || []
        list.forEach((group, index) => {
          group.items = []
          if (that.entity.type === 'List') {
            // wbs
            // 修复：注释掉getGantt调用，因为它未定义
            // if (that.entity.form.wbs === true) {
            //   const gantt = getGantt(that.entity.form, false)
            //   group.items.push(gantt)
            // }
            // 主表表单
            const input = getInputForm(group)
            group.items.push(input)
            // 表单
            const form = getInputSubForm(group)
            group.items.push(form)
            // 选择器
            const selector = getInputGridSelector(group)
            group.items.push(selector)
            // 选择器
            const tree = getInputTreeSelector(group)
            group.items.push(tree)
          } else if (that.entity.type === 'AppList') {
            // 主表表单
            const input = getInputForm(group, null, true)
            group.items.push(input)
          } else if (that.entity.type === 'View' || that.entity.type === 'Approve') {
            if (that.entity.subType === 'ProjectHome') {
              // 项目首页
              const projectIndex = getInputProjectHome(group)
              group.items.push(projectIndex)
              // 项目阶段
              const projectPhase = getChartTimeline(group)
              projectPhase.__config__.label = '项目阶段'
              group.items.push(projectPhase)
              // 综合分析
              const projectAnalysis = getInputChartProgressBars(group)
              projectAnalysis.__config__.label = '综合分析'
              group.items.push(projectAnalysis)
              // 收入与成本
              const projectRevenue = getInputChartPies(group)
              projectRevenue.__config__.label = '收入与成本'
              group.items.push(projectRevenue)
              // 现金流
              const bar1 = getInputChartBar(group)
              bar1.__config__.label = '现金流'
              group.items.push(bar1)
              // 毛利额
              const bar2 = getInputChartBar(group)
              bar2.__config__.label = '毛利额'
              group.items.push(bar2)
              // 项目成本
              const bar3 = getInputChartBar(group)
              bar3.__config__.label = '项目成本'
              group.items.push(bar3)
              // 项目现场
              // 项目图片
              const projectImages = getInputImageGroups(group)
              projectImages.__config__.label = '项目图片'
              group.items.push(projectImages)
            }
            // 表单
            const form = getInputSubForm(group)
            group.items.push(form)
            // 选择器
            const selector = getInputGridSelector(group)
            group.items.push(selector)
            // 选择器
            const tree = getInputTreeSelector(group)
            group.items.push(tree)
            // 摘要
            const subject = getInputDetailSubject(group)
            group.items.push(subject)
            // 详情
            const detail = getInputDetailForm(group)
            group.items.push(detail)
            // 附件
            const attachment = getInputAttachment(group)
            group.items.push(attachment)
            // 流程记录
            const workflow = getInputWorkflow(group)
            group.items.push(workflow)
            // 审计日志
            const dataLog = getGridDataLog(group)
            group.items.push(dataLog)
          } else {
            // 附件
            const attachment = getInputAttachment(group)
            group.items.push(attachment)
            // 流程记录
            const workflow = getInputWorkflow(group)
            group.items.push(workflow)
            // 表单
            const form = getInputSubForm(group)
            group.items.push(form)
            // 选择器
            const selector = getInputGridSelector(group)
            group.items.push(selector)
            // 选择器
            const tree = getInputTreeSelector(group)
            group.items.push(tree)
          }

          // 字段
          group.children.sort((x1, x2) => {
            const s1 = x1.notnull ? 0 : 1
            const s2 = x2.notnull ? 0 : 1
            return s1 - s2
          })
          group.children.forEach(item => {
            const input = getInputField(item)
            if (input) {
              group.items.push(input)
            }
          });
          group.children = []
          that.allFieldList.push(group)
        })
      }).catch(err => {
        console.error('获取表单字段失败：', err)
      })
      }
      else {
        console.warn('表单ID不存在，无法获取字段列表')
      }
    },
    getAllDetailList() {
      this.allDetailList = []
      // 修复：使用 request 而不是 this.$request
      if (this.entity.form && this.entity.form.id) {
        request.post(`/form/null/field/queryDesignList/${this.entity.form.id}?isDetail=true`).then(res => {
          const list = res.data.rows || [];
          list.forEach((group, index) => {
            group.items = [];
            group.children.forEach(item => {
              const input = getInputField(item);
              if (input) {
                group.items.push(input);
              }
            });
            group.children = [];
            this.allDetailList.push(group);
          });
        }).catch(err => {
          console.error('获取详情字段失败：', err)
        })
      }
      else {
        console.warn('表单ID不存在，无法获取详情字段列表')
      }
    },
    getAssociateList() {
      const that = this
      // 明细表
      that.associateList = []
      // 修复：使用 request 而不是 this.$request
      if (that.entity.form && that.entity.form.id) {
        request.post(`/form/associate/query?parent.id=${that.entity.form.id}`, { pagination: false }).then(res => {
          const list = res.data.rows || []
          list.forEach((field) => {
            // 修复：注释掉 getGantt 调用，因为它未定义
            // if (field.form && field.form.wbs === true) {
            //   // wbs
            //   const gantt = getGantt({
            //     form: field.form,
            //     field: field,
            //     parent: that.entity
            //   }, true)
            //   that.associateList.push(gantt)
            // }
            const input = getInputDetail(field, that.entity.terminal === 'app')
            if (input) {
              that.associateList.push(input)
            }
          })
        }).catch(err => {
          console.error('获取关联表单失败：', err)
        })
      }
      else {
        console.warn('表单ID不存在，无法获取关联表单')
      }
    },
    isSelectedItem(item, drawingList) {
      const itemId = item.__field__ && item.__field__.id || undefined
      if (itemId) {
        const index = drawingList.findIndex(e => {
          return e && e.__field__ && e.__field__.id && itemId === e.__field__.id || false
        });
        return index > -1
      }
      let isSelected = false
      drawingList.forEach(e => {
        if (e && e.__config__ && Array.isArray(e.__config__.children)) {
          isSelected = this.isSelectedItem(item, e.__config__.children)
        }
      })
      return isSelected;
    },
    getReportFieldList() {
    },
    addReference() {
      this.referenceModalVisible = true;
    },
    changeReference() {
    },
    clickFormDetail(form) {
      // 显示表单详情页面
      this.activeForm = form;
      this.formModalVisible = true;
    },
    /* editComponent(component) {
          this.$prompt('', '请输入组件名称', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValue: component.__config__.label,
            inputPattern: /^[a-zA-Z0-9\u4e00-\u9fa5()（）]+$/,
            inputErrorMessage: '组件名称不能为空'
          }).then(({value}) => {
            if (value) {
              component.__config__.label = value;
            }
          }).catch(() => {
            ;
          });
        },
        deleteComponent(index, list) {
          this.$confirm('删除后将不可恢复', '确定要删除区块模板吗？', {
            confirmButtonText: ' 确 定 ',
            cancelButtonText: ' 取 消 ',
            type: 'warning'
          }).then(() => {
            list.splice(index, 1);
          }).catch(() => {
          });
        },*/
    isNotNull(item) {
      return item.__field__ && item.__field__.notnull || false
    },
    setDragData(dataTransfer) {
      dataTransfer.setData('Text', '');
    },
    cloneData(item) {
      if (item) {
        this.$emit('clone', item);
      }
    },
    endDrag(origin) {
      if (origin.from !== origin.to) {
        this.$emit('end', origin);
      }
    },
    onClick(element) {
      if (element && !this.isSelectedItem(element, this.drawingList)) {
        this.$emit('add', element);
      }
    },
    onClose() {
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    }
  }
}
</script>
<style lang="scss">
  @import "section.scss";
</style>
