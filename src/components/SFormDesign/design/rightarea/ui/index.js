import ExtraPanel from "./ExtraPanel";
import PageStyle from "./PageStyle";
import SelectIcons from "./SelectIcons";
import I18nTrigger from "./I18nTrigger";
import SetAction from "./SetAction";
import StyleSizeInput from "./StyleSizeInput";
import LcFieldLabel from "./LcFieldLabel";
import VeFieldLabel from "./VeFieldLabel";
import VeNumber from "./VeNumber";
import FieldVariableSwitcher from "./FieldVariableSwitcher";
import SelectDialogConf from "./SelectDialogConf";

import SAdvCommon from "./AdvCommon";
import SComponentId from "./ComponentId";
import SModelName from "./ModelName";
import SComponentEvents from "./ComponentEvents";
import SDefaultValue from "./DefaultValue";
import SFieldLabel from "./FieldLabel";
import SLabelShow from "./LabelShow";
import SLabelPosition from "./LabelPosition";
import SLabelWidth from "./LabelWidth";
import SPlaceholder from "./Placeholder";
import SFieldSpan from "./FieldSpan";
import SFieldBehavior from "./FieldBehavior";
import SFieldSize from "./FieldSize";
import SFieldState from "./FieldState";
import SFieldTips from "./FieldTips";
import SLabelTips from "./LabelTips";
import SAppendText from "./AppendText";
import SPrependText from "./PrependText";
import STextareaRow from "./TextareaRow";
import SValidateRequired from "./ValidateRequired";
import SValidateNumber from "./ValidateNumber";
import SValidateFunc from "./ValidateFunc";
import SValidateType from "./ValidateType";
import SPrecision from "./Precision";
import SThousandSeparator from "./ThousandSeparator";
import SQrCode from "./QrCode";
import SRenderView from "./RenderView";
import NumberItem from "./NumberItem";
import HasAutoFocus from "./HasAutoFocus";
import HasClear from "./HasClear";
import HasLimitHint from "./HasLimitHint";
import HasTrim from "./HasTrim";
import SActionButton from "./ActionButton";
import SJsonButton from "./JsonButton";
import SLoopData from "./LoopData";
import SDataSource from "./DataSource";
import SImageUpload from "./ImageUpload";

const components = [
  ExtraPanel,
  PageStyle,
  SelectIcons,
  I18nTrigger,
  SetAction,
  StyleSizeInput,
  LcFieldLabel,
  VeFieldLabel,
  VeNumber,
  FieldVariableSwitcher,
  SelectDialogConf,

  SAdvCommon,
  SComponentEvents,
  SComponentId,
  SModelName,
  SDefaultValue,
  SFieldLabel,
  SLabelShow,
  SLabelPosition,
  SLabelWidth,
  SPlaceholder,
  SFieldSpan,
  SFieldBehavior,
  SFieldSize,
  SFieldState,
  SFieldTips,
  SLabelTips,
  SAppendText,
  SPrependText,
  STextareaRow,
  SValidateRequired,
  SValidateNumber,
  SValidateFunc,
  SValidateType,
  SPrecision,
  SThousandSeparator,
  SQrCode,
  SRenderView,
  SActionButton,
  SJsonButton,
  SLoopData,
  SDataSource,
  SImageUpload,

  NumberItem,
  HasAutoFocus,
  HasClear,
  HasLimitHint,
  HasTrim
];

export function install(Vue) {
  if (install.installed) {
    return
  }

  install.installed = true

  components.map(component => {
    Vue.component(component.name, component)
  })
}

if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue);
}

export {
  ExtraPanel,
  PageStyle,
  SelectIcons,
  I18nTrigger,
  SetAction,
  StyleSizeInput,
  LcFieldLabel,
  VeFieldLabel,
  VeNumber,
  FieldVariableSwitcher,
  SelectDialogConf,

  SAdvCommon,
  SComponentId,
  SModelName,
  SComponentEvents,
  SDefaultValue,
  SFieldLabel,
  SLabelShow,
  SLabelPosition,
  SLabelWidth,
  SPlaceholder,
  SFieldSpan,
  SFieldBehavior,
  SFieldSize,
  SFieldState,
  SFieldTips,
  SLabelTips,
  SAppendText,
  SPrependText,
  SValidateRequired,
  SValidateNumber,
  SValidateFunc,
  SValidateType,
  SPrecision,
  SThousandSeparator,
  SQrCode,
  SRenderView,
  SActionButton,
  SJsonButton,
  SLoopData,
  SDataSource,
  SImageUpload,

  NumberItem,
  HasAutoFocus,
  HasClear,
  HasLimitHint,
  HasTrim
}

export default {
  install
}
