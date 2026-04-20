export class Schedule {
  setWBSCode(parent, children, record) {
    if (parent) {
      record.wbs = `${parent.wbs}.${children.length}`
    } else {
      record.wbs = `${children.length}`
    }
  }

  renewWBS(parent, children) {
    const pCode = parent ? `${parent.wbs}.` : ''
    if (Array.isArray(children)) {
      children.forEach((e, index) => {
        e.wbs = `${pCode}${index + 1}`
        if (Array.isArray(e.children) && e.children.length > 0) {
          this.renewWBS(e, e.children)
          e.planStartDate = this.minValue(e.children, 'planStartDate')
          e.planEndDate = this.maxValue(e.children, 'planEndDate')
          e.planStartDate = window.moment(e.planStartDate).startOf('date').toDate()
          e.planEndDate = window.moment(e.planEndDate).startOf('date').toDate()
          e.duration = Math.round(window.moment(e.planEndDate).diff(window.moment(e.planStartDate), 'hours') / 24)
        }
      })
    }
  }

  minValue(list, propName) {
    let min = null
    list.forEach(e => {
      min = min === null || e[propName] < min ? e[propName] : min
    })
    return min
  }

  maxValue(list, propName) {
    let max = null
    list.forEach(e => {
      max = max > e[propName] ? max : e[propName]
    })
    return max
  }
}

export default Schedule
