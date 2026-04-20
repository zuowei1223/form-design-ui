<template>
  <div class="s-mobile-nav">
    <div v-for="item in navItemList" v-show="!item.hidden" :key="item.name" class="nav-item">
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
    }
  },
  data() {
    return {
      value: 'project-detail',
      navItemList: [
        {
          name: 'project-detail',
          text: '概况',
          icon: 'project',
          suffix: '.svg'
        },
        {
          name: 'project-image',
          text: '现场',
          icon: 'project-image',
          suffix: '.svg'
        },
        {
          name: 'project-flow',
          text: '流程',
          icon: 'project-flow',
          suffix: '.svg',
          hidden: true
        },
        {
          name: 'project-app',
          text: '应用',
          icon: 'project-app',
          suffix: '.svg'
        }
      ]
    }
  },
  mounted() {
  },
  methods: {
    handleActive(active) {
      this.value = active
      this.$set(this.entity, 'activeNav', this.value)
    }
  }
}
</script>

<style lang="scss" scoped>
  .s-mobile-nav {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 46px;
    width: 100%;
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
