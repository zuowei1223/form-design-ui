// import { getContentStyle } from "@/components/SFormDesign/config/ContentStyle";
// // import MyGantt from "@/components/gantt/app/Gantt"
// import { nanoid } from "nanoid";
//
// export default {
//   components: {
//     // MyGantt
//   },
//   methods: {
//     ganttLayout(h, currentItem, index, drawingList) {
//       const { activeItem } = this.$listeners
//       const config = currentItem.__config__
//       const className = 'deep-table-full-wrap vc-table-pc el-col el-col-24 drawing-row-item ' + (this.activeId === config.formId ? 'active-from-item' : '');
//       const strStyle = getContentStyle(currentItem.contentStyleProp);
//       const componentId = `@design-item-${config.componentId}`;
//       const wrapComponentId = `@design-wrap-item-${config.componentId}`;
//       const entity = {
//         id: nanoid(),
//         project_id: nanoid(),
//         startDate: window.moment().subtract(10, "days").toDate(),
//         endDate: window.moment().add(50, "days").toDate()
//       }
//       return (
//         <div id={wrapComponentId}
//           style={strStyle}
//           class={className}
//           v-on:click={event => {
//             activeItem(currentItem, drawingList);
//             event.stopPropagation()
//           }}>
//           <MyGantt
//             id={componentId}
//             isDesign={true}
//             item={currentItem}
//             config={currentItem.__config__}
//             formConf={this.formConf}
//             entity={entity}
//             project-id={entity.project_id}
//             editable={currentItem.editable}
//             class='gantt-design'/>
//         </div>
//       );
//     }
//   }
// }
