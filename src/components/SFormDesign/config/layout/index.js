import BorderLayout, { createBorderLayout, resizeBorderLayout } from "./BorderLayout";
import FlowLayout, { createFlowLayout } from "./FLowLayout";
import FlowNewLayout, { createFlowNewLayout } from "./FlowNewLayout";
import TabsLayout, { createTabsLayout } from "./TabsLayout";
import FormContainerLayout, { createFormContainerLayout } from "./FormContainerLayout";
import PanelLayout from "./PanelLayout";
import TableLayout from "./TableLayout";

// 暂时不用
import ColumnsLayout, { createColumnsLayout, getColumnsLayoutBaseStyle, getColumnsLayoutItemBaseStyle, resizeColumnsLayout } from "./ColumnsLayout";
import ContainerLayout, { createContainerLayout } from "./ContainerLayout";
import GroupLayout, { createGroupLayout } from "./GroupLayout";

export const Layouts = {
  BorderLayout,
  FlowLayout,
  FlowNewLayout,
  TabsLayout,
  FormContainerLayout,
  ContainerLayout,
  GroupLayout,
  TableLayout,
  PanelLayout,
  BaseLayout: ColumnsLayout
}

export const LayoutList = [
  FlowNewLayout,
  FlowLayout,
  BorderLayout,
  TabsLayout,
  FormContainerLayout,
  ContainerLayout,
  GroupLayout,
  TableLayout,
  PanelLayout,
  ColumnsLayout
];

export const Creator = {
  createBorderLayout,
  createFlowLayout,
  createFlowNewLayout,
  createTabsLayout,
  createFormContainerLayout,
  createColumnsLayout,
  createContainerLayout,
  createGroupLayout
}

export const Styles = {
  getColumnsLayoutBaseStyle,
  getColumnsLayoutItemBaseStyle,
  resizeColumnsLayout,
  resizeBorderLayout
}

export default {
  Creator,
  ...Layouts
}
