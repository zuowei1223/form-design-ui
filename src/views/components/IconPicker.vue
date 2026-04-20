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
          <span style="margin-right: 10px;">图标颜色: </span>
          <el-color-picker
            v-model="currentIconColor"
            show-alpha
            size="small"
            :predefine="predefineColors"
          />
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
              v-for="(icon, index) in iconList"
              :key="index"
              class="icon-item"
              :class="{active: currentIcon === icon.value}"
              @click="setIcon(icon.value)"
            >
              <span><i :class="[iconType === 'iconfont' ? 'iconfont' : '', icon.value]" :style="{'color': currentIconColor || null}" /></span>
              <span class="label">{{ icon.label }}</span>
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
import { ElIcons, FontIcons, predefineColors } from '@/icons/Icons';

export default {
  name: 'IconPicker',
  props: {
    icon: {
      type: String,
      default: null
    },
    iconType: {
      type: String,
      default: 'iconfont'
    },
    iconColor: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      isLoaded: false,
      search: '',

      icons: [],
      // 图标颜色
      currentIconColor: null,
      currentIcon: '',

      predefineColors
    }
  },
  computed: {
    iconList() {
      if (this.search && this.search.trim()) {
        return this.icons.filter(x => x.label.indexOf(this.search.trim()) > -1)
      }
      return this.icons
    }
  },
  mounted() {
    this.currentIconColor = this.iconColor
    this.currentIcon = this.icon
    this.icons = this.iconType === 'el-icon' ? ElIcons : FontIcons
    this.isLoaded = true
  },
  methods: {
    setIcon(icon) {
      this.currentIcon = icon;
    },
    onConfirm() {
      this.$emit('change', this.currentIcon, this.currentIconColor);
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
        padding: 10px;
        width: 88px;
        color: #666;
        border: 1px solid transparent;

        &.icon-item.active {
          border-color: #ff8000;
        }

        &:hover {
          border-color: #CCCCCC;
        }

        i {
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
