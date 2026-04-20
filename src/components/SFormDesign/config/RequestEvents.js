const willFetch = `function willFetch(vars, config) {
  // 通过 vars.data 可以更改查询参数
  // 通过 config.header 可以更改 header
  // 通过 config.url 可以更改  url
  console.log(vars, config); // 可以查看还有哪些参数可以修改。
}`;

const fit = `function fit(res) {
  if (res.data.success) {
    // 请求正常
    return res.data.content;
  } else {
    // 错误提示
    this.$error(res.data.errorCode, res.data.errorMessage);
  }
  return null;
}`;

const didFetch = `function didFetch(content) {
  // content.b = 1; 修改返回数据结构中的 b 字段为1
  // this.entity['amount'] = content['amount'], 设置主表amount字段的值
  return content; // 重要，需返回 content
}`;

const onError = `function onError(error){
  console.log(error);
  // 可以在这里做弹框提示等操作
}`;

export const RequestEvents = {
  willFetch: willFetch,
  fit: fit,
  didFetch: didFetch,
  onError: onError
}

export default RequestEvents;
