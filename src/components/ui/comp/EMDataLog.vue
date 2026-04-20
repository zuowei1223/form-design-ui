<template>
  <div class="el-col el-col-24 page-container">
    <template v-if="success === true">
      <el-timeline v-if="updateLogList.length > 0" style="padding: 10px;">
        <el-timeline-item v-for="(log, index) in updateLogList" :key="index" :timestamp="formatDate(log.creationDate)">
          <div class="timeline-content">
            <div class="operator"> {{ log.operationName }}（{{ log.creationName }}）</div>
            <div v-if="log.con && log.con.changes && log.con.changes.length > 0" class="content-wrap">
              <div v-for="(chg, cIndex) in log.con.changes" :key="cIndex" class="change-content">
                <span class="change-field">{{ chg.fieldLabel }}</span>
                <a class="change-value from-text" :title="chg.fromText || '空值'">[ {{ chg.fromText || '空值' }} ]</a>
                <span class="change-split"> -> </span>
                <a class="change-value to-text" :title="chg.toText || '空值'">[ {{ chg.toText || '空值' }} ]</a>
              </div>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>
      <div v-else class="warning">
        没有数据
      </div>
    </template>
    <div v-else class="warning">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import EMCommon from "@/components/ui/form/js/EMCommon";
import DataHistoryApi from "@/api/system/DataHistoryApi";

export default {
  name: "EMDataLog",
  mixins: [EMCommon],
  data() {
    return {
      success: false,
      errorMessage: '',
      updateLogList: []
    }
  },
  computed: {
    ...mapGetters([
      'user'
    ])
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const vm = this
      DataHistoryApi.queryList(vm.formConf.formCode, vm.entity.id).then(res => {
        vm.success = res.data.success === true
        if (res.data.success === true) {
          vm.updateLogList = res.data.rows || []
          vm.updateLogList.forEach(log => {
            try {
              log.con = log.content ? JSON.parse(log.content) : null
            } catch (e) {
              // Empty
            }
            // console.log(log.con)
          })
        } else {
          vm.errorMessage = res.data.errorMessage
        }
      })
    },
    formatDate(value) {
      return window.moment(value).format("YYYY-MM-DD HH:mm:ss")
    },
    actionFormatter(row, column, cellValue, index) {
      const val = cellValue || row[column.property];
      let resultVal = '--';
      switch (val) {
        case 'Applay':
          resultVal = '发起';
          break;
        case 'Approve':
          resultVal = '审批';
          break;
        case 'Check':
          resultVal = '审核';
          break;
        case 'Inform':
          resultVal = '知会';
          break;
        case 'VirtualEnd':
          resultVal = '结束';
          break;
        case 'Empty':
          resultVal = '空节点';
          break;
      }
      return resultVal
    }
  }
}
</script>

<style lang="scss" scoped>
  .page-container {
    padding: 10px;

    .timeline-content {
      font-size: 14px;

      .operator {
        color: #1890ff;
      }

      .content-wrap {
        display: flex;
        flex-wrap: wrap;

        .change-content {
          font-size: 14px;
          line-height: 24px;
          margin-right: 10px;
        }

        .change-field {
          padding: 0 5px;
          margin-right: 8px;
          border: 1px solid #eaeefb;
          border-radius: 4px;
          background-color: #1890ff5e;
          color: #666666;
        }

        .change-split {
          padding: 5px;
        }

        .change-value {
          max-width: 100px;
          overflow:hidden;
          text-overflow:ellipsis;
          white-space:nowrap;
          color: #333333;

          &:hover {
            color: #1890ff;
          }
        }
      }
    }

    p {
      font-size: 14px;
      color: #5e6d82;
      line-height: 1.5em;
    }

    .warning {
      padding: 8px 16px;
      background-color: #fff6f7;
      border-radius: 4px;
      border-left: 5px solid #fe6c6f;
      margin: 20px 0;

      code {
        background-color: hsla(0, 0%, 100%, .7);
        color: #445368;
      }
    }

    code {
      background-color: #f9fafc;
      padding: 0 4px;
      border: 1px solid #eaeefb;
      border-radius: 4px;
    }

    a {
      color: #409eff;
      text-decoration: none;
    }
  }
</style>
