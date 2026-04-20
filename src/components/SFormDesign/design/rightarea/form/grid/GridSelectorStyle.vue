<template>
  <div v-bind="$attrs" class="lc-field lc-accordion-field" v-on="$listeners" @click="toggleClass($event, 'lc-field-is-collapsed')">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      表格样式
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">表格高度</div>
        <div class="lc-field-body">
          <el-input-number
            v-model="activeData.height"
            :min="10"
            :max="100"
            :controls="false"
            size="mini"
          />
          <el-select v-model="activeData.heightUnit" size="mini" style="width: 90px; margin-left: 2px;">
            <el-option label="%" value="vh" />
          </el-select>
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示已选中列表</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.selected.visible" />
        </div>
      </div>
      <template v-if="activeData.selected.visible===true">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">已选中列<br>表宽度</div>
          <div class="lc-field-body">
            <el-input-number
              v-model="activeData.selected.width"
              :min="100"
              :max="500"
              :controls="false"
              size="mini"
            />
            <el-select v-model="activeData.selected.widthUnit" size="mini" style="width: 90px; margin-left: 2px;">
              <el-option label="px" value="px" />
            </el-select>
          </div>
        </div>
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">显示列</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.selected.columns" multiple size="mini" style="width: 100%;">
              <el-option
                v-for="(item) in columns"
                :key="item.name"
                :label="item.title"
                :value="item.name"
              />
            </el-select>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { toggleClass } from "@/utils";

export default {
  name: 'SGridSelectorStyleProp',
  components: {},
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
      type: Object,
      default: null
    }
  },
  data() {
    return {}
  },
  computed: {
    form() {
      return this.activeData.__associate_form__ && this.activeData.__associate_form__.form
    },
    formCode() {
      return this.form && this.form.code
    },
    columns() {
      const columns = []
      this.activeData.__config__.children.forEach(e => {
        if (e.__field__ && e.__field__.__path_name__) {
          columns.push({
            name: e.__field__.__path_name__,
            title: e.title
          })
        }
      })
      return columns
    }
  },
  mounted() {
  },
  methods: {
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
