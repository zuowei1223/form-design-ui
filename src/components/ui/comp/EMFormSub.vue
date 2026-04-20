<template>
  <div :id="formConf.refComponentId" class="vc-document page" :style="documentStyle">
    <el-form
      v-if="isLoaded"
      :ref="elFormName"
      :label-width="formConf.labelWidth + 'px'"
      :label-position="formConf.labelPosition"
      :model="entity"
      :style="formStyle"
      class="mt-form deep-form vc-form-container"
    >
      <el-row :gutter="formConf.gutter" class="drawing-board vc-page">
        <template v-for="(item, index) in formConf.__config__.children" :index="index">
          <render-item v-if="!!item.__config__" :key="index" :form-conf="formConf" :drawing-list="formConf.__config__.children" :current-item="item" :entity="entity" />
        </template>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import ObjectForm from "@/views/xpm/object/mixins/ObjectForm";
import { getDocumentStyle, getFormStyle } from "@/components/SFormDesign/config/form/form";
import { FormTags } from "@/components/SFormDesign/design/rightarea/form";
import { deepClone, nanoid } from "@/utils";
import RenderItem from "@/components/SFormDesign/build/RenderItem";

const defaultData = {};

export default {
  name: "EMFormSub",
  components: {
    RenderItem
  },
  mixins: [ObjectForm],
  props: {
    formConf: {
      type: Object,
      required: true
    },
    pFormConf: {
      type: Object,
      required: true
    },
    pEntity: {
      type: Object,
      required: false
    },
    queryParams: {
      type: [Object, Array]
    }
  },
  data() {
    return {
      isRootComponent: true,
      elFormName: 'elFormSub',
      isLoaded: false,
      formCode: null,
      layoutId: null,
      layoutModel: null,
      form: null,
      drawingList: [],

      // 全局样式
      documentStyle: null,
      formStyle: null,

      entity: null
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.form = that.formConf.__associate_form__.form
      that.formCode = that.form && that.form.code || undefined
      if (!that.formCode) {
        that.$message.error(`子窗口未指定表单对象，配置不正确`)
        return
      }

      that.formConf.refComponentId = nanoid()
      that.formConf.$rootScope = this
      that.isProjectHome = that.$route.meta.isProjectHome
      that.projectId = that.isProjectHome ? that.$route.params.projectId : null
      that.formConf.isProjectHome = that.isProjectHome
      that.formConf.formCode = that.formCode

      // 准备页面样式
      that.formStyle = getFormStyle(that.formConf, true)
      that.documentStyle = getDocumentStyle(that.formConf.contentStyleProp)
      that.formConf.span = that.formConf.span || 24
      // 加载表格数据
      const items = that.formConf.__config__.children || []
      items.forEach(e => {
        if (FormTags.indexOf(e.__config__.tag) !== -1) {
          const field = e.__field__
          if (field) {
            const name = field && field.__path_name__ || e.__field__.column_name || e.__vModel__
            defaultData[name] = field.multiple ? [] : undefined
          }
        }
      })
      if (that.isProjectHome) {
        that.$store.dispatch('project/getProject', that.projectId).then(project => {
          that.project = project
          that.entity = deepClone(defaultData)
          // eslint-disable-next-line no-prototype-builtins
          if (that.entity.hasOwnProperty('project_id')) {
            that.entity.project_id = project.id
            // eslint-disable-next-line no-prototype-builtins
          } else if (that.entity.hasOwnProperty('PROJECT_ID')) {
            that.entity.PROJECT_ID = project.id
          }
          that.isLoaded = true
        }).catch(() => {
          // 项目ID不存在
          that.$message.error('项目不存在、或者您没用权限')
        })
      } else {
        that.entity = deepClone(defaultData)
        that.isLoaded = true
      }
    }
  }
}
</script>
