<template>
  <div class="em-img-uploader">
    <div v-if="!isDisplay && (formConf.isAdd || formConf.isEdit)" style="color: #999;">请选择 {{ limit }} 个图片文件，格式如jpg、gif、png等</div>
    <!--<el-alert :title="'请选择 ' + limit + ' 个文件'" type="info" size="mini" closable/>-->
    <div class="file-list-wrap">
      <ul v-if="fileList.length > 0" class="el-upload-list el-upload-list--picture-card">
        <li
          v-for="(item, index) in fileList"
          :key="index"
          tabindex="0"
          class="el-upload-list__item is-ready"
        >
          <el-image :src="item.url" :preview-src-list="previewList" class="el-upload-list__item-thumbnail" />
          <span v-if="!isDisplay" class="el-upload-list__item-actions">
            <span class="el-upload-list__item-preview" @click="handlePreview(item)">
              <i class="el-icon-zoom-in" />
            </span>
            <span class="el-upload-list__item-delete" @click="handleRemove(item)">
              <i class="el-icon-delete" />
            </span>
          </span>
          <input type="file" name="file" class="el-upload__input">
        </li>
      </ul>
    </div>
    <el-upload
      v-if="uploadVisible"
      ref="upload"
      class="uploader"
      :name="item.file.name"
      :auto-upload="item.file.autoUpload && true"
      :multiple="multiple"
      :show-file-list="false"
      :limit="limit"
      :action="uploadUrl"
      :headers="uploadHeaders"
      :list-type="item.uploadType"
      :file-list="uploadList"
      :on-exceed="handleExceed"
      :on-preview="handlePreview"
      :on-success="handleUpload"
      :on-error="handleError"
      :accept="'.png,.jpg,.jpeg,.gif'"
    >
      <i slot="default" class="el-icon-plus" />
    </el-upload>
    <el-dialog v-if="previewImageUrl && previewVisible" append-to-body :visible.sync="previewVisible">
      <img width="100%" :src="previewImageUrl" alt="">
    </el-dialog>
  </div>
</template>

<script>
import EMField from "@/components/ui/form/js/EMField";
import { isString } from "@/utils";
import { getToken } from "@/utils/auth";

export default {
  name: "EMUploadImage",
  mixins: [EMField],
  props: {
    isDisplay: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      uploadUrl: '',
      uploadHeaders: {
        'Authorization': 'Bearer ' + getToken()
      },
      fileList: [],
      uploadList: [],
      previewList: [],

      previewVisible: false,
      previewImageUrl: undefined
    }
  },
  computed: {
    multiple() {
      return this.item.__field__ && this.item.__field__.multiple && true
    },
    limit() {
      return Math.abs((this.multiple ? this.item.__field__.size : 1) || 1)
    },
    uploadVisible() {
      if (this.isDisplay) {
        return false
      }
      const file = this.entity[this.item.__vModel__]
      if (this.formConf.isAdd || this.formConf.isEdit) {
        if (this.multiple || Array.isArray(file)) {
          return this.limit > (file && file.length || 0)
        } else {
          return !file
        }
      }
      return false
    }
  },
  mounted() {
    const that = this
    this.uploadUrl = process.env.VUE_APP_BASE_API + '/doc/file/batchUpload'
    const file = that.entity[that.item.__vModel__]
    if (isString(file) && file.trim()) {
      const items = file.split(",")
      items.forEach(item => {
        that.fileList.push({
          id: item,
          url: that.getImgSrc(item)
        })
      })
    }
    if (that.multiple) {
      const fileIds = that.fileList.map(e => e.id)
      that.$set(that.entity, that.item.__vModel__, fileIds)
    }
    that.previewList = that.fileList.map(e => e.url)
  },
  methods: {
    handleUpload(data) {
      const that = this
      if (data.success === true) {
        const files = data.rows || []
        if (files && files.length > 0) {
          if (that.multiple) {
            files.forEach(item => {
              item.url = that.getImgSrc(item.id)
            })
            that.fileList.push(...files)
            const fileIds = that.fileList.map(e => e.id)
            that.$set(that.entity, that.item.__vModel__, fileIds)
          } else {
            const file = files[0]
            file.url = that.getImgSrc(file.id)
            that.fileList.push(file)
            that.$set(that.entity, that.item.__vModel__, file.id)
          }
        }
        that.previewList = that.fileList.map(e => e.url)
      } else {
        that.$error(data.errorCode, data.errorMessage)
      }
    },
    handleError(err) {
      console.log(err)
    },
    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 ${this.limit} 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
    },
    handlePreview(item) {
      this.previewImageUrl = process.env.VUE_APP_BASE_API + `/doc/file/download/${item.id}?Authorization=Bearer ${getToken()}`
      this.previewVisible = true
    },
    handleRemove(item) {
      const that = this
      this.$confirm('确定删除吗', '提示', {
        confirmButtonText: ' 确 定 ',
        cancelButtonText: ' 取 消 ',
        type: 'warning'
      }).then(res => {
        const file = that.entity[that.item.__vModel__]
        if (that.multiple) {
          if (Array.isArray(file)) {
            const index = file.findIndex(f => f === item.id)
            if (index > -1) {
              file.splice(index, 1)
            }
          }
        } else {
          that.$set(that.entity, that.item.__vModel__, null)
        }
        const index2 = that.fileList.findIndex(e => e.id === item.id);
        if (index2 !== -1) {
          that.fileList.splice(index2, 1)
        }
      }).catch(() => {
      })
    },
    getImgSrc(itemId) {
      return process.env.VUE_APP_BASE_API + `/doc/file/download/${itemId}?Authorization=Bearer ${getToken()}`
    }
  }
}
</script>

<style lang="scss" scoped>
  .em-img-uploader {
    width: 100%;
    height: 100%;
    display: block;

    .file-list-wrap {
      float: left;
    }

    .uploader {
      float: left;
    }
  }
</style>
