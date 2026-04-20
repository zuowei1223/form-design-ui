<template>
  <div
    class="vdr"
    :style="positionStyle"
    :class="`${(active || isActive) ? 'active' : 'inactive'} ${contentClass ? contentClass: ''}`"
    @mousedown="bodyDown($event)"
    @touchstart="bodyDown($event)"
    @touchend="up($event)"
  >
    <div ref="container" :style="sizeStyle" class="content-container">
      <slot />
    </div>
    <div
      v-for="(stick, index) in sticks"
      :key="index"
      class="vdr-stick"
      :class="['vdr-stick-' + stick, isResizable ? '' : 'not-resizable']"
      :style="vdrStick(stick)"
      @mousedown.stop.prevent="stickDown(stick, $event)"
      @touchstart.stop.prevent="stickDown(stick, $event)"
    />
  </div>
</template>

<script src="./vue-drag-resize.js"></script>

<style src="./vue-drag-resize.css"></style>
