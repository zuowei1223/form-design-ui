<template>
  <el-scrollbar class="engine-drawer-content-scroll">
    <div class="engine-drawer-content grid-column-detail-content">
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">隐藏列</div>
        <div class="engine-field-body" style="justify-content: right;">
          <el-switch v-model="column.hidden" size="mini" />
        </div>
      </div>
      <div v-if="column.title !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">标 题</div>
          <div class="engine-field-body">
            <el-input v-model="column.title" size="mini" placeholder="请输入" type="text" />
          </div>
        </div>
      </div>
      <div v-if="column.dataKey !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">数据字段</div>
          <div class="engine-field-body">
            <el-input v-model="column.dataKey" size="mini" :readonly="column.__field__.isField" />
          </div>
        </div>
      </div>
      <div v-if="column.title !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">Title Key</div>
          <div class="engine-field-body">
            <el-input v-model="column.__field__.__path_label__" size="mini" :readonly="true" />
          </div>
        </div>
      </div>
      <div v-if="column.dataKey !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">Data Key</div>
          <div class="engine-field-body">
            <el-input v-model="column.__field__.__path_name__" size="mini" :readonly="true" />
          </div>
        </div>
      </div>
      <div v-if="column.dataType !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">数据类型</div>
          <div class="engine-field-body">
            <el-input v-if="column.__field__.isField" size="mini" :readonly="column.__field__.isField" :value="getDataTypeStr(column.dataType)" />
            <el-select v-else v-model="column.dataType" size="mini" style="width: 100%;">
              <el-option v-for="option in DataTypeList" :key="option.value" :label="option.label" :value="option.value" />
            </el-select>
          </div>
        </div>
      </div>
      <div v-if="column.__field__.type === 'DATETIME'">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">日期类型</div>
          <div class="engine-field-body">
            <el-select v-model="column.type" size="mini" style="width: 100%;">
              <el-option value="year" label="年" />
              <el-option value="month" label="年月" />
              <el-option value="date" label="年月日" />
              <el-option value="datetime" label="年月日时分秒" />
              <el-option value="daterange" label="日期范围" />
              <el-option value="week" label="周" />
              <!--<el-option value="time" label="时间" />-->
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
      <div v-if="isColumnNumber(column.__field__.type)">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">小数位数</div>
          <div class="engine-field-body">
            <el-input-number v-model.number="column.__field__.decimals" :min="0" :max="6" size="mini" style="width: 100%;" />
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
      <div v-if="column.hidden">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">是否隐藏</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.hidden" />
          </div>
        </div>
      </div>
      <div v-if="column.resizable !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">列宽调整</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.resizable" />
          </div>
        </div>
      </div>
      <div>
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">超链接</span>
          </div>
          <div class="engine-field-body">
            <div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">是否显示</div>
                <div class="engine-field-body" style="justify-content: right;">
                  <el-switch v-model="column.link.isLink" />
                </div>
              </div>
            </div>
            <div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">链接事件</div>
                <div class="engine-field-body" style="justify-content: right;">
                  <el-radio-group v-model="column.link.type" class="ve-choice-control ve-compact">
                    <el-radio-button label="view" class="ve-option">详情页</el-radio-button>
                    <el-radio-button label="edit" class="ve-option">编辑页</el-radio-button>
                    <!--<el-radio-button label="func" class="ve-option">触发函数</el-radio-button>-->
                  </el-radio-group>
                </div>
              </div>
            </div>
            <div v-if="column.link.type==='view'">
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">模式</div>
                <div class="engine-field-body" style="justify-content: right;">
                  <el-radio-group v-model="column.link.mode" class="ve-choice-control ve-compact">
                    <el-radio-button label="dialog" class="ve-option">对话框</el-radio-button>
                    <el-radio-button label="window" class="ve-option">新窗口</el-radio-button>
                    <el-radio-button v-if="isProjectList" label="ProjectHome" class="ve-option">项目首页</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
            </div>
            <div v-if="column.link.type==='func'">
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">触发函数</div>
                <div class="engine-field-body" style="justify-content: right;">
                  <el-select v-model="column.link.eventFunc" size="mini" style="width: 100%;">
                    <el-option v-for="func in linkEventFuncList" :key="func.id" :label="func.name" :value="func.code" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">合计</span>
          </div>
          <div class="engine-field-body">
            <div class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">允许合计</div>
              <div class="engine-field-body" style="justify-content: right;">
                <el-switch v-model="column.hasSummary" />
              </div>
            </div>
            <div v-if="column.hasSummary" class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">合计类型</div>
              <div class="engine-field-body">
                <el-radio-group v-model="column.summaryType" class="ve-choice-control ve-compact">
                  <el-radio-button label="sum" class="ve-option" :disabled="!isNumberField(column)">求和</el-radio-button>
                  <el-radio-button label="avg" class="ve-option" :disabled="!isNumberField(column)">求平均值</el-radio-button>
                  <el-radio-button label="count" class="ve-option">计数</el-radio-button>
                </el-radio-group>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="entity.type==='Edit'">
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">编辑属性</span>
          </div>
          <div class="engine-field-body">
            <div class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">可编辑</div>
              <div class="engine-field-body" style="justify-content: right;">
                <el-switch v-model="column.canEdit" />
              </div>
            </div>
            <div class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">编辑类型</div>
              <div class="engine-field-body">
                <el-radio-group v-model="column.editType" class="ve-choice-control ve-compact" :disabled="!column.canEdit">
                  <el-radio-button label="input" class="ve-option">手动输入</el-radio-button>
                  <el-radio-button v-if="column.__field__.associatedForm" label="refer" class="ve-option">参照对象</el-radio-button>
                </el-radio-group>
              </div>
            </div>
            <template v-if="column.editType==='refer'">
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">参照类型</div>
                <div class="engine-field-body">
                  <el-input v-model="column.__field__.associatedForm.name" size="mini" :readonly="true" />
                </div>
              </div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">值字段</div>
                <div class="engine-field-body">
                  <el-select v-model="column.__field__.valueField" filterable size="mini" style="width: 100%;">
                    <el-option
                      v-for="(option, index) in fieldList"
                      :key="index"
                      :label="option.__path_label__"
                      :value="option.__path_name__"
                    />
                  </el-select>
                </div>
              </div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">显示字段</div>
                <div class="engine-field-body">
                  <el-select v-model="column.__field__.labelField" filterable size="mini" style="width: 100%;">
                    <el-option
                      v-for="(option, index) in fieldList"
                      :key="index"
                      :label="option.__path_label__"
                      :value="option.__path_name__"
                    />
                  </el-select>
                </div>
              </div>
            </template>
          </div>
        </div>
        <div v-if="isShowColumnFilter(column)" class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">高级下拉数据设置</span>
          </div>
          <div class="engine-field-body">
            <ColumnFieldCondition
              :form-conf="formConf"
              :active-data="column"
              :entity="entity"
              :form-code="column.__field__.associatedForm.code"
            />
            <ColumnFieldFetch
              :form-conf="formConf"
              :active-data="column"
              :entity="entity"
              :form-code="column.__field__.associatedForm.code"
            />
            <ColumnFieldSort
              :form-conf="formConf"
              :active-data="column"
              :entity="entity"
              :form-code="column.__field__.associatedForm.code"
            />
          </div>
        </div>
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">编辑事件（onChange）</span>
          </div>
          <div class="engine-field-body">
            <div class="engine-setting-field engine-inline-field" style="padding: 10px 0;">
              <s-action-button
                v-if="!!column.events"
                :form-conf="formConf"
                :drawing-list="drawingList"
                :form="form"
                :active-data="null"
                :disabled="!column.canEdit"
                title="编辑触发事件"
                action-title="绑定动作"
                name="onChange"
                :events="column.events"
              />
            </div>
          </div>
          <div class="engine-field-foot" style="height: 10px;" />
        </div>
      </div>
      <div class="engine-setting-field engine-accordion-field">
        <div class="engine-field-head" style="width: 100%;">
          <span class="engine-field-title">显示内容设置（Render）</span>
        </div>
        <div class="engine-field-body">
          <div class="engine-setting-field engine-inline-field" style="padding: 10px 0;">
            <s-action-button
              v-if="!!column.events"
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
import ColumnFieldCondition from "../grid/ColumnFieldCondition"
import ColumnFieldSort from "../grid/ColumnFieldSort"
import ColumnFieldFetch from "../grid/ColumnFieldFetch"
import { getInputType, InputTypeList, isNumberType } from "@/components/SFormDesign/config/Data";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";
import { DateFormatList } from "@/components/SFormDesign/config/form/DatePicker";

const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

export default {
  components: {
    ColumnFieldCondition,
    ColumnFieldSort,
    ColumnFieldFetch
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
    }
  },
  data() {
    return {
      DateFormatList,
      DataTypeList: InputTypeList,
      linkEventFuncList: []
    }
  },
  computed: {
    isProjectList() {
      return this.entity.type === 'List' && this.entity.form.code === 'Project';
    }
  },
  mounted() {
    // console.log(this.entity.terminal)
    // this.getLinkEventFuncList()
  },
  methods: {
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
    }
  }
}
</script>
