import Vue from 'vue';
import Router from 'vue-router';
import Layout from '@/layout/Layout'
import FormDesign from '@/views/form-design/index.vue'
import Dashboard from '@/views/dashboard/Dashboard.vue'

Vue.use(Router);
const originalPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => err);
};

export const DashboardRouter = [{
  path: '/',
  component: Layout,
  hidden: true,
  children: [
    {
      path: '/dashboard',
      name: 'Dashboard',
      title: '首页',
      icon: 'el-icon-monitor',
      component: Dashboard,
      meta: { title: '设计平台' }
    },
    {
      path: '/form-design',
      name: 'FormDesign',
      title: '表单设计',
      icon: 'el-icon-edit',
      component: FormDesign,
      meta: { title: '表单设计' }
    }
  ]
}];

function getAllRouter() {
  return DashboardRouter;
}

export const constRouter = getAllRouter();
export const asyncRouter = [];

const isQiankun = typeof window !== 'undefined' && !!window.__POWERED_BY_QIANKUN__;

const router = new Router({
  scrollBehavior: () => ({ y: 0 }),
  base: isQiankun ? '/' : process.env.BASE_URL || '/',
  mode: 'hash',
  routes: constRouter
});

router.beforeEach(async(to, from, next) => {
  try {
    let pageTitle = '设计平台';
    if (to.meta && to.meta.title) {
      pageTitle = to.meta.title;
    }
    document.title = pageTitle;
  } catch (error) {
    document.title = '设计平台';
  }
  next();
});

router.afterEach((to) => {
  // console.log(`路由跳转完成： ${to.path}`);
});

export function resetRouter() {
  const newRouter = new Router({
    scrollBehavior: () => ({ y: 0 }),
    base: isQiankun ? '/' : process.env.BASE_URL || '/',
    mode: 'hash',
    routes: constRouter
  });
  router.matcher = newRouter.matcher;
}

export default router;
