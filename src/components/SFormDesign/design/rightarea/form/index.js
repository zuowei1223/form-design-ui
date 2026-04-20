import SFormIndex from './Index.vue';

export const FormTags = ['el-input', 'el-input-number', 'el-date-picker', 'el-select', 'el-radio', 'el-checkbox', 'el-radio-group', 'el-checkbox-group', 'el-rate', 'el-upload']

export function isFormTag(tag) {
  return FormTags.indexOf(tag) !== -1
}

export default {
  SFormIndex
}
