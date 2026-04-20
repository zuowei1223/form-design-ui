import Text from "./Text";
import Image, { getImagePropStyle } from "./Image";
import Icon from "./Icon";
import Link from "./Link";
import LinkBlock from "./LinkBlock";
import Button from "./Button";
import Video from "./Video";
import Dialog from "./Dialog";
import Drawer from "./Drawer";
import QrCode from "./QrCode";

export const Basics = {
  Text,
  Image,
  Icon,
  Link,
  LinkBlock,
  Button,
  Video,
  Dialog,
  Drawer,
  QrCode
}

export const Styles = {
  getImagePropStyle
}

export default {
  ...Basics
}
