<template>
  <div :ref="item.__config__.componentId" v-bind="$attrs" class="em-form-detail" v-on="$listeners">
    <div class="flex" :style="{padding: item.padding, margin: item.margin}">
      <template v-for="field in item.__config__.children">
        <div v-show="!field.hidden" :key="field.__config__.componentId" :ref="field.__config__.componentId" class="subject_field" :style="getFieldStyle(field)">
          <div class="field-display field-display__block">
            <div v-if="field.__config__.showLabel === true" class="field-display__label" :style="getLabelStyle(field)">
              {{ field.__config__.showLabel ? field.__config__.label : '' }}
            </div>
            <div class="field-display__value">
              <div v-if="isImage(field)" class="content" style="color: rgb(42, 48, 77);">
                <EMUploadImage
                  :ref="field.__config__.componentId"
                  :item="field"
                  :config="field.__config__"
                  :form-conf="formConf"
                  :entity="entity"
                  :is-display="true"
                />
              </div>
              <div v-else-if="isFile(field)" class="content" style="color: rgb(42, 48, 77);">
                <EMAttachment
                  :ref="field.__config__.componentId"
                  :item="field"
                  :config="field.__config__"
                  :form-conf="formConf"
                  :entity="entity"
                  :is-display="true"
                />
              </div>
              <div v-else-if="isFile(field)" class="content" style="color: rgb(42, 48, 77);" />
              <div v-else class="content" style="color: rgb(42, 48, 77);">
                <span>{{ field.__slot__.prepend }}</span>
                <EMLinkField
                  v-if="isLinkTargetForm(field)"
                  :form-conf="formConf"
                  :entity="entity"
                  :field="field"
                  :html="getDisplayValue(field)"
                />
                <span v-else-if="isRichText(field)" v-html="getDisplayValue(field)" />
                <span v-else-if="isLink(field)">
                  <el-link :underline="true" type="primary" @click="handleLinkClick(field)"> {{ getDisplayValue(field) }}</el-link>
                </span>
                <span v-else>{{ getDisplayValue(field) }}</span>
                <span>{{ field.__slot__.append }}</span>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import EMField from "@/components/ui/form/js/EMField";

export default {
  name: 'EMFormDetail',
  mixins: [EMField],
  props: {},
  data() {
    return {
      attachmentList: [],
      headerConfig: {
        showScenes: false,
        buttonItems: []
      }
    }
  },
  computed: {
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {},
    getLabelStyle(field) {
      const labelStyle = {
        'width': this.formConf.labelWidth + 'px',
        'text-align': this.formConf.labelPosition
      }
      return labelStyle
    },
    getFieldStyle(field) {
      const itemStyle = {}
      if (field.__config__.flex !== true) {
        const percent = (field.__config__.span * 100 / 24) + '%'
        itemStyle['width'] = percent
        itemStyle['flex'] = `0 0 ${percent}`
      }
      return itemStyle
    }
  }
}
</script>

<style lang="scss">
  .em-form-detail {
    margin: 8px 0;
    background: #fff;

    .el-card__body {
      padding: 0;
      margin: 0;
    }

    .flex {
      display: flex;
      flex-wrap: wrap;

      .subject_field {
        box-sizing: border-box;
        width: 50%;
        padding-right: 40px;

        .field-display {
          height: 100%;
          padding: 4px 0;
          box-sizing: border-box;
          font-size: 14px;
          line-height: 22px;

          .field-display__label {
            width: 90px;
            color: #545861;
            margin-right: 8px;
            word-break: break-word;
          }

          .field-display__value {
            flex: 1;
            color: #181c25;
            max-width: 100%;
            width: 0;
            word-break: break-word;
            white-space: pre-wrap;
          }
        }

        .field-display__block {
          display: flex;
          flex-wrap: wrap;
        }
      }
    }
  }
</style>
