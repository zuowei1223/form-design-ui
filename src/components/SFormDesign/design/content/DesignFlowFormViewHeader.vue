<template>
  <div class="fx-design-header">
    <div class="header-row">
      <div class="info-group">
        <div class="left-group">
          <img src="@/assets/wfs/flow.png" style="width: 36px;height:36px;">
        </div>
        <div class="right-group">
          <div class="head__title">
            <div style="font-size: 16px;font-weight: 500;margin-right: 10px;">{{ entity.form.name }}</div>
            <div class="head__code">单据编号</div>
            <el-tag
              size="mini"
              effect="dark"
              style="font-size: 12px;margin-left: 10px;padding: 0 13px; border-radius: 2px;"
            >审批中</el-tag>
          </div>
          <div class="menu-group">
            <div class="menu-group__item menu-group__item--active"><span>流程表单</span></div>
            <div class="menu-group__item"><span>流程图</span></div>
            <div class="menu-group__item"><span>流程状态</span></div>
            <div class="menu-group__item"><span>共享</span></div>
          </div>
        </div>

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
    return {
      menuList: [
        { id: 0, name: '流程表单', visible: true },
        { id: 1, name: '流程图', visible: true },
        { id: 2, name: '流程状态', visible: true },
        { id: 3, name: '共享', visible: false }
      ]
    }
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
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .right-group {
        display: flex;
        flex-wrap: nowrap;
        flex-direction: column;
        margin-left: 12px;
        .head__title {
          display: flex;
          align-items: center;
        }
        .menu-group {
          width: 100%;
          font-size: 14px;
          margin-top: 1.5px;
          .menu-group__item {
            position: relative;
            display: flex;
            align-items: center;
            text-align: center;
            float: left;
            height: 25px;
            line-height: 25px;
            margin: 0 12px;
            color:#666;
            position: relative;
            vertical-align: middle;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            &:first-child {
              margin-left: 0;
            }
            &:not(:last-child)::after {
              position: absolute;
              right: -14px;
              top: 0;
              content: "|";
              color: #DDDDDD;
              display: inline-block;
              margin: 0 1px;
            }
            &.menu-group__item--active {
              border-bottom: 2px solid #1E6CEA;
              color: #1E6CEA;
            }
          }
        }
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
