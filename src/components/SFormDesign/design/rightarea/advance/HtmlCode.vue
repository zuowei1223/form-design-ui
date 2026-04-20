<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <div id="@design-Html-content" class="lc-field lc-block-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">内容</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：content</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <button class="vs-code-button">编辑代码</button>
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
                      data-tip-id="tips$ktiuulxr"
                    ></span></div>
                  </div>
                </div>
              </div>
              <div id="@design-Html-undefined" class="lc-field lc-accordion-field lc-field-is-collapsed">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">高级</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：</div>
                      </div>
                    </div>
                  </div>
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" /></div>
                <div class="lc-field-body">
                  <div id="@design-Html-fieldId" class="lc-field lc-inline-field">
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
                      <div class="ve-text-control"><input class="ve-input" placeholder="请输入唯一标识" type="text" value="html_ktiuujfc"></div>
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
import { toggleClass } from "@/utils";

export default {
  name: 'SHtmlCodeProp',
  components: {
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
    activeData: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      activeTab: 'prop',
      validationTypeList: [],
      scanTypeList: []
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
