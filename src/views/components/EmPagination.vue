<template>
  <div class="dt-page clearfix">
    <div class="dt-left" />
    <div class="dt-inner">
      <el-pagination
        :total="totalRows"
        :page-size="pageSize"
        :page-sizes="pagination.pageSizes"
        :pager-count="pagination.pagerCount > 3 ? pagination.pagerCount : 3"
        :small="pagination.small"
        :layout="pagination.layout || 'prev, pager, next'"
        :hide-on-single-page="false"
        background
        @size-change="sizeChange"
        @current-change="currentChange"
        @prev-click="prevClick"
        @next-click="nextClick"
      />
    </div>
  </div>
</template>
<script>
import { getPagination, DefaultPageSize, PageSizeReserveForm } from "@/utils/Pagination";

export default {
  name: 'EmPagination',
  props: {
    formCode: {
      type: String,
      default: ''
    },
    list: {
      type: Array,
      default: () => []
    },
    scroller: {
      type: Boolean,
      default: false
    },
    page: {
      type: Object,
      default: null
    },
    pagingbar: {
      type: Object,
      default: null
    },
    isObjectList: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
    }
  },
  computed: {
    pageSize() {
      const pageSize = this.$store.state.app.pageSize
      if (PageSizeReserveForm.indexOf(this.formCode) === -1 && DefaultPageSize.indexOf(pageSize) > -1) {
        return pageSize
      }
      return DefaultPageSize[0]
    },
    pagination() {
      // console.log(this.pagingbar)
      return getPagination(this.pagingbar)
    },
    totalRows() {
      return this.page.totalRows
    }
  },
  methods: {
    sizeChange(pageSize) {
      this.page.pageSize = pageSize
      this.$store.dispatch('app/setPaginationPageSize', pageSize)
      this.$emit('change')
    },
    currentChange(currentPage) {
      this.page.currentPage = currentPage
      this.$emit('change')
    },
    prevClick(currentPage) {
      this.page.currentPage = currentPage
      // this.$emit('change')
    },
    nextClick(currentPage) {
      this.page.currentPage = currentPage
      // this.$emit('change')
    }
  }
}
</script>
