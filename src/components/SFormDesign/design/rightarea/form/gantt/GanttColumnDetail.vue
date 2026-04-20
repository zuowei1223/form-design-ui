<template>
  <el-scrollbar class="engine-drawer-content-scroll" v-bind="$attrs" v-on="$listeners">
    <div class="engine-drawer-content grid-column-detail-content">
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">标 题</div>
        <div class="engine-field-body">
          <el-input v-model="column.text" size="mini" placeholder="请输入" type="text" />
        </div>
      </div>
      <div v-if="column.field !== undefined" class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">数据字段</div>
        <div class="engine-field-body">
          <el-input v-model="column.field" size="mini" :disabled="column.__field__.isField" />
        </div>
      </div>
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">数据类型</div>
        <div class="engine-field-body">
          <el-select v-model="column.fieldType" disabled size="mini" style="width: 100%;">
            <el-option v-for="option in DataTypeList" :key="option.value" :label="option.label" :value="option.value" />
          </el-select>
        </div>
      </div>
      <div v-if="column.fieldType === 'date'">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">日期类型</div>
          <div class="engine-field-body">
            <el-select v-model="column.type" size="mini" style="width: 100%;">
              <el-option value="YYYY-MM-DD" label="YYYY-MM-DD" />
              <el-option value="YYYY年MM月DD" label="YYYY年MM月DD" />
            </el-select>
          </div>
        </div>
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">日期格式</div>
          <div class="engine-field-body">
            <el-select v-model="column.formatter" size="mini" style="width: 100%;">
              <el-option v-for="item in DateFormatList" :key="item.value" :value="item.value" :label="item.label" />
            </el-select>
          </div>
        </div>
      </div>
      <div v-if="isColumnNumber(column.fieldType)">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">小数位数</div>
          <div class="engine-field-body">
            <el-input-number v-model.number="column.__field__.decimals" :min="0" :max="6" size="mini" style="width: 100%; text-align: center;" />
          </div>
        </div>
      </div>
      <template v-if="column.width !== undefined">
        <div v-if="entity.terminal === 'app'">
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head">列表宽度</div>
            <div class="engine-field-body">
              <el-input-number
                v-model.number="column.width"
                size="mini"
                class="input-with-select"
                :disabled="column.flex!==false"
              />
              <span style="font-size: 14px; height: 24px; line-height: 24px;">%</span>
            </div>
          </div>
        </div>
        <div v-else>
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head">列表宽度</div>
            <div class="engine-field-body">
              <el-radio-group v-model="column.flex" class="ve-choice-control ve-compact">
                <el-radio-button :label="false" class="ve-option">固定</el-radio-button>
                <el-radio-button :label="true" class="ve-option">自动宽度</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head" />
            <div class="engine-field-body">
              <el-input v-model.number="column.width" size="mini" class="input-with-select" :disabled="column.flex!==false">
                <span slot="suffix" style="font-size: 14px; height: 24px; line-height: 24px;">px</span>
              </el-input>
            </div>
          </div>
        </div>
      </template>
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">字体颜色</div>
        <div class="engine-field-body">
          <el-select v-model.number="column.style.color" size="mini" style="width: 100%;">
            <el-option v-for="(color, index) in defaultColors" :key="index" :value="color" :label="color">
              <div style="width: 100%; margin: 2px 0;" :style="{backgroundColor: color}">&nbsp;</div>
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">背景色</div>
        <div class="engine-field-body">
          <el-select v-model.number="column.style.backgroundColor" size="mini" style="width: 100%;">
            <el-option v-for="(color, index) in defaultColors" :key="index" :value="color" :label="color">
              <div style="width: 100%; margin: 2px 0;" :style="{backgroundColor: color}">&nbsp;</div>
            </el-option>
          </el-select>
        </div>
      </div>
      <div v-if="column.titleAlign !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">标题对齐</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.titleAlign" class="ve-choice-control ve-compact">
              <el-radio-button label="left" class="ve-option">居左</el-radio-button>
              <el-radio-button label="center" class="ve-option">居中</el-radio-button>
              <el-radio-button label="right" class="ve-option">居右</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.align !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">对齐方式</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.align" class="ve-choice-control ve-compact">
              <el-radio-button label="left" class="ve-option">居左</el-radio-button>
              <el-radio-button label="center" class="ve-option">居中</el-radio-button>
              <el-radio-button label="right" class="ve-option">居右</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.lock !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">固定列</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.lock" class="ve-choice-control ve-compact">
              <el-radio-button label="none" class="ve-option">无</el-radio-button>
              <el-radio-button label="left" class="ve-option">左</el-radio-button>
              <el-radio-button label="right" class="ve-option">右</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.lock !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">分组标题</div>
          <div class="engine-field-body">
            <div class="ve-text-control"><input v-model="column.groupName" class="ve-input" placeholder="请输入" type="text"></div>
          </div>
        </div>
      </div>
      <div v-if="column.message !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">用户提示</div>
          <div class="engine-field-body">
            <div class="ve-text-control"><input v-model="column.message" class="ve-input" placeholder="请输入" type="text"></div>
          </div>
        </div>
      </div>
      <div v-if="column.sortable !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head" style="justify-content: right;">是否排序</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.sortable" />
          </div>
        </div>
      </div>
      <div class="engine-setting-field engine-accordion-field">
        <div class="engine-field-head" style="width: 100%;">
          <span class="engine-field-title">显示内容设置（Render）</span>
        </div>
        <div class="engine-field-body">
          <div class="engine-setting-field engine-inline-field" style="padding: 10px 0;">
            <s-action-button
              v-if="column.events"
              :form-conf="formConf"
              :drawing-list="drawingList"
              :form="form"
              :active-data="null"
              title="显示内容设置"
              action-title="显示内容设置"
              name="onRender"
              :events="column.events"
            />
          </div>
        </div>
        <div class="engine-field-foot" style="height: 10px;" />
      </div>
    </div>
  </el-scrollbar>
</template>
<script>
import { getInputType, InputTypeList, isNumberType } from "@/components/SFormDesign/config/Data";
import { defaultDataSource } from "@/components/SFormDesign/config/form/Select";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/Grid";
import { DateFormatList } from "@/components/SFormDesign/config/form/DatePicker";
import { defaultColors } from "@/components/SFormDesign/config/Color";

const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

export default {
  name: 'GridColumnDetail',
  components: {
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
    form: {
      required: true,
      type: Object
    },
    column: {
      type: Object,
      required: true
    },
    fieldList: {
      type: Array,
      default: () => []
    },
    linkFormList: {
      type: Array,
      default: () => []
    },
    linkFieldList: {
      type: Array,
      default: () => []
    },
    isMobile: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      DateFormatList,
      DataTypeList: InputTypeList,
      linkEventFuncList: [],

      linkTargetFormList: [],
      linkTargetFieldList: [],
      defaultColors
    }
  },
  computed: {
    isProjectList() {
      return this.entity.type === 'List' && this.entity.form.code === 'Project'
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      const style = that.column.style || { color: null, backgroundColor: null }
      that.$set(this.column, "style", style)
      that.linkTargetFormList = that.linkFormList
      that.linkTargetFieldList = that.linkFieldList.filter(x => x.type === 'TEXT' || x.type === 'ID')
    },
    isGanttTag() {
      return this.activeData.__config__.tagKey === 'gantt'
    },
    getLinkEventFuncList() {
      this.$request.post(`/form/${this.entity.form.id}/button/query`).then(res => {
        this.linkEventFuncList = res.data.rows || []
      })
    },
    isNumberField(column) {
      return isNumberType(column.dataType)
    },
    getDataTypeStr(type) {
      const inputType = getInputType(type)
      return inputType && inputType.label || "未定义类型"
    },
    isColumnNumber(type) {
      return NUMBERS.indexOf(type) !== -1
    },
    isShowDatasource(column) {
      const canFilter = column.canEdit && column.__field__.associatedForm && column.__field__.associatedForm.code && true
      if (canFilter) {
        if (!column.__config__.dataSource) {
          this.$set(column.__config__, 'dataSource', {
            ...defaultDataSource
          })
        }
      }
      return canFilter
    },
    isShowColumnFilter(column) {
      const canFilter = column.canEdit && column.__field__.associatedForm && column.__field__.associatedForm.code && true
      if (canFilter) {
        if (!column.queryParams) {
          this.$set(column, 'queryParams', defaultQueryParams)
        }
        if (!column.sorts) {
          this.$set(column, 'sorts', [])
        }
        if (!column.fetchFields) {
          this.$set(column, 'fetchFields', [])
        }
      }
      return canFilter
    },
    linkTargetFormListFilter(query) {
      this.linkTargetFormList = this.linkFormList
      if (query) {
        query = query.toLowerCase()
        this.linkTargetFormList = this.linkFormList.filter(x => x.code.toLowerCase().includes(query) || x.name.toLowerCase().includes(query))
      }
    },
    linkTargetFieldListFilter(query) {
      this.linkTargetFieldList = this.linkFieldList.filter(x => x.type === 'TEXT' || x.type === 'ID')
      if (query) {
        query = query.toLowerCase()
        return this.linkTargetFieldList.filter(x => x.label.toLowerCase().includes(query) || x.value.toLowerCase().includes(query))
      }
    }
  }
}
</script>
