export default {
  methods: {
    getJoinTables(field, isDetail) {
      const that = this
      return new Promise(resolve => {
        if (isDetail || field.__path_name__.indexOf(".") > -1) {
          // Join
          if (isDetail) {
            const field = that.tableData.find(x => that.entity.form.id === (x.associatedForm && x.associatedForm.id))
            if (field) {
              resolve([{
                alias_path: field.__path_name__,
                field: field,
                form: {
                  id: field.formId,
                  code: field.formCode,
                  name: field.formName
                }
              }])
            }
          } else {
            const paths = field.__path_name__.split("\.")
            if (paths.length === 2) {
              const field = that.allTableData.find(x => x.__path_name__ === paths[0])
              if (field) {
                resolve([{
                  alias_path: paths[0],
                  field: field,
                  form: that.entity.form
                }])
              }
            } else if (paths.length > 2) {
              // 多层级
              const joinTables = []
              let path_name = ''
              for (let i = 0; i < paths.length - 1; i++) {
                if (i > 0) {
                  path_name += "."
                }
                path_name += paths[i]
                const field = that.allTableData.find(x => x.__path_name__ === path_name)
                if (field && field.associatedForm) {
                  joinTables.push({
                    alias_path: path_name,
                    field: field,
                    form: field.associatedForm
                  })
                }
              }
              resolve(joinTables)
            } else {
              resolve([])
            }
          }
        } else {
          resolve([])
        }
      })
    },
    getIcon(item) {
      let icon = 'fm-textfield'
      switch (item.type) {
        case "CODE":
        case "TEXT":
        case "TEXTAREA":
          icon = 'fm-textfield'
          break
        case "INTEGER":
        case "DECIMAL":
        case "NUMBER":
        case "PRICE":
        case "CURRENCY":
        case "CURRENCYW":
        case "PERCENTAGE":
          icon = 'number'
          break
        case "DATE":
        case "DATETIME":
          icon = 'date'
          break
        case 'SELECT':
        case 'DICT':
        case 'CHECKBOX':
          icon = 'checkbox'
          break
        case 'RADIO':
        case 'BOOLEAN':
          icon = 'radio'
          break
        case 'USER':
        case 'ROLE':
          icon = 'user'
          break
        case 'ORGAN':
          icon = 'department'
          break
        case 'PROJECT':
        case 'CUSTOMER':
        case 'CONTRACT':
        case 'PICTURE':
        case 'FILE':
        case 'ATTACHMENT':
        case 'WORKFLOW':
        case 'ASSOCIATION':
          // 关联单据对象
          icon = 'associate'
          break
        default:
          break
      }
      return icon
    },
    resetChecked() {
      this.$refs.tree.setCheckedKeys([])
    }
  }
}
