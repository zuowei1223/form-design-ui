// import MyGantt from "@/components/gantt/app/Gantt"
//
// export default {
//   methods: {
//     ganttLayout(h, currentItem, index, drawingList) {
//       const that = this
//       const config = currentItem.__config__
//       if (currentItem.editable) {
//         that.entity.__details__ = that.entity.__details__ || {}
//         that.entity.__details__[config.componentId] = currentItem.__associate_form__
//       }
//       let $el
//       if (that.entity) {
//         $el = <MyGantt
//           ref={config.componentId}
//           item={currentItem}
//           config={config}
//           form-conf={that.formConf}
//           entity={that.entity}
//           project-id={that.entity.project_id}
//           editable={currentItem.editable}
//         />
//       } else {
//         $el = <div>无效的配置</div>
//       }
//       if (that.entity.__details__ && currentItem.editable) {
//         that.$nextTick(() => {
//           that.entity.__details__[config.componentId].$ref = that.$refs[config.componentId]
//         })
//       }
//       return $el
//     }
//   }
// }
