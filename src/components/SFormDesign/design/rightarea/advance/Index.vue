<template>
  <div v-if="isAdvanceTag" style="height: 100%;" v-bind="$attrs" v-on="$listeners">
    <!-- 项目首页属性 -->
    <SProjectHome v-if="isProjectHome" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 进度条属性 -->
    <SChartTimelineProp v-if="isChartTimeline" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 进度条属性 -->
    <SChartProgressBarProp v-if="isChartProgressBar" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 柱状图属性 -->
    <SChartBarProp v-if="isChartBar" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 饼图属性 -->
    <SChartPieProp v-if="isChartPie" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    <!-- 饼图属性 -->
    <DisplayBox v-if="isDisplayBox" :active-data="activeData" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
  </div>
</template>
<script>
import { isAdvanceTag } from "@/components/SFormDesign/config/Tags"
import SProjectHome from "./ProjectHome"
import SChartProgressBarProp from "./charts/ChartProgressBars"
import SChartTimelineProp from "./charts/ChartTimeline"
import SChartBarProp from './charts/ChartBar'
import SChartPieProp from './charts/ChartPie'
import DisplayBox from "./DisplayBox";

const tagKeys = ['display-box', 'project-home', 'chart-timeline', 'chart-progress-bar', 'chart-bar', 'chart-pie']

export default {
  components: {
    SProjectHome,
    SChartTimelineProp,
    SChartProgressBarProp,
    SChartBarProp,
    SChartPieProp,
    DisplayBox
  },
  props: {
    activeData: {
      type: Object,
      default: null
    },
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    type: {
      type: String,
      default: 'form-item'
    },
    entity: {
      type: Object,
      default: null
    }
  },
  computed: {
    isAdvanceTag() {
      return isAdvanceTag(this.activeData.__config__.tagKey) || tagKeys.indexOf(this.activeData.__config__.tagKey) !== -1;
    },
    isProjectHome() {
      return this.activeData.__config__.tagKey === 'project-home'
    },
    isChartTimeline() {
      return this.activeData.__config__.tagKey === 'chart-timeline'
    },
    isChartProgressBar() {
      return this.activeData.__config__.tagKey === 'chart-progress-bar'
    },
    isChartBar() {
      return this.activeData.__config__.tagKey === 'chart-bar'
    },
    isChartPie() {
      return this.activeData.__config__.tagKey === 'chart-pie'
    },
    isDisplayBox() {
      return this.activeData.__config__.tagKey === 'display-box'
    }
  }
}
</script>
