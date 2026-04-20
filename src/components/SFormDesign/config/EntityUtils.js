import { isString } from "@/utils/validate";
import { FormTags } from "@/components/SFormDesign/design/rightarea/form";

export function buildDesignData(formConf, drawingList) {
  const dataList = []
  const fetchFields = []
  drawingList.forEach(scheme => {
    buildAttributes(formConf, drawingList, scheme, dataList, fetchFields)
  });
  formConf.__columns__ = dataList
  formConf.__entity__ = {}
  formConf.fetchFields = fetchFields
  dataList.map(item => {
    formConf.__entity__[item.name] = item.value || null
    if (item.name.indexOf('.') > 0) {
      formConf.fetchFields.push(item.name)
    }
  })
}
function buildAttributes(formConf, drawingList, scheme, dataList, fetchFields) {
  const config = scheme.__config__;

  if (config.tagKey === 'form-sub') {
    return
  }

  // 构建表单Entity
  if (FormTags.indexOf(config.tag) !== -1) {
    const name = scheme.__field__ && scheme.__field__.__path_name__ || scheme.__field__.column_name || scheme.__vModel__;
    dataList.push({
      name: name,
      value: scheme.__config__.defaultValue
    })
    if (isAssociation(scheme)) {
      const assObject = {}
      if (scheme.__config__.labelFieldList && scheme.__config__.labelFieldList.length > 0) {
        scheme.__config__.labelFieldList.forEach(labelField => {
          assObject[labelField] = true
        })
      } else if (scheme.__config__.labelField) {
        assObject[scheme.__config__.labelField] = true
      }
      if (scheme.__config__.valueField) {
        assObject[scheme.__config__.valueField] = true
      }
      if (Array.isArray(scheme.fetchFields)) {
        scheme.fetchFields.forEach(e => {
          assObject[e.path_name] = true
        })
      }
      Object.keys(assObject).forEach(e => {
        fetchFields.push(name + '.' + e)
      })
    }
  }

  if (config.tag === 'el-table') {
    // 构建列表Columns
    scheme.__columns__ = [];
    config.children.forEach(item => {
      if (item.__field__ && item.__field__.column_name) {
        scheme.__columns__.push(item.__field__.column_name);
      }
    });
  } else {
    // 构建子级组件属性
    if (config.children) {
      config.children.forEach(item => {
        buildAttributes(formConf, drawingList, item, dataList, fetchFields);
      });
    }
  }
}

// iglist
function isAssociation(scheme) {
  const config = scheme.__config__
  const field = scheme.__field__
  return config.tag !== 'el-upload' && field && isString(field.associatedFormId)
}
