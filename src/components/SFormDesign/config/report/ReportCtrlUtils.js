import { deepClone } from "@/utils";
import GridReport from "@/components/SFormDesign/config/form/GridReport";

export default class ReportCtrlUtils {
  static getReportForm(report, _input) {
    const input = _input || deepClone(GridReport);
    Object.assign(input.__config__, {
      label: report.name
    })
    Object.assign(input, {
      __field__: {
        id: report.id,
        name: report.name
      }
    })
    Object.assign(input.__associate_form__, {
      parent: null,
      field: null,
      form: {
        id: report.id,
        name: report.name,
        code: report.code
      }
    })
    return input;
  }

  static getReportItem(report, item) {
  }

  static getReportParam(report, param) {
  }
}
