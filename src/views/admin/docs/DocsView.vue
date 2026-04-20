<template>
  <EMDetailDialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :modal="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :width="width"
    :show-close="false"
    :fullscreen="fullscreen"
    top="0"
    custom-class="fx-detail-dialog-v2 fx-detail-dialog-v2-slider fx-dialog-slider"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="dialog-header" />
    <div class="fx-detail fx-object-detail">
      <div v-if="isLoaded && entity && entity.form" class="fx-layout fx-frame-layout fx-object-detail__iframe">
        <div class="fx-layout__row header">
          <div class="header-row"  style="margin-bottom: 0;">
            <div class="info-group">
              <div style="font-size: 16px; font-weight: bold; padding-left: 10px;">{{ entity.form.name }} <span style="padding-left: 10px; font-size: 12px; color: #999">在线帮助</span></div>
            </div>
            <div class="operation-group">
              <div class="fx-control-buttons">
                <el-button size="mini" type="text" title="刷新" circle icon="el-icon-refresh-right" @click="onLoad" />
                <el-button
                  size="mini"
                  type="text"
                  circle
                  :title="fullscreen ? '恢复窗口' : '最大化'"
                  :icon="fullscreen ? 'el-icon-copy-document' : 'el-icon-full-screen'"
                  @click="()=> {this.fullscreen = !this.fullscreen}"
                />
                <el-button size="mini" type="text" circle title="关闭窗口" icon="el-icon-close" @click="onClose" />
              </div>
            </div>
          </div>
        </div>
        <div class="fx-layout__row main">
          <div class="fx-frame-layout__col" style="flex: 1 1 0%; width: 0; min-width: 0; background: #fff;">
            <div style="padding: 5px 0;">
              <!--<el-alert type="warning" :closable="false">{{ entity.description || "" }}</el-alert>-->
              <div ref="docContent" style="padding: 5px 0;" v-html="docContent" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <EMImageViewer
      v-if="showImageViewer"
      :initial-index="showImageIndex"
      :url-list="previewSrcList"
      :on-close="handleClosePreview"
    />
  </EMDetailDialog>
</template>

<script>
import EMDetailDialog from "@/components/Dialog/EMDetailDialog";
import DocsApi from "@/api/admin/DocsApi";
import EMScript from "@/components/ui/comp/js/EMScript";

export default {
  components: {
    EMDetailDialog
  },
  mixins: [EMScript],
  props: {
    dataId: {
      type: String,
      default: null
    },
    formCode: {
      type: String,
      default: null
    },
    isForm: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isLoaded: false,
      width: "100%",
      fullscreen: false,
      entity: null,
      docContent: null,
      showImageViewer: false,
      showImageIndex: 0,
      previewSrcList: []
    }
  },
  watch: {
    dataId() {
      this.onLoad()
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      if (that.isForm) {
        DocsApi.getByFormId(that.formCode).then(res => {
          if (res.data.success) {
            that.entity = res.data.model
            that.replaceContent(that.docContent)
          } else {
            that.$error(res.data.errorCode, res.data.errorMessage)
          }
          that.isLoaded = true
          that.onContentView()
        })
      } else {
        DocsApi.getById(that.dataId).then(res => {
          if (res.data.success) {
            that.entity = res.data.model
            that.replaceContent(that.docContent)
          } else {
            that.$error(res.data.errorCode, res.data.errorMessage)
          }
          that.isLoaded = true
          that.onContentView()
        })
      }
    },
    replaceContent() {
      this.docContent = this.entity.content || ""
    },
    onContentView() {
      const that = this
      that.$nextTick(() => {
        const $docContent = $(that.$refs.docContent)
        if ($docContent) {
          const $images = $docContent.find('img')
          that.previewSrcList = []
          for (let i = 0; i < $images.length; i++) {
            that.previewSrcList.push($images[i].src)
            $images[i].setAttribute('img-index', i)
            $images[i].style.cursor = 'pointer'
          }
          $images.unbind('click').bind('click', function(evt) {
            const index = evt.target.getAttribute('img-index')
            that.showImageIndex = parseInt(index || '0')
            that.showImageViewer = true
          })
        }
      })
    },
    handleClosePreview() {
      this.showImageViewer = false
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>

<style lang="scss">
  @import "@/styles/detail-dialog.scss";
</style>

<style lang="scss" scoped>
  .is-audited {
    position: absolute;
    top: 15px;
    right: 220px;
    z-index: 2;

    .title {
      font-size: 16px;
      font-weight: bold;
      padding: 5px 10px;
      border: solid 1px #f04631;
      color: #f04631
    }

    .head-name {
      font-size: 18px;
      font-weight: bold;
    }
  }
</style>
