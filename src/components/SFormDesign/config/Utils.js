import { deepClone } from "@/utils";
import { InputTypeList } from "@/components/SFormDesign/config/Data";
import Textfield from "@/components/SFormDesign/config/form/Textfield";
import Textarea from "@/components/SFormDesign/config/form/Textarea";
import RichText from "@/components/SFormDesign/config/form/RichText";
import Radio from "@/components/SFormDesign/config/form/Radio";
import Checkbox from "@/components/SFormDesign/config/form/Checkbox";
import DatePicker from "@/components/SFormDesign/config/form/DatePicker";
import Select from "@/components/SFormDesign/config/form/Select";
import Grid from "@/components/SFormDesign/config/form/Grid";
import Tree from "@/components/SFormDesign/config/form/Tree";
import UploadImage from "@/components/SFormDesign/config/form/UploadImage";
import Upload from "@/components/SFormDesign/config/form/Upload";
import GridDetail from "@/components/SFormDesign/config/form/GridDetail";
// import Gantt from "@/components/SFormDesign/config/form/Gantt";
import GridSelector from "@/components/SFormDesign/config/form/GridSelector";
import GridMobile from "@/components/SFormDesign/config/form/GridMobile";
import GridMobileList from "@/components/SFormDesign/config/form/GridMobileList";
import FormSub from "@/components/SFormDesign/config/form/FormSub";
import FormSubject from "@/components/SFormDesign/config/form/FormSubject";
import FormDetail from "@/components/SFormDesign/config/form/FormDetail";
import AttachmentList from "@/components/SFormDesign/config/form/AttachmentList";
import WorkflowList from "@/components/SFormDesign/config/form/WorkflowList";
import ProjectHome from "@/components/SFormDesign/config/advance/ProjectHome";
import ChartTimeline from "@/components/SFormDesign/config/advance/charts/Timeline";
import ChartProgressBars from "@/components/SFormDesign/config/advance/charts/ProgressBars";
import ChartBar from "@/components/SFormDesign/config/advance/charts/Bar";
import ChartPies from "@/components/SFormDesign/config/advance/charts/Pies";
import ImageGroups from "@/components/SFormDesign/config/advance/ImageGroups";
import DataLog from "@/components/SFormDesign/config/form/DataLog";

export function renderChildren(list, formConf) {
  list.forEach(item => {
    const config = item.__config__;
    const itemId = ++formConf.sequenceId;
    const componentId = `${config.tagKey}-${itemId}`;
    Object.assign(config, {
      formId: itemId,
      componentId: componentId,
      renderKey: componentId
    });
    const children = config.children;
    if (children && children.length > 0) {
      renderChildren(children, formConf);
    }
  });
}

export function saveComponent(component, formConf, drawingList) {
  return new Promise((resolve, reject) => {
    resolve(component);
  });
}

export function findParentElement(activeData, list) {
  const index = list.findIndex(item => item.__config__.componentId === activeData.__config__.componentId);
  if (index > -1) {
    return list;
  }
  let findList = null;
  list.forEach(item => {
    const conf = item.__config__;
    if (conf.children && conf.children.length > 0) {
      findList = findParentElement(activeData, conf.children);
      if (findList) {
        return false
      }
    }
  });
  return findList;
}

export function getInputForm(form, _input, isMobileList = false) {
  const input = _input || (isMobileList ? deepClone(GridMobileList) : deepClone(Grid));
  Object.assign(input.__config__, {
    label: form.name
  })
  Object.assign(input, {
    __field__: {
      id: form.id,
      name: form.name
    }
  })
  Object.assign(input.__associate_form__, {
    parent: null,
    field: null,
    form: {
      id: form.id,
      name: form.name,
      code: form.code
    }
  })
  return input;
}

export function getInputAttachment(form) {
  return deepClone(AttachmentList);
}

export function getInputWorkflow(form) {
  return deepClone(WorkflowList);
}

export function getInputDetailForm(form) {
  return deepClone(FormDetail);
}

export function getInputDetailSubject(form) {
  return deepClone(FormSubject);
}

export function getInputProjectHome(form) {
  return deepClone(ProjectHome);
}

export function getChartTimeline(form) {
  return deepClone(ChartTimeline);
}

export function getInputChartProgressBars(form) {
  return deepClone(ChartProgressBars);
}

export function getInputChartBar(form) {
  return deepClone(ChartBar);
}

export function getInputChartPies(form) {
  return deepClone(ChartPies);
}

export function getInputImageGroups(form) {
  return deepClone(ImageGroups);
}

export function getInputSubForm(form) {
  return deepClone(FormSub);
}

export function getInputGridSelector(form) {
  return deepClone(GridSelector);
}

export function getGridDataLog(form) {
  return deepClone(DataLog)
}

export function getInputTreeSelector(form) {
  const input = deepClone(Tree);
  input.__config__.label = '树选择器'
  return input;
}

export function getInputDetail(associateForm, isMobile = false) {
  let input;
  if (associateForm.form && associateForm.field && associateForm.parent) {
    if (isMobile === true) {
      input = deepClone(GridMobile);
    } else {
      input = deepClone(GridDetail);
    }
    // 基本信息
    Object.assign(input.__config__, {
      label: associateForm.form.name
    })
    // 关联字段
    Object.assign(input, {
      __field__: {
        id: associateForm.field.id,
        name: associateForm.field.name
      }
    })
    // 关联表单
    Object.assign(input.__associate_form__, {
      id: associateForm.id,
      parent: {
        id: associateForm.parent.id,
        name: associateForm.parent.name,
        code: associateForm.parent.code
      },
      pField: {
        id: associateForm.pField.id,
        name: associateForm.pField.name,
        label: associateForm.pField.label
      },
      form: {
        id: associateForm.form.id,
        name: associateForm.form.name,
        code: associateForm.form.code
      },
      field: {
        id: associateForm.field.id,
        name: associateForm.field.name,
        label: associateForm.form.label
      }
    })
    input.toolbar.title = associateForm.form.name
  }
  return input;
}

// export function getGantt(associateForm, isDetail = false) {
//   const input = deepClone(Gantt);
//   if (isDetail) {
//     input.isDetail = true
//     // 作为子表
//     if (associateForm.form && associateForm.field && associateForm.parent) {
//       // 基本信息
//       Object.assign(input.__config__, {
//         label: associateForm.form.name
//       })
//       // 关联字段
//       Object.assign(input, {
//         __field__: {
//           id: associateForm.field.id,
//           name: associateForm.field.name
//         }
//       })
//       // 关联表单
//       Object.assign(input.__associate_form__, {
//         parent: {
//           id: associateForm.parent.id,
//           name: associateForm.parent.name,
//           code: associateForm.parent.code
//         },
//         form: {
//           id: associateForm.form.id,
//           name: associateForm.form.name,
//           code: associateForm.form.code
//         },
//         field: {
//           id: associateForm.field.id,
//           name: associateForm.field.name,
//           label: associateForm.form.label
//         }
//       })
//       input.toolbar.title = associateForm.form.name
//     }
//   } else {
//     // 作为主表
//     input.isDetail = false
//     Object.assign(input.__config__, {
//       label: associateForm.name
//     })
//     Object.assign(input, {
//       __field__: {
//         id: associateForm.id,
//         name: associateForm.name
//       }
//     })
//     Object.assign(input.__associate_form__, {
//       parent: null,
//       field: null,
//       form: {
//         id: associateForm.id,
//         name: associateForm.name,
//         code: associateForm.code
//       }
//     })
//   }
//
//   return input;
// }

export function getInputField(field) {
  let input;
  switch (field.type) {
    case "CODE":
    case "WBSCODE":
      input = _buildInputField(Textfield, field)
      input.behavior = 'READONLY'
      input.readonly = true
      break;
    case "TEXT":
      input = _buildInputField(Textfield, field);
      break;
    case "TEXTAREA":
      input = _buildInputField(Textarea, field);
      break;
    case "CLOB":
      input = _buildInputField(RichText, field);
      break;
    case "ENUMS":
      input = _buildInputField(Radio, field);
      break;
    case "INTEGER":
    case "DECIMAL":
    case "NUMBER":
    case "PRICE":
    case "CURRENCY":
    case "CURRENCYW":
    case "PERCENTAGE":
      input = _buildInputField(Textfield, field);
      input.type = 'number';
      break;
    case "DATE":
    case "DATETIME":
      input = _buildInputField(DatePicker, field);
      input.type = 'date'
      break;
    case 'SELECT':
    case 'DICT':
      input = _buildInputField(Select, field);
      setFieldOptions(input, field);
      break
    case 'CHECKBOX':
      // 多选
      input = _buildInputField(Checkbox, field);
      input.multiple = true
      setFieldOptions(input, field);
      break;
    case 'RADIO':
      // 单选
      input = _buildInputField(Radio, field);
      input.multiple = false
      setFieldOptions(input, field);
      break;
    case 'BOOLEAN':
      // 单选
      if (field.tag === 'el-radio') {
        input = _buildInputField(Radio, field);
      } else {
        input = _buildInputField(Select, field);
      }
      input.multiple = false
      setFieldOptions(input, field);
      break;
    case 'USER':
      input = _buildInputField(Select, field);
      input.__config__.valueField = 'id';
      input.__config__.labelField = 'realname';
      input.__slot__.options = [];
      break;
    case 'ORGAN':
      input = _buildInputField(Select, field);
      input.__config__.valueField = 'id';
      input.__config__.labelField = 'name';
      input.__slot__.options = [];
      break;
    case 'ROLE':
      input = _buildInputField(Select, field);
      input.__config__.valueField = 'id';
      input.__config__.labelField = 'name';
      input.__slot__.options = [];
      break;
    case 'PROJECT':
    case 'CUSTOMER':
    case 'CONTRACT':
      input = _buildInputField(Select, field);
      input.__config__.valueField = 'id';
      input.__config__.labelField = 'name';
      input.__slot__.options = [];
      break;
    case 'FILE':
      input = _buildInputField(Upload, field);
      break;
    case 'PICTURE':
      input = _buildInputField(UploadImage, field);
      break;
    /* case 'ATTACHMENT':
      input = _buildInputField(Upload, field);
      break;*/
    case 'WORKFLOW':
      input = _buildInputField(Textfield, field);
      Object.assign(input, {
        disabled: true,
        placeholder: '流程状态'
      });
      break;
    case 'ASSOCIATION':
      // 关联单据对象
      input = _buildInputField(Select, field);
      input.__slot__.options = [];
      break;
    default:
      break;
  }
  return input;
}

function _buildInputField(_input, field) {
  const input = deepClone(_input);
  Object.assign(input.__config__, {
    label: field.label
  });
  const __field__ = { ...field }
  switch (__field__.type) {
    case 'USER':
    case 'ORGAN':
    case 'ROLE':
    case 'PROJECT':
    case 'CUSTOMER':
    case 'CONTRACT':
    case 'WORKFLOW':
    // case 'ATTACHMENT':
      Object.assign(__field__, {
        assFormName: __field__.type.toLowerCase(),
        associatedFormCode: __field__.type.toLowerCase(),
        associatedFormId: __field__.type.toLowerCase()
      })
      break
    case 'PICTURE':
    case 'FILE':
      Object.assign(__field__, {
        associatedFormCode: 'AirFile',
        associatedFormId: 'AirFile'
      })
      break
    case 'ASSOCIATION':
      Object.assign(__field__, {
        associatedFormCode: field.isDict === true ? null : (field.associatedForm && field.associatedForm.code || null),
        associatedFormId: field.isDict === true ? null : (field.associatedForm && field.associatedForm.id || null)
      })
      break
    default:
      break
  }
  Object.assign(input, {
    __field__: __field__
  });
  // console.log(_field_);
  if (input.__field__.notnull === true && !!input.__validator__) {
    // 非空字段，必填，不可修改
    Object.assign(input.__validator__.required, {
      enabled: true,
      errorMessage: `${input.__field__.label}必填`
    });
  } else {
    if (input.__validator__.required !== undefined) {
      input.__validator__.required.errorMessage = `${field.label}必填`;
    }
  }
  if (input.__field__.disabled === true) {
    input.behavior = 'DISABLED';
    input.disabled = true;
  }

  return input;
}

function setFieldOptions(input, field) {
// 是否多选
  const multiple = field.multiple === true;
  input.multiple = multiple;
  // 默认值
  input.__config__.defaultValue = (multiple ? [] : null);
  // 预设值
  if (field.isDict === true) {
    // 字典值，直接访问db预览数据选项
    input.__slot__.options = [];
    // 目前字典采用的id-label键值对方式存取
    input.__config__.valueField = 'id';
    input.__config__.labelField = 'label';
  } else {
    // 字段编辑页面直接添加的内容, 以value-label键值对方式存取
    const options = input.__slot__.options;
    input.__config__.valueField = 'value';
    input.__config__.labelField = 'label';
    try {
      input.__slot__.options = JSON.parse(field.options || null) || [];
    } catch {
      input.__slot__.options = options;
    }
    // 默认值
    input.__slot__.options.forEach(e => {
      if (e.isDefault === true) {
        if (multiple) {
          input.__config__.defaultValue.push(e.value);
        } else {
          input.__config__.defaultValue = e.value;
        }
      }
    });
  }
  return input
}

export function getFieldType(editingField) {
  if (editingField.type) {
    const result = InputTypeList.find(e => {
      return e.value.toUpperCase() === editingField.type.toUpperCase();
    });
    return result && (Array.isArray(result) ? result[0] : result) || null
  }
  return null
}

export function getFieldTypeList(editingField) {
  if (!editingField) {
    return [];
  }
  const result = InputTypeList.find(e => {
    return e.value.toUpperCase() === editingField.type.toUpperCase();
  });
  const typeList = result && (Array.isArray(result) ? result : [result]) || [];
  return deepClone(typeList);
}
