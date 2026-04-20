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
import buildingBlue from '@/assets/map/building-blue.png';
import AMapLoader from "@amap/amap-jsapi-loader";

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

      buildingBlue,
      aMap: null,
      aMapKey: "35b3c086574d8ec3af755b2e688945c7",
      aMapSecurity: "7b17d042bd4d7e4519808382578bebb3",
      placeSearch: null,
      geocoder: null,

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
  unmounted() {
    this.aMap?.destroy();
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
      const address = this.searchValue
      that.placeSearch.search(address);
    },
    initMap() {
      const that = this;
      if (that.data && that.data.lng && that.data.lat) {
        that.currentLat = that.data.lat;
        that.currentLng = that.data.lng;
        that.currentAddress = that.data.address;
      } else {
        that.currentLat = 39.90923;
        that.currentLng = 116.397428;
      }
      window._AMapSecurityConfig = {
        securityJsCode: that.aMapSecurity
      };
      AMapLoader.load({
        key: that.aMapKey,
        version: "2.0",
        plugins: ["AMap.Scale"]
      }).then((AMap) => {
        that.AMap = AMap;
        that.aMap = new AMap.Map("mapBox", {
          viewMode: "2D",
          zoom: 15,
          center: [that.currentLng, that.currentLat]
        });

        AMap.plugin(['AMap.PlaceSearch', 'AMap.Geocoder'], function() {
          that.placeSearch = new AMap.PlaceSearch({
            map: that.aMap
          });
          that.geocoder = new AMap.Geocoder();
        });

        let marker = null;
        if (that.data && that.data.lng && that.data.lat) {
          marker = new AMap.Marker({
            icon: buildingBlue,
            position: [that.data.lng, that.data.lat],
            offset: new AMap.Pixel(-13, -30)
          });
          marker.setMap(that.aMap);
        }
        that.aMap.on('click', function(e) {
          if (marker) {
            marker.setMap(null);
            marker = null;
          }
          that.geocoder.getAddress([e.lnglat.getLng(), e.lnglat.getLat()], function(status, result) {
            if (status === 'complete' && result.regeocode) {
              that.currentAddress = result.regeocode.formattedAddress;
            } else {
              console.log('根据经纬度查询地址失败')
            }
          });
          marker = new AMap.Marker({
            icon: buildingBlue,
            position: [e.lnglat.getLng(), e.lnglat.getLat()],
            offset: new AMap.Pixel(-13, -30)
          });
          marker.setMap(that.aMap);

          that.currentLat = e.lnglat.getLat();
          that.currentLng = e.lnglat.getLng();
        });

        that.loading = false;
      }).catch((e) => {
        console.log(e);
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
