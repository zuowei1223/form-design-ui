/**
 * 工具栏配置工具函数
 */
export default {
  /**
   * 获取工具栏配置
   * @returns {Array}
   */
  getToolbarConfig() {
    return [
      {
        id: 'save',
        name: '保存',
        icon: 'el-icon-save',
        action: 'save'
      },
      {
        id: 'preview',
        name: '预览',
        icon: 'el-icon-view',
        action: 'preview'
      },
      {
        id: 'export',
        name: '导出',
        icon: 'el-icon-download',
        action: 'export'
      },
      {
        id: 'import',
        name: '导入',
        icon: 'el-icon-upload',
        action: 'import'
      }
    ];
  }
};
