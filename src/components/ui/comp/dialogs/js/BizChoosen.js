import { deepClone } from "@/utils";
import { DefaultPageSize } from "@/utils/Pagination";
import DictApi from "@/api/system/DictApi";
import QueryObjectApi from "@/api/object/QueryObjectApi";
import FormDefinitionApi from "@/api/metadata/FormDefinitionApi";

export default {
  props: {
    queryPage: {
      type: Object,
      required: true
    },
    value: {
      type: [String, Array],
      default: null
    },
    required: {
      type: Boolean,
      default: false
    },
    multiple: {
      type: Boolean,
      default: false
    },
    item: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    entity: {
      type: Object,
      required: true
    },
    isSearchForm: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      elMyTable: 'ChooseTable',
      selected: null,
      selectRadio: null,

      selection: [],
      selectionIdList: [],

      formDef: null,

      page: null,
      pagingbar: {
        hideOnlyOnePage: false,
        pageSize: 20,
        pageSizePosition: "start",
        pageSizeSelector: "dropdown",
        pagerCount: 5,
        position: "right",
        shape: "arrow",
        showMiniPager: false,
        size: "mini",
        small: false,
        total: 100,
        type: "small",
        visible: true
      },
      searchFields: [],
      fuzzyFields: [],

      tableLoading: true,

      tableData: [],

      infinite: {
        disabled: false,
        pageSize: 50,
        totalPages: 0,
        currentPage: 0,
        data: []
      }
    }
  },
  computed: {
    tableHeight() {
      return `calc(60vh - 32px - 46px)`
    },
    disabledConfirm() {
      if (this.required) {
        if (this.multiple) {
          return !(this.selection && this.selection.length > 0)
        }
        return !this.selected
      }
      return false
    },
    pageSize() {
      const pageSize = this.$store.state.app.pageSize
      if (DefaultPageSize.indexOf(pageSize) > -1) {
        return pageSize
      }
      return DefaultPageSize[0]
    }
  },
  watch: {
    value: {
      handler(val) {
        if (this.multiple) {
          this.selectionIdList = Array.isArray(this.value) ? this.value : []
          this.toggleRowSelection()
        } else {
          this.selectRadio = val
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    onLoad() {
      const that = this
      if (that.multiple) {
        that.selectionIdList = Array.isArray(that.value) ? that.value : []
      } else {
        that.selectRadio = that.value
      }
      that.page = deepClone(that.queryPage)
      that.page.searchInfo.defaultFilters = that.page.searchInfo.filters
      Object.assign(that.page, {
        formCode: that.formCode,
        pagination: true,
        pageSize: this.pageSize,
        disabledInput: undefined,
        selected: undefined,
        targetFormCode: undefined,
        targetId: undefined
      })
      FormDefinitionApi.getByCode(that.formCode).then(res => {
        that.formDef = res.data.model
      })
      that.loadData()
    },
    loadData() {
      const that = this
      that.tableLoading = true
      that.tableData = []
      that.initInfiniteData()
      const field = that.item.__field__
      if (field.isDict) {
        DictApi.listByKey(that.item.__field__.dictKey).then(res => {
          if (res.data.success === true) {
            // 加载成功
            this.page.totalRows = res.data.totalRows || 0
            that.tableData = res.data.rows || []
            that.doLayoutTable()
            if (that.multiple) {
              that.toggleRowSelection()
            } else {
              that.selected = that.tableData.find(e => e.id === that.selectRadio) || that.selected
              that.selection = [that.selected]
            }
          } else {
            that.$error(res.data.errorCode, res.data.errorMessage, '查询数据')
          }
          that.tableLoading = false
          that.$nextTick(() => {
            that.onInfiniteLoad()
          })
        }).catch(() => {
          that.tableLoading = false
          that.$nextTick(() => {
            that.onInfiniteLoad()
          })
        })
      } else {
        QueryObjectApi.queryList(that.formCode, that.page).then(res => {
          if (res.data.success === true) {
            // 加载成功
            this.page.totalRows = res.data.totalRows || 0
            that.tableData = res.data.rows || []
            that.doLayoutTable()
            if (that.multiple) {
              that.toggleRowSelection()
            } else {
              that.selected = that.tableData.find(e => e.id === that.selectRadio) || that.selected
              that.selection = [that.selected]
            }
          } else {
            that.$error(res.data.errorCode, res.data.errorMessage, '查询数据')
          }
          that.tableLoading = false
          that.$nextTick(() => {
            that.onInfiniteLoad()
          })
        }).catch(() => {
          that.tableLoading = false
          that.$nextTick(() => {
            that.onInfiniteLoad()
          })
        })
      }
    },
    onInfiniteLoad() {
      const vm = this
      vm.infinite.totalPages = Math.ceil(vm.tableData.length / vm.infinite.pageSize)
      // 没有数据
      if (vm.tableData.length === 0) {
        vm.initInfiniteData()
      }
      if (!vm.infinite.disabled && !vm.tableLoading) {
        if (vm.infinite.currentPage <= vm.infinite.totalPages) {
          const start = Math.min(vm.infinite.pageSize * vm.infinite.currentPage)
          const maxSize = vm.tableData.length
          for (let index = 0; index < vm.infinite.pageSize; index++) {
            if (start + index >= maxSize) {
              break
            }
            vm.infinite.data.push(vm.tableData[start + index])
          }
        }
        vm.infinite.currentPage++
        if (vm.infinite.currentPage >= vm.infinite.totalPages) {
          vm.infinite.disabled = true
        }
      }
    },
    initInfiniteData() {
      this.infinite = {
        disabled: false,
        pageSize: 50,
        totalPages: 0,
        currentPage: 0,
        data: []
      }
    },
    doLayoutTable() {
      this.$nextTick(() => {
        const $table = this.$refs[this.elMyTable]
        if ($table) {
          $table.doLayout()
        }
      })
    },
    toggleRowSelection() {
      this.$nextTick(() => {
        this.selectionIdList.forEach(sel => {
          const row = this.tableData.find(e => e.id === sel)
          if (row) {
            this.$refs[this.elMyTable].toggleRowSelection(row)
          }
        })
      })
    },
    handleSelected(row) {
      const that = this
      if (!that.multiple) {
        that.selection = [that.selected = row]
      }
    },
    handleRowClick(row, column, event) {
      if (this.multiple) {
        this.$refs[this.elMyTable].toggleRowSelection(row)
      } else {
        this.selectRadio = row ? row.id : null
        this.selection = [this.selected = row]
      }
    },
    handleSelectionChange(val) {
      const that = this
      if (that.multiple) {
        that.selection = val
        that.selectionIdList = []
        that.selection.forEach(e => that.selectionIdList.push(e.id))
      }
    },
    handleTbClick(command, item) {
      switch (command) {
        case 'refresh':
          this.loadData()
          break
        default:
          break
      }
    },
    handleTbChange(command, data) {
      switch (command) {
        case 'search':
          if (data.field === "*") {
            data.fuzzyMatch = true
            data.field = (this.fuzzyFields || []).join(",")
          }
          this.page.start = 0
          this.page.currentPage = 1
          this.page.searchInfo.filters = data.value ? [data] : []
          this.loadData()
          break
        case 'audit-status':
          this.page.searchInfo.auditStatus = data.value
          this.loadData()
          break
        case 'workflow-status':
          this.page.searchInfo.workflowStatus = data.value
          this.loadData()
          break
        case 'adv-search':
          this.page.start = 0
          this.page.currentPage = 1
          this.page.searchInfo.advSearch = data
          this.loadData()
          break
        default:
          break
      }
    },
    onConfirm() {
      if (this.multiple) {
        this.$emit('choose', this.selection || [])
      } else {
        this.$emit('choose', this.selected ? [this.selected] : [])
      }
      this.onClose()
    },
    onClear() {
      this.selection = []
      this.selected = null
      this.selectRadio = null
      this.$emit('choose', [])
      this.onClose()
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
