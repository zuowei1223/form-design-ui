export class Func {
  static or(...args) {
    if (args.length === 0) {
      return false
    }
    for (let i = 0; i < args.length; i++) {
      if (args[i]) {
        return true
      }
    }
    return false
  }

  static and(...args) {
    if (args.length === 0) {
      return false
    }
    for (let i = 0; i < args.length; i++) {
      if (!args[i]) {
        return false
      }
    }
    return true
  }

  static eq(left, right) {
    return left === right
  }

  static ne(left, right) {
    return !this.eq(left, right);
  }

  static like(left, right) {
    if (left && right) {
      return left.toString().toLowerCase().indexOf(right.toString().toLowerCase()) >= 0
    }
    return false
  }

  static notlike(left, right) {
    return this.notlike(left, right)
  }

  static start(left, right) {
    if (left && right) {
      return left.toString().toLowerCase().startsWith(right.toString().toLowerCase())
    }
  }

  static end(left, right) {
    return left.toString().toLowerCase().endsWith(right.toString().toLowerCase())
  }

  static before(left, right) {
    if (left && !right) {
      return false
    }
    if (!left && right) {
      return true
    }
    if (left && right) {
      return window.moment(left).isBefore(window.moment(right))
    }
    return false
  }

  static after(left, right) {
    if (left && !right) {
      return true
    }
    if (!left && right) {
      return false
    }
    if (left && right) {
      return window.moment(left).isAfter(window.moment(right))
    }
    return false
  }

  static gt(left, right) {
    return left > right
  }

  static ge(left, right) {
    return left >= right
  }

  static lt(left, right) {
    return left < right
  }

  static le(left, right) {
    return left <= right
  }

  static in(left, right) {
    if (left && right && Array.isArray(right)) {
      return right.indexOf(left) >= 0
    }
    return false
  }

  static notin(left, right) {
    return !this.in(left, right)
  }

  static isnull(left) {
    return left === null || left === undefined || left === ''
  }

  static notnull() {
    return !this.isnull()
  }
}

export default Func
