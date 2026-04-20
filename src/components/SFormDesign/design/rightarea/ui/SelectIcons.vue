<template>
  <el-scrollbar style="height: 100%; padding-bottom: 20px;">
    <div class="skeleton-stagebox">
      <div class="skeleton-stagebox-stage">
        <div class="skeleton-stagebox-stagebacker">
          <svg-icon icon-class="ve-arrow" class-name="ve-svgicon skeleton-stagebox-stage-arrow" @click="close" />
          <span class="skeleton-stagebox-stage-title">选择图标</span>
          <!--<svg-icon icon-class="ve-exit" class-name="ve-svgicon skeleton-stagebox-stage-exit"></svg-icon>-->
        </div>
        <div class="skeleton-stagebox-stage-content">
          <div class="vs-icon-list">
            <div v-for="icon in icons" :key="icon" :class="['icon-item', currentIcon === 'next-icon-' + icon ? 'is-active' : '']">
              <i
                class="next-icon next-medium vs-icon-list-item"
                :class="'next-icon-' + icon"
                @click="selectIcon(icon)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-scrollbar>
</template>
<script>
export default {
  name: "SelectIcons",
  props: {
    currentIcon: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      icons: ["add", "minus", "select", "close", "search", "ashbin", "semi-select", "error", "prompt", "success", "warning", "help", "arrow-left", "arrow-right", "arrow-up", "arrow-down", "arrow-double-left", "arrow-double-right", "toggle-left", "toggle-right", "loading", "upload", "download", "exit", "ellipsis", "calendar", "list", "chart-pie", "chart-bar", "detail", "dashboard", "unlock", "lock", "set", "filter", "eye", "eye-close", "copy", "email", "attachment", "edit", "account", "refresh", "smile", "cry", "switch", "ascending", "descending", "sorting", "picture", "form", "favorites-filling", "success-filling", "delete-filling"]
    }
  },
  methods: {
    selectIcon(icon) {
      this.$emit('change', 'next-icon-' + icon) // 触发 input 事件，并传入新值
    },
    close() {
      this.$emit('close', true) // 触发 input 事件，并传入新值
    }
  }
}
</script>

<style lang="scss" scoped>
  .skeleton-stagebox-stagebacker {
    .ve-svgicon.skeleton-stagebox-stage-exit {
      height: 20px;
      width: 20px;
    }
  }

  .icon-item {
    width: 48px;
    height: 48px;
    margin: 5px;
    display: flex;
    justify-content: center;
    align-items: center;

    &.is-active {
      border: #EE0000 1px solid;
    }
  }
</style>
