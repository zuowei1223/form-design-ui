import Basics from './basic/index';
import Fields from './form/index';
import Mobiles from './mobile/index';

const GroupLayout = "layout";
const GroupBasic = "basic";
const GroupForm = "form";
const GroupAdvance = "advance";

export const Tags = [
  {
    group: GroupLayout,
    groupName: '布局',
    groupIcon: '/layout',
    items: [
      Mobiles.Banner,
      Mobiles.MobileMenuCommonLayout,
      Mobiles.MobileMenuLayout,
      Mobiles.MobileMenuAddons
    ]
  },
  {
    group: GroupBasic,
    groupName: '基础',
    groupIcon: '/basic',
    items: [
      Basics.Text,
      Basics.Image,
      // Basics.Icon,
      Basics.Link,
      Basics.LinkBlock,
      Basics.Button,
      // Basics.Video,
      Basics.Dialog,
      Basics.Drawer
    ]
  },
  {
    group: GroupForm,
    groupName: '表单',
    groupIcon: '/form',
    items: [
      Fields.Textfield,
      Fields.Textarea,
      Fields.Numberfield,
      Fields.Radio,
      Fields.Checkbox,
      Fields.Select,
      Fields.SelectMultiple,
      Fields.Cascader,
      Fields.DatePicker,
      Fields.DateRange,
      Fields.Rate,
      Fields.Upload,
      Fields.UploadImage,
      // Fields.TableField,
      Fields.Grid,
      Fields.Tree,
      Fields.RichText
      // Fields.Descriptions
    ]
  }
]

export function isTag(activeData, ...tagKeys) {
  const tagKey = activeData && activeData.__config__ && activeData.__config__.tagKey || '';
  return tagKeys.indexOf(tagKey) > -1;
}

export function getTagGroup(tagKey) {
  let groupName = null;
  Tags.forEach(group => {
    const tag = group.items.find(item => item.__config__.tagKey === tagKey);
    if (tag) {
      groupName = group.group;
      return false;
    }
    return true;
  });
  return groupName;
}

export function isLayoutTag(tagKey) {
  return getTagGroup(tagKey) === GroupLayout;
}

export function isBasicTag(tagKey) {
  return getTagGroup(tagKey) === GroupBasic;
}

export function isFormTag(tagKey) {
  return getTagGroup(tagKey) === GroupForm;
}

export function isAdvanceTag(tagKey) {
  return getTagGroup(tagKey) === GroupAdvance;
}

export default Tags
