<template>
  <el-dialog
    v-bind="$attrs"
    append-to-body
    destroy-on-close
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    top="0"
    width="680px"
    custom-class="fx-dialog"
    v-on="$listeners"
    @close="onClose"
  >
    <div slot="title" class="el-dialog__title">选择地址</div>
    <div class="fx-body-wrap">
      <div class="fx-body-inner" style="padding: 5px 10px;">
        <el-row style="margin-bottom: 20px;">
          <el-col :span="24">
            <el-input
              id="search-input"
              v-model="searchValue"
              class="input-with"
              placeholder="请输入详细地址"
              clearable
              @clear="handleClearInput"
              @keyup.native.enter="handleSearch"
            >
              <el-button
                slot="append"
                size="small"
                type="primary"
                icon="el-icon-search"
                @click="handleSearch"
              >搜索
              </el-button>
            </el-input>
          </el-col>
        </el-row>
        <el-row>
          <div id="mapBox" />
        </el-row>
        <el-row style="margin-top: 20px;">
          维度： {{ currentLng }} ，精度： {{ currentLat }}
        </el-row>
        <el-row style="margin-top: 10px;">
          地址： {{ currentAddress }}
        </el-row>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button type="primary" :loading="loading" :disabled="loading" @click="onSave(false)">确定</el-button>
      <el-button type="default" :disabled="loading" @click="onClose()">取消</el-button>
    </div>
  </el-dialog>
</template>

<script>
let BMapGL = {}

import buildingIcon from '@/assets/map/building-blue.png';

export default {
  name: 'EMBMapLocationChoose',
  props: {
    data: {
      type: Object,
      required: false,
      default: null
    },
    onConfirm: {
      type: Function,
      required: true
    }
  },
  data() {
    return {
      loading: true,

      buildingIcon,
      bMapUrl: 'https://api.map.baidu.com/api?v=3.0&ak=7trGXGgVvS03FV4XTv22ZMew',
      map: null,

      currentLng: null,
      currentLat: null,
      currentAddress: null,
      currentMarker: null,

      searchValue: null
    }
  },
  mounted() {
    this.onLoad()
  },
  methods: {
    onLoad() {
      const that = this
      that.initMap();
    },
    handleClearInput() {

    },
    handleSearch() {
      const that = this;
      const local = new BMapGL.LocalSearch(that.map, {
        renderOptions: { map: that.map }
      })
      const address = this.searchValue
      local.search(address)
    },
    initMap() {
      const that = this;
      BMapGL = window.BMapGL
      that.loadBMapScript(true).then(res => {
        that.map = new BMapGL.Map('mapBox');
        const myGeo = new BMapGL.Geocoder();
        myGeo.getPoint('上海市', function(point) {
          if (that.data && that.data.lng && that.data.lat) {
            that.currentLat = that.data.lat;
            that.currentLng = that.data.lng;
            that.currentAddress = that.data.address;
            that.map.centerAndZoom(new BMapGL.Point(that.data.lng, that.data.lat), 15);
          } else if (point) {
            that.map.centerAndZoom(new BMapGL.Point(point.lng, point.lat), 15);
          } else {
            that.map.cbntenterAndZoom(new BMapGL.Point(120.631, 39.915), 15);
          }
          that.map.enableScrollWheelZoom(true);
          that.map.setDisplayOptions({
            skyColors: ['rgba(186, 0, 255, 0)', 'rgba(186, 0, 255, 0.2)']
          });
          that.map.addEventListener('click', (e) => {
            myGeo.getLocation(new BMapGL.Point(e.latlng.lng, e.latlng.lat), function(result) {
              if (result) {
                that.currentAddress = result.address
              }
            });
            that.currentLat = e.latlng.lat;
            that.currentLng = e.latlng.lng;
            that.map.removeOverlay(that.currentMarker);
            const currentPoint = new BMapGL.Point(e.latlng.lng, e.latlng.lat);
            const currentIcon = new BMapGL.Icon(that.buildingIcon, new BMapGL.Size(26, 53));
            that.currentMarker = new BMapGL.Marker(currentPoint, {
              icon: currentIcon
            });
            that.map.addOverlay(that.currentMarker);
          })
          that.loading = false
        });
      });
    },
    loadBMapScript(isGL) {
      const that = this;
      return new Promise(function(resolve, reject) {
        const data = isGL ? that.bMapUrl.replace('v=3.0', 'type=webgl&v=1.0') : that.bMapUrl;
        that.loadScript(data).then(function() {
          setTimeout(jumpUrl, 1000);
          function jumpUrl() {
            resolve(this)
          }
        })
      });
    },
    loadScript(src) {
      return new Promise(function(resolve, reject) {
        jQuery.ajax({
          url: src,
          type: 'GET',
          dataType: 'jsonp',
          complete: function(data) {
            if (data && data.readyState === 4) {
              resolve(this)
            }
          }
        });
      });
    },
    onSave() {
      const that = this;
      const data = {
        lat: that.currentLat,
        lng: that.currentLng,
        address: that.currentAddress
      }
      if (typeof that.onConfirm === 'function') {
        that.onConfirm(data, that)
      }
    },
    onClose() {
      this.$emit('update:visible', false)
    }
  }
}
</script>
<style lang="scss" scoped>
#mapBox {
  height: 300px;
}

.dialog-instruction {
  margin-top: 20px;
}

.dialog-link {
  color: #007bff;
  text-decoration: none;
}
</style>
