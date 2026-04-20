<template>
  <div class="fx-design-header">
    <div class="header-row">
      <div class="info-group">
        <el-tag>{{ entity.form.name }}</el-tag>
        <el-tag>审批中</el-tag>
        <div class="head__code">单据编号</div>
        <div class="head__page_btn">
          <el-button-group style="margin-left: 5px;">
            <el-button size="mini" type="default" icon="el-icon-arrow-left" style="padding:6px;" />
            <el-button size="mini" type="default" icon="el-icon-arrow-right" style="padding:6px;" />
          </el-button-group>
        </div>
      </div>
      <div class="operation-group">
        <el-button type="primary" size="mini">编辑</el-button>
        <div class="fx-control-buttons">
          <el-button size="mini" type="text" circle icon="el-icon-refresh-right" />
          <el-button size="mini" type="text" circle icon="el-icon-full-screen" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    formConf: Object,
    entity: Object,
    item: Object
  },
  data() {
    return {}
  }
}
</script>
<style lang="scss">
  .fx-design-header {
    border: 1px dashed #006cff;
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    position: relative;
    margin: 0 0 2px 0;
   /* padding: 10px;*/
    /*box-shadow: 0 2px 2px 0 rgb(15 36 73 / 5%);*/
    background: #fff;

    .header-row {
      flex: 1;
      display: flex;
      flex-wrap: nowrap;
      flex-direction: row;
      align-items: center;
      position: relative;
      margin-bottom: 7px;
    }

    .info-group {
      flex: 1;
      display: flex;
      flex-wrap: nowrap;
      flex-direction: row;
      align-items: center;
      position: relative;

      .head__code {
        margin-left: 2px;
        width: 40%;
        max-width: 60%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .el-tag {
        margin-right: 2px;
      }
    }

    .operation-group {
      display: flex;
      flex-wrap: nowrap;
      flex-direction: row;
      align-items: center;
      position: relative;

      .fx-control-buttons {
        .el-button {
          margin: 0 4px;
          font-size: 21px;
          width: 28px;
        }
      }
    }
  }
</style>
