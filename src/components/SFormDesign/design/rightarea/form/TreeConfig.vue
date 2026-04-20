<template>
  <div v-if="!!activeData && isLoaded" class="tree-config" v-bind="$attrs" v-on="$listeners">
    <div id="@design-Tree-showLine" class="lc-field lc-block-field">
      <div class="lc-field-head">树属性配置</div>
      <div class="lc-field-body">
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">数据主键</div>
          <div class="lc-field-body">
            <el-input v-model="activeData.treeProps.idField" size="mini" />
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
          <div class="lc-field-head">显示字段</div>
          <div class="lc-field-body">
            <el-select v-model="activeData.treeProps.treeField" filterable size="mini">
              <el-option v-for="item in fieldList" :key="item.id" :label="item.label" :value="item.column_name">
                <span style="float: left">{{ item.label }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.column_name }}</span>
              </el-option>
            </el-select>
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
        <div class="lc-field lc-inline-field">
          <div class="lc-field-head">自动展开</div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.treeProps.isExpandAll" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="lc-field lc-block-field">
      <div class="lc-field-head">高级设置</div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">支持选中</div>
        <div class="lc-field-body">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.selectable" />
          </div>
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">支持多选</div>
        <div class="lc-field-body">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.multiple" />
          </div>
        </div>
      </div>
      <div v-if="!!activeData.multiple" class="lc-field lc-inline-field">
        <div class="lc-field-head">显示复选框</div>
        <div class="lc-field-body">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.checkable" />
          </div>
        </div>
      </div>
      <div v-if="!!activeData.multiple" class="lc-field lc-inline-field">
        <div class="lc-field-head">父子节点不互相关联</div>
        <div class="lc-field-body">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.checkStrictly" />
          </div>
        </div>
      </div>
      <div class="lc-field lc-inline-field">
        <div class="lc-field-head">显示线</div>
        <div class="lc-field-body">
          <el-switch v-model="activeData.showLine" />
        </div>
      </div>
      <div v-if="false" class="lc-field lc-inline-field">
        <div class="lc-field-head">支持拖拽</div>
        <div class="lc-field-body">
          <div class="ve-bool-control">
            <el-switch v-model="activeData.draggable" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import FormFieldApi from "@/api/metadata/FormFieldApi";

export default {
  name: "STreeConfig",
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
    }
  },
  data() {
    return {
      isLoaded: false,
      fieldList: []
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      this.isLoaded = false
      this.getFieldList()
      this.$nextTick(() => {
        this.isLoaded = true
      })
    },
    getFieldList() {
      // 查找关联表的字段
      const assForm = this.activeData.__associate_form__
      const formId = assForm && assForm.form && assForm.form.id
      if (formId) {
        FormFieldApi.getFieldTree(formId, 1).then(res => {
          this.fieldList = res.data.children || []
        })
      }
    }
  }
}
</script>
