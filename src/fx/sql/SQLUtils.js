import { format } from "sql-formatter";

export default class SQLUtils {
  /**
   * 解析SQL参数
   * @param sqlString 语句
   * @return Object 参数列表
   * const regx = /\$\[\w+\]|\$\w+/g
   *       regx.exec(sqlFormatter.format('-- 样例\n select * from sys_user as u where u.name = $input_name and true'))
   */
  static getSQLParams(sqlString) {
    const funcList = []
    const params = []
    const regex = /\$\[\w+\]|\$\w+/g
    let find = ''
    const sqls = format(sqlString).split("\n");
    for (let i = 0; i < sqls.length; i++) {
      const sql = sqls[i];
      if (sql.startsWith("--") || sql.startsWith("#")) {
        continue
      }
      while ((find = regex.exec(sql)) !== null) {
        const name = find && find[0]

        if (name === '$fn') {
          // $fn.between()/$fn.in/$fn.eq/$fn.ne/$fn.gt/$fn.lt/$fn.ge/$fn.le
          const beginIndex = sql.indexOf('$fn.')
          const endIndex = sql.indexOf(")")
          const nameIndex = sql.indexOf('(')
          funcList.push({
            name: sql.substring(beginIndex + 4, nameIndex),
            code: sql.substring(beginIndex, endIndex + 1)
          })
        } else {
          const beginTag = sql.substr(find.index - 1, 1)
          params.push({
            id: name,
            name,
            type: 'TEXT',
            value: [],
            description: null,
            isLike: (beginTag === '%')
          })
        }
      }
    }
    return {
      params,
      funcList
    }
  }
}
