import FormComponents from "./form";

const components = [...FormComponents]

function install(Vue) {
  components.forEach(component => {
    component.install = function(Vue) {
      Vue.component(component.name, component);
    }
    component.install(Vue);
  });
}

export default {
  install
}
