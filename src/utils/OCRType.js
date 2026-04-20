/**
 * OCR类型工具函数
 */
export const OCRType = {

  bills_crop: "国内通用票据识别",
  vat_invoice: "增值税发票识别",
  verify_vat: "发票验真",

  train_ticket: "火车票识别",
  taxi_invoice: "出租车票识别",
  roll_invoice: "卷式发票识别",

  general_receipt_classify: "票据分类",

  id_card: "身份证识别",
  business_license: "营业执照识别",
  bank_card: "银行卡识别",
  business_card: "名片识别",
  plate_number: "车牌号识别"
}

const _OCRTypeList = []
Object.keys(OCRType).forEach(key => {
  _OCRTypeList.push({
    value: key,
    label: OCRType[key]
  })
})

export const OCRTypeList = _OCRTypeList

export default {
  /**
   * OCR类型列表
   */
  OCR_TYPES: OCRTypeList,

  /**
   * 根据值获取OCR类型标签
   * @param value
   * @returns {string}
   */
  getOCRTypeLabel(value) {
    const type = this.OCR_TYPES.find(item => item.value === value);
    return type ? type.label : '';
  }
};
