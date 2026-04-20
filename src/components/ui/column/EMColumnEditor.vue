<template>
  <el-table-column
    :key="prop"
    v-bind="$attrs"
    :column-key="prop"
    :prop="prop"
    :label="label"
    :resizable="true"
    :width="width"
    file-icon="el-icon-document"
    folder-icon="el-icon-folder"
    :label-class-name="canEdit ? 'is-edit' : '' + ' is-required'"
    v-on="$listeners"
  >
    <template slot-scope="scope">
      <div
        v-if="canEdit && scope.row[scope.column.property + 'isShow']"
        :data-id="scope.row.id"
        :data-name="scope.column.property"
        class="edit-cell"
      >
        <input
          v-if="isDataNumber"
          :ref="scope.column.property + '_' + scope.row.id"
          :key="scope.column.property + '_' + scope.row.id"
          type="number"
          class="el-input--mini el-input__inner number"
          :value="scope.row[scope.column.property]"
          @keydown.enter="($event)=>{$event.target.blur()}"
          @blur="onEdit($event, scope, 'number')"
          @click="($event)=>$event.stopPropagation()"
        >
        <el-date-picker
          v-else-if="isDataDate"
          :ref="scope.column.property + '_' + scope.row.id"
          :key="scope.column.property + '_' + scope.row.id"
          v-model="scope.row[prop]"
          :type="type"
          :format="getDateFormat()"
          size="mini"
          style="width: 100%;"
          @blur="onEdit($event, scope, 'date')"
          @click.native="($event)=>$event.stopPropagation()"
        />
        <el-input
          v-else
          :ref="scope.column.property + '_' + scope.row.id"
          :key="scope.column.property + '_' + scope.row.id"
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
        <span>{{ getDisplayValue(scope) }}</span>
      </div>
    </template>
  </el-table-column>
</template>

<script>
import EMColumnEditorBase from "./EMColumnEditorBase";

export default {
  name: "EMColumnEditor",
  mixins: [EMColumnEditorBase],
  methods: {
  }
}
</script>
