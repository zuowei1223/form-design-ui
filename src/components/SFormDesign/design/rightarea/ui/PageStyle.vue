<template>
  <div class="lc-field lc-accordion-field" v-bind="$attrs" v-on="$listeners">
    <div class="lc-field-head" @click="toggleClass($event, 'lc-field-is-collapsed')">
      <lc-field-label title="Body 样式设置" tooltip="属性：pageStyle" :underline="true" />
      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" />
    </div>
    <div class="lc-field-body">
      <div class="vs-style vs-style-advanced">
        <button v-if="false" class="vs-style-source">源码编辑</button>
        <div v-if="false" class="ve-field ve-accordion2-field">
          <div class="ve-field-head">
            <div class="ve-field-head-title-group"><span class="ve-field-title">状态</span></div>
            <div class="ve-field-title-content">
              <div class="vs-style-pseudo">
                <div class="ve-select-control vs-style-pseudo-select-control" tabindex="1">
                  <div class="ve-select-entry">
                    <el-select v-model="styleProp.status" size="mini">
                      <el-option value="default">默认状态</el-option>
                      <el-option value="hover">:hover</el-option>
                      <el-option value="focus">:focus</el-option>
                      <el-option value="active">:active</el-option>
                    </el-select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="ve-field-split-line" />
        </div>
        <div class="vs-style-layout">
          <div class="ve-field ve-accordion2-field">
            <div class="ve-field-head">
              <div class="ve-field-head-title-group"><span class="ve-field-title">宽</span></div>
              <div class="ve-field-title-content">
                <style-size-input :size="styleProp.width" @change="changeState('width', ...arguments)" />
              </div>
            </div>
            <div class="ve-field-split-line" />
          </div>
          <div class="ve-field ve-accordion2-field">
            <div class="ve-field-head">
              <div class="ve-field-head-title-group"><span class="ve-field-title">高</span></div>
              <div class="ve-field-title-content">
                <style-size-input :size="styleProp.height" :is-vertical="true" @change="changeState('width', ...arguments)" />
              </div>
            </div>
            <div class="ve-field-split-line" />
          </div>
          <div class="ve-field ve-accordion2-field vs-field-display">
            <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
              <div class="ve-field-head-title-group">
                <svg-icon v-if="styleProp.display==='flex'" class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
                <span class="ve-field-title">显示</span>
              </div>
              <div class="ve-field-title-content">
                <el-radio-group v-model="styleProp.display" class="ve-choice-control ve-compact">
                  <el-radio-button v-for="(item, index) in displayList" :key="index" :label="item.value" class="ve-option">
                    <el-tooltip :content="item.content" placement="top">
                      <svg-icon :class-name="'ve-svgicon'" :icon-class="item.icon" />
                    </el-tooltip>
                  </el-radio-button>
                </el-radio-group>
              </div>
            </div>
            <div v-if="styleProp.display==='flex'" class="ve-field-body">
              <div class="vs-style-layout-flex">
                <div class="vs-style-layout-flex-title">弹性布局</div>
                <el-radio-group v-model="styleProp.direction" class="ve-choice-control ve-compact" style="margin-top: 5px;">
                  <el-radio-button v-for="item in directionList" :key="item.value" :label="item.value" class="ve-option">
                    <el-tooltip :content="item.content" placement="top">
                      <svg-icon :class-name="'ve-svgicon ' + item.iconClass" :icon-class="item.icon" />
                    </el-tooltip>
                  </el-radio-button>
                </el-radio-group>
                <el-radio-group v-model="styleProp.alignment" class="ve-choice-control ve-compact" style="margin-top: 5px;">
                  <el-radio-button v-for="item in alignList" :key="item.value" :label="item.value" class="ve-option">
                    <el-tooltip :content="item.content" placement="top">
                      <svg-icon class-name="ve-svgicon" :icon-class="item.icon" />
                    </el-tooltip>
                  </el-radio-button>
                </el-radio-group>
                <el-radio-group v-model="styleProp.justify" class="ve-choice-control ve-compact" style="margin-top: 5px;">
                  <el-radio-button v-for="item in justifyList" :key="item.value" :label="item.value" class="ve-option">
                    <el-tooltip :content="item.content" placement="top">
                      <svg-icon class-name="ve-svgicon" :icon-class="item.icon" />
                    </el-tooltip>
                  </el-radio-button>
                </el-radio-group>
              </div>
            </div>
            <div class="ve-field-split-line" />
          </div>
          <div class="ve-field ve-plain-field">
            <div class="vs-style-layout-padding-margin-v2">
              <div class="vs-layout-box vs-margin-box">
                <div ref="marginPanel" class="ve-field ve-accordion2-field vs-field-display ve-collapsed">
                  <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
                    <div class="ve-field-head-title-group">
                      <svg-icon class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
                      <span class="ve-field-title">Margin</span>
                    </div>
                    <div class="ve-field-title-content">
                      <div class="ve-select-control vs-layout-box-all-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.margin.default" size="mini" @change="changeMarginDefault">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="ve-field-body">
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">上间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.margin.top" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">右间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.margin.right" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">下间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.margin.bottom" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">左间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.margin.left" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="ve-field-split-line" />
                </div>
              </div>
              <div class="vs-layout-box vs-padding-box">
                <div ref="paddingPanel" class="ve-field ve-accordion2-field vs-field-display ve-collapsed">
                  <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
                    <div class="ve-field-head-title-group">
                      <svg-icon class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
                      <span class="ve-field-title">Padding</span>
                    </div>
                    <div class="ve-field-title-content">
                      <div class="ve-select-control vs-layout-box-all-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.padding.default" size="mini" @change="changePaddingDefault">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="ve-field-body">
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">上间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.padding.top" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">右间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.padding.right" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">下间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.padding.bottom" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="vs-inline-input">
                      <div class="vs-inline-input-title">左间距</div>
                      <div class="ve-select-control vs-inline-input-select" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.padding.left" size="mini">
                            <el-option v-for="item in sizeList" :key="item.value" :value="item.value" :label="item.label" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="ve-field-split-line" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="ve-field ve-accordion2-field vs-style-typography ve-collapsed">
          <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
            <div class="ve-field-head-title-group">
              <svg-icon class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
              <span class="ve-field-title">文字</span>
            </div>
            <div class="ve-field-title-content">
              <div class="ve-select-control vs-layout-box-all-select" tabindex="1">
                <div class="ve-select-entry">
                  <el-select v-model="styleProp.font.default" size="mini" @change="changeFontDefault">
                    <el-option v-for="(item, index) in fontList" :key="index" :value="item.value" :label="item.label" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <div class="ve-field-body">
            <div class="ve-field ve-inline-field">
              <div class="ve-field-head">
                <span class="ve-field-title"><span data-tip="字体"><svg-icon class-name="ve-svgicon" icon-class="lc-font" /></span></span>
              </div>
              <div class="ve-field-body">
                <div class="ve-select-control vs-style-font-family" tabindex="1">
                  <el-select v-model="styleProp.font.family" size="mini">
                    <el-option v-for="(item, index) in fontFamilyList" :key="index" :value="item.value" :label="item.label">
                      <span :style="{'font-family': item.value}">{{ item.label }}</span>
                    </el-option>
                  </el-select>
                </div>
              </div>
              <div class="engine-field-foot" />
            </div>
            <div class="ve-field ve-plain-field vs-flex-field">
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title"><span data-tip="字重"><svg-icon class-name="ve-svgicon" icon-class="lc-font-weight" /></span></span>
                </div>
                <div class="ve-field-body">
                  <div class="ve-select-control vs-style-font-weight" tabindex="1">
                    <el-select v-model="styleProp.font.weight" size="mini">
                      <el-option v-for="(item, index) in fontWeightList" :key="index" :value="item.value" :label="item.label">
                        <span :style="{'font-weight': item.value}">{{ item.label }}</span>
                      </el-option>
                    </el-select>
                  </div>
                </div>
                <div class="engine-field-foot" />
              </div>
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title"><span data-tip="样式"><svg-icon class-name="ve-svgicon" icon-class="lc-font-style" /></span></span>
                </div>
                <div class="ve-field-body">
                  <div class="ve-choice-control vs-style-font-style ve-compact">
                    <el-radio-group v-model="styleProp.font.style" class="ve-choice-control ve-compact">
                      <el-radio-button label="normal" class="ve-option">
                        <el-tooltip content="Normal" placement="top">
                          <svg-icon class-name="ve-svgicon" icon-class="lc-font-normal" />
                        </el-tooltip>
                      </el-radio-button>
                      <el-radio-button label="italic" class="ve-option">
                        <el-tooltip content="Italic" placement="top">
                          <svg-icon class-name="ve-svgicon" icon-class="lc-font-italic" />
                        </el-tooltip>
                      </el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
                <div class="engine-field-foot" />
              </div>
            </div>
            <div class="ve-field ve-inline-field">
              <div class="ve-field-head">
                <span class="ve-field-title"><span data-tip="字体颜色"><svg-icon class-name="ve-svgicon" icon-class="lc-font-color" /></span></span>
              </div>
              <div class="ve-field-body">
                <div class="ve-color-control vs-style-font-color">
                  <span class="ve-color-trigger" :style="{'background-color':styleProp.font.color}" @click="fontColorInputClick" />
                  <input v-model="styleProp.font.color" class="ve-input" spellcheck="false" type="text" placeholder="rgb(51, 51, 51)" :readonly="true" @click="fontColorInputClick">
                </div>
                <el-color-picker ref="fontColorPicker" v-model="styleProp.font.color" color-format="hex" show-alpha :predefine="predefineColors" style="width:0;z-index:-1;" />
              </div>
              <div class="engine-field-foot" />
            </div>
            <div class="ve-field ve-plain-field vs-flex-field">
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title"><span data-tip="大小"><svg-icon class-name="ve-svgicon" icon-class="lc-font-size" /></span></span>
                </div>
                <div class="ve-field-body">
                  <div class="ve-number-control vs-style-font-size ve-has-units">
                    <el-input v-model="styleProp.font.size" type="text" class="ve-input" placeholder="12">
                      <div slot="append" class="ve-units"><span class="ve-units-selected">px</span></div>
                    </el-input>
                  </div>
                </div>
                <div class="engine-field-foot" />
              </div>
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title"><span data-tip="行高"><svg-icon class-name="ve-svgicon" icon-class="lc-font-line-height" /></span></span>
                </div>
                <div class="ve-field-body">
                  <div class="ve-number-control vs-style-line-height ve-has-units">
                    <input v-model="styleProp.font.line" type="text" class="ve-input" placeholder="16">
                    <div class="ve-units"><span class="ve-units-selected">px</span></div>
                    <!--<div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>-->
                  </div>
                </div>
                <div class="engine-field-foot" />
              </div>
            </div>
            <div class="ve-field ve-plain-field vs-flex-field">
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title"><svg-icon class-name="ve-svgicon" icon-class="lc-align" /></span>
                </div>
                <div class="ve-field-body">
                  <el-radio-group v-model="styleProp.font.align" class="ve-choice-control vs-style-text-align ve-compact">
                    <el-radio-button label="left" class="ve-option">
                      <el-tooltip content="左对齐" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-align-left" />
                      </el-tooltip>
                    </el-radio-button>
                    <el-radio-button label="center" class="ve-option">
                      <el-tooltip content="居中" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-align-center" />
                      </el-tooltip>
                    </el-radio-button>
                    <el-radio-button label="right" class="ve-option">
                      <el-tooltip content="右对齐" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-align-right" />
                      </el-tooltip>
                    </el-radio-button>
                    <el-radio-button label="justify" class="ve-option">
                      <el-tooltip content="justify" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-align-center" />
                      </el-tooltip>
                    </el-radio-button>
                  </el-radio-group>
                </div>
                <div class="engine-field-foot" />
              </div>
            </div>
            <div class="ve-field ve-plain-field vs-flex-field">
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title"><span data-tip="修饰"><svg-icon class-name="ve-svgicon" icon-class="lc-decoration" /></span></span>
                </div>
                <div class="ve-field-body">
                  <el-radio-group v-model="styleProp.font.decoration" class="ve-choice-control vs-style-text-decoration ve-compact">
                    <el-radio-button label="none" class="ve-option">
                      <el-tooltip content="none" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-decoration-none" />
                      </el-tooltip>
                    </el-radio-button>
                    <el-radio-button label="underline" class="ve-option">
                      <el-tooltip content="underline" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-decoration-underline" />
                      </el-tooltip>
                    </el-radio-button>
                    <el-radio-button label="line-through" class="ve-option">
                      <el-tooltip content="line-through" placement="top">
                        <svg-icon class-name="ve-svgicon" icon-class="lc-decoration-line-through" />
                      </el-tooltip>
                    </el-radio-button>
                  </el-radio-group>
                </div>
              </div>
              <div class="engine-field-foot" />
            </div>
          </div>
          <div class="ve-field-split-line" />
        </div>
        <div class="ve-field ve-accordion2-field ve-collapsed">
          <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
            <div class="ve-field-head-title-group">
              <svg-icon class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
              <span class="ve-field-title">背景</span></div>
          </div>
          <div class="ve-field-body">
            <div class="vs-style-background">
              <div class="ve-field ve-inline-field">
                <div class="ve-field-head">
                  <span class="ve-field-title">
                    <el-tooltip content="填充色" placement="top">
                      <svg-icon class-name="ve-svgicon" icon-class="lc-fill-color" />
                    </el-tooltip>
                  </span>
                </div>
                <div class="ve-field-body">
                  <div class="ve-color-control vs-style-background-color">
                    <span class="ve-color-trigger" :style="{'background-color':styleProp.background.color}" @click="backgroundColorInputClick" />
                    <input
                      v-model="styleProp.background.color"
                      class="ve-input"
                      spellcheck="false"
                      type="text"
                      placeholder="rgba(0, 0, 0, 0)"
                      :readonly="true"
                      @click="backgroundColorInputClick"
                    >
                  </div>
                  <el-color-picker
                    ref="backgroundColorPicker"
                    v-model="styleProp.background.color"
                    color-format="hex"
                    show-alpha
                    :predefine="predefineColors"
                    style="width:0;z-index:-1;"
                  />
                </div>
                <div class="engine-field-foot" />
              </div>
              <s-image-upload :form-conf="formConf" :field-path="styleProp.background" field="image" :is-icon-title="true" />
            </div>
          </div>
          <div class="ve-field-split-line" />
        </div>
        <div class="ve-field ve-accordion2-field ve-collapsed">
          <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
            <div class="ve-field-head-title-group">
              <svg-icon class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
              <span class="ve-field-title">边框</span></div>
          </div>
          <div class="ve-field-body">
            <div class="vs-style-border">
              <div class="vs-style-border-style">
                <div class="vs-style-border-setter-left-pane">
                  <div class="vs-style-border-setter-row">
                    <div class=""><span data-tip="左边框">┣</span></div>
                  </div>
                  <div class="vs-style-border-setter-row">
                    <div class=""><span data-tip="上边框">┳</span></div>
                    <div class="vs-style-border-selected"><span data-tip="全部">╋</span></div>
                    <div class=""><span data-tip="下边框">┻</span></div>
                  </div>
                  <div class="vs-style-border-setter-row">
                    <div class=""><span data-tip="右边框">┫</span></div>
                  </div>
                </div>
                <div class="vs-style-border-setter-right-pane">
                  <div class="ve-field ve-inline-field">
                    <div class="ve-field-head"><span class="ve-field-title ve-compact">线形</span></div>
                    <div class="ve-field-body">
                      <div class="ve-select-control" tabindex="1">
                        <div class="ve-select-entry">
                          <el-select v-model="styleProp.border.style" size="mini">
                            <el-option v-for="(item) in borderStyleList" :key="item.value" :label="item.label" :value="item.value" />
                          </el-select>
                        </div>
                      </div>
                    </div>
                    <div class="engine-field-foot" />
                  </div>
                  <div class="ve-field ve-inline-field">
                    <div class="ve-field-head"><span class="ve-field-title ve-compact">宽</span></div>
                    <div class="ve-field-body">
                      <div class="ve-number-control ve-has-units">
                        <input v-model="styleProp.border.width" type="text" class="ve-input" placeholder="0">
                        <div class="ve-units"><span class="ve-units-selected">px</span></div>
                        <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                      </div>
                    </div>
                    <div class="engine-field-foot" />
                  </div>
                  <div class="ve-field ve-inline-field">
                    <div class="ve-field-head">
                      <span class="ve-field-title ve-compact">颜色</span>
                    </div>
                    <div class="ve-field-body">
                      <div class="ve-color-control vs-style-border-color">
                        <span class="ve-color-trigger" :style="{'background-color':styleProp.border.color}" @click="borderColorInputClick" />
                        <input
                          v-model="styleProp.border.color"
                          class="ve-input"
                          spellcheck="false"
                          type="text"
                          placeholder="rgb(51, 51, 51)"
                          :readonly="true"
                          @click="borderColorInputClick"
                        >
                      </div>
                      <el-color-picker
                        ref="borderColorPicker"
                        v-model="styleProp.border.color"
                        color-format="hex"
                        show-alpha
                        :predefine="predefineColors"
                        style="width:0;z-index:-1;"
                      />
                    </div>
                    <div class="engine-field-foot" />
                  </div>
                </div>
              </div>
              <div class="vs-style-border-space" />
              <div class="vs-style-border-radius">
                <div class="vs-style-border-setter-left-pane">
                  <div class="vs-style-border-setter-row">
                    <div class=""><span data-tip="左上角">┏</span></div>
                    <div class=""><span data-tip="右下角">┗</span></div>
                  </div>
                  <div class="vs-style-border-setter-row">
                    <div class="vs-style-border-selected"><span data-tip="全部">╋</span></div>
                  </div>
                  <div class="vs-style-border-setter-row">
                    <div class=""><span data-tip="右上角">┓</span></div>
                    <div class=""><span data-tip="右下角">┛</span></div>
                  </div>
                </div>
                <div class="vs-style-border-setter-right-pane">
                  <div class="ve-field ve-inline-field">
                    <div class="ve-field-head"><span class="ve-field-title ve-compact">圆角</span></div>
                    <div class="ve-field-body">
                      <div class="ve-number-control ve-has-units">
                        <input v-model="styleProp.border.radius" type="text" class="ve-input" placeholder="0">
                        <div class="ve-units"><span class="ve-units-selected">px</span></div>
                        <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                      </div>
                    </div>
                    <div class="engine-field-foot" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="ve-field-split-line" />
        </div>
        <div class="vs-style-effects">
          <div class="ve-field ve-accordion2-field vs-field-display ve-collapsed">
            <div class="ve-field-head" @click="toggleClass($event, 've-collapsed')">
              <div class="ve-field-head-title-group">
                <svg-icon class-name="ve-svgicon ve-field-arrow" icon-class="lc-arrow-down" style="width: 12px;height:12px;" />
                <span class="ve-field-title">阴影</span>
              </div>
              <div class="ve-field-title-content">
                <div class="ve-select-control vs-shadow-all-select" tabindex="1">
                  <div class="ve-select-entry">
                    <el-select v-model="styleProp.boxShadow.default" size="mini" @change="changeBoxShadow">
                      <el-option v-for="item in boxShadowList" :key="item.value" :value="item.value" :label="item.label" />
                    </el-select>
                  </div>
                </div>
              </div>
            </div>
            <div class="ve-field-body">
              <div class="ve-style-box-shadow-select">
                <div class="ve-style-box-shadow-select-title">颜色</div>
                <div class="ve-color-control vs-style-box-shadow-color">
                  <span class="ve-color-trigger ve-empty" :style="{'background-color':styleProp.boxShadow.color}" @click="boxShadowColorInputClick" />
                  <input
                    v-model="styleProp.boxShadow.color"
                    class="ve-input"
                    spellcheck="false"
                    type="text"
                    placeholder="rgba(31, 56, 88, 0.2)"
                    :readonly="true"
                    @click="boxShadowColorInputClick"
                  >
                  <el-color-picker
                    ref="boxShadowColorPicker"
                    v-model="styleProp.boxShadow.color"
                    color-format="hex"
                    show-alpha
                    :predefine="predefineColors"
                    style="width:0;z-index:-1;"
                  />
                </div>
              </div>
              <div class="ve-style-box-shadow-select">
                <div class="ve-style-box-shadow-select-title">X</div>
                <div class="ve-number-control vs-style-shadow ve-has-units">
                  <input v-model="styleProp.boxShadow.x" type="text" class="ve-input" placeholder="0">
                  <div class="ve-units"><span class="ve-units-selected">px</span></div>
                  <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                </div>
              </div>
              <div class="ve-style-box-shadow-select">
                <div class="ve-style-box-shadow-select-title">Y</div>
                <div class="ve-number-control vs-style-shadow ve-has-units">
                  <input v-model="styleProp.boxShadow.y" type="text" class="ve-input" placeholder="0">
                  <div class="ve-units"><span class="ve-units-selected">px</span></div>
                  <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                </div>
              </div>
              <div class="ve-style-box-shadow-select">
                <div class="ve-style-box-shadow-select-title">Blur</div>
                <div class="ve-number-control vs-style-shadow ve-has-units">
                  <input v-model="styleProp.boxShadow.blur" type="text" class="ve-input" placeholder="0">
                  <div class="ve-units"><span class="ve-units-selected">px</span></div>
                  <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                </div>
              </div>
              <div class="ve-style-box-shadow-select">
                <div class="ve-style-box-shadow-select-title">Spread</div>
                <div class="ve-number-control vs-style-shadow ve-has-units">
                  <input v-model="styleProp.boxShadow.spread" type="text" class="ve-input" placeholder="0">
                  <div class="ve-units"><span class="ve-units-selected">px</span></div>
                  <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                </div>
              </div>
            </div>
            <div class="ve-field-split-line" />
          </div>
        </div>
        <div class="ve-field ve-accordion2-field">
          <div class="ve-field-head">
            <div class="ve-field-head-title-group"><span class="ve-field-title">不透明度</span></div>
            <div class="ve-field-title-content">
              <div class="ve-number-control vs-style-opacity ve-has-units">
                <input v-model="styleProp.opacity" type="text" class="ve-input" placeholder="0">
                <div class="ve-units"><span class="ve-units-selected">%</span></div>
                <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
              </div>
            </div>
          </div>
          <div class="ve-field-split-line" />
        </div>
        <div class="ve-field ve-accordion2-field">
          <div class="ve-field-head">
            <div class="ve-field-head-title-group"><span class="ve-field-title">鼠标手势</span></div>
            <div class="ve-field-title-content">
              <div class="ve-select-control vs-style-cursor" tabindex="1">
                <div class="ve-select-entry">
                  <el-select v-model="styleProp.cursor" size="mini">
                    <el-option value="default">default</el-option>
                    <el-option value="pointer">pointer</el-option>
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <div class="ve-field-split-line" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { DisplayStyleList, DirectionStyleList, AlignStyleList, JustifyStyleList } from "@/components/SFormDesign/config/ContentStyle";
import { FontList, FontFamilyList, FontWeightList } from "@/components/SFormDesign/config/Font";
import { SizeList } from "@/components/SFormDesign/config/Size";
import { PredefineColors } from "@/components/SFormDesign/config/Color";
import { BorderStyleList } from "@/components/SFormDesign/config/Border";
import { BoxShadowList } from "@/components/SFormDesign/config/BoxShadow";
import StyleSizeInput from "./StyleSizeInput";
import { toggleClass } from "@/utils";

export default {
  name: 'SPageStyle',
  components: {
    StyleSizeInput
  },
  props: {
    formConf: {
      type: Object,
      default: null
    },
    styleProp: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      displayList: DisplayStyleList,
      directionList: DirectionStyleList,
      alignList: AlignStyleList,
      justifyList: JustifyStyleList,
      sizeList: SizeList,
      fontList: FontList,
      predefineColors: PredefineColors,
      fontFamilyList: FontFamilyList,
      fontWeightList: FontWeightList,
      borderStyleList: BorderStyleList,
      boxShadowList: BoxShadowList
    }
  },
  methods: {
    changeMarginDefault(value) {
      Object.assign(this.styleProp.margin, {
        default: value,
        top: value,
        right: value,
        bottom: value,
        left: value
      });
      if (value === null || value === 0) {
        this.$refs.marginPanel.classList.add('ve-collapsed');
      }
    },
    changePaddingDefault(value) {
      Object.assign(this.styleProp.padding, {
        default: value,
        top: value,
        right: value,
        bottom: value,
        left: value
      });
      if (value === null || value === 0) {
        this.$refs.paddingPanel.classList.add('ve-collapsed');
      }
    },
    changeFontDefault(value) {
      const font = this.fontList.find(item => item.value === value);
      if (font) {
        const srcContent = (font && font[0] || font).content || {};
        Object.assign(this.styleProp.font, srcContent);
      }
    },
    changeBoxShadow(value) {
      const boxShadow = this.boxShadowList.find(item => item.value === value);
      if (boxShadow) {
        const srcContent = (boxShadow && boxShadow[0] || boxShadow).content || {};
        Object.assign(this.styleProp.boxShadow, srcContent);
      }
    },
    changeState(fieldName, value) {
      this.$emit('change', this.styleProp);
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    },
    fontColorInputClick() {
      this.$refs.fontColorPicker.handleTrigger();
    },
    boxShadowColorInputClick() {
      this.$refs.boxShadowColorPicker.handleTrigger();
    },
    borderColorInputClick() {
      this.$refs.borderColorPicker.handleTrigger();
    },
    backgroundColorInputClick() {
      this.$refs.backgroundColorPicker.handleTrigger();
    }
  }
}
</script>
<style lang="less">
</style>
