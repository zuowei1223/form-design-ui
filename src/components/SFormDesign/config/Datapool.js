const defaultDatapools = [];

export const stateUrlParams = {
  id: 1,
  name: 'state.urlParams',
  type: 'URI',
  data: '',
  editable: false,
  description: '当前页面地址的参数：如 swork.com/APP_xxxx/workbench?id=1&amp;name=张三，可通过 this.state.urlParams.name 获取到张三'
}

export function getDatapoolValue(id) {
  return {
    id: id,
    name: 'dp' + id,
    type: 'VALUE',
    data: null,
    editable: true,
    description: ''
  }
}

export function getDatapoolRemote(id) {
  return {
    id: id,
    name: 'dp' + id,
    type: 'REMOTE',
    data: null,
    autoLoad: true,
    isSendRequest: true,
    method: 'POST',
    url: '/api/get_XXX',
    requestFlow: 'parallel',
    editable: true,
    description: '',
    params: [],
    events: {
      willFetch: false,
      fit: false,
      didFetch: false,
      onError: false,
      willFetchCode: undefined,
      fitCode: undefined,
      didFetchCode: undefined,
      onErrorCode: undefined
    }
  }
}

export function getDatapoolFunction(id) {
  return {
    id: id,
    name: 'dp' + id,
    type: 'FUNCTION',
    autoLoad: true,
    editable: true,
    description: '',
    jsFunc: null,
    remoteFunc: null
  }
}

export default defaultDatapools;
