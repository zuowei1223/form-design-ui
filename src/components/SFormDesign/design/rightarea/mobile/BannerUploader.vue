<template>
  <div class="banner-uploader-wrap">
    <div class="banner-uploader">
      <ul v-if="activeData.items.length > 0" class="el-upload-list el-upload-list--picture-card">
        <li
          v-for="item in activeData.items"
          :key="item.fileId"
          tabindex="0"
          class="el-upload-list__item is-ready"
        >
          <img :src="getImgSrc(item)" class="el-upload-list__item-thumbnail">
          <span class="el-upload-list__item-actions">
            <span class="el-upload-list__item-delete" @click="handleDelete(item)">
              <i class="el-icon-delete" />
            </span>
          </span>
          <input type="file" name="file" class="el-upload__input">
        </li>
      </ul>
    </div>
    <el-upload
      v-if="limit > 0"
      ref="upload"
      name="file"
      list-type="picture-card"
      class="banner-uploader"
      :auto-upload="true"
      :multiple="false"
      :show-file-list="false"
      :limit="limit"
      :action="uploadUrl"
      :headers="uploadHeaders"
      :before-upload="beforeUpload"
      :on-success="onUploadSuccess"
    >
      <i slot="default" class="el-icon-plus" />
    </el-upload>
  </div>
</template>
<script>
import { getToken } from "@/utils/auth";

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
    }
  },
  data() {
    return {
      uploadUrl: '',
      uploadHeaders: {
        'Authorization': 'Bearer ' + getToken()
      }
    }
  },
  computed: {
    limit() {
      const num = Array.isArray(this.activeData.items) ? this.activeData.items.length : 0
      return 10 - num
    }
  },
  mounted() {
    this.uploadUrl = process.env.VUE_APP_BASE_API + '/doc/file/upload'
  },
  methods: {
    beforeUpload(file) {
      const isJPG = file.type === 'image/jpeg' || 'image/png';
      const isLt2M = file.size / 1024 / 1024 < 1;
      const isGt1K = file.size > 1024;

      if (!isJPG) {
        this.$message.error('上传轮播图片只能是JPG、PNG格式!');
      }
      if (!isGt1K) {
        this.$message.error('图片分辨率太低，图片大小需要大于1K!');
      }
      if (!isLt2M) {
        this.$message.error('上传轮播图片大小不能超过 1MB!');
      }
      return file.size > 1024 && isJPG && isLt2M;
    },
    onUploadSuccess(data) {
      if (data.success === true) {
        const { id, name } = data.model
        const url = `/doc/file/download/${id}`
        const index = this.activeData.items.findIndex(e => e.id === id)
        if (index === -1) {
          this.activeData.items.push({
            id,
            name,
            url
          })
        }
      }
    },
    handleDelete(item) {
      const index = this.activeData.items.findIndex(e => e.id === item.id)
      if (index > -1) {
        this.activeData.items.splice(index, 1)
      }
    },
    getImgSrc(item) {
      return process.env.VUE_APP_BASE_API + `${item.url}?Authorization=Bearer ${getToken()}`
    }
  }
}
</script>

<style lang="scss" scoped>
  .banner-uploader-wrap {
    height: 100%;

    ::v-deep .banner-uploader {
      width: 100%;

      .el-upload-list {
        width: 275px;

        .el-upload-list__item {
          width: 275px;
          height: 75px;
        }
      }

      .el-upload {
        width: 275px;
        height: 75px;
        line-height: 75px;
      }
    }
  }
</style>
