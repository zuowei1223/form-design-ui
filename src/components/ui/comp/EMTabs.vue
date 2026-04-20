<template>
  <div
    :size="formConf.size"
    :span="config.span"
    class="em-tabs"
    style="width:100%; background: #fff; border: 1px solid #f7f7f7; border-radius: 4px;"
  >
    <el-tabs
      :ref="item.__config__.componentId"
      v-model="config.activeItem"
      :type="item.shape"
      :size="item.size"
      :closable="item.closable"
      :tab-position="item.tabPosition"
      class="design-tab-layout design-layout-body"
    >
      <template v-for="(tab) in itemChildren">
        <el-tab-pane v-if="tab.hidden!==true" :ref="tab.__config__.componentId" :key="tab.__config__.componentId" :label="tab.__config__.label" :name="tab.__config__.componentId">
          <template v-for="(item, index) in tab.__config__.children">
            <render-item v-if="item.__config__ && item.hidden!==true" :key="index" :current-item="item" :form-conf="formConf" :drawing-list="drawingList" :entity="entity" />
          </template>
        </el-tab-pane>
      </template>
    </el-tabs>
    <div class="clear" />
  </div>
</template>
<script>
import EMCommon from "@/components/ui/form/js/EMCommon";
import RenderItem from "@/components/SFormDesign/build/RenderItem";
import RoleApi from "@/api/system/RoleApi";

export default {
  name: 'EMTabs',
  components: {
    RenderItem
  },
  mixins: [EMCommon],
  data() {
    return {
      itemChildren: []
    }
  },
  mounted() {
    this.obtainItemChildren()
  },
  methods: {
    obtainItemChildren() {
      const that = this;
      const tabPermitCodes = [];
      (that.item.__config__.children).forEach(tab => {
        if (tab.permit && tab.permitForm) {
          tabPermitCodes.push(tab.permitForm)
        }
      })
      that.itemChildren = [];
      RoleApi.getFormAuthority(tabPermitCodes).then(res => {
        (that.item.__config__.children).forEach(tab => {
          if (tab.permit && tab.permitForm) {
            if ((res.data.rows || []).findIndex(x => x.formId === tab.permitForm && x.authorized) > -1) {
              that.itemChildren.push(tab)
            }
          } else {
            that.itemChildren.push(tab)
          }
        })
      });
    }
  }
}
</script>
