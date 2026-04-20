/**
 DELETE
 INSERT
 UPDATE
 UPSERT
 */
export const _DatabaseNames = [
  "DELETE",
  "INSERT",
  "UPDATE",
  "UPSERT"
];

export const _Databases = [
  {
    name: "DELETE",
    description: {
      description: {
        text: "函数用于删除目标表单的实例。当前表单操作成功时，若目标表单(form)存在满足过滤条件(rule,rule2)的实例，则删除此实例。",
        usage: "(form, rule, rule2)",
        example: "(<span class=\"formula-field\">存货表</span>, EQ(<span class=\"formula-field\">存货表.存货商品</span>, <span class=\"formula-field\">出货子表单.出货商品</span>), \"\")"
      }
    }
  },
  {
    name: "INSERT",
    description: {
      text: "函数为目标表单插入新实例。当前表单操作成功时，在目标表单(form)中插入新的实例，新实例中目标字段(field1,field2,...)依次为目标值(value1,value2,...)，其余字段默认为空。",
      usage: "(form, form.field1, value1, form.field2, value2,...)",
      example: "(<span class=\"formula-field\">存货表</span>, <span class=\"formula-field\">存货表.商品名</span>, <span class=\"formula-field\">进货子表单.商品名</span>, <span class=\"formula-field\">存货表.进货量</span>, <span class=\"formula-field\">进货子表单.进货量</span>, <span class=\"formula-field\">存货表.进货单号</span>, <span class=\"formula-field\">进货单号</span>, <span class=\"formula-field\">存货表.进货日期</span>, <span class=\"formula-field\">日期</span>)"
    }
  },
  {
    name: "UPDATE",
    description: {
      text: "函数用于更新目标表单的实例数据。当前表单操作成功时，若目标表单(form)存在满足过滤条件(rule,rule2)的实例，则依次更新实例的目标字段(field1,field2,...)为目标值(value1,value2,...)。",
      usage: "(form, rule, rule2, form.field1, value1, form.field2, value2,...)",
      example: "(<span class=\"formula-field\">存货表</span>, AND(EQ(<span class=\"formula-field\">存货表.商品名</span>, <span class=\"formula-field\">子表单.商品</span>), EQ(<span class=\"formula-field\">存货表.商品类别</span>, <span class=\"formula-field\">商品类别</span>)), \"\", <span class=\"formula-field\">存货表.存货量</span>, <span class=\"formula-field\">存货表.存货量</span> - <span class=\"formula-field\">子表单.出货量</span>)"
    }
  },
  {
    name: "UPSERT",
    description: {
      text: "函数用于更新目标表单的实例数据或插入新实例。当前表单操作成功时，若目标表单(form)存在满足过滤条件(rule,rule2)的实例，则更新实例同 UPDATE；若不存在，则插入新实例同 INSERT",
      usage: "(form, rule, rule2, form.field1, value1, form.field2, value2,...)",
      example: "(<span class=\"formula-field\">存货表</span>, AND(EQ(<span class=\"formula-field\">存货表.商品名</span>, <span class=\"formula-field\">子表单.商品</span>), EQ(<span class=\"formula-field\">存货表.商品类别</span>, <span class=\"formula-field\">商品类别</span>)), \"\", <span class=\"formula-field\">存货表.存货量</span>, <span class=\"formula-field\">存货表.存货量</span> - <span class=\"formula-field\">子表单.出货量</span>)"
    }
  }
];

export default _Databases;
