import store from '@/store'
import { getToken } from "@/utils/auth";
import { Base64 } from "js-base64";

function isPdf(file) {
  const fileName = (file && file.fileName || "").toLowerCase()
  return fileName.endsWith(".pdf")
}

function isMsWord(file) {
  const fileName = (file && file.fileName || "").toLowerCase()
  return fileName.endsWith(".doc") || fileName.endsWith(".docx")
}

function isMsExcel(file) {
  const fileName = (file && file.fileName || "").toLowerCase()
  return fileName.endsWith(".xls") || fileName.endsWith(".xlsx")
}

function isMsPowerPoint(file) {
  const fileName = (file && file.fileName || "").toLowerCase()
  return fileName.endsWith(".ppt") || fileName.endsWith(".pptx")
}

function isMsOffice(file) {
  return isMsWord(file) || isMsExcel(file) || isMsPowerPoint(file)
}

function isPlainText(file) {
  const fileName = (file && file.fileName || "").toLowerCase()
  return fileName.endsWith(".txt")
}

export function getPreviewUrl(file) {
  if (isPdf(file) || isMsOffice(file) || isPlainText(file)) {
    const EM2_FILE_PREVIEW_URL = store.state.app.globalConfig['EM2_FILE_PREVIEW_URL'] || null
    if (EM2_FILE_PREVIEW_URL) {
      const lastDotIndex = file.fileName.lastIndexOf('.')
      const fileName = file.id + file.fileName.substr(lastDotIndex)
      const fileUrl = window.location.origin + process.env.VUE_APP_BASE_API + `/doc/file/download/${file.id}?Authorization=Bearer ${getToken()}&fullfilename=${fileName}`
      return `${EM2_FILE_PREVIEW_URL}/onlinePreview?url=${encodeURIComponent(Base64.encode(fileUrl))}`;
    } else {
      return isMsExcel(file) ? `#/excel/view/${file.id}?Authorization=Bearer ${getToken()}` : `#/pdf/view/${file.id}?Authorization=Bearer ${getToken()}`
    }
  }
  return null
}
