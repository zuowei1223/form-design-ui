import { FontConf, getFontStyle } from "./Font";
import { BorderConf, getBorderStyle } from "./Border";
import { BoxShadowConf, getBoxShadowStyle } from "./BoxShadow";
import { isNumberStr, isObject } from "@/components/SFormDesign/packages/utils";

function getStyleDefault() {
  return {
    display: 'block',
    direction: undefined,
    alignment: undefined,
    justify: undefined,
    width: {
      value: '100',
      unit: '%'
    },
    height: {
      value: '100',
      unit: '%'
    },
    margin: {
      default: null,
      top: null,
      right: null,
      bottom: null,
      left: null
    },
    padding: {
      default: null,
      top: null,
      right: null,
      bottom: null,
      left: null
    },
    font: FontConf,
    background: {
      color: '',
      image: ''
    },
    border: BorderConf,
    boxShadow: BoxShadowConf,
    opacity: 100,
    cursor: null
  }
}

export const ContentStyle = getStyleDefault();

export const DisplayStyleList = [
  {
    value: 'block',
    content: 'Display:block',
    icon: 'display-block'
  },
  {
    value: 'inline',
    content: 'Display:inline',
    icon: 'display-inline'
  },
  {
    value: 'inline-block',
    content: 'Display:inline-block',
    icon: 'display-inline-block'
  },
  {
    value: 'flex',
    content: 'Display:flex',
    icon: 'display-flex'
  }
];

export const DirectionStyleList = [
  {
    value: 'row',
    content: 'Direction:row',
    icon: 'direction-row'
  },
  {
    value: 'column',
    content: 'Direction:column',
    icon: 'direction-column'
  },
  {
    value: 'row-reverse',
    content: 'Direction:row-reverse',
    icon: 'direction-row',
    iconClass: 'vs-style-reverse-h'
  },
  {
    value: 'column-reverse',
    content: 'Direction:column-reverse',
    icon: 'direction-column',
    iconClass: 'vs-style-reverse-v'
  }
];

export const AlignStyleList = [
  {
    value: 'flex-start',
    content: 'Align:flex-start',
    icon: 'align-flex-start'
  },
  {
    value: 'center',
    content: 'Align:center',
    icon: 'align-center'
  },
  {
    value: 'flex-end',
    content: 'Align:flex-end',
    icon: 'align-flex-end'
  },
  {
    value: 'stretch',
    content: 'Align:stretch',
    icon: 'align-stretch'
  },
  {
    value: 'baseline',
    content: 'Align:baseline',
    icon: 'align-baseline'
  }
];

export const JustifyStyleList = [
  {
    value: 'flex-start',
    content: 'Justify:flex-start',
    icon: 'justify-flex-start'
  },
  {
    value: 'center',
    content: 'Justify:center',
    icon: 'justify-center'
  },
  {
    value: 'flex-end',
    content: 'Justify:flex-end',
    icon: 'justify-flex-end'
  },
  {
    value: 'space-between',
    content: 'Justify:space-between',
    icon: 'justify-space-between'
  },
  {
    value: 'space-around',
    content: 'Justify:space-around',
    icon: 'justify-space-around'
  }
];

export function getContentStyle(prop) {
  const styleObj = {};
  if (!prop) {
    return styleObj;
  }

  // 布局：display
  const display = prop.display || 'block';
  Object.assign(styleObj, {
    display: display
  });

  // 弹性布局
  if (display === 'flex') {
    const direction = prop.direction ? prop.direction : 'unset';
    const alignment = prop.alignment ? prop.alignment : 'unset';
    const justify = prop.justify ? prop.justify : 'unset';
    Object.assign(styleObj, {
      "flex-direction": direction,
      "align-items": alignment,
      "justify-content": justify,
      "flex-wrap": "wrap",
      "flex-flow": "row wrap"
    });
  }

  // margin
  const margin = prop.margin
  if (margin && isObject(margin)) {
    Object.assign(styleObj, {
      'margin-top': getSizeString(margin.top, 'px'),
      'margin-right': getSizeString(margin.right, 'px'),
      'margin-bottom': getSizeString(margin.bottom, 'px'),
      'margin-left': getSizeString(margin.left, 'px')
    });
  }
  // padding
  const padding = prop.padding;
  if (padding && isObject(padding)) {
    Object.assign(styleObj, {
      'padding-top': getSizeString(padding.top, 'px'),
      'padding-right': getSizeString(padding.right, 'px'),
      'padding-bottom': getSizeString(padding.bottom, 'px'),
      'padding-left': getSizeString(padding.left, 'px')
    });
  }

  const background = prop.background;
  if (background && isObject(background)) {
    if (background.color) {
      Object.assign(styleObj, {
        'background-color': background.color
      });
    }
    if (background.image) {
      Object.assign(styleObj, {
        'background-image': background.image
      });
    }
  }

  // font style
  const font = prop.font;
  if (font && isObject(font)) {
    const fontStyle = getFontStyle(prop.font);
    if (fontStyle) {
      Object.assign(styleObj, fontStyle)
    }
  }

  // Border style
  const border = prop.border;
  if (border && isObject(border)) {
    const borderStyle = getBorderStyle(prop.border);
    if (borderStyle) {
      Object.assign(styleObj, borderStyle)
    }
  }

  // 阴影
  const boxShadow = prop.boxShadow && isObject(prop.boxShadow) ? prop.boxShadow : undefined;
  if (boxShadow !== undefined) {
    const boxShadowStyle = getBoxShadowStyle(boxShadow);
    Object.assign(styleObj, boxShadowStyle);
  }

  // 透明度
  let opacity = prop.opacity && isNumberStr(prop.opacity) ? parseInt(prop.opacity) : undefined;
  if (opacity !== undefined) {
    opacity = opacity < 0 ? 0 : opacity > 100 ? 100 : opacity;
    Object.assign(styleObj, {
      opacity: (opacity / 100)
    });
  }

  // body width
  const width = prop.width;
  if (width && isNumberStr(width.value)) {
    Object.assign(styleObj, {
      width: width.value + (width.unit || 'px')
    });
  }

  // body height
  const height = prop.height;
  if (height && isNumberStr(height.value)) {
    Object.assign(styleObj, {
      height: height.value + (height.unit || 'px')
    });
  }

  if (prop.cursor) {
    Object.assign(styleObj, {
      cursor: prop.cursor
    });
  }
  return styleObj;
}

function getSizeString(size, unit) {
  if (size === undefined || size === null || !isNumberStr(size) || size === 0) {
    return null;
  }
  unit = unit || 'px';
  return `${size}${unit}`
}

export default ContentStyle;
