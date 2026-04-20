import SelectUser from "./SelectUser";
import SelectOrgan from "./SelectOrgan";
import SelectCity from "./SelectCity";
import Location from "./Location";
import Signature from "./Signature";
import HtmlCode from "./HtmlCode";
import HtmlRich from "./HtmlRich";
import SearchField from "./SearchField";
import SearchBox from "./SearchBox";
import DisplayBox from "./DisplayBox";

export const SysComponents = {
  SelectUser,
  SelectOrgan,
  SelectCity,
  Location,
  Signature,
  HtmlCode,
  HtmlRich,
  SearchField,
  SearchBox,
  DisplayBox
};

export const SysComponentList = [
  SelectUser,
  SelectOrgan,
  SelectCity,
  Location,
  Signature,
  HtmlCode,
  HtmlRich,
  SearchField,
  SearchBox,
  DisplayBox
];

export default {
  ...SysComponents
}
