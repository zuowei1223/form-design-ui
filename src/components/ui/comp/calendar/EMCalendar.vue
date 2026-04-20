<template>
  <div class="layout-item-schedule" style="min-height: 200px;">
    <div class="w-g-section w-mini-calendar">
      <div class="j-calendar">
        <div class="w-g-calendar">
          <div class="calendar-header ">
            <div class="calendar-header-title">
              <a class="j-enter-schedules" @click="initCalendar()">
                <span>{{ isCurrentMonth ? '日程' : '本月' }}</span>
                <span class="crm-baseWidgets-clickIcon" />
              </a>
            </div>
            <div class="shortcuts" />
            <div class="calendar-title">
              <el-button type="text" class="btn-prev" @click="getPreMonth()"><i class="el-icon-arrow-left" /></el-button>
              <div class="caption">{{ monthTitle }}</div>
              <el-button type="text" class="btn-next" @click="getNextMonth()"><i class="el-icon-arrow-right" /></el-button>
            </div>
            <el-button type="text" class="add-new"><i class="el-icon-plus" /></el-button>
          </div>
          <div class="calendar-content">
            <ul class="week-header">
              <li class="first-col"><span>一</span></li>
              <li><span>二</span></li>
              <li><span>三</span></li>
              <li><span>四</span></li>
              <li><span>五</span></li>
              <li><span>六</span></li>
              <li class="last-col"><span>日</span></li>
            </ul>
            <div class="fn-clear" />
            <div class="panel-wrapper">
              <div class="week-panel" style="display: none;" />
              <div class="month-panel" style="display: block;">
                <ul v-for="week in monthDays" :key="'week_' + week[0].dateFmt" class="days-col">
                  <li v-for="day in week" :key="day.dateFmt" :data-value="day.dateFmt" :class="day.dayCls">
                    <span class="day">{{ day.dayFmt }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div v-show="false" class="calendar-bottom">
            <el-button type="text" size="mini" :class="['more-options', collapse ? 'collapse' : '']" @click="onCollapse">
              {{ collapse ? '展开' : '收起' }}<i class="el-icon-arrow-up" />
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import moment from "moment";

export default {
  name: "EMCalendar",
  props: {},
  data() {
    return {
      currentMonth: null,
      today: moment().format("YYYY-MM-DD"),
      tomonth: moment().format("YYYY-MM"),
      monthDays: [],
      daysList: [],
      collapse: false
    }
  },
  computed: {
    monthTitle() {
      return moment(this.currentMonth).format("YYYY年MM月")
    },
    isCurrentMonth() {
      return this.currentMonth && moment(this.currentMonth).format("YYYY-MM") === this.tomonth
    }
  },
  mounted() {
    this.initCalendar()
  },
  methods: {
    initCalendar() {
      this.currentMonth = moment().startOf("month").toDate()
      this.calcMonthDays()
    },
    calcMonthDays() {
      this.daysList = []
      this.monthDays = [];
      // 本月
      const daysInMonth = moment(this.currentMonth).daysInMonth()
      for (let i = 0; i < daysInMonth; i++) {
        const first_day = moment(this.currentMonth).startOf("month")
        const day = first_day.add(i, "day")
        this.daysList.push({
          date: day.toDate(),
          dateFmt: day.format("YYYY-MM-DD"),
          dayFmt: day.format("D"),
          dayCls: 'current-month-day'
        })
      }
      // 补齐前月
      const st_week_day = moment(this.currentMonth).startOf("month").weekday()
      for (let i = 0; i < st_week_day; i++) {
        const first_day = moment(this.currentMonth).startOf("month")
        const day = first_day.subtract((i + 1), "day")
        this.daysList.splice(0, 0, {
          date: day.toDate(),
          dateFmt: day.format("YYYY-MM-DD"),
          dayFmt: day.format("D"),
          dayCls: 'next-month-day'
        })
      }
      // 补齐下月
      const end_week_day = moment(this.currentMonth).endOf("month").weekday()
      for (let i = 1; i < 7 - end_week_day; i++) {
        const endDay = moment(this.currentMonth).endOf("month")
        const day = endDay.add(i, "day")
        this.daysList.push({
          date: day.toDate(),
          dateFmt: day.format("YYYY-MM-DD"),
          dayFmt: day.format("D"),
          dayCls: 'next-month-day'
        })
      }
      for (let x = 0; x < this.daysList.length; x++) {
        if (this.daysList[x].dateFmt === this.today) {
          this.daysList[x].dayCls = this.daysList[x].dayCls + ' today'
        }
        const index = parseInt('' + x / 7);
        if (x % 7 === 0) {
          this.monthDays[index] = []
        }
        this.monthDays[index].push(this.daysList[x])
      }
    },
    getPreMonth() {
      this.currentMonth = moment(this.currentMonth).subtract(1, "month").toDate()
      this.calcMonthDays()
    },
    getNextMonth() {
      this.currentMonth = moment(this.currentMonth).add(1, "month").toDate()
      this.calcMonthDays()
    },
    onCollapse() {
      this.collapse = !this.collapse
    }
  }
}
</script>
<style lang="scss">
@import "./calendar.scss";
</style>
