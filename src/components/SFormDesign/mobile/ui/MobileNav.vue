<template>
  <div class="s-mobile-nav">
    <div v-for="item in navItemList" :key="item.name" class="nav-item">
      <a :class="['nav-button', value === item.name ? 'is-active' : '']" @click.stop="handleActive(item.name)">
        <el-image
          v-if="value === item.name"
          :src="'/static/app/img/tab/' + item.icon + '-active' + item.suffix"
          style="width: 28px; height: 28px;"
        />
        <el-image
          v-else
          :src="'/static/app/img/tab/' + item.icon + item.suffix"
          style="width: 28px; height: 28px;"
        />
      </a>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    formConf: {
      required: true,
      type: Object
    },
    entity: {
      type: Object,
      default: null
    },
    value: {
      type: String,
      default: "home"
    }
  },
  data() {
    return {
      navItemList: [
        {
          name: 'home',
          text: '首页',
          icon: 'home',
          suffix: '.png'
        },
        {
          name: 'message',
          text: '消息',
          icon: 'message',
          suffix: '.png'
        },
        {
          name: 'project',
          text: '项目',
          icon: 'project',
          suffix: '.svg'
        },
        {
          name: 'apps',
          text: '应用',
          icon: 'app',
          suffix: '.png'
        },
        {
          name: 'profile',
          text: '我的',
          icon: 'my',
          suffix: '.png'
        }
      ]
    }
  },
  mounted() {
  },
  methods: {
    handleActive(active) {
      this.$emit('update:value', active)
    }
  }
}
</script>

<style lang="scss" scoped>
  .s-mobile-nav {
    height: 46px;
    width: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 1px solid #f0f0f0;

    .nav-item {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;

      a.nav-button {
        width: 60px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: #666666;

        &:hover {
          color: #006cff;
        }

        &.is-active {
          color: #006cff;
        }

        i {
          font-size: 18px;
        }
      }
    }
  }
</style>
