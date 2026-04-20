<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="780px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">设置图标</div>
    <div v-if="isLoaded" class="fx-body-wrap" style="height: 60vh;">
      <div class="fx-body-inner">
        <div style="display: flex; align-items: center;">
          <el-input
            v-model="search"
            size="mini"
            placeholder="请输入查询内容"
            prefix-icon="el-icon-search"
            clearable
            style="margin-left: 20px; width: 200px;"
          />
        </div>
        <div class="content">
          <ul class="icon-list">
            <li
              v-for="(icon, index) in AppIcons"
              :key="index"
              class="icon-item"
              :class="{active: currentIcon === icon.img}"
              @click="setIcon(icon.img)"
            >
              <el-image :src="icon.url_3x" class="img" fit="contain" />
              <span class="label">{{ icon.img }}</span>
            </li>
          </ul>
        </div>
        <div class="clearfix" />
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" @click="onConfirm()">保存</el-button>
      <el-button type="default" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { predefineColors } from '@/icons/Icons';
import { AppIcons } from '@/icons/AppIcons';

export default {
  name: 'AppIconPicker',
  props: {
    icon: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      isLoaded: false,
      search: '',

      // 图标颜色
      currentIcon: '',

      predefineColors,
      appIconList: []
    }
  },
  computed: {
    AppIcons() {
      if (this.search && this.search.trim()) {
        return this.appIconList.filter(x => x.img.indexOf(this.search.trim()) > -1)
      }
      return this.appIconList
    }
  },
  mounted() {
    this.currentIcon = this.icon
    this.appIconList = []
    AppIcons.forEach(item => {
      this.appIconList.push({
        ...item,
        url_1x: `/static/app/img/1x/${item.img}.png`,
        url_2x: `/static/app/img/2x/${item.img}@2x.png`,
        url_3x: `/static/app/img/3x/${item.img}@3x.png`
      })
    })
    this.isLoaded = true
  },
  methods: {
    setIcon(icon) {
      this.currentIcon = icon;
    },
    onConfirm() {
      this.$emit('change', this.currentIcon);
      this.$emit('update:visible', false);
    },
    onClose() {
      this.$emit('update:visible', false);
    }
  }
}
</script>

<style lang="less" scoped>
  .content {
    ul:not(.timeline) {
      margin: 10px 0;
      padding: 0 0 0 20px;
      font-size: 14px;
      color: #5e6d82;
      line-height: 2em;
    }

    ul.icon-list {
      overflow: hidden;
      list-style: none;
      padding: 0 !important;
      border: 1px solid #eaeefb;
      border-radius: 4px;

      li {
        float: left;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin: 10px;
        padding: 5px;
        width: 100px;
        color: #666;
        border: 1px solid transparent;

        &.icon-item.active {
          border-color: #ff8000;
        }

        &:hover {
          border-color: #CCCCCC;
        }

        .img {
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 32px;
          width: 60px;
          color: #606266;
          transition: color .15s linear;
        }

        .label {
          margin-top: 5px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .tag {
          position: absolute;
          right: 0;
          top: 0;
          width: 0;
          height: 0;
          border-color: #ff8000 #ff8000 transparent transparent;
          border-style: solid;
          border-width: 9px;
          color: #fff;

          i.el-icon-check {
            position: absolute;
            top: -9px;
            right: -9px;
            font-size: 12px;
            font-weight: 700;
            transform: scale(0.8);
          }
        }

        .icon-name {
          display: none;
        }
      }
    }
  }
</style>
