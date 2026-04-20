import Select from "./Select"
import { deepClone } from "@/components/SFormDesign/packages/utils";

const SelectMultiple = deepClone(Select);

SelectMultiple.type = 'select-multiple';
SelectMultiple.mode = 'multiple';
SelectMultiple.multiple = true;

Object.assign(SelectMultiple.__config__, {
  layout: 'formItemLayout',
  tag: 'el-select',
  tagKey: 'select-multiple',
  label: '下拉多选',
  tagIcon: 'select.png',
  tagIconSmall: 'select-multip',
  defaultValue: []
});

export default SelectMultiple;
