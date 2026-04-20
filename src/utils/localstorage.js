const storage = {
  get(key, defaultValue = null) {
    try {
      const value = localStorage.getItem(key)
      if (value === null || value === undefined || value === '') {
        return defaultValue
      }
      return JSON.parse(value)
    } catch (e) {
      return defaultValue
    }
  },
  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error('localStorage save error:', e)
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key)
    } catch (e) {
      console.error('localStorage remove error:', e)
    }
  }
}

export default storage
