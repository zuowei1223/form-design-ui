export const BoxShadowList = [
  {
    value: '1',
    label: '大',
    content: {
      color: 'rgba(31, 56, 88, 0.2)',
      x: 4,
      y: 4,
      blur: 15,
      spread: 0
    }
  },
  {
    value: '2',
    label: '中',
    content: {
      color: 'rgba(31, 56, 88, 0.2)',
      x: 2,
      y: 2,
      blur: 10,
      spread: 0
    }
  },
  {
    value: '3',
    label: '小',
    content: {
      color: 'rgba(31, 56, 88, 0.2)',
      x: 1,
      y: 1,
      blur: 4,
      spread: 0
    }
  },
  {
    value: '0',
    label: '无',
    content: {
      default: null,
      color: null,
      x: null,
      y: null,
      blur: null,
      spread: null
    }
  },
  {
    value: '-1',
    label: '自定义'
  }
];

export function getBoxShadowStyle(style) {
  const styleObj = {};
  if (!style) {
    return styleObj;
  }

  if (style.color !== null && style.color !== undefined) {
    const x = style.x ? style.x : 0;
    const y = style.y ? style.y : 0;
    const blur = style.blur ? style.blur : 0;
    const spread = style.spread ? style.spread : 0;
    Object.assign(styleObj, {
      'box-shadow': `${style.color} ${x}px ${y}px ${blur}px ${spread}px`
    });
  }
  return styleObj;
}

export const BoxShadowConf = {
  default: null,
  color: null,
  x: null,
  y: null,
  blur: null,
  spread: null
};

export default BoxShadowConf;
