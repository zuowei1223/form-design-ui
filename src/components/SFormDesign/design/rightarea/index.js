import SPageProp from './page/PageProp';
import SFormProp from './page/FormProp';
import SBasicIndex from "./basic/Index.vue";
import SFormIndex from "./form/Index.vue";
import SAdvIndex from "./advance/Index.vue";
import SMobileIndex from "./mobile/Index.vue"
import SDashboardIndex from "./dashboard/Index.vue"
import * as LayoutProps from "./layout/index";
import SWorkflowProp from "./page/WorkflowProp.vue";

const Props = {
  ...LayoutProps
}

export {
  SPageProp,
  SFormProp,
  SBasicIndex,
  SFormIndex,
  SAdvIndex,
  SMobileIndex,
  SDashboardIndex,
  SWorkflowProp,
  Props
}

