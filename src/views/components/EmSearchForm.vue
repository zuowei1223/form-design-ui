<template>
  <div v-show="!collapse" class="search-wrap">
    <el-form
      v-if="isLoaded"
      ref="searchForm"
      label-width="100px"
      :label-position="searchConf.labelPosition"
      :model="entity"
      class="mt-form deep-form search-form"
      style="padding: 0 15px;"
    >
      <el-row :gutter="40" class="seachList">
        <el-col
          v-for="(item, index) in drawingList"
          :key="index"
          :span="item.__config__.span || 8"
          class="next-form-item next-top next-medium deep-form-field deep-text-form-field"
        >
          <el-form-item
            :label="item.__config__.label + '：'"
            size="mini"
            :prop="itemProp(item)"
            :class="[isRadio(item) || isCheck(item) ? 'is-check' : '', 'next-form-item-control', index+1 !=drawingList.length ? 'isDashed' : '']"
          >
            <!-- <div style="height: 36px;display: flex;align-items: center;float: left;">
              <div class="all-text" :class="[ allTextList[index].isCheck ? 'is-text-check' : '']" style="" @click="allTextList[index].isCheck = !allTextList[index].isCheck">
                全部
                <div class="tag" v-show="allTextList[index].isCheck">
                  <i class="el-icon-check" style="color: #fff;top: -10px;position: relative;left: -3px;"></i>
                </div>
              </div>
            </div> -->
            <EMInput
              v-if="item.__config__.tag==='el-input'"
              :ref="item.__config__.componentId"
              :item="item"
              :config="item.__config__"
              :form-conf="searchConf"
              :entity="entity"
              :is-search-form="true"
            />
            <EMDatePicker
              v-else-if="item.__config__.tag==='el-date-picker'"
              :ref="item.__config__.componentId"
              :item="item"
              :config="item.__config__"
              :form-conf="searchConf"
              :entity="entity"
              :is-search-form="true"
              @change="doSearch"
            />
            <EMSelect
              v-else-if="isSelect(item)"
              :ref="item.__config__.componentId"
              :item="item"
              :config="item.__config__"
              :form-conf="searchConf"
              :entity="entity"
              :is-search-form="true"
              @change="doSearch"
            />
            <EMRadioGroup
              v-else-if="isRadio(item)"
              :ref="item.__config__.componentId"
              :item="item"
              :config="item.__config__"
              :form-conf="searchConf"
              :entity="entity"
              :border="item.showBorder"
              :is-search-form="true"
              mode="button"
              class="search-group-items"
              @change="doSearch"
            />
            <EMCheckboxGroup
              v-else-if="isCheck(item)"
              :ref="item.__config__.componentId"
              :item="item"
              :config="item.__config__"
              :form-conf="searchConf"
              :entity="entity"
              :border="item.showBorder"
              :is-search-form="true"
              mode="button"
              class="search-group-items"
              @change="doSearch"
            />
            <!-- <EMCheckboxGroup
              v-else-if="isCheck(item)"
              :ref="item.__config__.componentId"
              :item="item"
              :config="item.__config__"
              :form-conf="searchConf"
              :entity="entity"
              :border="item.showBorder"
              :is-search-form="true"
              mode="button"
              class="search-group-items"
            /> -->
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- <div v-if="searchConf.showSearchButton" class="search-buttons"> -->
    <div class="search-buttons">
      <el-button size="mini" type="primary" @click="doSearch">查询</el-button>
      <el-button size="mini" @click="onReset()">重置查询</el-button>
      <el-button size="mini" @click="onCancel()">取消</el-button>
    </div>
  </div>
</template>
<script>
import { deepClone, isFunction } from "@/utils"
import ObjectForm from "@/views/xpm/object/mixins/ObjectForm.js";
import ObjectFormEdit from "@/views/xpm/object/mixins/ObjectFormEdit.js";

let defaultData

export default {
  name: 'EmSearchForm',
  components: {},
  mixins: [ObjectForm, ObjectFormEdit],
  props: {
    formCode: {
      type: String,
      default: ''
    },
    formConf: {
      type: Object,
      default: () => {}
    },
    conf: {
      type: Object,
      default: () => {
      }
    },
    columns: {
      type: Array,
      default: () => []
    },
    searchFields: {
      type: Array,
      default: () => []
    },
    isFinalForm: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: false,
      collapse: false,
      entity: {},
      searchConf: {
        labelWidth: 90,
        labelPosition: 'left',
        showRows: 2,
        showCols: 2,
        items: []
      },
      drawingList: [],
      allTextList: [] // 全部文本选择判断
    }
  },
  mounted() {
    this.onCompLoad()
  },
  methods: {
    onCompLoad() {
      const that = this
      defaultData = {}
      Object.assign(that.searchConf, that.conf.searchForm || {})
      that.drawingList = that.searchConf.items || []
      that.drawingList.forEach(x => {
        if (x.__field__ && x.__field__.multiple) {
          defaultData[x.__vModel__] = []
        } else {
          defaultData[x.__vModel__] = null
        }
      })
      that.drawingList.forEach(() => {
        that.allTextList.push({ isCheck: true })
      })
      if (that.isProjectHome) {
        that.$store.dispatch('project/getProject', that.projectId).then(project => {
          that.project = project
          that.entity = deepClone(defaultData)
          that.setDefaultValue()
          that.isLoaded = true
          this.$emit('search', this.entity)
        })
      } else {
        that.entity = deepClone(defaultData)
        that.setDefaultValue()
        that.isLoaded = true
        this.$emit('search', this.entity)
      }
    },
    itemProp(item) {
      const name = item.__vModel__
      if (name && name.indexOf(".") > 0) {
        return null
      }
      return item.__vModel__
    },
    doSearch() {
      this.$emit('search', this.entity)
    },
    doCollapse(collapse) {
      this.collapse = !collapse
      if (this.formConf && this.formConf.$rootScope && isFunction(this.formConf.$rootScope.resize)) {
        this.formConf.$rootScope.resize()
      }
    },
    onReset() {
      this.$refs.searchForm.resetFields()
      this.$emit('search', this.entity)
    },
    onCancel() {
      // this.$refs.searchForm.resetFields()
      this.$emit('cancel')
    },
    toggleCollapse() {
      this.doCollapse(this.collapse)
    },
    isSelect(item) {
      return item.__config__.tag === 'el-select' && item.optionMode !== 'tag'
    },
    isRadio(item) {
      return item.__field__.multiple !== true && (item.__config__.tag === 'el-radio-group' || item.__config__.tag === 'el-select' && item.optionMode === 'tag')
    },
    isCheck(item) {
      return item.__config__.tag === 'el-checkbox-group' || (item.__config__.tag === 'el-radio-group' || item.__config__.tag === 'el-select' && item.optionMode === 'tag' && item.__field__.multiple === true)
    }
  }
}
</script>
<style lang="scss" scoped>
  .search-wrap {
    display: flex;
    flex-direction: column;
    .search-form {
      min-width: 800px;
      flex: 1;

      .next-form-item {
        margin-bottom: 0;
        min-height: 28px;

        ::v-deep {
          .el-form-item {
            margin-bottom: 2px;
            .el-form-item__content {
              // line-height: 1em;
              line-height: 36px !important;

              ::before {
                line-height: 1em;
              }
            }

            .el-form-item__label {
              font-weight: 500;
              font-size: 14px;
              margin-bottom: 0;
              height: 36px;
              line-height: 36px;
              color: #777;
            }
          }
          .isDashed {
            border-bottom: 1px dashed #e7e7eb;
          }
          .el-checkbox {
            // border: none !important;
            max-width: 260px;
            // overflow: hidden;
            vertical-align: top;
            text-overflow: ellipsis;
            white-space: nowrap;
            height: 22px;
            // line-height: 22px;
            padding: 0 10px;
            border-radius: 2px;
            cursor: pointer;
            display: inline-block;
            margin: 5px 25px 5px 0;
            float: left;
            border: 1px solid transparent;
            position: relative;
            font-size: 13px;
            display: flex;
            align-items: center;

            .el-checkbox__label {
              height: 24px !important;
              color: #222 !important;
              font-size: 14px;
              padding: 0;
            }
          }

          .el-checkbox.is-checked {
            color: #222 !important;
            background-color: transparent !important;
            border: 1px solid #588BFF !important;

          }
        }
      }

      .next-form-item-control {
        height: auto;
        min-height: 28px;
      }

      .search-group-items::v-deep {

        .el-radio-group,
        .el-checkbox-group {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          min-height: 36px;
          width: 100%;
          flex-wrap: wrap;
        }

        .el-radio,
        .el-checkbox {
          // width: 100px;
          // margin-right: 10px;
          // text-align: center;
          // border: 1px solid #eaeaea;
          // background-color: #fefefe;
          // border-radius: 4px;
          // height: 24px;
          // display: flex;
          // align-items: center;
          // justify-content: center;

          &:hover {
            // background-color: #f5f5f5;
            // border-color: #d6d6d6;
            border-color: #34a6f8;
          }

          .el-radio__label,
          .el-checkbox__label {
            font-size: 14px;
            line-height: 24px;
          }

          .el-radio__input,
          .el-checkbox__input {
            display: none;
          }

          &.is-checked {
            color: #fff;
            background-color: var(--primary-bg-color);
            border-color: var(--primary-bg-color);

            .el-radio__label,
            .el-checkbox__label {
              color: #fff;
            }
          }
        }
      }
    }

    .search-buttons {
      // display: flex;
      // justify-content: flex-end;
      // align-items: end;
      // padding-bottom: 8px;
      // width: 200px;

      display: flex;
      justify-content: flex-start;
      align-items: center;
      padding-top: 8px;
      border-top: 1px solid #E7E7EB;
      padding-left: 11px;
      padding-bottom: 8px;
    }
    .all-text {
      max-width: 260px;
      overflow: hidden;
      vertical-align: top;
      text-overflow: ellipsis;
      white-space: nowrap;
      // height: 36px;
      padding: 0 10px;
      border-radius: 2px;
      cursor: pointer;
      margin: 0px 25px 0px 0;
      float: left;
      border: 1px solid transparent;
      position: relative;
      font-size: 13px;
      // display: flex;
      // align-items: center;
      color: #222;
      height: 22px;
      display: flex;
      align-items: center;
    }
    .all-text:hover {
      border-color: #34a6f8;
    }
    .is-text-check {
      border-color: #588BFF;
    }
    .tag {
      position: absolute;
      right: 0;
      top: 0;
      width: 0;
      height: 0;
      border-color: #588BFF #588BFF transparent transparent;
      border-style: solid;
      border-width: 7px;
      color: #fff;
    }
  }
</style>
