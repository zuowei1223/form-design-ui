# Design Platform UI

一个基于 Vue 2.x 的低代码设计平台前端项目，提供表单设计、报表设计、移动端设计等功能。

## 目录

- [项目简介](#项目简介)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [功能特性](#功能特性)
- [组件清单](#组件清单)
- [命令列表](#命令列表)
- [安装与运行](#安装与运行)

---

## 项目简介

Design Platform UI 是一个功能强大的低代码设计平台，主要提供：

- 可视化表单设计器
- 报表设计器
- 移动端页面设计器
- 丰富的组件库
- 灵活的布局系统
- 强大的数据绑定和公式计算能力

---

## 技术栈

### 核心框架

- **Vue 2.7.16** - 渐进式 JavaScript 框架
- **Vue Router 3.5.3** - 官方路由管理器
- **Vuex 3.6.2** - 状态管理模式

### UI 框架

- **Element UI 2.15.14** - 基于 Vue 2.0 的桌面端组件库
- **TDesign Vue 1.10.4** - 腾讯出品的企业级设计系统

### 数据请求

- **Axios 0.21.1** - 基于 Promise 的 HTTP 客户端

### 图表与可视化

- **ECharts 5.3.2** - 开源可视化图表库

### 代码编辑器

- **Monaco Editor 0.24.0** - VS Code 同款代码编辑器
- **CodeMirror 5.65.17** - 多功能的文本编辑器
- **Vue CodeMirror 4.0.6** - CodeMirror 的 Vue 封装

### 富文本编辑器

- **TinyMCE** - 成熟的富文本编辑器

### 拖拽与交互

- **SortableJS 1.13.0** - 可拖拽的 JavaScript 库
- **Vue Draggable 2.24.3** - 基于 SortableJS 的 Vue 组件

### 文件处理

- **XLSX 0.14.5** - 电子表格数据解析和导出
- **Dropzone 5.9.2** - 文件上传库

### 其他

- **Moment 2.29.1** - 日期处理库
- **JS Cookie 2.2.1** - Cookie 处理库
- **Video.js 8.23.7** - HTML5 视频播放器
- **QRCode Generator 2.0.4** - 二维码生成库
- **Font Awesome 4.7.0** - 图标库

---

## 项目结构

```
design-platform-ui/
├── public/                      # 静态资源目录
│   └── index.html               # 入口 HTML
├── src/
│   ├── api/                     # API 请求模块
│   │   ├── common/              # 公共请求类
│   │   │   ├── BaseRequest.js   # 基础请求类
│   │   │   └── CrudRequest.js   # CRUD 请求类
│   │   ├── metadata/            # 元数据 API
│   │   │   ├── FormAplApi.js
│   │   │   ├── FormButtonApi.js
│   │   │   ├── FormDefinitionApi.js
│   │   │   ├── FormFieldApi.js
│   │   │   ├── ReportButtonApi.js
│   │   │   └── ReportDefinitionApi.js
│   │   └── system/              # 系统 API
│   │       ├── DictApi.js
│   │       └── PermissionApi.js
│   ├── assets/                  # 静态资源
│   │   ├── design/              # 设计资源
│   │   │   ├── advanced/        # 高级组件图标
│   │   │   ├── basic/           # 基础组件图标
│   │   │   ├── form/            # 表单组件图标
│   │   │   └── layout/          # 布局组件图标
│   │   ├── fonts/               # 字体文件
│   │   ├── iconfont/            # 图标字体
│   │   ├── icons/               # 图标文件
│   │   └── wfs/                 # 工作流资源
│   ├── components/              # 公共组件
│   │   ├── AsyncComponent/      # 异步组件
│   │   ├── BackToTop/           # 返回顶部
│   │   ├── Breadcrumb/          # 面包屑导航
│   │   ├── Charts/              # 图表组件
│   │   ├── Coder/               # 代码编辑器
│   │   ├── Dialog/              # 对话框
│   │   ├── DndList/             # 拖拽列表
│   │   ├── DragResize/          # 拖拽缩放
│   │   ├── DragSelect/          # 拖拽选择
│   │   ├── Dropzone/            # 文件上传区
│   │   ├── ErrorLog/            # 错误日志
│   │   ├── Excel/               # Excel 导出
│   │   ├── FormulaEditor/       # 公式编辑器
│   │   ├── Hamburger/           # 汉堡菜单
│   │   ├── HeaderSearch/        # 头部搜索
│   │   ├── ImageCropper/        # 图片裁剪
│   │   ├── JsonEditor/          # JSON 编辑器
│   │   ├── Kanban/              # 看板
│   │   ├── MDinput/             # Markdown 输入
│   │   ├── MarkdownEditor/      # Markdown 编辑器
│   │   ├── Pagination/          # 分页
│   │   ├── PanThumb/            # 缩略图
│   │   ├── QrCode/              # 二维码
│   │   ├── ResizeHandler/       # 大小调整处理器
│   │   ├── RightPanel/          # 右侧面板
│   │   ├── SFormDesign/         # 表单设计器（核心组件）
│   │   ├── Sticky/              # 粘性组件
│   │   ├── SvgIcon/             # SVG 图标
│   │   ├── UploadExcel/         # Excel 上传
│   │   ├── VideoPlay/           # 视频播放
│   │   ├── collapse/            # 折叠面板
│   │   ├── tinymce/             # 富文本编辑器
│   │   └── ui/                  # UI 组件库
│   ├── fx/                      # 公式计算引擎
│   │   ├── data/                # 数据源
│   │   ├── sql/                 # SQL 工具
│   │   ├── util/                # 工具函数
│   │   ├── vat/                 # 增值税计算
│   │   ├── APLNameSpace.js      # 命名空间
│   │   ├── APLUtil.js           # 工具类
│   │   ├── DateUtils.js         # 日期工具
│   │   ├── FX.js                # 公式引擎
│   │   ├── Func.js              # 函数库
│   │   └── Operation.js         # 操作类
│   ├── icons/                   # 图标管理
│   │   ├── svg/                 # SVG 图标文件
│   │   ├── ve/                  # 设计器图标
│   │   └── index.js             # 图标注册
│   ├── layout/                  # 布局组件
│   │   ├── top/                 # 顶部布局
│   │   └── Layout.vue           # 主布局
│   ├── router/                  # 路由配置
│   │   └── index.js             # 路由定义
│   ├── store/                   # Vuex 状态管理
│   │   ├── modules/             # 模块
│   │   │   ├── account.js
│   │   │   ├── app.js
│   │   │   ├── errorLog.js
│   │   │   ├── permission.js
│   │   │   ├── settings.js
│   │   │   ├── tabs.js
│   │   │   └── tagsView.js
│   │   ├── getters.js           # Getters
│   │   └── index.js             # Store 入口
│   ├── styles/                  # 样式文件
│   │   ├── bootstrap/           # Bootstrap 样式
│   │   ├── global/              # 全局样式
│   │   ├── ui/                  # UI 组件样式
│   │   └── *.scss               # 其他样式
│   ├── utils/                   # 工具函数
│   │   ├── Format.js            # 格式化
│   │   ├── OCRType.js           # OCR 类型
│   │   ├── Pagination.js        # 分页工具
│   │   ├── ToolbarConf.js       # 工具栏配置
│   │   ├── auth.js              # 认证工具
│   │   ├── clipboard.js         # 剪贴板
│   │   ├── get-page-title.js    # 页面标题
│   │   ├── index.js             # 工具入口
│   │   ├── localstorage.js      # 本地存储
│   │   ├── request.js           # 请求封装
│   │   └── validate.js          # 验证工具
│   ├── views/                   # 页面视图
│   │   ├── admin/               # 管理页面
│   │   │   ├── apl/
│   │   │   └── form/
│   │   ├── components/          # 视图组件
│   │   ├── dashboard/           # 仪表板
│   │   └── form-design/         # 表单设计
│   ├── App.vue                  # 根组件
│   ├── Constants.js             # 常量定义
│   ├── main.js                  # 入口文件
│   └── settings.js              # 设置文件
├── .env.development             # 开发环境变量
├── .eslintignore                # ESLint 忽略
├── .eslintrc.js                 # ESLint 配置
├── babel.config.js              # Babel 配置
├── jsconfig.json                # JS 配置
├── package.json                 # 项目依赖
├── postcss.config.js            # PostCSS 配置
├── vue.config.js                # Vue CLI 配置
└── README.md                    # 项目文档
```

---

## 功能特性

### 1. 表单设计器 (SFormDesign)

项目核心组件，提供完整的低代码表单设计能力：

- **可视化拖拽设计** - 组件拖拽、对齐、排列
- **丰富的组件库** - 40+ 表单组件
- **灵活的布局系统** - 流式布局、边界布局、标签页布局等
- **数据绑定** - 支持多种数据源
- **公式计算** - 内置强大的公式引擎
- **事件处理** - 支持自定义事件和行为
- **样式定制** - 深度样式配置
- **移动端适配** - 支持移动端设计和预览

### 2. 报表设计器

- 数据表格配置
- 图表展示
- 报表导出

### 3. 公式引擎 (FX)

- 数学公式
- 日期处理
- 文本处理
- 逻辑运算
- 数据库操作
- 自定义函数

---

## 组件清单

### SFormDesign 核心组件

#### 基础组件 (Basic)

| 组件名 | 说明 |
|--------|------|
| Text | 文本组件 |
| Image | 图片组件 |
| Icon | 图标组件 |
| Link | 链接组件 |
| LinkBlock | 链接块组件 |
| Button | 按钮组件 |
| Video | 视频组件 |
| Dialog | 对话框组件 |
| Drawer | 抽屉组件 |
| QrCode | 二维码组件 |

#### 表单组件 (Form)

| 组件名 | 说明 |
|--------|------|
| Textfield | 文本输入框 |
| Textarea | 多行文本框 |
| Numberfield | 数字输入框 |
| Radio | 单选框组 |
| Checkbox | 复选框组 |
| Select | 下拉选择 |
| SelectMultiple | 多选下拉 |
| Cascader | 级联选择 |
| DatePicker | 日期选择器 |
| DateRange | 日期范围选择 |
| Upload | 文件上传 |
| UploadImage | 图片上传 |
| Rate | 评分组件 |
| Grid | 数据表格 |
| Tree | 树形组件 |
| RichText | 富文本编辑器 |
| TableField | 表单项表格 |
| Descriptions | 描述列表 |
| DataLog | 数据日志 |
| FormDetail | 表单详情 |
| FormSub | 子表单 |
| FormSubject | 表单主题 |
| Gantt | 甘特图 |
| GridDetail | 表格详情 |
| GridMobile | 移动端表格 |
| GridMobileList | 移动端表格列表 |
| GridReport | 报表表格 |
| GridSelector | 表格选择器 |
| AttachmentList | 附件列表 |
| WorkflowList | 工作流列表 |

#### 高级组件 (Advanced)

| 组件名 | 说明 |
|--------|------|
| SelectUser | 用户选择器 |
| SelectOrgan | 组织选择器 |
| SelectCity | 城市选择器 |
| Location | 定位组件 |
| Signature | 签名组件 |
| HtmlCode | HTML 代码组件 |
| HtmlRich | 富文本组件 |
| SearchField | 搜索字段 |
| SearchBox | 搜索框 |
| DisplayBox | 展示框 |
| ImageGroups | 图片组 |
| ProjectHome | 项目首页 |
| **图表组件** | |
| Bar | 柱状图 |
| Pies | 饼图 |
| ProgressBars | 进度条 |
| Timeline | 时间线 |

#### 布局组件 (Layout)

| 组件名 | 说明 |
|--------|------|
| BorderLayout | 边界布局 |
| FlowLayout | 流式布局 |
| FlowNewLayout | 新流式布局 |
| TabsLayout | 标签页布局 |
| ColumnsLayout | 多列布局 |
| ContainerLayout | 容器布局 |
| GroupLayout | 分组布局 |
| TableLayout | 表格布局 |
| PanelLayout | 面板布局 |
| FormContainerLayout | 表单容器布局 |

#### 移动端组件 (Mobile)

| 组件名 | 说明 |
|--------|------|
| MobileLayout | 移动端布局 |
| MenuLayout | 菜单布局 |
| MenuCommLayout | 通用菜单布局 |
| MenuAddons | 菜单插件 |
| Banner | 横幅广告 |

### 公共组件 (Common Components)

| 组件名 | 说明 |
|--------|------|
| FormulaEditor | 公式编辑器 |
| JsonEditor | JSON 编辑器 |
| Coder | 代码编辑器（支持 Groovy、HTML、SQL、JS） |
| MarkdownEditor | Markdown 编辑器 |
| Charts | 图表组件 |
| Kanban | 看板 |
| DragResize | 拖拽缩放 |
| Dropzone | 文件上传区 |
| ImageCropper | 图片裁剪 |
| QrCode | 二维码生成 |
| Excel | Excel 导出 |
| VideoPlay | 视频播放 |
| Pagination | 分页 |
| Breadcrumb | 面包屑 |
| BackToTop | 返回顶部 |
| SvgIcon | SVG 图标 |
| Sticky | 粘性定位 |

---

## 命令列表

| 命令 | 说明 |
|------|------|
| `npm install` | 安装项目依赖 |
| `npm run serve` | 启动开发服务器（热更新） |
| `npm run build` | 构建生产环境代码 |
| `npm run lint` | 运行 ESLint 代码检查 |

---

## 安装与运行

### 环境要求

- **Node.js**: >= 8.9
- **npm**: >= 3.0.0

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run serve
```

启动后访问：`http://localhost:8080`（端口可能根据配置变化）

### 生产环境构建

```bash
npm run build
```

构建产物输出到 `dist/` 目录

### 代码检查

```bash
npm run lint
```

---

## 路由说明

项目当前包含两个主要页面：

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 设计平台首页 | 仪表板页面 |
| `/form-design` | 表单设计器 | 表单设计页面 |

---

## 状态管理 (Vuex)

项目使用 Vuex 进行状态管理，包含以下模块：

| 模块 | 说明 |
|------|------|
| account | 账户信息 |
| app | 应用状态 |
| errorLog | 错误日志 |
| permission | 权限管理 |
| settings | 设置选项 |
| tabs | 标签页管理 |
| tagsView | 标签视图 |

---

## 注意事项

1. 项目使用 **Vue 2.x**，不兼容 Vue 3.x
2. 支持 **微前端 (qiankun)** 集成
3. 采用 **Hash 模式**路由
4. API 基础路径通过环境变量 `VUE_APP_BASE_API` 配置

---

## 版本信息

- 版本：0.1.0
- 更新日期：2026-04-21

