import Select from "./Select"
import { deepClone } from "@/components/SFormDesign/packages/utils";

const Cascader = deepClone(Select);

Cascader.multiple = false;
Cascader.mode = 'single';

Object.assign(Cascader.__config__, {
  layout: 'formItemLayout',
  tag: 'el-cascader',
  tagKey: 'cascader',
  label: '级联选择',
  tagIcon: 'cascader.png',
  tagIconSmall: 'cascader',
  defaultValue: []
});

export default Cascader;
