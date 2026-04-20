import { getToken } from '@/utils/auth'
import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";

export default {
  methods: {
    bannerLayout(h, currentItem, index, drawingList) {
      const { activeItem } = this.$listeners
      const config = currentItem.__config__
      const className = 'drawing-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
      const strStyle = getContentStyle(currentItem.contentStyleProp);
      const componentId = `@design-item-${config.componentId}`;
      const wrapComponentId = `@design-wrap-item-${config.componentId}`;
      const imgStyle = "height: 150px; width: 100%;"
      const children = currentItem.items.map((item, index) => {
        const url = process.env.VUE_APP_BASE_API + `${item.url}?Authorization=Bearer ${getToken()}`
        return (
          <el-carousel-item key={index}>
            <img src={url} style={imgStyle}/>
          </el-carousel-item>
        )
      })
      return (
        <div class='s-mobile-banner-container'>
          <div id={wrapComponentId}
            class={className}
            style={strStyle}
            v-on:click={event => {
              activeItem(currentItem, drawingList);
              event.stopPropagation();
            }}>
            <el-carousel id={componentId} class='el-mobile-banner' height='150px'>
              {children}
            </el-carousel>
          </div>
        </div>
      )
    }
  }
}
