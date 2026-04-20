<template>
  <div class="skeleton-stagebox" style="height: calc(100% - 30px)">
    <div class="skeleton-stagebox-stage">
      <div class="skeleton-stagebox-stagebacker">
        <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
        <span class="skeleton-stagebox-stage-title">分页设置</span>
        <svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit" @click="close" />
      </div>
      <div class="skeleton-stagebox-stage-content">
        <div id="@design-TablePc-isPagination" class="lc-field lc-inline-field">
          <div class="lc-field-head">
            <lc-field-label title="使用分页" tooltip="属性：isPagination" :underline="true" />
          </div>
          <div class="lc-field-body">
            <div class="ve-bool-control">
              <el-switch v-model="activeData.pagingbar.visible" />
            </div>
          </div>
        </div>
        <div class="lc-field lc-plain-field">
          <div class="lc-field-body">
            <div class="lc-setter-object lc-block-setter">
              <div id="@design-TablePc-position" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="分页位置" tooltip="属性：position" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.pagingbar.position" class="ve-choice-control ve-compact">
                    <el-radio-button label="left" class="ve-option">左侧</el-radio-button>
                    <el-radio-button label="right" class="ve-option">右侧</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div id="@design-TablePc-small" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <lc-field-label title="分页尺寸" tooltip="属性：small" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.pagingbar.small" class="ve-choice-control ve-compact">
                    <el-radio-button :label="true" class="ve-option">small</el-radio-button>
                    <el-radio-button :label="false" class="ve-option">medium</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <!--<div class="lc-field lc-inline-field" id="@design-TablePc-size">
               <div class="lc-field-head">
                 <lc-field-label title="分页尺寸" tooltip="属性：size"/>
               </div>
               <div class="lc-field-body">
                 <el-radio-group v-model="activeData.pagingbar.size" class="ve-choice-control ve-compact">
                   <el-radio-button label="mini" class="ve-option">小</el-radio-button>
                   <el-radio-button label="small" class="ve-option">中</el-radio-button>
                   <el-radio-button label="medium" class="ve-option">大</el-radio-button>
                 </el-radio-group>
               </div>
             </div>
             <div class="lc-field lc-inline-field" id="@design-TablePc-type">
               <div class="lc-field-head">
                 <lc-field-label title="分页类型" tooltip="属性：type"/>
               </div>
               <div class="lc-field-body">
                 <el-radio-group v-model="activeData.pagingbar.type" class="ve-choice-control ve-compact">
                   <el-radio-button label="normal" class="ve-option">normal</el-radio-button>
                   <el-radio-button label="simple" class="ve-option">simple</el-radio-button>
                   <el-radio-button label="mini" class="ve-option">mini</el-radio-button>
                 </el-radio-group>
               </div>
             </div>-->
              <!--<div class="lc-field lc-block-field" id="@design-TablePc-shape">
                <div class="lc-field-head">
                  <lc-field-label title="前进后退按钮样式" tooltip="属性：shape"/>
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.pagingbar.shape" class="ve-choice-control ve-compact">
                    <el-radio-button label="text" class="ve-option">文字</el-radio-button>
                    <el-radio-button label="arrow" class="ve-option">箭头</el-radio-button>
                    &lt;!&ndash;<el-radio-button label="arrow" class="ve-option">无边箭头</el-radio-button>&ndash;&gt;
                  </el-radio-group>
                </div>
              </div>-->
              <div id="@design-TablePc-pageSizeSelector" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="每页显示选择器类型" tooltip="属性：pageSizeSelector" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.pagingbar.pageSizeSelector" class="ve-choice-control ve-compact">
                    <el-radio-button label="none" class="ve-option">不显示</el-radio-button>
                    <!--<el-radio-button label="filter" class="ve-option">filter</el-radio-button>-->
                    <el-radio-button label="dropdown" class="ve-option">dropdown</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div id="@design-TablePc-pageSizes" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="每页显示选择器可选值" tooltip="属性：pageSizes" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-select-control">
                    <div class="ve-select-entry" style="height: auto;">
                      <el-select v-model="activeData.pagingbar.pageSizes" multiple @change="pageSizeListChange">
                        <el-option v-for="(page, index) in PageSizeList" :key="index" :value="page" :label="page" />
                      </el-select>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-if="activeData.pagingbar.pageSizes && activeData.pagingbar.pageSizes.length > 0"
                id="@design-TablePc-pageSize"
                class="lc-field lc-block-field"
              >
                <div class="lc-field-head">
                  <lc-field-label title="pageSize" tooltip="属性：pageSize" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-select-control">
                    <div class="ve-select-entry">
                      <el-select v-model="activeData.pagingbar.pageSize">
                        <el-option v-for="item in activeData.pagingbar.pageSizes" :key="item" :value="item" :label="item" />
                      </el-select>
                    </div>
                  </div>
                </div>
              </div>
              <div id="@design-TablePc-pageSizePosition" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="每页显示选择器在组件中的位置" tooltip="属性：pageSizePosition" />
                </div>
                <div class="lc-field-body">
                  <el-radio-group v-model="activeData.pagingbar.pageSizePosition" class="ve-choice-control ve-compact">
                    <el-radio-button label="start" class="ve-option">start</el-radio-button>
                    <el-radio-button label="end" class="ve-option">end</el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div id="@design-TablePc-pageCount" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="页码显示数量" tooltip="属性：pageCount" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-number-control">
                    <el-input-number v-model="activeData.pagingbar.pagerCount" :min="5" :max="10" />
                  </div>
                </div>
              </div>
              <div id="@design-TablePc-hideOnlyOnePage" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <lc-field-label title="当分页数为1时，是否隐藏分页器" tooltip="属性：hideOnlyOnePage" />
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.pagingbar.hideOnlyOnePage" />
                  </div>
                </div>
              </div>
              <!--<div class="lc-field lc-block-field" id="@design-TablePc-showMiniPager">
                <div class="lc-field-head">
                  <lc-field-label title="是否显示顶部的迷你分页" tooltip="属性：showMiniPager"/>
                </div>
                <div class="lc-field-body">
                  <div class="ve-bool-control">
                    <el-switch v-model="activeData.pagingbar.showMiniPager"></el-switch>
                  </div>
                </div>
              </div>-->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { PageSizeList } from "@/components/SFormDesign/config/form/Grid";

export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      PageSizeList: PageSizeList
    }
  },
  methods: {
    pageSizeListChange() {
      this.activeData.pagingbar.pageSizes.sort((o1, o2) => o1 - o2);
      const index = this.activeData.pagingbar.pageSizes.findIndex(e => e === this.activeData.pagingbar.pageSize);
      if (index < 0) {
        this.activeData.pagingbar.pageSize = this.activeData.pagingbar.pageSizes[0];
      }
    },
    close() {
      this.$emit('close');
    }
  }
}
</script>
