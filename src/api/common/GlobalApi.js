import request from "@/utils/request";
import db from "@/utils/localstorage";
import Constants from "@/Constants";

export class GlobalApi {
  getLongPolling() {
    return new Promise((resolve, reject) => {
      if (db.get(Constants.TOKEN_KEY, null)) {
        request.post(`/global/polling/longPolling`).then(res => {
          resolve(res)
        }, () => {
          reject({})
        }).catch(() => {
          reject({})
        })
      } else {
        reject({})
      }
    })
  }
}

export default new GlobalApi();
