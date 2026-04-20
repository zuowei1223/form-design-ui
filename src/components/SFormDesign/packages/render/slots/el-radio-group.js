export default {
  options(h, conf, key) {
    const list = [];
    const options = conf.__slot__.options;
    options.forEach(item => {
      if (conf.__config__.optionType === 'button' || conf.shape === 'button') {
        list.push(<el-radio-button label={item.value}>{item.label}</el-radio-button>)
      } else {
        list.push(<el-radio label={item.value} border={conf.border}>{item.label}</el-radio>)
      }
    })
    return list
  }
}
