export default {
  options(h, conf, key) {
    const list = [];
    const options = conf.__slot__.options;
    options.forEach(item => {
      list.push(<el-option label={item.label} value={item.value} disabled={item.disabled}></el-option>)
    })
    return list
  }
}
