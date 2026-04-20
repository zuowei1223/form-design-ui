# Design Platform UI

A low-code design platform frontend project based on Vue 2.x, providing form design, report design, and mobile design capabilities.

## Table of Contents

- [Introduction](#introduction)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Component List](#component-list)
- [Commands](#commands)
- [Installation & Usage](#installation--usage)

---

## Introduction

Design Platform UI is a powerful low-code design platform that provides:

- Visual Form Designer
- Report Designer
- Mobile Page Designer
- Rich Component Library
- Flexible Layout System
- Powerful Data Binding and Formula Calculation

---

## Tech Stack

### Core Frameworks

- **Vue 2.7.16** - Progressive JavaScript Framework
- **Vue Router 3.5.3** - Official Router Manager
- **Vuex 3.6.2** - State Management Pattern

### UI Frameworks

- **Element UI 2.15.14** - Desktop UI Component Library for Vue 2.0
- **TDesign Vue 1.10.4** - Enterprise Design System by Tencent

### HTTP Client

- **Axios 0.21.1** - Promise-based HTTP Client

### Charts & Visualization

- **ECharts 5.3.2** - Open Source Visualization Chart Library

### Code Editors

- **Monaco Editor 0.24.0** - VS Code Code Editor
- **CodeMirror 5.65.17** - Multi-functional Text Editor
- **Vue CodeMirror 4.0.6** - CodeMirror Wrapper for Vue

### Rich Text Editor

- **TinyMCE** - Mature Rich Text Editor

### Drag & Drop

- **SortableJS 1.13.0** - Sortable JavaScript Library
- **Vue Draggable 2.24.3** - Vue Component based on SortableJS

### File Processing

- **XLSX 0.14.5** - Spreadsheet Data Parser and Exporter
- **Dropzone 5.9.2** - File Upload Library

### Others

- **Moment 2.29.1** - Date Processing Library
- **JS Cookie 2.2.1** - Cookie Handler
- **Video.js 8.23.7** - HTML5 Video Player
- **QRCode Generator 2.0.4** - QR Code Generator
- **Font Awesome 4.7.0** - Icon Library

---

## Project Structure

```
design-platform-ui/
├── public/                      # Static Resources Directory
│   └── index.html               # Entry HTML
├── src/
│   ├── api/                     # API Request Modules
│   │   ├── common/              # Common Request Classes
│   │   │   ├── BaseRequest.js   # Base Request Class
│   │   │   └── CrudRequest.js   # CRUD Request Class
│   │   ├── metadata/            # Metadata API
│   │   │   ├── FormAplApi.js
│   │   │   ├── FormButtonApi.js
│   │   │   ├── FormDefinitionApi.js
│   │   │   ├── FormFieldApi.js
│   │   │   ├── ReportButtonApi.js
│   │   │   └── ReportDefinitionApi.js
│   │   └── system/              # System API
│   │       ├── DictApi.js
│   │       └── PermissionApi.js
│   ├── assets/                  # Static Assets
│   │   ├── design/              # Design Resources
│   │   │   ├── advanced/        # Advanced Component Icons
│   │   │   ├── basic/           # Basic Component Icons
│   │   │   ├── form/            # Form Component Icons
│   │   │   └── layout/          # Layout Component Icons
│   │   ├── fonts/               # Font Files
│   │   ├── iconfont/            # Icon Fonts
│   │   ├── icons/               # Icon Files
│   │   └── wfs/                 # Workflow Resources
│   ├── components/              # Common Components
│   │   ├── AsyncComponent/      # Async Component
│   │   ├── BackToTop/           # Back to Top
│   │   ├── Breadcrumb/          # Breadcrumb Navigation
│   │   ├── Charts/              # Chart Components
│   │   ├── Coder/               # Code Editor
│   │   ├── Dialog/              # Dialog
│   │   ├── DndList/             # Drag and Drop List
│   │   ├── DragResize/          # Drag Resize
│   │   ├── DragSelect/          # Drag Select
│   │   ├── Dropzone/            # File Upload Zone
│   │   ├── ErrorLog/            # Error Log
│   │   ├── Excel/               # Excel Export
│   │   ├── FormulaEditor/       # Formula Editor
│   │   ├── Hamburger/           # Hamburger Menu
│   │   ├── HeaderSearch/        # Header Search
│   │   ├── ImageCropper/        # Image Cropper
│   │   ├── JsonEditor/          # JSON Editor
│   │   ├── Kanban/              # Kanban Board
│   │   ├── MDinput/             # Markdown Input
│   │   ├── MarkdownEditor/      # Markdown Editor
│   │   ├── Pagination/          # Pagination
│   │   ├── PanThumb/            # Thumbnail
│   │   ├── QrCode/              # QR Code
│   │   ├── ResizeHandler/       # Resize Handler
│   │   ├── RightPanel/          # Right Panel
│   │   ├── SFormDesign/         # Form Designer (Core Component)
│   │   ├── Sticky/              # Sticky Component
│   │   ├── SvgIcon/             # SVG Icon
│   │   ├── UploadExcel/         # Excel Upload
│   │   ├── VideoPlay/           # Video Player
│   │   ├── collapse/            # Collapse Panel
│   │   ├── tinymce/             # Rich Text Editor
│   │   └── ui/                  # UI Component Library
│   ├── fx/                      # Formula Calculation Engine
│   │   ├── data/                # Data Sources
│   │   ├── sql/                 # SQL Utilities
│   │   ├── util/                # Utility Functions
│   │   ├── vat/                 # VAT Calculation
│   │   ├── APLNameSpace.js      # Namespace
│   │   ├── APLUtil.js           # Utilities
│   │   ├── DateUtils.js         # Date Utilities
│   │   ├── FX.js                # Formula Engine
│   │   ├── Func.js              # Function Library
│   │   └── Operation.js         # Operations
│   ├── icons/                   # Icon Management
│   │   ├── svg/                 # SVG Icon Files
│   │   ├── ve/                  # Designer Icons
│   │   └── index.js             # Icon Registration
│   ├── layout/                  # Layout Components
│   │   ├── top/                 # Top Layout
│   │   └── Layout.vue           # Main Layout
│   ├── router/                  # Router Configuration
│   │   └── index.js             # Router Definition
│   ├── store/                   # Vuex State Management
│   │   ├── modules/             # Modules
│   │   │   ├── account.js
│   │   │   ├── app.js
│   │   │   ├── errorLog.js
│   │   │   ├── permission.js
│   │   │   ├── settings.js
│   │   │   ├── tabs.js
│   │   │   └── tagsView.js
│   │   ├── getters.js           # Getters
│   │   └── index.js             # Store Entry
│   ├── styles/                  # Style Files
│   │   ├── bootstrap/           # Bootstrap Styles
│   │   ├── global/              # Global Styles
│   │   ├── ui/                  # UI Component Styles
│   │   └── *.scss               # Other Styles
│   ├── utils/                   # Utility Functions
│   │   ├── Format.js            # Formatting
│   │   ├── OCRType.js           # OCR Types
│   │   ├── Pagination.js        # Pagination Utils
│   │   ├── ToolbarConf.js       # Toolbar Config
│   │   ├── auth.js              # Auth Utils
│   │   ├── clipboard.js         # Clipboard
│   │   ├── get-page-title.js    # Page Title
│   │   ├── index.js             # Utils Entry
│   │   ├── localstorage.js      # Local Storage
│   │   ├── request.js           # Request Wrapper
│   │   └── validate.js          # Validation Utils
│   ├── views/                   # Page Views
│   │   ├── admin/               # Admin Pages
│   │   │   ├── apl/
│   │   │   └── form/
│   │   ├── components/          # View Components
│   │   ├── dashboard/           # Dashboard
│   │   └── form-design/         # Form Design
│   ├── App.vue                  # Root Component
│   ├── Constants.js             # Constants Definition
│   ├── main.js                  # Entry File
│   └── settings.js              # Settings File
├── .env.development             # Development Environment Variables
├── .eslintignore                # ESLint Ignore
├── .eslintrc.js                 # ESLint Config
├── babel.config.js              # Babel Config
├── jsconfig.json                # JS Config
├── package.json                 # Project Dependencies
├── postcss.config.js            # PostCSS Config
├── vue.config.js                # Vue CLI Config
└── README.md                    # Project Documentation
```

---

## Features

### 1. Form Designer (SFormDesign)

The core component of the project, providing complete low-code form design capabilities:

- **Visual Drag-and-Drop Design** - Component drag, align, arrange
- **Rich Component Library** - 40+ form components
- **Flexible Layout System** - Flow layout, border layout, tab layout, etc.
- **Data Binding** - Support for multiple data sources
- **Formula Calculation** - Built-in powerful formula engine
- **Event Handling** - Support for custom events and behaviors
- **Style Customization** - Deep style configuration
- **Mobile Adaptation** - Support for mobile design and preview

### 2. Report Designer

- Data table configuration
- Chart display
- Report export

### 3. Formula Engine (FX)

- Mathematical formulas
- Date processing
- Text processing
- Logic operations
- Database operations
- Custom functions

---

## Component List

### SFormDesign Core Components

#### Basic Components

| Component | Description |
|-----------|-------------|
| Text | Text component |
| Image | Image component |
| Icon | Icon component |
| Link | Link component |
| LinkBlock | Link block component |
| Button | Button component |
| Video | Video component |
| Dialog | Dialog component |
| Drawer | Drawer component |
| QrCode | QR Code component |

#### Form Components

| Component | Description |
|-----------|-------------|
| Textfield | Text input field |
| Textarea | Multi-line text field |
| Numberfield | Number input field |
| Radio | Radio button group |
| Checkbox | Checkbox group |
| Select | Dropdown select |
| SelectMultiple | Multi-select dropdown |
| Cascader | Cascader select |
| DatePicker | Date picker |
| DateRange | Date range picker |
| Upload | File upload |
| UploadImage | Image upload |
| Rate | Rating component |
| Grid | Data table |
| Tree | Tree component |
| RichText | Rich text editor |
| TableField | Table field |
| Descriptions | Description list |
| DataLog | Data log |
| FormDetail | Form detail |
| FormSub | Sub-form |
| FormSubject | Form subject |
| Gantt | Gantt chart |
| GridDetail | Table detail |
| GridMobile | Mobile table |
| GridMobileList | Mobile table list |
| GridReport | Report table |
| GridSelector | Table selector |
| AttachmentList | Attachment list |
| WorkflowList | Workflow list |

#### Advanced Components

| Component | Description |
|-----------|-------------|
| SelectUser | User selector |
| SelectOrgan | Organization selector |
| SelectCity | City selector |
| Location | Location component |
| Signature | Signature component |
| HtmlCode | HTML code component |
| HtmlRich | Rich HTML component |
| SearchField | Search field |
| SearchBox | Search box |
| DisplayBox | Display box |
| ImageGroups | Image groups |
| ProjectHome | Project home |
| **Chart Components** | |
| Bar | Bar chart |
| Pies | Pie chart |
| ProgressBars | Progress bars |
| Timeline | Timeline |

#### Layout Components

| Component | Description |
|-----------|-------------|
| BorderLayout | Border layout |
| FlowLayout | Flow layout |
| FlowNewLayout | New flow layout |
| TabsLayout | Tab layout |
| ColumnsLayout | Multi-column layout |
| ContainerLayout | Container layout |
| GroupLayout | Group layout |
| TableLayout | Table layout |
| PanelLayout | Panel layout |
| FormContainerLayout | Form container layout |

#### Mobile Components

| Component | Description |
|-----------|-------------|
| MobileLayout | Mobile layout |
| MenuLayout | Menu layout |
| MenuCommLayout | Common menu layout |
| MenuAddons | Menu addons |
| Banner | Banner |

### Common Components

| Component | Description |
|-----------|-------------|
| FormulaEditor | Formula editor |
| JsonEditor | JSON editor |
| Coder | Code editor (Groovy, HTML, SQL, JS) |
| MarkdownEditor | Markdown editor |
| Charts | Chart components |
| Kanban | Kanban board |
| DragResize | Drag resize |
| Dropzone | File upload zone |
| ImageCropper | Image cropper |
| QrCode | QR code generator |
| Excel | Excel export |
| VideoPlay | Video player |
| Pagination | Pagination |
| Breadcrumb | Breadcrumb |
| BackToTop | Back to top |
| SvgIcon | SVG icon |
| Sticky | Sticky positioning |

---

## Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npm run serve` | Start development server (hot reload) |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint code check |

---

## Installation & Usage

### Requirements

- **Node.js**: >= 8.9
- **npm**: >= 3.0.0

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run serve
```

Access at: `http://localhost:8080` (port may vary based on configuration)

### Build for Production

```bash
npm run build
```

Build output goes to `dist/` directory

### Code Check

```bash
npm run lint
```

---

## Routes

The project currently contains two main pages:

| Path | Page | Description |
|------|------|-------------|
| `/` | Design Platform Home | Dashboard page |
| `/form-design` | Form Designer | Form design page |

---

## State Management (Vuex)

The project uses Vuex for state management with the following modules:

| Module | Description |
|--------|-------------|
| account | Account information |
| app | Application state |
| errorLog | Error log |
| permission | Permission management |
| settings | Settings options |
| tabs | Tab management |
| tagsView | Tag view |

---

## Notes

1. Project uses **Vue 2.x**, not compatible with Vue 3.x
2. Supports **Micro Frontend (qiankun)** integration
3. Uses **Hash mode** routing
4. API base path is configured via environment variable `VUE_APP_BASE_API`

---

## Version Info

- Version: 0.1.0
- Last Updated: 2026-04-21
