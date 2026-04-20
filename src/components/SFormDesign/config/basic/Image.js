import { ContentStyle } from "@/components/SFormDesign/config/ContentStyle";

const defaultImageStyle = ContentStyle;
Object.assign(defaultImageStyle, {
  width: {
    value: null,
    unit: 'px'
  },
  height: {
    value: null,
    unit: 'px'
  }
});

const Image = {
  __config__: {
    layout: 'imageLayout',
    tag: 'img',
    tagKey: 'image',
    tagIcon: 'image.svg',
    tagIconSmall: 'lc-image',
    label: '图片',
    tagClass: 'vc-image',
    isRender: true
  },
  src: 'https://tianshu.alicdn.com/76a62550-fe20-4885-aa0e-ffba48cd8d17.jpg',
  title: '',
  alt: 'Image 404',
  width: null,
  autoWidth: false,
  height: null,
  autoHeight: false,
  objectFit: 'cover',
  round: '0px',
  roundRadius: 0,
  preview: false,
  contentPaddingMobile: '',
  useFieldIdAsDomId: false,
  customClassName: '',
  contentStyleProp: ContentStyle,
  style: { width: '100%' },
  events: {}
};

export const ImageRoundList = [
  {
    value: "0px",
    label: '无（0px)'
  },
  {
    value: '4px',
    label: '小（4px）'
  },
  {
    value: '8px',
    label: '中（8px）'
  },
  {
    value: '16px',
    label: '大（16px）'
  },
  {
    value: 'custom',
    label: '自定义'
  }
];

export const ImageFitList = [
  {
    value: 'cover',
    label: '铺满 Cover'
  },
  {
    value: 'contain',
    label: '适合 Contain'
  },
  {
    value: 'fill',
    label: '拉伸 Fill'
  }
];

export function getImagePropStyle(image) {
  const styleObj = {}
  // 摆放方式
  image.objectFit ? Object.assign(styleObj, { 'object-fit': image.objectFit }) : undefined;
  // 圆角
  let roundRadius = image.round;
  if (image.round === 'custom') {
    roundRadius = image.roundRadius ? `${image.roundRadius}px` : undefined;
  }
  if (roundRadius !== undefined) {
    Object.assign(styleObj, {
      'border-radius': roundRadius
    });
  }
  // 宽
  const width = image.autoWidth ? 'auto' : image.width ? image.width + 'px' : undefined;
  if (width !== undefined) {
    Object.assign(styleObj, {
      'width': width
    });
  }
  // 高
  const height = image.autoHeight ? 'auto' : image.height ? image.height + 'px' : undefined;
  if (height !== undefined) {
    Object.assign(styleObj, {
      'height': height
    });
  }
  return styleObj;
}

export default Image;
