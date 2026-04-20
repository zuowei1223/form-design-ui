import Upload from "./Upload";
import { deepClone } from "@/components/SFormDesign/packages/utils";

const UploadImage = deepClone(Upload);

Object.assign(UploadImage, {
  type: 'upload-image',
  uploadType: 'picture-card',
  buttonText: '上传图片'
})

Object.assign(UploadImage.file, {
  accept: 'image/*'
})

Object.assign(UploadImage.__config__, {
  layout: 'formItemLayout',
  tag: 'el-upload',
  tagKey: 'upload-image',
  label: '上传图片',
  tagIcon: 'upload-image.png',
  tagIconSmall: 'image'
});

export default UploadImage;
