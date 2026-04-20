<template>
  <div
    v-bind="$attrs"
    class="lc-field lc-accordion-field"
    style="padding-top: 5px;"
    v-on="$listeners"
    @click="toggleClass($event, 'lc-field-is-collapsed')"
  >
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      <span>配置查询条件（属性：filters)</span>
      <el-button type="text" size="mini" style="margin-right: 10px;" @click="onShowCondition($event)"> 编 辑</el-button>
    </div>
    <div class="lc-field-body my-field-condition-section">
      <div v-if="auditorFilterName" class="conditions">
        <p class="item">
          <span class="left">审核字段：</span>
          <span class="right">{{ auditorFilterName }}</span>
        </p>
      </div>
      <div v-if="conList.length > 0" class="conditions">
        <template v-for="(orItem, orIndex) in conList">
          <div v-if="orIndex > 0" :key="orIndex" class="item-div"><p class="item or-item">或（or）</p></div>
          <div :key="orItem.id" class="item-div">
            <p v-for="andItem in orItem.items" :key="andItem.id" class="item">
              <span class="and">且（and）</span>
              <span class="left" :title="andItem.fieldLabel"> {{ andItem.fieldLabel }} </span>
              <span class="operator">{{ andItem.opLabel }}</span>
              <span class="right">
                <template v-if="andItem.valueType==='entity'">${entity.{{ andItem.valueField }}}</template>
                <template v-else-if="andItem.valueType==='variable'">${entity.{{ andItem.variableName }}}</template>
                <template v-for="(v, vIndex) in andItem.valueLabels || []" v-else>
                  {{ vIndex > 0 ? ',' : '' }}<span style="color: #2a304d;">{{ v }}</span>
                </template>
              </span>
            </p>
          </div>
        </template>
      </div>
    </div>
    <EMFieldCondition
      v-if="showCondition"
      :visible.sync="showCondition"
      :form-conf="formConf"
      :con="activeData.queryParams.conList"
      :con-filter="activeData.queryParams.conFilter"
      :form-code="formCode"
      :value-form-code="entity.form.code"
      @change="onSetCondition"
    />
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: "ColumnFieldCondition",
  props: {
    formConf: {
      required: true,
      type: Object
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      required: true
    },
    formCode: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      showCondition: false
    }
  },
  computed: {
    conList() {
      const params = this.activeData.queryParams
      return params && params.conList || []
    },
    auditorFilterName() {
      const params = this.activeData.queryParams
      return params && params.conFilter && params.conFilter.isAudited ? params.conFilter.auditFieldName : null
    }
  },
  methods: {
    onShowCondition($event) {
      $event.stopPropagation()
      this.showCondition = true;
    },
    onSetCondition(conFilter, conList, felContent) {
      this.activeData.queryParams.conList = conList
      this.$set(this.activeData.queryParams, 'conFilter', conFilter)
      this.$set(this.activeData.queryParams, 'conList', conList)
      this.$set(this.activeData.queryParams, 'felContent', felContent)
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
<style lang="scss">
  .my-field-condition-section {
    .conditions {
      margin-bottom: 16px;

      .item-div {
        margin: 0;
        padding: 0;

        p.item {
          margin-bottom: 5px;

          .and {
            color: #919eab;
          }

          .left {
            font-weight: 700;
            vertical-align: middle;
            color: #49525c;
            margin-left: 5px;
          }

          .operator {
            min-width: 40px;
            color: #49535c;
            vertical-align: middle;
            margin-left: 5px;
          }

          .right {
            font-weight: 700;
            color: #49525c;
            vertical-align: middle;
            word-break: break-all;
            margin-left: 5px;
          }
        }
      }

      .or-item {
        width: 100%;
        line-height: 32px;
        margin: 8px 0;
        border-bottom: 1px solid #eee;
        color: #919eab;
        font-weight: 700;
      }

    }
  }
</style>
