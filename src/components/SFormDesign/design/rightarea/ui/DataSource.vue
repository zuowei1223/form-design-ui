<template>
  <div
    v-if="!!activeData && isLoaded"
    class="lc-field lc-accordion-field"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <div class="lc-field-head" style="width: 100%; position: relative;">
      <div class="lc-label">
        <div class="lc-field-title" style="flex: 1;">
          <el-link type="primary">{{ title }}</el-link>
          <el-link
            v-if="!isAssociation || activeData.__field__.isDict"
            type="primary"
            style="position: absolute; right: 10px; color: #FF8000"
            @click="getOptions"
          >点击刷新</el-link>
        </div>
      </div>
    </div>
    <div v-if="!isAssociation" class="lc-field-body">
      <div class="lc-setter-mixed">
        <div class="vs-list vs-list-thin">
          <div class="ve-sortable vs-list-box" :animation="340">
            <div v-for="(item, index) in list" :key="index" class="ve-sortable-card">
              <div class="vs-listitem">
                <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                </div>
                <div
                  v-if="multiple !== true"
                  class="ve-icon-button ve-icon-button-default vs-action-check"
                  :class="{'vs-checked active': isRadioState(item) }"
                  @click="setRadioState(item)"
                >
                  <svg-icon class-name="ve-svgicon" icon-class="vs-action-radio" />
                </div>
                <div
                  v-else
                  class="ve-icon-button ve-icon-button-default vs-action-check"
                  :class="{'vs-checked active': item.id === activeData.__config__.defaultValue }"
                  @click="setCheckedState(item)"
                >
                  <svg-icon v-if="!isCheckedState(item)" class-name="ve-svgicon" icon-class="vs-action-check" />
                  <svg-icon v-if="isCheckedState(item)" class-name="ve-svgicon" icon-class="vs-action-checked" />
                </div>
                <div class="vs-listitem-body" style="margin-right: 45px;">{{ item.label }}</div>
                <div class="vs-listitem-actions">
                  <div v-if="activeData.__field__.isDict===true" class="ve-icon-button ve-icon-button-default vs-action-edit" title="编辑">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-edit" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div id="@design-valueField" class="lc-field lc-inline-field">
      <div class="lc-field-head">值字段</div>
      <div class="lc-field-body">
        <el-select v-model="activeData.__config__.valueField" filterable size="mini">
          <el-option v-for="(option, index) in fieldList" :key="index" :label="option[labelField]" :value="option[valueField]">
            <span style="float: left">{{ option[labelField] }}</span>
            <span style="float: right; color: #8492a6; font-size: 13px">{{ option[valueField] }}</span>
          </el-option>
        </el-select>
      </div>
    </div>
    <div id="@design-labelField" class="lc-field lc-inline-field">
      <div class="lc-field-head">显示字段</div>
      <div class="lc-field-body">
        <div class="lc-setter-mixed">
          <el-select v-model="activeData.__config__.labelFieldList" :multiple="true" filterable size="mini">
            <el-option v-for="(option, index) in fieldList" :key="index" :label="option[labelField]" :value="option[valueField]">
              <span style="float: left">{{ option[labelField] }}</span>
              <span style="float: right; color: #8492a6; font-size: 13px">{{ option[valueField] }}</span>
            </el-option>
          </el-select>
          <set-action :entity="entity" :form-conf="formConf" :active-data="activeData" :value-path="activeData.__config__" name="labelFieldBind" />
        </div>
      </div>
    </div>
    <SelectDialogConf v-if="isAssociationObject" :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <template v-if="isAssociation">
      <FieldCondition :form-conf="formConf" :active-data="activeData" :entity="entity" :form-code="activeData.__field__.associatedForm.code" />
      <div id="@design-DataSourceFetchFields" class="lc-field lc-block-field">
        <div class="lc-field-head"><span>Fetch字段</span></div>
        <div class="lc-field-body">
          <div v-if="activeData.fetchFields.length > 0" class="vs-list vs-list-thin" style="width: 100%; margin: 5px;">
            <draggable class="ve-sortable vs-list-box" group="FetchGroup" :animation="340" :list="activeData.fetchFields">
              <div v-for="item in activeData.fetchFields" :key="item.id">
                <div class="ve-sortable-card">
                  <div class="vs-listitem">
                    <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler" style="width: 20px;">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                    </div>
                    <div class="vs-listitem-body" style="margin-right: 45px;">
                      <ul class="vs-list-title">
                        <li class="vs-text-control" style="width: 50%;">
                          <div class="engine-field-body">
                            <el-input v-model="item.path_label" size="mini" :readonly="true" />
                          </div>
                          <div class="engine-field-foot" />
                        </li>
                        <li class="vs-text-control" style="width: 50%;">
                          <div class="engine-field-body">
                            <el-input v-model="item.path_name" size="mini" :readonly="true" />
                          </div>
                          <div class="engine-field-foot" />
                        </li>
                      </ul>
                    </div>
                    <div class="vs-listitem-actions">
                      <div v-if="item.required !== true" class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click.stop="delFetchField(item)">
                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </draggable>
          </div>
          <div class="vs-list-buttons">
            <button class="vs-code-button" @click="()=>{this.fieldVisible = true}">添加字段</button>
          </div>
        </div>
      </div>
      <div id="@design-DataSortOrderFields" class="lc-field lc-block-field">
        <div class="lc-field-head">
          <span>排序字段（属性：orders)</span>
          <div style="right: 16px; top: 6px; transform: none; position: absolute;">
            <el-link style="line-height: 14px; color: #ff8000; font-size: 12px; padding: 0 4px; margin-right: 10px;" @click.stop="handleAddOrder">设置</el-link>
          </div>
        </div>
        <div class="lc-field-body">
          <div class="lc-setter-mixed">
            <div class="vs-list">
              <draggable
                v-if="activeData.__field__.sorts.length > 0"
                class="ve-sortable vs-list-box"
                group="SGridColumnsGroup"
                :animation="340"
                :list="activeData.__field__.sorts"
              >
                <div v-for="column in activeData.__field__.sorts" :key="column.__path_name__" class="ve-sortable-card">
                  <div class="vs-listitem">
                    <div draggable="true" class="ve-icon-button ve-icon-button-default vs-listitem-handler">
                      <svg-icon class-name="ve-svgicon" icon-class="vs-action-drag" />
                    </div>
                    <div class="vs-listitem-body" style="margin-right: 45px;">
                      <ul class="vs-list-title">
                        <li class="vs-text-control" style="width: 50%;">
                          <div class="engine-field-body">
                            <el-input v-model="column.__path_label__" size="mini" placeholder="请输入" :readonly="true" />
                          </div>
                          <div class="engine-field-foot" />
                        </li>
                        <li class="vs-text-control" style="width: 50%;">
                          <div class="engine-field-body">
                            <el-select v-model="column.order" size="mini" placeholder="请输入">
                              <el-option label="升序" value="asc" />
                              <el-option label="降序" value="desc" />
                            </el-select>
                          </div>
                          <div class="engine-field-foot" />
                        </li>
                      </ul>
                    </div>
                    <div class="vs-listitem-actions">
                      <div class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="handleRemoveOrder(column)">
                        <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                      </div>
                    </div>
                  </div>
                </div>
              </draggable>
              <div v-else style="text-align: left; color: #1890ff; padding: 4px;">未设置排序字段</div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <div v-if="isAssociation && activeData.__config__.tag==='el-select'" class="lc-field lc-block-field">
      <div class="lc-field-head">下拉树配置（属性：tree)</div>
      <div class="lc-field-body">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">启用树形</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.isTree" @change="isTreeChange" />
          </div>
        </div>
      </div>
      <template v-if="activeData.isTree===true && activeData.treeProps">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">自动展开</div>
          <div class="lc-field-body">
            <el-switch v-model="activeData.treeProps.isExpandAll" />
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">树结构数据构建</div>
          <div class="lc-field-body">
            <el-radio-group v-model="activeData.treeProps.isServerTree" size="mini">
              <el-radio-button :label="true">后台</el-radio-button>
              <el-radio-button :label="false">前台</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">Id字段</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.treeProps.idField" filterable size="mini">
              <el-option v-for="item in fieldList" :key="item.column_name" :label="item.label" :value="item.column_name">
                <span style="float: left">{{ item.label }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">显示字段</div>
          <div class="lc-field-body">
            <div class="lc-setter-mixed">
              <el-select v-model="activeData.treeProps.treeField" filterable size="mini">
                <el-option v-for="item in fieldList" :key="item.id" :label="item.label" :value="item.column_name">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
                </el-option>
              </el-select>
              <set-action :entity="entity" :form-conf="formConf" :active-data="activeData" :value-path="activeData.treeProps" name="treeFieldBind" style="height: 24px;" />
            </div>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">迭代字段</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.treeProps.parentField" filterable size="mini">
              <el-option v-for="item in fieldList" :key="item.id" :label="item.label" :value="item.column_name">
                <span style="float: left">{{ item.label }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
              </el-option>
            </el-select>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">Children</div>
          <div class="lc-field-body">
            <el-input v-model="activeData.treeProps.childrenField" size="mini" :readonly="true" />
          </div>
        </div>
      </template>
    </div>
    <EmFormField
      v-if="fieldVisible===true"
      :visible.sync="fieldVisible"
      :multiple="true"
      :form-code="activeData.__field__.associatedFormId"
      @change="handleChangeField"
    />
    <EmFormField
      v-if="orderVisible===true"
      :visible.sync="orderVisible"
      :multiple="true"
      :is-leaf="true"
      :form-code="activeData.__field__.associatedFormId"
      :columns="activeData.orders"
      @change="onAddOrder"
    />
  </div>
</template>
<script>
import draggable from "vuedraggable";
import DictApi from "@/api/system/DictApi";
import { deepClone } from "@/utils";
import { isString } from "@/utils/validate";
import FormFieldApi from "@/api/metadata/FormFieldApi";
import EmFormField from "@/views/components/EmFormField";
import FieldCondition from "./FieldCondition";
import { defaultQueryParams, defaultTreeProps } from "@/components/SFormDesign/config/form/constants";

export default {
  name: "SDataSource",
  components: {
    draggable,
    EmFormField,
    FieldCondition
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    multiple: {
      type: Boolean,
      default: false
    },
    entity: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isLoaded: false,
      title: '',
      labelField: 'label',
      valueField: 'value',
      list: [],
      fieldList: [],
      fieldVisible: false,
      orderVisible: false
    }
  },
  computed: {
    isAssociation() {
      return isString(this.activeData.__field__.associatedFormId)
    },
    isAssociationObject() {
      return isString(this.activeData.__field__.associatedFormId) || this.activeData.__field__.isDict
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
      this.getTitle();
      this.getOptions();
      this.getFieldList();
      if (this.isAssociation) {
        this.activeData.fetchFields = Array.isArray(this.activeData.fetchFields) ? this.activeData.fetchFields : []
        if (!this.activeData.queryParams) {
          this.$set(this.activeData, 'queryParams', deepClone(defaultQueryParams))
        }
      }
      this.$nextTick(() => {
        this.isLoaded = true
      })
    },
    getTitle() {
      if (this.isAssociation) {
        this.title = `关联表单(${this.activeData.__field__.assFormName})`;
        this.activeData.__field__.sorts = this.activeData.__field__.sorts || []
      } else {
        if (this.activeData.__field__.isDict === true) {
          this.title = `数据字典：${this.activeData.__field__.dictKey}`
        } else {
          this.title = '自定义选项卡(字段定义中维护)'
        }
      }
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
              that.$set(that.activeData.__slot__, 'options', that.list)
            })
          } else {
            FormFieldApi.getById(field.id).then(res => {
              if (res.data.success) {
                if (res.data.model.options) {
                  try {
                    that.list = JSON.parse(res.data.model.options)
                  } catch (e) {
                    that.list = this.activeData.__slot__.options || []
                  }
                }
              } else {
                that.list = []
              }
              that.$set(that.activeData.__slot__, 'options', that.list)
            })
          }
        }
      }
    },
    getFieldList() {
      if (this.isAssociation) {
        // 查找关联表的字段
        const formId = this.activeData.__field__.associatedFormId
        if (formId) {
          FormFieldApi.getFieldTree(formId, 1).then(res => {
            this.fieldList = res.data.children || [];
            this.fieldList.forEach(e => {
              e.value = e.name;
            });
          });
        }
      } else {
        if (this.activeData.__field__.isDict === true) {
          this.fieldList = [{ label: "label", value: "label" }, { label: "id", value: "id" }];
        } else {
          this.fieldList = [{ label: "label", value: "label" }, { label: "value", value: "value" }];
        }
      }
    },
    handleChangeField(selected) {
      selected.forEach(e => {
        this.activeData.fetchFields.push({
          id: e.id,
          path_name: e.__path_name__,
          path_label: e.__path_label__
        })
      })
    },
    handleAddFetch() {
      this.fieldVisible = true
    },
    delFetchField(field) {
      const index = this.activeData.fetchFields.findIndex(e => e.id === field.id)
      this.activeData.fetchFields.splice(index, 1)
    },
    isRadioState(item) {
      const field = this.activeData.__field__
      if (field) {
        if (field.isDict) {
          return this.activeData.__config__.defaultValue === item.id
        } else {
          return this.activeData.__config__.defaultValue === item.value
        }
      }
    },
    isCheckedState(item) {
      const field = this.activeData.__field__
      const conf = this.activeData.__config__
      if (field) {
        if (!Array.isArray(conf.defaultValue)) {
          this.$set(conf, 'defaultValue', [])
        }
        if (field.isDict) {
          return conf.defaultValue.findIndex(e => e === item.id) > -1
        } else {
          return conf.defaultValue.findIndex(e => e === item.value) > -1
        }
      }
    },
    setRadioState(item) {
      const field = this.activeData.__field__
      const conf = this.activeData.__config__
      if (field) {
        if (field.isDict) {
          conf.defaultValue = item.id
          conf.defaultValueShow = item.label
        } else {
          conf.defaultValue = item.value
          conf.defaultValueShow = item.label
        }
      } else {
        conf.defaultValue = null
      }
    },
    setCheckedState(item) {
      const field = this.activeData.__field__
      const conf = this.activeData.__config__
      this.$set(conf, 'defaultValueShow', [])
      if (field) {
        if (!Array.isArray(conf.defaultValue)) {
          this.$set(conf, 'defaultValue', [])
        }
        if (field.isDict) {
          const index = conf.defaultValue.findIndex(e => e === item.id);
          if (index > -1) {
            conf.defaultValue.splice(index, 1)
          } else {
            conf.defaultValue.push(item.id)
          }
          this.list.forEach(e => {
            if (conf.defaultValue.findIndex(x => x === e.id) !== -1) {
              conf.defaultValueShow.push(e.label)
            }
          })
        } else {
          const index = conf.defaultValue.findIndex(e => e === item.value);
          if (index > -1) {
            conf.defaultValue.splice(index, 1);
          } else {
            conf.defaultValue.push(item.value);
          }
          this.list.forEach(e => {
            if (conf.defaultValue.findIndex(x => x === e.item) !== -1) {
              conf.defaultValueShow.push(e.label)
            }
          })
        }
      }
    },
    handleAddOrder() {
      this.orderVisible = true
    },
    handleRemoveOrder(item) {
      const index = this.activeData.__field__.sorts.findIndex(e => e.__path_name__ === item.__path_name__)
      if (index > -1) {
        this.activeData.__field__.sorts.splice(index, 1)
        this.$nextTick(() => {
          this.onLoad()
        })
      }
    },
    onAddOrder(fields) {
      fields.forEach(item => {
        const index = this.activeData.__field__.sorts.findIndex(e => e.__path_name__ === item.__path_name__)
        if (index === -1) {
          this.activeData.__field__.sorts.push({
            id: item.id,
            name: item.name,
            type: item.type,
            __path_name__: item.__path_name__,
            __path_label__: item.__path_label__,
            prop: item.__path_name__,
            order: 'asc'
          })
        }
      })
    },
    isTreeChange() {
      if (this.activeData.isTree) {
        this.$nextTick(() => {
          this.activeData.treeProps = this.activeData.treeProps || defaultTreeProps
        })
      }
    }
  }
}
</script>
