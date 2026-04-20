<template>
  <el-scrollbar class="engine-drawer-content-scroll" v-bind="$attrs" v-on="$listeners">
    <div class="engine-drawer-content grid-column-detail-content">
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">隐藏列</div>
        <div class="engine-field-body" style="justify-content: right;">
          <el-radio-group v-model="column.hidden" class="ve-choice-control ve-compact">
            <el-radio-button :label="false" class="ve-option">显示</el-radio-button>
            <el-radio-button :label="true" class="ve-option">隐藏</el-radio-button>
          </el-radio-group>
          <FieldBehaviorSet :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="column" var-name="behaviorBind" :no-disabled="true" :no-readonly="true" style="padding-left: 5px;" />
        </div>
      </div>
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">隐藏列<br>移动端</div>
        <div class="engine-field-body" style="justify-content: right;">
          <el-radio-group v-model="column.hideMobile" class="ve-choice-control ve-compact">
            <el-radio-button :label="false" class="ve-option">显示</el-radio-button>
            <el-radio-button :label="true" class="ve-option">隐藏</el-radio-button>
          </el-radio-group>
          <FieldBehaviorSet :entity="entity" :form-conf="formConf" :drawing-list="drawingList" :active-data="column" var-name="mbBehaviorBind" :no-disabled="true" :no-readonly="true" style="padding-left: 5px;" />
        </div>
      </div>
      <div v-if="isMobile">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">显示标题</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.showTitle" size="mini" />
          </div>
        </div>
      </div>
      <div v-if="column.showTitle !== false && column.title !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">标题</div>
          <div class="engine-field-body">
            <el-input v-model="column.title" size="mini" placeholder="请输入" type="text" />
            <set-action :entity="entity" :form-conf="formConf" :active-data="column" :value-path="column" name="titleRender" style="padding-left: 5px;" />
          </div>
        </div>
      </div>
      <div v-if="column.dataKey !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">数据字段</div>
          <div class="engine-field-body">
            <el-input v-model="column.dataKey" size="mini" :disabled="column.__field__.isField" />
          </div>
        </div>
      </div>
      <div v-if="column.title !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">Title Key</div>
          <div class="engine-field-body">
            <el-input v-model="column.__field__.__path_label__" size="mini" disabled />
          </div>
        </div>
      </div>
      <div v-if="column.dataKey !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">Data Key</div>
          <div class="engine-field-body">
            <el-input v-model="column.__field__.__path_name__" size="mini" disabled />
          </div>
        </div>
      </div>
      <div v-if="isGanttTag()">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">Gantt列</div>
          <div class="engine-field-body">
            <el-select v-model="column.ganttColumnType" size="mini" style="width: 100%;">
              <el-option v-for="option in allGanttColumnDefine" :key="option.type" :label="option.label" :value="option.type" />
            </el-select>
          </div>
        </div>
      </div>
      <div v-if="column.dataType !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">数据类型</div>
          <div class="engine-field-body">
            <el-input v-if="column.__field__.isField" size="mini" :disabled="column.__field__.isField" :value="getDataTypeStr(column.dataType)" />
            <el-select v-else v-model="column.dataType" size="mini" style="width: 100%;">
              <el-option v-for="option in DataTypeList" :key="option.value" :label="option.label" :value="option.value" />
            </el-select>
          </div>
        </div>
      </div>
      <div v-if="isBooleanField(column)" class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">显示方式</div>
        <div class="engine-field-body">
          <el-radio-group v-model="column.controlType" class="ve-choice-control ve-compact">
            <el-radio-button label="switch" class="ve-option">switch</el-radio-button>
            <!--<el-radio-button label="checkbox" class="ve-option">checkbox</el-radio-button>-->
            <el-radio-button label="text" class="ve-option">文本</el-radio-button>
          </el-radio-group>
        </div>
      </div>
      <div v-if="column.__field__.type === 'DATETIME'">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">日期类型</div>
          <div class="engine-field-body">
            <el-select v-model="column.type" size="mini" style="width: 100%;">
              <el-option value="year" label="年" />
              <el-option value="month" label="年月" />
              <el-option value="date" label="年月日" />
              <el-option value="datetime" label="年月日时分秒" />
              <el-option value="daterange" label="日期范围" />
              <el-option value="week" label="周" />
              <!--<el-option value="time" label="时间" />-->
            </el-select>
          </div>
        </div>
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">日期格式</div>
          <div class="engine-field-body">
            <el-select v-model="column.formatter" size="mini" style="width: 100%;">
              <el-option v-for="item in DateFormatList" :key="item.value" :value="item.value" :label="item.label" />
            </el-select>
          </div>
        </div>
      </div>
      <div v-if="isColumnNumber(column.__field__.type)">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">小数位数</div>
          <div class="engine-field-body">
            <el-input-number v-model.number="column.__field__.decimals" :min="0" :max="6" size="mini" style="width: 100%; text-align: center;" />
          </div>
        </div>
      </div>
      <template v-if="column.width !== undefined">
        <div v-if="entity.terminal === 'app'">
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head">列表宽度</div>
            <div class="engine-field-body">
              <el-radio-group v-model="column.flex" class="ve-choice-control ve-compact">
                <el-radio-button :label="false" class="ve-option">固定</el-radio-button>
                <el-radio-button :label="true" class="ve-option">自动宽度</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head">列表宽度</div>
            <div class="engine-field-body">
              <el-input-number
                v-model.number="column.width"
                :min="0"
                :max="100"
                :step="1"
                :disabled="column.flex!==false"
                size="mini"
                class="input-with-select"
                style="width: 100%;"
              />
            </div>
            <div class="engine-field-head" style="width: 30px;">(%)</div>
          </div>
        </div>
        <div v-else>
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head">列表宽度</div>
            <div class="engine-field-body">
              <el-radio-group v-model="column.flex" class="ve-choice-control ve-compact">
                <el-radio-button :label="false" class="ve-option">固定</el-radio-button>
                <el-radio-button :label="true" class="ve-option">自动宽度</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="engine-setting-field engine-inline-field">
            <div class="engine-field-head" />
            <div class="engine-field-body">
              <el-input v-model.number="column.width" size="mini" class="input-with-select" :disabled="column.flex!==false">
                <span slot="suffix" style="font-size: 14px; height: 24px; line-height: 24px;">px</span>
              </el-input>
            </div>
          </div>
        </div>
      </template>
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">字体颜色</div>
        <div class="engine-field-body">
          <el-select v-model.number="column.style.color" size="mini" class="input-with-select" style="width: 100%;">
            <el-option v-for="(color, index) in defaultColors" :key="index" :value="color" :label="color">
              <div style="width: 100%; margin: 2px 0;" :style="{backgroundColor: color}">&nbsp;</div>
            </el-option>
          </el-select>
        </div>
      </div>
      <div class="engine-setting-field engine-inline-field">
        <div class="engine-field-head">背景色</div>
        <div class="engine-field-body">
          <el-select v-model.number="column.style.backgroundColor" size="mini" class="input-with-select" style="width: 100%;">
            <el-option v-for="(color, index) in defaultColors" :key="index" :value="color" :label="color">
              <div style="width: 100%; margin: 2px 0;" :style="{backgroundColor: color}">&nbsp;</div>
            </el-option>
          </el-select>
        </div>
      </div>
      <div v-if="column.__field__.type === 'PERCENTAGE'">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">百分比</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.showPercentage" class="ve-choice-control ve-compact">
              <el-radio-button label="default" class="ve-option">默认</el-radio-button>
              <el-radio-button label="progress" class="ve-option">进度条</el-radio-button>
              <el-radio-button label="circle" class="ve-option">仪表盘</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.titleAlign !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">标题对齐</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.titleAlign" class="ve-choice-control ve-compact">
              <el-radio-button label="left" class="ve-option">居左</el-radio-button>
              <el-radio-button label="center" class="ve-option">居中</el-radio-button>
              <el-radio-button label="right" class="ve-option">居右</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.align !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">对齐方式</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.align" class="ve-choice-control ve-compact">
              <el-radio-button label="left" class="ve-option">居左</el-radio-button>
              <el-radio-button label="center" class="ve-option">居中</el-radio-button>
              <el-radio-button label="right" class="ve-option">居右</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.lock !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">固定列</div>
          <div class="engine-field-body">
            <el-radio-group v-model="column.lock" class="ve-choice-control ve-compact">
              <el-radio-button label="none" class="ve-option">无</el-radio-button>
              <el-radio-button label="left" class="ve-option">左</el-radio-button>
              <el-radio-button label="right" class="ve-option">右</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div v-if="column.lock !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">分组标题</div>
          <div class="engine-field-body">
            <div class="ve-text-control"><input v-model="column.groupName" class="ve-input" placeholder="请输入" type="text"></div>
            <set-action :entity="entity" :form-conf="formConf" :active-data="column" :value-path="column" name="groupTitleRender" />
          </div>
        </div>
      </div>
      <div v-if="column.message !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">用户提示</div>
          <div class="engine-field-body">
            <div class="ve-text-control"><input v-model="column.message" class="ve-input" placeholder="请输入" type="text"></div>
          </div>
        </div>
      </div>
      <div v-if="column.sortable !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head" style="justify-content: right;">是否排序</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.sortable" />
          </div>
        </div>
      </div>
      <div v-if="column.hidden">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">是否隐藏</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.hidden" />
          </div>
        </div>
      </div>
      <template v-if="column.resizable !== undefined">
        <div class="engine-setting-field engine-inline-field">
          <div class="engine-field-head">列宽调整</div>
          <div class="engine-field-body" style="justify-content: right;">
            <el-switch v-model="column.resizable" />
          </div>
        </div>
      </template>
      <template>
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">超链接</span>
          </div>
          <div class="engine-field-body">
            <div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">是否显示</div>
                <div class="engine-field-body" style="justify-content: right;">
                  <el-switch v-model="column.link.isLink" />
                </div>
              </div>
            </div>
            <template v-if="column.link && column.link.isLink===true">
              <div>
                <div class="engine-setting-field engine-inline-field">
                  <div class="engine-field-head">链接事件</div>
                  <div class="engine-field-body" style="justify-content: right;">
                    <el-radio-group v-model="column.link.type" class="ve-choice-control ve-compact">
                      <el-radio-button label="view" class="ve-option">详情页</el-radio-button>
                      <el-radio-button v-if="entity.isReport !== true" label="edit" class="ve-option">编辑页</el-radio-button>
                      <el-radio-button label="func" class="ve-option">触发函数</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
              </div>
              <div v-if="column.link.type==='view'">
                <div class="engine-setting-field engine-inline-field">
                  <div class="engine-field-head">模式</div>
                  <div class="engine-field-body" style="justify-content: right;">
                    <el-radio-group v-model="column.link.mode" class="ve-choice-control ve-compact">
                      <el-radio-button label="dialog" class="ve-option">对话框</el-radio-button>
                      <el-radio-button v-if="entity.isReport !== true" label="window" class="ve-option">新窗口</el-radio-button>
                      <el-radio-button v-if="entity.isReport !== true && isProjectList" label="ProjectHome" class="ve-option">项目首页</el-radio-button>
                    </el-radio-group>
                  </div>
                </div>
              </div>
              <div v-if="column.link.type==='func'">
                <div class="engine-setting-field engine-inline-field">
                  <div class="engine-field-body" style="justify-content: right;">
                    <div class="engine-setting-field engine-inline-field" style="width: 100%; margin:0; padding: 10px 0;">
                      <s-action-button
                        v-if="column.link"
                        :form-conf="formConf"
                        :drawing-list="drawingList"
                        :form="form"
                        :active-data="null"
                        title="编辑函数"
                        action-title="链接设置"
                        name="eventFunc"
                        :events="column.link"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <template v-if="entity.isReport===true && column.link.type!=='func'">
                <div>
                  <div class="engine-setting-field engine-inline-field">
                    <div class="engine-field-head">关联表单</div>
                    <div class="engine-field-body" style="justify-content: right;">
                      <el-select
                        v-model="column.link.targetForm"
                        filterable
                        clearable
                        size="mini"
                        style="width: 100%;"
                      >
                        <el-option
                          v-for="(option) in linkTargetFormList"
                          :key="option.value"
                          :label="option.name"
                          :value="option.code"
                        >
                          <span style="float: left">{{ option.name }}</span>
                          <span style="float: right; color: #8492a6; font-size: 13px">{{ option.code }}</span>
                        </el-option>
                      </el-select>
                    </div>
                  </div>
                  <div class="engine-setting-field engine-inline-field">
                    <div class="engine-field-head">ID字段</div>
                    <div class="engine-field-body" style="justify-content: right;">
                      <el-select
                        v-model="column.link.targetField"
                        filterable
                        clearable
                        size="mini"
                        style="width: 100%;"
                      >
                        <el-option
                          v-for="(option) in linkTargetFieldList"
                          :key="option.value"
                          :label="option.value"
                          :value="option.label"
                        >
                          <span style="float: left">{{ option.label }}</span>
                          <span v-if="option.label !== option.value" style="float: right; color: #8492a6; font-size: 13px">{{ option.value }}</span>
                        </el-option>
                      </el-select>
                    </div>
                  </div>
                </div>
              </template>
            </template>
          </div>
        </div>
      </template>
      <div>
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">合计</span>
          </div>
          <div class="engine-field-body">
            <div class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">允许合计</div>
              <div class="engine-field-body" style="justify-content: right;">
                <el-switch v-model="column.hasSummary" @change="onChangeSummary" />
              </div>
            </div>
            <div v-if="column.hasSummary" class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">合计类型</div>
              <div class="engine-field-body">
                <el-radio-group v-model="column.summaryType" size="mini" class="ve-choice-control ve-compact">
                  <el-radio-button label="sum" class="ve-option" :disabled="!isNumberField(column)">求和</el-radio-button>
                  <el-radio-button label="avg" class="ve-option" :disabled="!isNumberField(column)">求平均值</el-radio-button>
                  <el-radio-button label="count" class="ve-option">计数</el-radio-button>
                </el-radio-group>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="entity.type==='Edit'">
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">编辑属性</span>
          </div>
          <div class="engine-field-body">
            <div class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">可编辑</div>
              <div class="engine-field-body" style="justify-content: right;">
                <el-switch v-model="column.canEdit" />
              </div>
            </div>
            <div v-if="column.canEdit===true" class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">必填校验</div>
              <div class="engine-field-body" style="justify-content: right;">
                <el-switch v-model="column.required" />
              </div>
            </div>
            <div v-if="column.canEdit===true" class="engine-setting-field engine-inline-field">
              <div class="engine-field-head">编辑类型</div>
              <div class="engine-field-body">
                <el-radio-group v-model="column.editType" class="ve-choice-control ve-compact">
                  <el-radio-button label="input" class="ve-option">手动输入</el-radio-button>
                  <el-radio-button v-if="column.__field__.associatedForm" label="refer" class="ve-option">参照对象</el-radio-button>
                </el-radio-group>
              </div>
            </div>
            <template v-if="column.editType==='refer'">
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">参照类型</div>
                <div class="engine-field-body">
                  <el-input v-model="column.__field__.associatedForm.name" size="mini" :readonly="true" />
                </div>
              </div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">值字段</div>
                <div class="engine-field-body">
                  <el-select v-model="column.__field__.valueField" filterable size="mini" style="width: 100%;">
                    <el-option
                      v-for="(option, index) in fieldList"
                      :key="index"
                      :label="option.__path_label__"
                      :value="option.__path_name__"
                    />
                  </el-select>
                </div>
              </div>
              <div class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">显示字段</div>
                <div class="engine-field-body">
                  <el-select v-model="column.__field__.labelField" filterable size="mini" style="width: 100%;">
                    <el-option
                      v-for="(option, index) in fieldList"
                      :key="index"
                      :label="option.__path_label__"
                      :value="option.__path_name__"
                    />
                  </el-select>
                  <set-action :entity="entity" :form-conf="formConf" :active-data="column" :value-path="column.__config__" name="labelFieldBind" />
                </div>
              </div>
              <div v-if="column.__field__.isDict" class="engine-setting-field engine-inline-field">
                <div class="engine-field-head">对话框选择模式</div>
                <div class="engine-field-body" style="justify-content: right;">
                  <el-switch v-model="column.showDialog" />
                </div>
              </div>
            </template>
            <s-default-value
              v-if="column.canEdit===true"
              :form-conf="formConf"
              :drawing-list="drawingList"
              :active-data="column"
              :entity="entity"
              :type="getColumnInputType(column)"
              :is-detail="true"
            />
          </div>
        </div>
        <div v-if="isShowDatasource(column)" class="engine-setting-field engine-accordion-field">
          <SelectDataSource :form-conf="formConf" :drawing-list="drawingList" :active-data="column" :entity="entity" />
        </div>
        <div v-if="isShowColumnFilter(column)" class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">高级下拉数据设置</span>
          </div>
          <div class="engine-field-body">
            <ColumnFieldCondition
              :form-conf="formConf"
              :active-data="column"
              :entity="entity"
              :form-code="column.__field__.associatedForm.code"
            />
            <ColumnFieldFetch
              :form-conf="formConf"
              :active-data="column"
              :entity="entity"
              :form-code="column.__field__.associatedForm.code"
            />
            <ColumnFieldSort
              :form-conf="formConf"
              :active-data="column"
              :entity="entity"
              :form-code="column.__field__.associatedForm.code"
            />
          </div>
        </div>
        <div class="engine-setting-field engine-accordion-field">
          <div class="engine-field-head" style="width: 100%;">
            <span class="engine-field-title">编辑事件（onChange）</span>
          </div>
          <div class="engine-field-body">
            <div class="engine-setting-field engine-inline-field" style="padding: 10px 0;">
              <s-action-button
                v-if="!!column.events"
                :form-conf="formConf"
                :drawing-list="drawingList"
                :form="form"
                :active-data="null"
                :disabled="!column.canEdit"
                title="编辑触发事件"
                action-title="绑定动作"
                name="onChange"
                :events="column.events"
              />
            </div>
          </div>
          <div class="engine-field-foot" style="height: 10px;" />
        </div>
      </div>
      <div class="engine-setting-field engine-accordion-field">
        <div class="engine-field-head" style="width: 100%;">
          <span class="engine-field-title">显示内容设置（Render）</span>
        </div>
        <div class="engine-field-body">
          <div class="engine-setting-field engine-inline-field" style="padding: 10px 0;">
            <s-action-button
              v-if="column.events"
              :form-conf="formConf"
              :drawing-list="drawingList"
              :form="form"
              :active-data="null"
              title="显示内容设置"
              action-title="显示内容设置"
              name="onRender"
              :events="column.events"
            />
          </div>
        </div>
        <div class="engine-field-foot" style="height: 10px;" />
      </div>
    </div>
  </el-scrollbar>
</template>
<script>
import ColumnFieldCondition from "./ColumnFieldCondition"
import ColumnFieldSort from "./ColumnFieldSort"
import ColumnFieldFetch from "./ColumnFieldFetch"
import SelectDataSource from "@/components/SFormDesign/design/rightarea/form/SelectDataSource";
import FieldBehaviorSet from "@/components/SFormDesign/design/rightarea/ui/FieldBehaviorSet";
import { getInputType, InputTypeList, isBoolType, isNumberType } from "@/components/SFormDesign/config/Data";
import { defaultDataSource } from "@/components/SFormDesign/config/form/Select";
import { defaultQueryParams } from "@/components/SFormDesign/config/form/constants";
// import { allGanttColumnDefine } from "@/components/gantt/app/common/column";
import { DateFormatList } from "@/components/SFormDesign/config/form/DatePicker";
import { defaultColors } from "@/components/SFormDesign/config/Color";

const NUMBERS = ['INTEGER', 'DECIMAL', 'NUMBER', 'PRICE', 'CURRENCY', 'PERCENTAGE']

export default {
  name: 'GridColumnDetail',
  components: {
    FieldBehaviorSet,
    SelectDataSource,
    ColumnFieldCondition,
    ColumnFieldSort,
    ColumnFieldFetch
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
    },
    entity: {
      required: true,
      type: Object
    },
    form: {
      required: true,
      type: Object
    },
    column: {
      type: Object,
      required: true
    },
    fieldList: {
      type: Array,
      default: () => []
    },
    linkFormList: {
      type: Array,
      default: () => []
    },
    linkFieldList: {
      type: Array,
      default: () => []
    },
    isMobile: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      DateFormatList,
      allGanttColumnDefine,
      DataTypeList: InputTypeList,
      linkEventFuncList: [],

      linkTargetFormList: [],
      linkTargetFieldList: [],
      defaultColors
    }
  },
  computed: {
    isProjectList() {
      return this.entity.type === 'List' && this.entity.form.code === 'Project'
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      const style = that.column.style || { color: null, backgroundColor: null }
      that.$set(this.column, "style", style)
      that.linkTargetFormList = that.linkFormList
      that.linkTargetFieldList = that.linkFieldList.filter(x => x.type === 'TEXT' || x.type === 'ID')
    },
    getColumnInputType(column) {
      const field = column.__field__
      switch (field.type) {
        case "TEXT":
        case "TEXTAREA":
        case "CLOB":
          return 'string'
        case "INTEGER":
        case "DECIMAL":
        case "NUMBER":
        case "PRICE":
        case "CURRENCY":
        case "PERCENTAGE":
          return 'number'
        case "DATETIME":
          return 'date'
      }
    },
    isGanttTag() {
      return this.activeData.__config__.tagKey === 'gantt'
    },
    getLinkEventFuncList() {
      this.$request.post(`/form/${this.entity.form.id}/button/query`).then(res => {
        this.linkEventFuncList = res.data.rows || []
      })
    },
    isBooleanField(column) {
      return isBoolType(column.dataType)
    },
    isNumberField(column) {
      return isNumberType(column.dataType)
    },
    getDataTypeStr(type) {
      const inputType = getInputType(type)
      return inputType && inputType.label || "未定义类型"
    },
    isColumnNumber(type) {
      return NUMBERS.indexOf(type) !== -1
    },
    isShowDatasource(column) {
      const canFilter = column.canEdit && column.__field__.associatedForm && column.__field__.associatedForm.code && true
      if (canFilter) {
        if (!column.__config__.dataSource) {
          this.$set(column.__config__, 'dataSource', {
            ...defaultDataSource
          })
        }
      }
      return canFilter
    },
    isShowColumnFilter(column) {
      const canFilter = column.canEdit && column.__field__.associatedForm && column.__field__.associatedForm.code && true
      if (canFilter) {
        if (!column.queryParams) {
          this.$set(column, 'queryParams', defaultQueryParams)
        }
        if (!column.sorts) {
          this.$set(column, 'sorts', [])
        }
        if (!column.fetchFields) {
          this.$set(column, 'fetchFields', [])
        }
      }
      return canFilter
    },
    linkTargetFormListFilter(query) {
      this.linkTargetFormList = this.linkFormList
      if (query) {
        query = query.toLowerCase()
        this.linkTargetFormList = this.linkFormList.filter(x => x.code.toLowerCase().includes(query) || x.name.toLowerCase().includes(query))
      }
    },
    linkTargetFieldListFilter(query) {
      this.linkTargetFieldList = this.linkFieldList.filter(x => x.type === 'TEXT' || x.type === 'ID')
      if (query) {
        query = query.toLowerCase()
        return this.linkTargetFieldList.filter(x => x.label.toLowerCase().includes(query) || x.value.toLowerCase().includes(query))
      }
    },
    onChangeSummary(val) {
      const vm = this
      if (val === true) {
        vm.activeData.summary.visible = true
      } else {
        const children = vm.activeData.__config__.children
        const fIndex = children.findIndex(column => column.hasSummary === true)
        vm.activeData.summary.visible = fIndex > -1
      }
    }
  }
}
</script>

<style lang="scss">
  .engine-setting-field {
    .engine-field-body{
      .lc-setter-actions {
        cursor: pointer;
        font-weight: bold;
        height: 28px;
      }
    }
  }
</style>
