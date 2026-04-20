export default {
  options(h, conf, key) {
    const list = [];
    const options = conf.__slot__.options;
    options.forEach(item => {
      if (conf.__config__.optionType === 'button' || conf.shape === 'button') {
        list.push(<el-checkbox-button label={item.value}>{item.label}</el-checkbox-button>)
      } else {
        list.push(<el-checkbox label={item.value} border={conf.border}>{item.label}</el-checkbox>)
      }
    })
    return list
  }
}
