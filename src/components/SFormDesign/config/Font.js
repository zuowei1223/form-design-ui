import { isNumberStr } from "@/components/SFormDesign/packages/utils";

export const FontFamilyList = [
  {
    value: 'arial, helvetica, "microsoft yahei"',
    label: 'Arial, Helvetica, 微软雅黑'
  },
  {
    value: 'arial, helvetica, simhei',
    label: 'Arial, Helvetica, 黑体'
  },
  {
    value: '"comic sans ms", "microsoft yahei"',
    label: 'Comic Sans MS, 微软雅黑'
  },
  {
    value: '"comic sans ms", simhei',
    label: 'Comic Sans MS, 黑体'
  },
  {
    value: 'impact, "microsoft yahei"',
    label: 'Impact, 微软雅黑'
  },
  {
    value: 'impact, simhei',
    label: 'Impact, 黑体'
  },
  {
    value: '"lucida sans unicode", "microsoft yahei"',
    label: 'Lucida Sans Unicode, 微软雅黑'
  },
  {
    value: '"lucida sans unicode", simhei',
    label: 'Lucida Sans Unicode, 黑体'
  },
  {
    value: '"trebuchet ms", "microsoft yahei"',
    label: 'Trebuchet MS, 微软雅黑'
  },
  {
    value: '"trebuchet ms", simhei',
    label: 'Trebuchet MS, 黑体'
  },
  {
    value: 'verdana, "microsoft yahei"',
    label: 'Verdana, 微软雅黑'
  },
  {
    value: 'verdana, simhei',
    label: 'Verdana, 黑体'
  },
  {
    value: 'georgia, "microsoft yahei"',
    label: 'Georgia, 微软雅黑'
  },
  {
    value: 'georgia, simhei',
    label: 'Georgia, 黑体'
  },
  {
    value: '"palatino linotype", "microsoft yahei"',
    label: 'Palatino Linotype, 微软雅黑'
  },
  {
    value: '"palatino linotype", simhei',
    label: 'Palatino Linotype, 黑体'
  },
  {
    value: '"courier new", "microsoft yahei"',
    label: 'Courier New, 微软雅黑'
  },
  {
    value: '"courier new", simhei',
    label: 'Courier New, 黑体'
  },
  {
    value: '"times new roman", "microsoft yahei"',
    label: 'Times New Roman, 微软雅黑'
  },
  {
    value: '"times new roman", simhei',
    label: 'Times New Roman, 黑体'
  },
  {
    value: '"lucida console", "microsoft yahei"',
    label: 'Lucida Console, 微软雅黑'
  },
  {
    value: '"lucida console", simhei',
    label: 'Lucida Console, 黑体'
  }
]
;

export const FontWeightList = [
  {
    value: '100',
    label: '100 Thin'
  },
  {
    value: '200',
    label: '200 Extra Light'
  },
  {
    value: '300',
    label: '300 Light'
  },
  {
    value: '400',
    label: '400 Normal'
  },
  {
    value: '500',
    label: '500 Medium'
  },
  {
    value: '600',
    label: '600 Semi Bold'
  },
  {
    value: '700',
    label: '700 Bold'
  },
  {
    value: '800',
    label: '800 Extra Bold'
  },
  {
    value: '900',
    label: '900 Black'
  },
  {
    value: 'lighter',
    label: 'Lighter'
  },
  {
    value: 'bolder',
    label: 'Bolder'
  }
];
export const FontList = [
  {
    value: null,
    label: '默认',
    content: null
  },
  {
    value: 9,
    label: '正文',
    content: {
      size: 12,
      line: 16,
      weight: 400
    }
  },
  {
    value: 8,
    label: '段落',
    content: {
      size: 14,
      line: 22,
      weight: 400
    }
  },
  {
    value: 3,
    label: '三级标题',
    content: {
      size: 14,
      line: 22,
      weight: 700
    }
  },
  {
    value: 2,
    label: '二级标题',
    content: {
      size: 16,
      line: 24,
      weight: 700
    }
  },
  {
    value: 1,
    label: '一级标题',
    content: {
      size: 20,
      line: 30,
      weight: 700
    }
  }
];

export const FontConf = {
  default: null,
  family: null,
  size: 12,
  line: 16,
  weight: 400,
  style: 'normal',
  color: '#333333',
  align: null,
  decoration: 'none'
}

export function getFontStyle(fontProp) {
  if (!fontProp) {
    return {}
  }

  const fontStyle = {}

  if (fontProp.family) {
    Object.assign(fontStyle, {
      'font-family': fontProp.family
    });
  }
  if (fontProp.size) {
    Object.assign(fontStyle, {
      'font-size': fontProp.size + 'px'
    });
  }
  if (fontProp.line) {
    Object.assign(fontStyle, {
      'line-height': fontProp.line + 'px'
    });
  }
  if (fontProp.weight && isNumberStr(fontProp.weight)) {
    Object.assign(fontStyle, {
      'font-weight': parseInt(fontProp.weight)
    });
  }
  if (fontProp.style && fontProp.style !== 'normal') {
    Object.assign(fontStyle, {
      'font-style': fontProp.style
    });
  }
  if (fontProp.color) {
    Object.assign(fontStyle, {
      'color': fontProp.color
    });
  }
  if (fontProp.align) {
    Object.assign(fontStyle, {
      'text-align': fontProp.textAlign
    });
  }
  if (fontProp.decoration) {
    Object.assign(fontStyle, {
      'text-decoration': fontProp.decoration
    });
  }
  return fontStyle;
}

export default FontConf;
