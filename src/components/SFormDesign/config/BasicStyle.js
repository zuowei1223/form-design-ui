import { deepClone } from "@/utils";

const style = {
  width: null,
  height: null,

  display: {
    display: null,
    direction: null,
    alignment: null,
    justify: null,
    alignItems: null,
    justifyContent: null
  },

  margin: {
    margin: 0,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0
  },

  padding: {
    padding: 0,
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: 0,
    paddingLeft: 0
  },

  font: {
    fontStyle: null,
    fontFamily: null,
    fontSize: 12,
    fontWeight: 400,
    lineHeight: null,
    align: null,
    decoration: null,
    color: '#333333',
    backgroundColor: '#ffffff',
    backgroundImage: null
  },

  border: {
    border: 0,
    borderTop: 0,
    borderLeft: 0,
    borderRight: 0,
    borderBottom: 0,
    borderRadius: 0,
    borderColor: null,
    borderStyle: null
  },

  boxShadow: {
    color: null,
    x: null,
    y: null,
    blur: null,
    spread: null
  },

  cursor: 'default',

  opacity: 0
}

export const AlertThemes = [
  'alert-default',
  'alert-primary',
  'alert-success',
  'alert-danger',
  'alert-warning',
  'alert-info',
  'alert-secondary'
]

export default deepClone(style)
