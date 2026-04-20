export function parseTime(time, cFormat) {
  if (arguments.length === 0 || !time) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if ((typeof time === 'string')) {
      if ((/^[0-9]+$/.test(time))) {
        time = parseInt(time)
      } else {
        time = time.replace(new RegExp(/-/gm), '/')
      }
    }
    if ((typeof time === 'number') && (time.toString().length === 10)) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
    const value = formatObj[key]
    if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value ] }
    return value.toString().padStart(2, '0')
  })
  return time_str
}

/**
 * @param {Function} func
 * @param {number} wait
 * @param {boolean} immediate
 * @return {*}
 */
export function debounce(func, wait, immediate) {
  let timeout, args, context, timestamp, result

  const later = function() {
    // 据上一次触发时间间隔
    const last = +new Date() - timestamp

    // 上次被包装函数被调用时间间隔 last 小于设定时间间隔 wait
    if (last < wait && last > 0) {
      timeout = setTimeout(later, wait - last)
    } else {
      timeout = null
      // 如果设定为immediate===true，因为开始边界已经调用过了此处无需调用
      if (!immediate) {
        result = func.apply(context, args)
        if (!timeout) context = args = null
      }
    }
  }

  return function(...args) {
    context = this
    timestamp = +new Date()
    const callNow = immediate && !timeout
    // 如果延时不存在，重新设定延时
    if (!timeout) timeout = setTimeout(later, wait)
    if (callNow) {
      result = func.apply(context, args)
      context = args = null
    }

    return result
  }
}

/**
 * This is just a simple version of deep copy
 * Has a lot of edge cases bug
 * If you want to use a perfect deep copy, use lodash's _.cloneDeep
 * @param {Object} target
 * @param {Object} wm
 * @returns {Object}
 */
export function deepClone(target, wm = new WeakMap()) {
  wm = wm || new WeakMap();
  let result;
  if (typeof target === 'object') {
    // null
    if (target === null || target === undefined) {
      result = target;
    } else if (target instanceof Date) {
      result = new Date(target);
    } else if (target instanceof RegExp) {
      // regular expression
      result = new RegExp(target);
    } else {
      // plain object or array
      // detect circular reference
      // 用WeakMap的key保存原对象的引用记录, value是对应的深拷贝对象的引用
      // 例如: a:{b:{c:{d: null}}}, d=a, a 的深拷贝对象是 copy, 则 weakmap 里保存一条 a->copy 记录
      // 当递归拷贝到d, 发现d指向a，而a已经存在于weakmap，则让新d指向copy
      if (wm.has(target)) {
        result = wm.get(target);
      } else {
        result = Array.isArray(target) ? [] : {};
        wm.set(target, result);
        Object.keys(target).forEach(prop => {
          if (Object.prototype.hasOwnProperty.call(target, prop)) {
            const value = target[prop]
            if (typeof value !== 'object' || value === null || value === undefined) {
              result[prop] = value;
            } else {
              result[prop] = deepClone(value, wm);
            }
          }
        })
      }
    }
  } else {
    // function, primary type
    result = target;
  }
  return result;
}

/**
 * @param {HTMLElement} element
 * @param {string} className
 */
export function toggleClass(element, className) {
  if (!element || !className) {
    return
  }
  let classString = element.className
  const nameIndex = classString.indexOf(className)
  if (nameIndex === -1) {
    classString += ' ' + className
  } else {
    classString =
      classString.substr(0, nameIndex) +
      classString.substr(nameIndex + className.length)
  }
  element.className = classString
}

const toStr = Function.prototype.call.bind(Object.prototype.toString)

export function isString(str) {
  return typeof str === 'string' || str instanceof String;
}

export function isObject(t) {
  return toStr(t) === '[object Object]'
}

export function nanoid(size = 21) {
  const _Charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const _Alphabet = '0123456789abcdefghigklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const _first = (length) => {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += _Charset.charAt(Math.floor(Math.random() * _Charset.length));
    }
    return result;
  };
  const _second = (length) => {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += _Alphabet.charAt(Math.floor(Math.random() * _Alphabet.length));
    }
    return result;
  };
  return _first(1) + _second(size - 1);
}
