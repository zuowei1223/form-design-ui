import Func from "./Func"
import VAT from "./vat/VAT"
import CalcVAT from "./vat/CalcVAT"
import CalcCost from "./util/CalcCost"
import Schedule from "./util/Schedule"
import CurrencyUtil from "@/fx/util/CurrencyUtil"

class FX {
  static VAT = VAT

  static $vat = CalcVAT.calc

  static $cost = CalcCost

  static schedule = new Schedule()

  static currency = CurrencyUtil

  static func = Func
}

export default FX
