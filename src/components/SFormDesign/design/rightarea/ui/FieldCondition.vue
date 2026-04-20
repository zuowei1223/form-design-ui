<template>
  <div
    id="@design-FieldCondition"
    class="lc-field lc-accordion-field"
    v-bind="$attrs"
    v-on="$listeners"
    @click="toggleClass($event, 'lc-field-is-collapsed')"
  >
    <div class="lc-field-head">
      <span>配置查询条件（属性：filters)</span>
      <el-link style="line-height: 14px; color: #ff8000; font-size: 12px; padding: 0 4px; margin-right: 10px;" @click.stop="onShowCondition">设置</el-link>
    </div>
    <div class="lc-field-body my-field-condition-section">
      <div v-if="activeData.__field__.type==='USER' && userScopeLabels.length > 0" class="conditions user">
        <p class="item">
          <span class="left">用户范围：</span>
          <span
            v-for="(scope, index) in userScopeLabels"
            :key="index"
            class="right"
            style="font-weight: bold; padding: 2px;"
          >
            <span v-if="index > 0" class="and" style="padding: 2px; color: #108ee9">或（or）</span>
            {{ scope }}
          </span>
        </p>
      </div>
      <div v-else-if="auditorFilterName" class="conditions auditor">
        <p class="item">
          <span class="left">审核字段：</span>
          <span class="right">{{ auditorFilterName }}</span>
        </p>
      </div>
      <div v-if="conList.length > 0" class="conditions con-list">
        <template v-for="(orItem, orIndex) in conList">
          <div v-if="orIndex > 0" :key="orItem.id + '_or_' + orIndex" class="item-div"><p class="item or-item">或（or）</p></div>
          <div :key="orItem.id + '_orr_' + orIndex" class="item-div">
            <p v-for="(andItem, andIndex) in orItem.items" :key="andItem.id + '_and_' + andIndex" class="item">
              <span class="and">且（and）</span>
              <span class="left" :title="andItem.fieldLabel"> {{ andItem.fieldLabel }} </span>
              <span class="operator">{{ andItem.opLabel }}</span>
              <span class="right">
                <template v-if="andItem.valueType==='entity'">${entity.{{ andItem.valueField }}}</template>
                <template v-else-if="andItem.valueType==='variable'">${entity.{{ andItem.variableName }}}</template>
                <template v-for="(v, vIndex) in andItem.valueLabels || []" v-else>
                  {{ vIndex > 0 ? ',' : '' }}<span :key="vIndex" style="color: #2a304d;">{{ v }}</span>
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
      :field="activeData.__field__"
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
import { UserScopes } from "@/fx/data/UserScope";

export default {
  name: "FieldCondition",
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
    userScopeLabels() {
      const conFilter = this.activeData.queryParams && this.activeData.queryParams.conFilter || null
      if (conFilter && conFilter.withUserScope === true && conFilter.userScopes.length > 0) {
        return conFilter.userScopes.map(value => UserScopes.find(e => e.value === value).label)
      }
      return []
    },
    auditorFilterName() {
      const conFilter = this.activeData.queryParams && this.activeData.queryParams.conFilter || null
      return conFilter && conFilter.isAudited ? conFilter.auditFieldName : null
    }
  },
  mounted() {
    // console.log(this.activeData)
  },
  methods: {
    onShowCondition() {
      this.showCondition = true;
    },
    onSetCondition(conFilter, conList, felContent) {
      const vm = this
      vm.activeData.queryParams.conList = conList
      vm.$set(vm.activeData.queryParams, 'conFilter', conFilter)
      vm.$set(vm.activeData.queryParams, 'conList', conList)
      vm.$set(vm.activeData.queryParams, 'felContent', felContent)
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
