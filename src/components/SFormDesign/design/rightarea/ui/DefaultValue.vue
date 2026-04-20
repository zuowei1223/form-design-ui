<template>
  <div v-bind="$attrs" v-on="$listeners">
    <div
      v-if="!!activeData && isLoaded && hasDefaultValue"
      id="@design-TextField-defaultValue"
      class="lc-field lc-block-field"
    >
      <div class="lc-field-head">
        <lc-field-label title="默认值" tooltip="属性：defaultValue" :underline="true" />
      </div>
      <div class="lc-field-body">
        <div id="@design-TextField-valueType" class="lc-field lc-inline-field">
          <div class="lc-field-head">默认值类型</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.__config__.valueType" size="mini">
              <el-option v-if="isPrimitive(activeData.__field__.type)" value="static" label="常量" />
              <el-option v-if="isOptionList(activeData.__field__.type)" value="list" label="列表" />
              <el-option value="variable" label="系统变量" />
              <el-option value="formula" label="公式编辑" />
              <el-option value="linkage" label="数据联动" />
            </el-select>
          </div>
        </div>
        <div v-show="activeData.__config__.valueType==='static'" class="lc-field lc-inline-field">
          <div class="lc-field-head" />
          <div class="lc-field-body">
            <el-input
              v-if="type === 'string'"
              v-model="activeData.__config__.defaultValue"
              :maxlength="activeData.__field__.length"
              clearable
              type="textarea"
              rows="3"
              show-word-limit
              resize="none"
            />
            <el-input
              v-else-if="type === 'number'"
              v-model="activeData.__config__.defaultValue"
              :maxlength="activeData.__field__.length"
              clearable
              type="number"
              rows="3"
              show-word-limit
              resize="none"
            />
            <el-date-picker
              v-else-if="type === 'date'"
              v-model="activeData.__config__.defaultValue"
              clearable
              type="date"
              placeholder="请选择日期"
              style="width: 100%;"
            />
          </div>
        </div>
        <div v-show="activeData.__config__.valueType==='list'" class="lc-field lc-inline-field">
          <div class="lc-field-head" />
          <div class="lc-field-body">
            <el-select v-model="activeData.__config__.defaultValue" :multiple="activeData.__field__.multiple" size="mini" clearable filterable>
              <el-option
                v-for="(item, index) in list"
                :key="index"
                :label="item[labelField]"
                :value="item[valueField]"
              />
            </el-select>
          </div>
        </div>
        <div v-show="activeData.__config__.valueType==='variable'" class="lc-field lc-inline-field">
          <div class="lc-field-head">变量名称</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.__config__.defaultValue" size="mini" clearable filterable>
              <el-option :value="null" label="空值" />
              <el-option v-for="item in defaultValueList" :key="item.value" :value="item.value" :label="item.label" />
            </el-select>
          </div>
        </div>
        <template v-if="activeData.__config__.valueType==='formula'">
          <div v-if="!activeData.__config__.valueFormula" class="lc-field lc-inline-field">
            <div class="lc-field-head" />
            <div class="lc-field-body">
              <div class="vs-formula" style="width: 100%;">
                <button class="vs-code-button vs-formula-trigger" @click="openFormulaModal()">编辑公式</button>
              </div>
            </div>
          </div>
          <div v-if="activeData.__config__.valueFormula" class="lc-field lc-inline-field">
            <div class="lc-field-head" />
            <div class="lc-field-body">
              <div class="ve-text-control" style="background: #ff8c33">
                <div style="line-height: 28px; padding: 0 4px;" @click="openFormulaModal()"> = <span>计算公式</span></div>
              </div>
            </div>
          </div>
          <!-- 公式编辑器 -->
          <JsFormula
            v-if="jsVisible"
            :visible.sync="jsVisible"
            :form-conf="formConf"
            :drawing-list="drawingList"
            :form="entity.form"
            :title="activeData.__config__.label"
            :value="activeData.__config__.valueFormula"
            @change="onChangeCode"
          />
        </template>
        <template v-if="activeData.__config__.valueType==='linkage'">
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">关联字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.__config__.refComponentModel" size="mini" clearable filterable>
                <el-option v-for="(item, index) in refComponentList" :key="index" :label="item.__config__.label" :value="item.__vModel__" />
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">赋值字段</div>
            <div class="lc-field-body">
              <el-select v-model="activeData.__config__.refComponentField" size="mini" clearable filterable>
                <el-option v-for="(item, index) in refComponentFields" :key="index" :label="item.path_label" :value="item.path_name" />
              </el-select>
            </div>
          </div>
          <div class="lc-field lc-inline-field">
            <div class="lc-field-head">数据联动<br>触发条件</div>
            <div class="lc-field-body">
              <el-radio-group v-model="activeData.__config__.refInitMode" class="ve-choice-control ve-compact">
                <el-radio-button :label="true" class="ve-option">仅初始化</el-radio-button>
                <el-radio-button :label="false" class="ve-option">前值发生改变后</el-radio-button>
              </el-radio-group>
            </div>
          </div>
        </template>
      </div>
    </div>
    <!--<div
      v-if="!!activeData && isLoaded"
      id="@design-TextField-bindFormula"
      class="lc-field lc-block-field"
    >
      <div class="lc-field-head">
        <lc-field-label title="计算公式" tooltip="属性：bindValue" :underline="true" />
      </div>
      <div class="lc-field-body">
        <el-input
          v-model="activeData.__config__.valueProvide.formula"
          clearable
          type="textarea"
          rows="3"
          show-word-limit
          resize="none"
        />
      </div>
    </div>-->
  </div>
</template>

<script>
import handleClipboard from "@/utils/clipboard"
import JsFormula from "@/components/ui/coder/JsFormula"
import DictApi from "@/api/system/DictApi";
import FormFieldApi from "@/api/metadata/FormFieldApi";

export default {
  name: 'SDefaultValue',
  components: {
    JsFormula
  },
  props: {
    entity: {
      required: true,
      type: Object
    },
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
    type: {
      type: String,
      default: ''
    },
    isDetail: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: false,
      list: [],
      linkagePopupVisible: false,
      jsVisible: false,
      valueTypeList: [
        {
          value: 'static',
          label: '常量'
        },
        {
          value: 'variable',
          label: '系统变量'
        },
        {
          value: 'list',
          label: '列表'
        },
        {
          value: 'formula',
          label: '公式编辑'
        },
        {
          value: 'linkage',
          label: '数据联动'
        }
      ]
    }
  },
  computed: {
    refComponentList() {
      return this.flatten(this.drawingList)
    },
    refComponentFields() {
      const comps = this.flatten(this.drawingList)
      const item = comps.find(e => e.__vModel__ === this.activeData.__config__.refComponentModel)
      return item && item.fetchFields || []
    },
    defaultValueList() {
      const items = []
      switch (this.activeData.__field__.type) {
        case "SELECT":
          break
        case "DATETIME":
          items.push({
            value: 'today',
            label: '系统时间'
          })
          break
        case "USER":
          items.push({
            value: 'user.id',
            label: '登录用户'
          })
          break
        case "ROLE":
          items.push({
            value: 'role.id',
            label: '登录用户主角色'
          })
          break
        case "ORGAN":
          items.push({
            value: 'organ.id',
            label: '登录用户所属组织'
          })
          break
        case "PROJECT":
          items.push({
            value: 'project.id',
            label: '当前项目'
          })
          break
      }
      return items
    },
    labelField() {
      return (this.isDetail ? this.activeData.__field__['labelField'] : this.activeData.__config__.labelField) || 'label'
    },
    valueField() {
      return (this.isDetail ? this.activeData.__field__['valueField'] : this.activeData.__config__.valueField) || 'value'
    }
  },
  watch: {
    'activeData.__vModel__': {
      handler(val) {
        this.load();
      }
    }
  },
  mounted() {
    this.load();
  },
  methods: {
    load() {
      if (this.isOptionList(this.activeData.__field__.type)) {
        this.getOptions()
      }
      const conf = this.activeData.__config__
      const field = this.activeData.__field__
      // conf.valueProvide = conf.valueProvide || { code: '' }
      if (field.multiple === true || conf.tagKey === 'checkbox' || conf.tagKey === 'select-multiple') {
        if (!Array.isArray(conf.defaultValue)) {
          const updatedActiveData = JSON.parse(JSON.stringify(this.activeData));
          updatedActiveData.__config__.defaultValue = [];
          this.$emit('update:activeData', updatedActiveData);
        }
      }
      this.$nextTick(() => {
        this.isLoaded = true
      })
    },
    openFormulaModal() {
      this.jsVisible = true;
    },
    onChangeCode(code) {
      const updatedActiveData = JSON.parse(JSON.stringify(this.activeData));
      updatedActiveData.__config__.valueFormula = code;
      updatedActiveData.__config__.defaultValue = '{计算公式}';
      this.$emit('update:activeData', updatedActiveData);
    },
    isPrimitive(type) {
      switch (type) {
        case 'TEXT':
        case 'TEXTAREA':
        case "CODE":
        case 'INTEGER':
        case 'DECIMAL':
        case 'NUMBER':
        case 'PRICE':
        case "CURRENCY":
        case "PERCENTAGE":
        case "DATETIME":
          return true
      }
      return false
    },
    isOptionList(type) {
      switch (type) {
        case "SELECT":
        case "CHECKBOX":
        case "RADIO":
        case "BOOLEAN":
          return true
      }
      return false
    },
    hasDefaultValue() {
      return true
    },
    copyClipboard(event) {
      const componentId = this.activeData && this.activeData.__config__.componentId || ''
      handleClipboard(componentId, event)
    },
    flatten(arr) {
      let result = [];
      if (Array.isArray(arr)) {
        arr.forEach(item => {
          if (item.__config__.tag === 'el-select' && item.__field__ && !!item.__field__.id) {
            result.push(item)
          }
          if (Array.isArray(item.__config__.children)) {
            result = result.concat(this.flatten(item.__config__.children))
          }
        })
      }
      return result
    },
    getOptions() {
      const that = this
      if (that.isAssociation) {
        // 关联表单，不显示
        that.list = [];
      } else {
        const field = that.activeData.__field__
        if (field) {
          if (field.isDict) {
            DictApi.listByKey(field.dictKey).then(res => {
              that.list = res.data.rows || []
            })
          } else {
            FormFieldApi.getById(field.id).then(res => {
              if (res.data.success) {
                if (field.options) {
                  try {
                    that.list = JSON.parse(field.options)
                  } catch (e) {
                    that.list = this.activeData.__slot__.options || []
                  }
                }
              } else {
                that.list = []
              }
            })
          }
        }
      }
    },
    getDSItemLabel(item) {
      let type = ''
      switch (item && item.type || "") {
        case "URI":
          type = "参数"
          break
        case "VALUE":
          type = "变量"
          break
        case "REMOTE":
          type = "远程"
          break
        case "FUNCTION":
          type = "函数"
          break
      }
      return `${type} ${item.name}`;
    }
  }
}
</script>
