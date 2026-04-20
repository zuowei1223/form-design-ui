import DatePicker from "./DatePicker";
import { deepClone } from "@/components/SFormDesign/packages/utils";

const DateRange = deepClone(DatePicker);
DateRange.type = 'daterange';

Object.assign(DateRange.__config__, {
  layout: 'formItemLayout',
  tag: 'el-date-picker',
  tagKey: 'date-range',
  label: '日期范围',
  tagIcon: 'date-range.png',
  tagIconSmall: 'date-range',
  defaultValue: []
});

export default DateRange;
