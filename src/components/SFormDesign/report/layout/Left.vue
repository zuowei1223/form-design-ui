<template>
  <div v-if="formConf && entity" v-bind="$attrs" style="width: auto;display: flex;" v-on="$listeners">
    <div class="lc-left-area lc-area-visible">
      <div class="lc-left-area-top">
        <el-tooltip effect="dark" content="大纲树" placement="right" :open-delay="100" :manual="true">
          <span class="lc-title lc-dock only-icon" @click="showLeftPanel('outline')">
            <b class="lc-title-icon">
              <svg-icon class-name="lc-icon" icon-class="lt-principles" />
            </b>
          </span>
        </el-tooltip>
        <el-tooltip effect="dark" content="组件" placement="right" :open-delay="100" :manual="true">
          <span class="lc-title lc-dock only-icon" @click="showLeftPanel('template')">
            <b class="lc-title-icon">
              <svg-icon class-name="lc-icon" icon-class="lt-template" />
            </b>
          </span>
        </el-tooltip>
        <el-tooltip effect="dark" content="组件库" placement="right" :open-delay="100" :manual="true">
          <span class="lc-title lc-dock only-icon" @click="showLeftPanel('component')">
            <b class="lc-title-icon">
              <svg-icon class-name="lc-icon" icon-class="lt-components" />
            </b>
          </span>
        </el-tooltip>
        <el-tooltip effect="dark" content="数据源" placement="right" :open-delay="100" :manual="true">
          <span class="lc-title lc-dock only-icon" @click="showLeftPanel('datapool')">
            <b class="lc-title-icon">
              <svg-icon class-name="lc-icon" icon-class="lt-datasource" />
            </b>
          </span>
        </el-tooltip>
        <el-tooltip v-if="false" effect="dark" content="动作脚本" placement="right" :open-delay="100" :manual="true">
          <span class="lc-title lc-dock only-icon" @click="showLeftPanel('codeControl')">
            <b class="lc-title-icon">
              <svg-icon class-name="lc-icon" icon-class="lt-script" />
            </b>
          </span>
        </el-tooltip>
        <el-tooltip v-if="false" effect="dark" content="关联表单" placement="right" :open-delay="100" :manual="true">
          <span class="lc-title lc-dock only-icon" @click="showLeftPanel('document')">
            <b class="lc-title-icon">
              <svg-icon class-name="lc-icon" icon-class="lt-document" />
            </b>
          </span>
        </el-tooltip>
      </div>
      <div class="lc-left-area-bottom">
        <div>
          <span class="lc-title lc-dock only-icon">
            <b class="lc-title-icon">
              <svg width="30" height="30" viewBox="0 0 1024 1024" style="vertical-align: middle;">
                <path
                  d="M73.344 534.496a31.552 31.552 0 0 1 0-44.864v-0.064l224.384-224.192a31.712 31.712 0 1 1 44.896 44.864L140.672 512l201.952 201.824a31.68 31.68 0 0 1 0.064 44.928 31.936 31.936 0 0 1-44.96-0.064l-224.352-224.192h-0.032z m877.312 0v0.032l-224.384 224.192a31.936 31.936 0 0 1-44.96 0.064 31.68 31.68 0 0 1 0.064-44.928l201.952-201.824-201.952-201.792a31.712 31.712 0 1 1 44.896-44.864l224.352 224.192h0.032v0.032a31.552 31.552 0 0 1 0 44.864v0.032z"
                />
              </svg>
            </b>
          </span>
        </div>
      </div>
    </div>
    <template v-if="formConf">
      <s-outline :visible.sync="isShowOutline" :drawing-list="drawingList" :form-conf="formConf" />
      <section-report
        :visible.sync="isShowTemplate"
        :form-conf="formConf"
        :drawing-list="drawingList"
        :entity="entity"
        :product-list="productList"
        @end="onEnd"
        @clone="onClone"
        @add="onAdd"
      />
      <s-component :visible.sync="isShowComponent" :entity="entity" @end="onEnd" @clone="onClone" @add="onAdd" />
      <s-datapool :visible.sync="isShowDatapool" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <s-code-control :visible.sync="isShowCodeControl" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
      <s-document :visible.sync="isShowDocument" :drawing-list="drawingList" :form-conf="formConf" :entity="entity" />
    </template>
  </div>
</template>
<script>
import SOutline from '@/components/SFormDesign/design/leftarea/Outline'
import SComponent from '@/components/SFormDesign/design/leftarea/Component'
import SectionReport from "@/components/SFormDesign/report/leftarea/SectionReport";
import SDatapool from '@/components/SFormDesign/design/leftarea/Datapool'
import SCodeControl from '@/components/SFormDesign/design/leftarea/CodeControl'
import SDocument from '@/components/SFormDesign/design/leftarea/Document'
import { debounce } from "@/utils";

export default {
  components: {
    SOutline,
    SComponent,
    SectionReport,
    SDatapool,
    SCodeControl,
    SDocument
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    productList: {
      required: true,
      default: () => []
    },
    entity: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      isShowOutline: false,
      isShowComponent: false,
      isShowTemplate: false,
      isShowDatapool: false,
      isShowCodeControl: false,
      isShowDocument: false,
      currentPanel: 'dock'
    }
  },
  mounted() {
  },
  methods: {
    showLeftPanel(currentPanel) {
      this.currentPanel = currentPanel
      this.isShowOutline = this.currentPanel === 'outline';
      this.isShowComponent = this.currentPanel === 'component';
      this.isShowTemplate = this.currentPanel === 'template';
      this.isShowDatapool = this.currentPanel === 'datapool';
      this.isShowCodeControl = this.currentPanel === 'codeControl';
      this.isShowDocument = this.currentPanel === 'document';
    },
    onClone(item) {
      this.$emit('clone', item);
    },
    onEnd(origin) {
      debounce(() => {
        this.$emit('end', origin);
      }, 100, true)
    },
    onAdd(element) {
      this.$emit('add', element);
    }
  }
}
</script>
