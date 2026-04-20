<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <div id="@design-Icon-type" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">默认值</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：type</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-object lc-block-setter">
                    <div class="lc-field lc-plain-field">
                      <div class="lc-field-body">
                        <div class="ve-choice-control ve-compact">
                          <span
                            class="ve-option ve-active"
                            data-tip="使用基础图标"
                            data-dir="top"
                            data-spm-anchor-id="a1ztjx1.24042690.0.i39.4d8d2a95ZanVcI"
                          >使用基础图标</span>
                          <span
                            class="ve-option"
                            data-tip="使用自定义图标"
                            data-dir="top"
                            data-spm-anchor-id="a1ztjx1.24042690.0.i38.4d8d2a95ZanVcI"
                          >使用自定义图标</span>
                        </div>
                      </div>
                    </div>
                    <div id="@design-Icon-baseType" class="lc-field lc-inline-field">
                      <div class="lc-field-head">
                        <div class="lc-field-title"><span class="lc-title">基础图标</span>
                          <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                            <div>
                              <div>属性：baseType</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="lc-field-body">
                        <div class="lc-setter-mixed">
                          <div class="vs-icon" data-stage-target="stagektjohdmx" data-target="stagektjohdmx">
                            <div class="vs-icon-blank"><i class="next-icon next-icon-smile next-medium vs-icon-selected" /><span class="vs-icon-text">smile</span></div>
                            <i data-tip="清空" class="next-icon next-icon-close next-xxs vs-icon-del" /><i
                              class="next-icon next-icon-arrow-right next-xs vs-icon-entry"
                              data-spm-anchor-id="a1ztjx1.24042690.0.i41.4d8d2a95ZanVcI"
                            /></div>
                          <div class="lc-setter-actions"><span class="lc-title has-tip only-icon"><b class="lc-title-icon"><svg
                            fill="currentColor"
                            preserveAspectRatio="xMidYMid meet"
                            width="24"
                            height="24"
                            viewBox="0 0 1024 1024"
                          ><path
                            d="M596.32 263.392c18.048 6.56 27.328 26.496 20.8 44.512l-151.04 414.912a34.72 34.72 0 1 1-65.28-23.744l151.04-414.912a34.72 34.72 0 0 1 44.48-20.768zM220.64 192H273.6v55.488H233.024c-26.112 0-38.464 14.4-38.464 44.544v134.304c0 42.496-19.936 71.264-59.104 85.664 39.168 16.448 59.104 44.544 59.104 85.664v134.976c0 28.8 12.352 43.84 38.464 43.84H273.6V832H220.672c-30.24 0-53.6-10.272-70.08-29.44-15.136-17.856-22.72-42.496-22.72-72.64v-128.832c0-19.872-4.096-34.24-12.352-43.2-9.6-10.944-26.784-16.416-51.52-17.792v-56.192c24.736-1.376 41.92-7.52 51.52-17.824 8.256-9.6 12.384-24 12.384-43.168V294.784c0-30.848 7.552-55.488 22.688-73.312C167.04 201.6 190.4 192 220.672 192z m529.792 0h52.896c30.24 0 53.6 9.6 70.08 29.44 15.136 17.856 22.72 42.496 22.72 73.344v128.128c0 19.2 4.096 34.24 13.024 43.84 8.96 9.6 26.112 15.776 50.848 17.152v56.192c-24.736 1.376-41.92 6.848-51.52 17.824-8.256 8.896-12.384 23.296-12.384 43.168v128.8c0 30.176-7.552 54.816-22.688 72.64-16.48 19.2-39.84 29.472-70.08 29.472h-52.896v-55.488h40.544c25.408 0 38.464-15.104 38.464-43.84v-135.04c0-41.088 19.232-69.184 59.104-85.632-39.872-14.4-59.104-43.168-59.104-85.664V292.032c0-30.144-13.056-44.544-38.464-44.544H750.4V192z"
                          /></svg></b><meta
                            data-role="tip"
                            data-tip-id="tips$ktjohdmz"
                          ></span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="@design-Icon-size" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">大小</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：size</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field-body">
                  <div class="ve-choice-control ve-compact"><span
                    class="ve-option"
                    data-tip="xxs"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i27.4d8d2a95ZanVcI"
                  >xxs</span><span
                    class="ve-option"
                    data-tip="xs"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i28.4d8d2a95ZanVcI"
                  >xs</span><span
                    class="ve-option"
                    data-tip="small"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i29.4d8d2a95ZanVcI"
                  >small</span><span
                    class="ve-option"
                    data-tip="medium"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i30.4d8d2a95ZanVcI"
                  >medium</span><span
                    class="ve-option"
                    data-tip="large"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i31.4d8d2a95ZanVcI"
                  >large</span><span
                    class="ve-option"
                    data-tip="xl"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i32.4d8d2a95ZanVcI"
                  >xl</span><span
                    class="ve-option"
                    data-tip="xxl"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i33.4d8d2a95ZanVcI"
                  >xxl</span><span
                    class="ve-option ve-active"
                    data-tip="xxxl"
                    data-dir="top"
                    data-spm-anchor-id="a1ztjx1.24042690.0.i34.4d8d2a95ZanVcI"
                  >xxxl</span>
                  </div>
                </div>
              </div>
              <div id="@design-Icon-undefined" class="lc-field lc-accordion-field">
                <div class="lc-field-head" data-spm-anchor-id="a1ztjx1.24042690.0.i35.4d8d2a95ZanVcI">
                  <div class="lc-field-title"><span class="lc-title">高级</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：</div>
                      </div>
                    </div>
                  </div>
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" /></div>
                <div class="lc-field-body">
                  <div id="@design-Icon-fieldId" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">唯一标识</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：fieldId</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control"><input
                        class="ve-input"
                        placeholder="请输入唯一标识"
                        type="text"
                        value="icon_ktjohaqz"
                        data-spm-anchor-id="a1ztjx1.24042690.0.i36.4d8d2a95ZanVcI"
                      ></div>
                    </div>
                  </div>
                  <div id="@design-Icon-extraClass" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">样式类名</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：extraClass</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control"><input class="ve-input" type="text" value="" data-spm-anchor-id="a1ztjx1.24042690.0.i37.4d8d2a95ZanVcI"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { ImageRoundList, ImageFitList } from "@/components/SFormDesign/config/basic/Image";
import { toggleClass } from "@/utils";

export default {
  name: 'SIconProp',
  components: {},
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
    }
  },
  data() {
    return {
      activeTab: 'prop',
      imageFilList: ImageFitList,
      imageRoundList: ImageRoundList
    }
  },
  mounted() {
    // console.log(this.activeData);
  },
  methods: {
    behaviorChange(val) {
      this.activeData.disabled = val === 'DISABLED';
      this.activeData.readonly = val === 'READONLY';
      this.activeData.hidden = val === 'HIDDEN';
    },
    clickActionEnabled(field) {
      const rawValue = !this.activeData.__config__[field];
      this.$set(this.activeData.__config__, field, rawValue);
      console.log(this.activeData.__config__)
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
