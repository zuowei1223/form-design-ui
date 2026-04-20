/* eslint-disable */
import {isNumberStr} from "@/utils";
import {saveAs} from 'file-saver'
import XLSX from 'xlsx'

function generateArray(table, cellTag = 'td') {
  let out = []
  let rows = table.querySelectorAll('tr')
  let ranges = []
  for (let R = 0; R < rows.length; R++) {
    let outRow = []
    let row = rows[R]
    let columns = row.querySelectorAll(cellTag)
    for (let C = 0; C < columns.length; ++C) {
      let cell = jQuery(columns[C])
      let cellValue = ''
      if (cellTag === 'th') {
        cellValue = jQuery('span.name', cell).text()
      } else {
        cellValue = cell.text()
        const renderCell = jQuery('span[data-type]', cell)
        const dataType = renderCell && renderCell.attr('data-type') || ''
        const dataExport = renderCell && renderCell.attr('data-export') !== 'false'
        if (dataExport) {
          switch (dataType) {
            case "INTEGER":
            case "DECIMAL":
            case "NUMBER":
            case "PRICE":
            case "CURRENCY":
            case "CURRENCYW":
            case "PERCENTAGE":
              cellValue = cellValue ? parseFloat(cellValue.replaceAll(',', '')) : 0
              break
            // case "DATETIME":
            // case "DATE":
            default:
              break
          }
        } else {
          cellValue = ''
        }
      }
      cellValue = isNumberStr(cellValue) ? parseFloat(cellValue) : cellValue
      let colspan = cell.attr('colspan');
      let rowspan = cell.attr('rowspan');
      rowspan = rowspan && parseInt(rowspan) || 1;
      colspan = colspan && parseInt(colspan) || 1;

      //Skip ranges
      ranges.forEach(range => {
        if (R >= range.s.r && R <= range.e.r && outRow.length >= range.s.c && outRow.length <= range.e.c) {
          for (let i = 0; i <= range.e.c - range.s.c; ++i) outRow.push(null);
        }
      })

      //Handle Row Span
      if (rowspan || colspan) {
        ranges.push({
          s: {
            r: R,
            c: outRow.length
          },
          e: {
            r: R + rowspan - 1,
            c: outRow.length + colspan - 1
          }
        })
      }

      //Handle Value
      outRow.push(cellValue ? cellValue : null);

      //Handle Colspan
      if (colspan) {
        for (let k = 0; k < colspan - 1; ++k) outRow.push(null)
      }
    }
    out.push(outRow)
  }
  return [out, ranges]
}

function datenum(v, date1904) {
  if (v) {
    if (date1904) {
      v += 1462
    }
    let epoch = window.moment(v).add(8, "hours").toDate()
    return (epoch - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1000);
  }
  return v
}

const borderAll = {
  top: {
    style: "thin"
  },
  bottom: {
    style: "thin"
  },
  left: {
    style: "thin"
  },
  right: {
    style: "thin"
  }
}

const headerStyle = {
  border: borderAll,
  font: {bold: true},
  alignment: {horizontal: 'center', vertical: "center"}
}

const dataCellStyle = {
  border: borderAll,
  alignment: {vertical: "center"}
}

function sheet_from_array_of_arrays({data, typeList = [], headerRows = 1}) {
  let ws = {};
  let range = {
    s: {
      c: 10000000,
      r: 10000000
    },
    e: {
      c: 0,
      r: 0
    }
  };
  for (let R = 0; R !== data.length; ++R) {
    for (let C = 0; C !== data[R].length; ++C) {
      if (range.s.r > R) range.s.r = R;
      if (range.s.c > C) range.s.c = C;
      if (range.e.r < R) range.e.r = R;
      if (range.e.c < C) range.e.c = C;
      let cell = {
        v: data[R][C]
      }
      if (cell.v == null) {
        continue;
      }
      cell.v = data[R][C]
      if (R < headerRows) {
        // 表头
        cell.s = headerStyle
        cell.t = 's'
      } else {
        cell.s = dataCellStyle
        cell.t = 's'
        if (typeList.length === data[R].length) {
          const type = typeList[C]
          switch (type) {
            case "DECIMAL":
            case "NUMBER":
            case "PRICE":
            case "CURRENCY":
            case "CURRENCYW":
              cell.t = 'n'
              // cell.z = XLSX.SSF._table[2]
              cell.z = '0.00'
              break
            case "INTEGER":
              cell.t = 'n'
              cell.z = '0'
              break
            case "PERCENTAGE":
              cell.t = 'n'
              cell.z = '0.00%'
              break
            case "DATETIME":
              cell.t = 's';
              // cell.z = XLSX.SSF._table[14];
              // cell.z = 'yyyy/m/d'
              // cell.v = cell.v;
              break
            default:
              break
          }
        } else {
          if (typeof cell.v === 'number') {
            cell.t = 'n'
            // cell.z = XLSX.SSF._table[2]
            cell.z = '0.00'
          } else if (typeof cell.v === 'boolean') {
            cell.t = 'b'
          } else if (cell.v instanceof Date) {
            cell.t = 'n';
            // cell.z = XLSX.SSF._table[14];
            cell.z = 'yyyy/m/d'
            cell.v = datenum(cell.v);
          } else {
            cell.t = 's'
          }
        }
      }
      let cell_ref = XLSX.utils.encode_cell({r: R, c: C});
      ws[cell_ref] = cell
    }
  }
  if (range.s.c < 10000000) ws['!ref'] = XLSX.utils.encode_range(range);
  return ws;
}

function Workbook() {
  if (!(this instanceof Workbook)) return new Workbook();
  this.SheetNames = [];
  this.Sheets = {};
}

function s2ab(s) {
  let buf = new ArrayBuffer(s.length);
  let view = new Uint8Array(buf);
  for (let i = 0; i !== s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
  return buf;
}

export function export_table_to_excel(ws_name, tBody, tHeader) {
  if (!tBody) {
    return
  }
  let data
  let ranges
  let bodyRows = generateArray(tBody, 'td')
  if (tHeader) {
    let headRows = generateArray(tHeader, 'th')
    data = headRows[0].concat(bodyRows[0])
    ranges = headRows[1].concat(bodyRows[1])
  } else {
    data = bodyRows[0]
    //ranges = bodyRows[1]
  }

  let wb = new Workbook(),
    ws = sheet_from_array_of_arrays({data});

  /* add ranges to worksheet */
  // ws['!cols'] = ['apple', 'banan'];
  ws['!merges'] = ranges;

  /* add worksheet to workbook */
  wb.SheetNames.push(ws_name);
  wb.Sheets[ws_name] = ws;

  let wbout = XLSX.write(wb, {
    bookType: 'xlsx',
    bookSST: false,
    type: 'binary'
  });

  saveAs(new Blob([s2ab(wbout)], {
    type: "application/octet-stream"
  }), `${ws_name}-${moment().format('YYYY-MM-DD')}.xlsx`)
}

export function export_json_to_excel({
                                       multiHeader = [],
                                       header,
                                       data,
                                       filename,
                                       merges = [],
                                       typeList = [],
                                       headerRows = 1,
                                       autoWidth = true,
                                       bookType = 'xlsx'
                                     } = {}) {
  filename = filename || 'excel-list'
  data = [...data]
  data.unshift(header);

  for (let i = multiHeader.length - 1; i > -1; i--) {
    if (multiHeader[i].length > 0) {
      data.unshift(multiHeader[i]);
    }
  }
  let ws_name = "Sheet1";
  let wb = new Workbook();
  let ws = sheet_from_array_of_arrays({data, headerRows, typeList});

  if (merges.length > 0) {
    if (!ws['!merges']) ws['!merges'] = [];
    merges.forEach(item => {
      ws['!merges'].push(XLSX.utils.decode_range(item))
    })
  }

  if (autoWidth) {
    /*设置worksheet每列的最大宽度*/
    const colWidth = data.map(row => row.map(val => {
      /*先判断是否为null/undefined*/
      if (val == null) {
        return {
          'wch': 10
        };
      }
      /*再判断是否为中文*/
      else if (val.toString().charCodeAt(0) > 255) {
        return {
          'wch': val.toString().length * 2
        };
      } else {
        return {
          'wch': val.toString().length
        };
      }
    }))
    /*以第一行为初始值*/
    let result = colWidth[0];
    for (let k = 1; k < colWidth.length; k++) {
      for (let j = 0; j < colWidth[k].length; j++) {
        if (result[j]['wch'] < colWidth[k][j]['wch']) {
          result[j]['wch'] = colWidth[k][j]['wch'];
        }
      }
    }
    ws['!cols'] = result;
  }

  /* add worksheet to workbook */
  wb.SheetNames.push(ws_name);
  wb.Sheets[ws_name] = ws;

  let wbout = XLSX.write(wb, {
    bookType: bookType,
    bookSST: false,
    type: 'binary'
  });
  saveAs(new Blob([s2ab(wbout)], {
    type: "application/octet-stream"
  }), `${filename}-${moment().format('YYYY-MM-DD')}.${bookType}`);
}
