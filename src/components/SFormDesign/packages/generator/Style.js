export function buildStyle(el) {
  const style = el.style
  const border = style.border
  const borderStyle = border.style && border.style !== 'none' ? `${border.style} ${border.size}px ${border.color}` : ''
  const borderTop = border.style !== 'none' && border.top === true ? `border-top:${borderStyle};` : ''
  const borderBottom = border.style !== 'none' && border.bottom === true ? `border-bottom:${borderStyle};` : ''
  const borderLeft = border.style !== 'none' && border.left === true ? `border-left:${borderStyle};` : ''
  const borderRight = border.style !== 'none' && border.right === true ? `border-right:${borderStyle};` : ''
  const margin = style.margin ? `margin:${style.margin}px;` : ''
  const padding = style.padding ? `padding:${style.padding}px;` : ''
  const weight = style.font && style.font.weight ? `font-weight:${style.font.weight};` : ''
  const size = style.font && style.font.size ? `font-size:${style.font.size}px;` : ''
  const color = style.color ? `color:${style.color};` : ''
  const background = style.background ? `background:${style.background};` : ''
  const strStyle = `${margin}${padding}${borderTop}${borderBottom}${borderLeft}${borderRight}${weight}${size}${background}${color}`
  return strStyle
}
