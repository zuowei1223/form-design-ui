import { isNumberStr } from "@/components/SFormDesign/packages/utils";

export const BorderStyleList = [
  {
    value: 'none',
    label: '无'
  },
  {
    value: 'solid',
    label: '实线'
  },
  {
    value: 'dotted',
    label: '点线'
  },
  {
    value: 'dashed',
    label: '虚线'
  }
];

export const BorderConf = {
  style: 'none',
  width: 0,
  color: '#000',
  radius: 0
};

export function getBorderStyle(border) {
  const borderProp = {};
  if (!border) {
    return borderProp;
  }

  if (border.style !== null && border.style !== undefined && border.style !== 'none') {
    const style = border.style;
    const width = isNumberStr(border.width) ? `${parseInt(border.width)}px` : '';
    const color = border.color !== null && border.color !== undefined ? border.color : '';
    Object.assign(borderProp, {
      'border': `${color} ${width} ${style}`
    });
  }
  const radius = isNumberStr(border.radius) ? parseInt(border.radius) : undefined;
  if (radius !== undefined) {
    Object.assign(borderProp, {
      'border-radius': border.radius + 'px'
    });
  }
  return borderProp;
}

export default BorderConf;
