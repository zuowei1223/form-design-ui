/**
 * 数据类型
 *
 * @type {*[]}
 */
import { isString } from "@/utils"
const ID = {
  value: "ID",
  label: "主键ID",
  descriptions: "主键ID"
}
const TEXT = {
  value: "TEXT",
  label: "单行文本",
  descriptions: "单行文本输入框"
}
const TEXTAREA = {
  value: "TEXTAREA",
  label: "多行文本",
  descriptions: "多行文本输入框"
}
const CLOB = {
  value: "CLOB",
  label: "长文本",
  descriptions: "长文本"
}
const CODE = {
  value: "CODE",
  label: "自增编号",
  descriptions: "系统按照规则自动生成编码，不可修改"
}
const WBSCODE = {
  value: "WBSCODE",
  label: "WBS编码",
  descriptions: "WBS编码"
}
const STATETHEME = {
  value: "STATETHEME",
  label: "状态样式",
  descriptions: "状态样式"
}
const BOOLEAN = {
  value: "BOOLEAN",
  label: "布尔值",
  descriptions: "布尔值，是/否"
}
const INTEGER = {
  value: "INTEGER",
  label: "整数",
  descriptions: "整数"
}
const DECIMAL = {
  value: "DECIMAL",
  label: "小数",
  descriptions: "小数"
}
const NUMBER = {
  value: "NUMBER",
  label: "数值",
  descriptions: "数值"
}
const PRICE = {
  value: "PRICE",
  label: "价格",
  descriptions: "价格"
}
const CURRENCY = {
  value: "CURRENCY",
  label: "金额",
  descriptions: "金额"
}
const PERCENTAGE = {
  value: "PERCENTAGE",
  label: "百分数",
  descriptions: "百分数"
}
const DATETIME = {
  value: "DATETIME",
  label: "日期时间",
  descriptions: "日期时间类型，YYYY-MM-DD HH:mm:ss"
}
const SELECT = {
  value: "SELECT",
  label: "选择框",
  descriptions: "选择框"
}
const RADIO = {
  value: "RADIO",
  label: "单选框",
  descriptions: "单选框"
}
const CHECKBOX = {
  value: "CHECKBOX",
  label: "多选框",
  descriptions: "多选框"
}
const ENUMS = {
  value: "ENUMS",
  label: "枚举",
  disabled: true,
  descriptions: "单选框"
}

const BasicGroup = [TEXT, TEXTAREA, CLOB, CODE, WBSCODE, STATETHEME, BOOLEAN, INTEGER, DECIMAL, NUMBER, PRICE, CURRENCY, PERCENTAGE, DATETIME, SELECT, RADIO, CHECKBOX, ENUMS];

const USER = {
  value: 'USER',
  label: "用户选择",
  descriptions: "用户选择输入框"
}
const ORGAN = {
  value: 'ORGAN',
  label: "组织选择",
  descriptions: "组织选择输入框"
}
const ROLE = {
  value: 'ROLE',
  label: "角色选择",
  descriptions: "角色选择输入框"
}

const UserGroup = [USER, ROLE, ORGAN];

const CUSTOMER = {
  value: 'CUSTOMER',
  label: "客户选择",
  descriptions: "项目选择输入框"
}
const PROJECT = {
  value: 'PROJECT',
  label: "项目选择",
  descriptions: "项目选择输入框"
}
const CONTRACT = {
  value: 'CONTRACT',
  label: "合同选择",
  descriptions: "合同选择输入框"
}
const FILE = {
  value: 'FILE',
  label: "文件上传",
  descriptions: "文件上传控件"
}
const PICTURE = {
  value: 'PICTURE',
  label: "图片上传",
  descriptions: "图片上传控件"
}
/* const ATTACHMENT = {
  value: 'ATTACHMENT',
  label: "附件上传",
  descriptions: "附件上传控件"
}*/
const WORKFLOW = {
  value: 'WORKFLOW',
  label: "发送流程",
  descriptions: "发送流程控件"
}
const ASSOCIATION = {
  value: 'ASSOCIATION',
  label: "关联单据",
  descriptions: "关联其他单据"
}
const DETAIL = {
  value: 'DETAIL',
  label: "子表单",
  descriptions: "子表单",
  disabled: true
}

const Components = [CUSTOMER, PROJECT, CONTRACT, FILE, PICTURE, WORKFLOW, ASSOCIATION, DETAIL];

export const InputTypeList = [ID, ...BasicGroup, ...UserGroup, ...Components];

/**
 * 取得数据类型对象
 * @param {String} type
 */
export function getInputType(type) {
  return type ? InputTypeList.find(e => e.value === type.toUpperCase()) : null
}

export function isStringType(type) {
  return type && isString(type) && ['TEXT', 'TEXTAREA', 'CLOB', 'CODE', 'WBSCODE'].indexOf(type.toUpperCase()) > -1
}

export function isNumberType(type) {
  return type && isString(type) && ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE'].indexOf(type.toUpperCase()) > -1
}

export function isDateType(type) {
  return type && isString(type) && ['DATETIME', 'DATE'].indexOf(type.toUpperCase()) > -1
}

export function isBoolType(type) {
  return type && isString(type) && type.toUpperCase() === 'BOOLEAN'
}

export function isGridBooleanType(column) {
  return isBoolType(column.dataType)
}

export function isGridSelectType(column) {
  const type = column.dataType
  return type && isString(type) && ['BOOLEAN', 'SELECT', 'CHECKBOX', "RADIO", "DICT", "ASSOCIATION", "USER", "ORGAN", "ROLE", "CUSTOMER", "PROJECT"].indexOf(type.toUpperCase()) > -1
}

export function isDictType(field) {
  if (field) {
    if (field.isDict) {
      return true
    }
    const inputType = InputTypeList.find(e => e.value === field.type.toUpperCase())
    return inputType && ['DICT'].indexOf(inputType.value) > -1
  }
  return false
}

export function isOptionType(field) {
  if (field) {
    if (field.isDict) {
      return false
    }
    const inputType = InputTypeList.find(e => e.value === field.type.toUpperCase())
    return inputType && ['SELECT', 'RADIO', 'CHECKBOX', 'BOOLEAN'].indexOf(inputType.value) > -1
  }
  return false
}

export function isObjectType(field) {
  return !!field && (!field.isDict && !!field.associatedForm || ['USER', 'ROLE', 'ORGAN', 'PROJECT', 'CUSTOMER', 'PROJECTROLE', 'ASSOCIATION'].indexOf(field.type) > -1)
}

/**
 * 取得数据类型对象
 * @param {String} type
 */
export function getColumnEditorList(type) {
  const inputType = getInputType(type);
  return inputType && [inputType.value];
}

export function getAllInputGroup() {
  const groups = [
    {
      label: '基本控件',
      value: 'BasicGroup',
      items: [...BasicGroup]
    },
    {
      label: '用户组织',
      value: 'UserGroup',
      items: [...UserGroup]
    },
    {
      label: '系统组件',
      value: 'Components',
      items: [...Components]
    }
  ]
  return groups
}

export default {
  InputTypeList
}

