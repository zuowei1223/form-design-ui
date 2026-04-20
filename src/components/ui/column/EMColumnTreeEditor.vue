<template>
  <el-table-column
    :key="prop"
    :column-key="prop"
    :prop="prop"
    :label="label"
    :resizable="true"
    :width="width"
    header-align="center"
    align="left"
    file-icon="el-icon-document"
    folder-icon="el-icon-folder"
    :label-class-name="canEdit ? 'is-edit' : '' + ' is-required'"
    class-name="is-tree-column"
  >
    <template slot-scope="scope">
      <div
        v-if="canEdit && scope.row[scope.column.property + 'isShow']"
        :data-id="scope.row.id"
        :data-name="scope.column.property"
        class="edit-cell"
      >
        <el-input
          :ref="scope.column.property + '_' + scope.row.id"
          v-model="scope.row[prop]"
          size="mini"
          @keydown.enter="($event)=>{$event.target.blur()}"
          @blur="onEdit($event, scope, 'text')"
        />
      </div>
      <div
        v-else
        :data-id="scope.row.id"
        :data-name="scope.column.property"
      >
        <span v-if="(!scope.row.children || scope.row.children.length === 0) && scope.row.level===0" class="el-table-tree-expand" />
        <i :class="[getTreeIcon(scope), 'el-table-tree-icon']" />
        <span class="el-table-tree-title">{{ getDisplayValue(scope) }}</span>
      </div>
    </template>
  </el-table-column>
</template>

<script>
import EMColumnEditorBase from "./EMColumnEditorBase";

export default {
  name: "EMColumnTreeEditor",
  mixins: [EMColumnEditorBase],
  methods: {
    getTreeIcon(scope) {
      const isLeaf = scope.row.children && scope.row.children.length > 0
      return isLeaf ? 'el-icon-folder' : 'el-icon-document'
    }
  }
}
</script>
