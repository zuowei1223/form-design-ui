<template>
  <div class="panel" v-bind="$attrs" v-on="$listeners">
    <div class="panel-hdr">
      <h2 style="font-size: 14px;">
        {{ behavior.title }}
        <el-switch v-model="behavior.enabled" style="margin-left: 10px;" />
      </h2>
      <div class="panel-toolbar">
        <div class="custom-control d-flex" />
      </div>
    </div>
    <div class="panel-container show">
      <div class="panel-content">
        <div v-if="behavior.enabled" class="flow-condition">
          <div class="condition-content" style="height: 280px; position: relative;">
            <JsEditor ref="aceEditor" lang="Javascript" :code="behavior.code" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import JsEditor from "@/components/Coder/JsEditor";

export default {
  name: 'FieldBehaviorCon',
  components: {
    JsEditor
  },
  props: {
    entity: {
      type: Object,
      required: true
    },
    formConf: {
      type: Object,
      required: true
    },
    drawingList: {
      type: Array,
      required: true
    },
    activeData: {
      type: Object,
      required: true
    },
    fieldList: {
      type: Array,
      required: true
    },
    behavior: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
    }
  },
  computed: {
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      // const vm = this
      // console.log(vm.behavior)
    },
    getCode() {
      return this.$refs.aceEditor && this.$refs.aceEditor.getValue();
    }
  }
}
</script>
