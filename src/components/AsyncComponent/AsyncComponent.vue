<template>
  <div class="async-component">
    <component :is="remote" v-if="remote" v-bind="$attrs" v-on="$listeners" />
    <ObjectViewModal v-if="viewVisible" :visible.sync="viewVisible" :data-id="viewDataId" :is-link="isLinkTarget" :link-code="viewFormCode" />
    <EmTodoModal v-if="todoVisible" :visible.sync="todoVisible" :data-id="todoDataId" :type="todoType" @change="todoChange" />
  </div>
</template>

<script>
import Vue from 'vue'
import EMScript from "@/components/ui/comp/js/EMScript";
import { loadModule } from 'vue3-sfc-loader/dist/vue2-sfc-loader.js'
import * as echarts from 'echarts';
window.echarts = echarts
import FullCalendar from "@fullcalendar/vue";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import timeGridPlugin from "@fullcalendar/timegrid"
window.FullCalendar = FullCalendar

export default {
  name: 'AsyncComponent',
  components: {
    ObjectViewModal: () => import("@/views/xpm/object/ObjectViewModal.vue"),
    EmTodoModal: () => import("@/views/components/workflow/EmTodoModal.vue")
  },
  mixins: [EMScript],
  inheritAttrs: false,
  props: {
    url: {
      type: String,
      required: true
    },
    content: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      remote: null,

      dayGridPlugin: dayGridPlugin,
      interactionPlugin: interactionPlugin,
      listPlugin: listPlugin,
      timeGridPlugin: timeGridPlugin,

      viewVisible: false,
      viewDataId: null,
      viewFormCode: null,
      isLinkTarget: false,

      todoVisible: false,
      todoDataId: null,
      todoType: 'PENDING'
    }
  },
  watch: {
    url: {
      immediate: true,
      handler(url) {
        url && this.load(url, this.content)
      }
    }
  },
  methods: {
    async load(url, content) {
      this.remote = await loadModule(url, {
        moduleCache: {
          vue: Vue
        },
        async getFile(url) {
          if (content) {
            return Promise.resolve(content);
          }
          const res = await fetch(url)
          if (!res.ok) {
            throw Object.assign(new Error(`${res.statusText}  ${url}`), { res })
          }
          return {
            getContentData: asBinary => (asBinary ? res.arrayBuffer() : res.text())
          }
        },
        addStyle(textContent) {
          const style = Object.assign(document.createElement('style'), { textContent })
          const ref = document.head.getElementsByTagName('style')[0] || null
          document.head.insertBefore(style, ref)
        }
      })
    },

    todoChange() {}
  }
}
</script>
<style>
.async-component {
  width: 100%;
  height: 100%;
  position: relative;
  box-sizing: border-box;
  transition: width 0.1s;
  overflow-y: auto;
}
</style>
