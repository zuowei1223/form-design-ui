<template v-bind="$attrs" v-on="$listeners">
  <div class="form-field-display p-flex form-field" data-name="name">
    <div class="form-field-display__label">{{ config.showLabel ? config.label : '' }}</div>
    <div v-if="isImage(item)" class="form-field-display__value">
      <EMUploadImage
        :ref="item.__config__.componentId"
        :item="item"
        :config="item.__config__"
        :form-conf="formConf"
        :entity="entity"
        :is-view="true"
      />
    </div>
    <div v-if="isFile(item)" class="form-field-display__value">{{ getDisplayValue(item) }}</div>
    <div v-else class="form-field-display__value">
      <span>{{ item.__slot__.prepend }}</span>
      <EMLinkField
        v-if="isLinkTargetForm(item)"
        :form-conf="formConf"
        :entity="entity"
        :field="item"
        :html="getDisplayValue(item)"
      />
      <span v-else>{{ getDisplayValue(item) }}</span>
      <span>{{ item.__slot__.append }}</span>
    </div>
  </div>
</template>
<script>
import EMField from "@/components/ui/form/js/EMField";

export default {
  name: "EMDisplay",
  components: {},
  mixins: [EMField],
  data() {
    return {}
  },
  computed: {
    itemProp() {
      return this.item.name;
    }
  },
  mounted() {
  },
  methods: {
  }
}
</script>
<style lang="scss">
  .form-field-display {
    height: 100%;
    padding: 4px 0;
    box-sizing: border-box;
    line-height: 22px;
  }

  .form-field-display__label {
    width: 90px;
    color: #545861;
    margin-right: 8px;
    word-break: break-word;
  }

  .form-field-display__value {
    flex: 1;
    color: #181c25;
    max-width: 100%;
    width: 0;
    word-break: break-word;
    white-space: pre-wrap;
  }

  .p-flex {
    display: flex;
    flex-wrap: wrap;
  }
</style>
