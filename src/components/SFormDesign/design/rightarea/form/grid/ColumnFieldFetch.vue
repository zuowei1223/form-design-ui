<template>
  <div v-bind="$attrs" class="lc-field lc-block-field" v-on="$listeners">
    <div class="lc-field-head">Fetch字段</div>
    <div class="lc-field-body">
      <div class="vs-list vs-list-thin" style="width: 100%; margin: 5px;">
        <draggable class="ve-sortable vs-list-box" group="FetchGroup" :animation="340" :list="activeData.fetchFields">
          <div v-for="item in activeData.fetchFields" :key="item.id" class="ve-sortable vs-list-box">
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
                  <div v-if="item.required !== true" class="ve-icon-button ve-icon-button-default vs-action-remove" title="删除" @click="delFetchField(item)">
                    <svg-icon class-name="ve-svgicon" icon-class="vs-action-delete" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </draggable>
        <div class="vs-list-buttons">
          <button class="vs-code-button" @click="()=>{this.fieldVisible = true}">添加字段</button>
        </div>
      </div>
    </div>
    <EmFormField
      v-if="fieldVisible===true"
      :visible.sync="fieldVisible"
      :multiple="true"
      :form-code="formCode"
      @change="handleChangeField"
    />
  </div>
</template>
<script>
import draggable from "vuedraggable";
import EmFormField from "@/views/components/EmFormField";

export default {
  name: "ColumnFieldFetch",
  components: {
    draggable,
    EmFormField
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
      isLoaded: false,
      fieldVisible: false
    }
  },
  mounted() {
    this.load();
  },
  methods: {
    load() {
      this.activeData.fetchFields = Array.isArray(this.activeData.fetchFields) ? this.activeData.fetchFields : []
      this.$nextTick(() => {
        this.isLoaded = true
      })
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
    delFetchField(field) {
      const index = this.activeData.fetchFields.findIndex(e => e.id === field.id)
      this.activeData.fetchFields.splice(index, 1)
    }
  }
}
</script>
