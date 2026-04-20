<template>
  <div v-if="visible" class="lc-left-fixed-pane lc-area-visible" style="width: 450px;">
    <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-float">
      <svg fill="currentColor" preserveAspectRatio="xMidYMid meet" width="16" height="16" viewBox="0 0 1024 1024">
        <path d="M160.256 816.64C116.224 872.448 102.4 921.6 102.4 921.6s49.152-13.824 104.96-57.856c22.016-17.408 128-112.64 200.704-174.08l-73.728-73.728c-61.44 72.704-157.184 178.688-174.08 200.704zM648.704 209.408L442.368 355.328l226.304 226.304 145.92-206.336 15.872 15.872c20.992 20.992 54.784 20.992 75.776 0s20.992-54.784 0-75.776l-197.12-197.12c-20.992-20.992-54.784-20.992-75.776 0-20.992 20.992-20.992 54.784 0 75.776l15.36 15.36zM247.808 334.848c-9.728 2.048-18.944 6.656-26.624 14.336-20.992 20.992-20.992 54.784 0 75.776l377.856 377.856c20.992 20.992 54.784 20.992 75.776 0 7.68-7.68 12.288-16.896 14.336-26.624L247.808 334.848z" />
        <path d="M840.704 879.104c-9.728 0-19.456-3.584-27.136-11.264L155.648 210.432c-14.848-14.848-14.848-39.424 0-54.272 14.848-14.848 39.424-14.848 54.272 0L867.84 814.08c14.848 14.848 14.848 39.424 0 54.272-7.168 7.168-16.896 10.752-27.136 10.752z" />
      </svg>
    </button>
    <button type="button" class="next-btn next-medium next-btn-normal next-btn-text lc-pane-icon-close">
      <i class="next-icon next-icon-close next-xs next-btn-icon next-icon-alone" />
    </button>
    <div id="leftFixedArea-I18nManagePane" class="lc-titled-panel">
      <div class="lc-panel-title actived" data-name="I18nManagePane"><span class="lc-title">多语言文案管理</span>
        <div><a href="https://www.yuque.com/yida/support/encgdf" target="_blank" rel="noopener noreferrer"><i class="next-icon next-icon-help next-small lc-help-tip" /></a>
          <meta data-role="tip" data-tip-id="tips$kskdo44k">
        </div>
      </div>
      <div class="lc-panel-body">
        <div class="ve-i18n-manage-pane">
          <div class="i18n-pane-head">
            <div class="i18n-search"><input class="ve-input" placeholder="搜索文案" value="">
              <svg
                fill="currentColor"
                preserveAspectRatio="xMidYMid meet"
                width="30"
                height="30"
                viewBox="0 0 1024 1024"
                class="ve-svgicon search-icon"
                style="vertical-align: middle;"
              >
                <path
                  d="M741.216 695.968l192.896 192.864a31.968 31.968 0 1 1-45.28 45.28L695.968 741.216A382.464 382.464 0 0 1 448 832C235.936 832 64 660.064 64 448S235.936 64 448 64s384 171.936 384 384c0 94.528-34.144 181.056-90.784 247.968zM448 768c176.736 0 320-143.264 320-320S624.736 128 448 128 128 271.264 128 448s143.264 320 320 320z"
                />
              </svg>
            </div>
            <div class="i18n-operation-bar">
              <button type="button" class="engine-uxcore-button engine-uxcore-button-outline">新增文案</button>
              <div class="ve-i18n-pagination" />
            </div>
          </div>
          <div class="i18n-pane-body" style="top: 88px;">
            <table class="i18n-table">
              <thead class="i18n-table-head">
                <tr class="i18n-table-row">
                  <th class="i18n-table-cell">简体中文</th>
                  <th class="i18n-table-cell">English</th>
                  <th class="i18n-table-cell opcell">操作</th>
                </tr>
              </thead>
              <tbody class="i18n-table-body">
                <tr class="i18n-table-emptyrow">
                  <td class="i18n-table-emptycell" colspan="3">没有数据</td>
                </tr>
              </tbody>
            </table>
            <textarea class="ve-copy-paster" /></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    hide() {
      this.$emit('update:visible', false) // 触发 input 事件，并传入新值
    }
  }
}
</script>
