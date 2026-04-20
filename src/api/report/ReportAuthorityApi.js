import request from "@/utils/request";
import CrudRequest from '@/api/common/CrudRequest';
const baseURL = '/report/authority';

export class ReportAuthorityApi extends CrudRequest {
  constructor() {
    super(baseURL);
  }

  saveSourceAuthority(data) {
    return request.post(`/role/authority/saveSourceAuthority`, undefined, data);
  }

  queryReportAuthority(reportId, roleId) {
    return request.post(`/report/authority/queryReportAuthority?reportId=${reportId}&roleId=${roleId}`);
  }

  queryUserReportAuthority(reportId) {
    return request.post(`/report/authority/queryReportAuthority?reportId=${reportId}&roleId=`);
  }
}

export default new ReportAuthorityApi();
