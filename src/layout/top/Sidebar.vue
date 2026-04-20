<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <h3>侧边栏</h3>
    </div>
    <div class="sidebar-content">
      <ul>
        <li v-for="item in menuItems" :key="item.id">
          <a href="#" @click.prevent="handleMenuClick(item)">
            {{ item.name }}
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  data() {
    return {
      menuItems: [
        { id: '1', name: '首页' },
        { id: '2', name: '表单设计' },
        { id: '3', name: '报表设计' },
        { id: '4', name: '系统设置' }
      ]
    };
  },
  methods: {
    handleMenuClick(item) {
      // console.log('点击菜单:', item);
      // 这里可以添加菜单点击的逻辑
    }
  }
};
</script>

<style scoped>
.sidebar {
  width: 200px;
  height: 100%;
  background-color: #f5f7fa;
  border-right: 1px solid #dcdfe6;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid #dcdfe6;
}

.sidebar-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.sidebar-content {
  flex: 1;
  padding: 16px 0;
}

.sidebar-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-content li {
  margin: 0;
}

.sidebar-content a {
  display: block;
  padding: 12px 16px;
  color: #606266;
  text-decoration: none;
  transition: all 0.3s;
}

.sidebar-content a:hover {
  background-color: #ecf5ff;
  color: #409eff;
}
</style>
