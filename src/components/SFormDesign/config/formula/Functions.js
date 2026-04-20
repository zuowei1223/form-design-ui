import _Basics, { _BasicNames } from "./_Basics";
import _Texts, { _TextNames } from "./_Texts";
import _Dates, { _DateNames } from "./_Dates";
import _Maths, { _MathNames } from "./_Maths";
import _Logics, { _LogicNames } from "./_Logics";
import _Extras, { _ExtraNames } from "./_Extras";
import _Sets, { _SetNames } from "./_Sets";
import _Validators, { _ValidatorNames } from "./_Validators";
import _Databases, { _DatabaseNames } from "./_Database";
import { deepClone } from "@/utils";

const _Functions = [
  {
    group: 'basic',
    title: '常用函数',
    items: _Basics
  },
  {
    group: 'text',
    title: '文本函数',
    items: _Texts
  },
  {
    group: 'date',
    title: '时间函数',
    items: _Dates
  },
  {
    group: 'maths',
    title: '数学函数',
    items: _Maths
  },
  {
    group: 'logic',
    title: '逻辑函数',
    items: _Logics
  },
  {
    group: 'sets',
    title: '集合函数',
    items: _Sets
  },
  {
    group: 'extra',
    title: '其它函数',
    items: _Extras
  }
];

const _FunctionNames = [..._BasicNames, ..._TextNames, ..._DateNames, ..._MathNames, ..._LogicNames, ..._SetNames, ..._ExtraNames, ..._ValidatorNames, ..._DatabaseNames];

const _valiatorsGroup = {
  group: 'validator',
  title: '校验函数',
  items: _Validators
}

const _databaseGroup = {
  group: 'database',
  title: '高级函数',
  items: _Databases
};

export function getFunctions(scope = 'calc') {
  const _funcs = deepClone(_Functions);
  switch (scope) {
    case "validator":
      const _valiators = deepClone(_valiatorsGroup);
      _funcs.splice(1, 0, _valiators);
      break;
    case "association":
      const association = deepClone(_databaseGroup);
      _funcs.splice(1, 0, association);
      break;
    default:
      break;
  }
  return _funcs;
}

export function getFunctionNames(scope = 'calc') {
  const _names = deepClone(_FunctionNames);
  if (scope === 'validator') {

  }
  if (scope === 'association') {
    _names.splice(1, 0);
  }
  return _names;
}

