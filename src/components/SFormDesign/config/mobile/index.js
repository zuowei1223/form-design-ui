import Banner from "./Banner";
import MobileMenuLayout from "./MenuLayout";
import MobileMenuCommonLayout from "./MenuCommLayout"
import MobileMenuAddons from "./MenuAddons"

export const Mobiles = {
  Banner,
  MobileMenuLayout,
  MobileMenuCommonLayout,
  MobileMenuAddons
}

export default {
  ...Mobiles
}

export const MobileTags = ['mobile-banner', 'mobile-menu', 'mobile-menu-item', 'mobile-menu-comm', 'mobile-menu-addons']

export function isMobileTag(tag) {
  return MobileTags.indexOf(tag) !== -1
}
