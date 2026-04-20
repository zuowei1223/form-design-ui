const didMountDefault = `/**
* 尊敬的用户，你好：页面 JS 面板是高阶用法，一般不建议普通用户使用，如需使用，请确定你具备研发背景，能够自我排查问题。当然，你也可以咨询身边的技术顾问或者联系平台的技术支持获得服务（可能收费）。
* 我们可以用 JS 面板来开发一些定制度高功能，调用系统服务接口用来处理复杂业务场景 等等。
*/

// 当页面渲染完毕后马上调用下面的函数，这个函数是在当前页面 - 设置 - 生命周期 - 页面加载完成时中被关联的。
export function didMount() {
  console.log(\`「页面 JS」：当前页面地址 \${location.href}\`);
  // console.log(\`「页面 JS」：当前页面 id 参数为 \${this.state.urlParams.id}\`);
  // 更多 this 相关 API 请参考开发文档
  // document.title = window.loginUser.userName + ' | 张三';
}`;

const willUnmountDefault = `function willUnmount() {
  // 页面节点即将从页面移除
}`;

const beforeSubmitDefault = `function beforeSubmit(formDataMap){
  // 注意：目前不支持在这里修改提交数据

  console.log('beforeSubmit', formDataMap);

  // 需要时可返回 false 阻止提交，支持 Promise
  // return false;
}`;

const afterSubmitDefault = `function afterSubmit({ submitResult }){
  console.log('afterSubmit', submitResult);

  // 需要时可返回 false 阻止后续操作，支持 Promise
  // return false;
}`;

function createNewAction(name) {
  let code = '';
  switch (name) {
    case "didMount":
      code = `function ${name}() {
                console.log(\`「页面 JS」：当前页面地址 \${location.href}\`);
                // console.log(\`「页面 JS」：当前页面 id 参数为 \${this.state.urlParams.id}\`);
                // 更多 this 相关 API 请参考开发文档
                // document.title = window.loginUser.userName + ' | 张三';
              }`;
      break;
    case "willUnmount":
      code = willUnmountDefault;
      break;
    case "beforeSubmit":
      code = beforeSubmitDefault
      break;
    case "afterSubmit":
      code = afterSubmitDefault
      break;
    default:
      code = `function ${name}(value){
        console.log('${name}:', value);
      }`
      break;
  }
  return {
    name: name,
    actionType: name,
    actionScope: 'page',
    actionName: "addNewAction",
    code: code,
    params: null
  }
}

function getDefaultActionCode(name) {
  let code = '';
  switch (name) {
    case "didMount":
      code = `function ${name}() {
                console.log(\`「页面 JS」：当前页面地址 \${location.href}\`);
                // console.log(\`「页面 JS」：当前页面 id 参数为 \${this.state.urlParams.id}\`);
                // 更多 this 相关 API 请参考开发文档
                // document.title = window.loginUser.userName + ' | 张三';
              }`;
      break;
    case "willUnmount":
      code = `function ${name}() {
                // 页面节点即将从页面移除
              }`;
      break;
    case "beforeSubmit":
      code = `function ${name}(formDataMap){
                // 注意：目前不支持在这里修改提交数据
                console.log('beforeSubmit', formDataMap);
                // 需要时可返回 false 阻止提交，支持 Promise
                // return false;
              }`;
      break;
    case "afterSubmit":
      code = `function ${name}(submitResult){
                console.log('afterSubmit', submitResult);
                // 需要时可返回 false 阻止后续操作，支持 Promise
                // return false;
              }`;
      break;
    default:
      code = `function ${name}(value){
        console.log('${name}:', value);
      }`
      break;
  }
  return code;
}

export {
  createNewAction,
  getDefaultActionCode,
  didMountDefault,
  willUnmountDefault,
  beforeSubmitDefault,
  afterSubmitDefault
}
