<template>
  <div class="vc-video">
    <div id="{componentId}" class="vc-video-wrap" title="true">
      <div class="lib-video">
        <video
          class="lib-video"
          autoplay="autoplay"
          loop=""
          poster=""
          preload="auto"
          webkit-playsinline="webkit-playsinline"
          playsinline="playsinline"
          src="{currentItem.src}"
          style="object-fit: contain;"
        />
        <div class="vjs-center-container">
          <button class="vjs-center-load vjs-button" role="button" type="button">
            <span class="vjs-control-text">Load</span>
          </button>
          <button class="vjs-center-start vjs-button" role="button" type="button">
            <span class="vjs-control-text">start</span>
          </button>
          <div class="error-content">
            <p class="error-message-wrap">有点小卡，请重试</p>
            <button class="vjs-center-retry vjs-button" role="button" type="button">
              <span class="vjs-control-text">retry</span>
            </button>
          </div>
        </div>
        <div class="vjs-control-bar ">
          <button class=" vjs-play-control vjs-control vjs-button" tabIndex="0" role="button" type="button">
            <span class="vjs-control-text">Play</span>
          </button>
          <div class="progress-wrap">
            <div class="vjs-progress-bar ">
              <span class="current-time"><em class="J_CurrentTime">00:00</em></span>
              <div class="progress-bar-wrap">
                <span class="progress-bar J_ProgressBar">
                  <span class="progress J_Progress">
                    <span class="control J_Update" />
                  </span>
                </span>
              </div>
              <span class="total-time"><em class="J_TotalTime">00:55</em></span>
            </div>
          </div>
          <div class="playback-rate-wrap vjs-hidden" />
          <div class="volume-wrap volume-show">
            <div class="vjs-volume-bar">
              <span class="vjs-icon-volume J_VolumeIcon" />
              <span class="volume-bar J_VolumeBar">
                <span class="volume J_Volume" style="width: 100%;">
                  <span class="control J_Update" />
                </span>
              </span>
            </div>
          </div>
          <button class="interact-item J_Interact_Item vjs-hidden" />
          <button class="vjs-pip-control vjs-control vjs-button vjs-hidden" />
          <button class=" vjs-fullscreen-control vjs-control vjs-button " tabIndex="0" role="button" type="button" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style lang="less">

  .lib-video video {
    // background: #000;
    width: 100%;
    height: 100%;
  }

  .lib-video {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;

    .vjs-control-bar {
      padding: 10px 0;
      width: 100%;
      position: absolute;
      z-index: 2;
      bottom: 0;
      left: 0;
      right: 0;
      background-image: url(//gw.alicdn.com/mt/TB1xK4uPVXXXXcRXXXXXXXXXXXX-750-80.png);
      background-size: cover;
      transition: all .3s ease;
      opacity: 1;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      text-align: justify;
    }

    .vjs-control-text {
      border: 0;
      clip: rect(0 0 0 0);
      height: 1px;
      margin: -1px;
      overflow: hidden;
      padding: 0;
      position: absolute;
      width: 1px;
    }
  }

  .lib-video, .lib-video .vjs-center-poster {
    z-index: 2;
  }

  .lib-video,
  .lib-video .vjs-fullscreen-control,
  .lib-video.vjs-player-fullscreen .vjs-fullscreen-control,
  .vjs-icon-fullscreen-enter,
  .vjs-icon-fullscreen-exit {
    font-family: VideoJS;
    font-weight: 400;
    font-style: normal;
  }

  .vjs-center-container,
  .vjs-center-start {
    width: 100px;
    height: 100px;
  }

  .vjs-center-container {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    top: 0;
    text-align: center;
    margin: auto;
    z-index: 2;
  }

  .vjs-center-container {
    .vjs-center-load {
      opacity: 0;
      display: none;
      border-radius: 100%;
      -webkit-animation-fill-mode: both;
      animation-fill-mode: both;
      border: 1px solid #fff;
      border-bottom-color: transparent;
      background: transparent !important;
      -webkit-animation: rotate .75s 0s linear infinite;
      animation: rotate .75s 0s linear infinite;
    }
  }

  .vjs-button {
    background-color: transparent;
    border: none;
    color: #fff;
    outline: none;
  }

  .vjs-center-retry,
  .vjs-center-start {
    background-size: contain;
    border: none;
    background-repeat: no-repeat;
  }

  .vjs-center-start {
    background-image: url(//gw.alicdn.com/mt/TB1exduPVXXXXcIXpXXXXXXXXXX-136-136.png);
  }

  .error-content {
    opacity: 0;
    display: none;
  }

  .lib-video .vjs-play-control, .vjs-icon-play {
    left: 0;
  }

  .lib-video .vjs-play-control, .vjs-icon-play {
    background-image: url(//gw.alicdn.com/mt/TB1..XoPVXXXXX2XpXXXXXXXXXX-60-60.png);
    background-size: cover;
    content: "";
  }

  .lib-video .vjs-control {
    outline: none;
    position: relative;
    text-align: center;
    margin: 0;
    padding: 0;
    flex: none;
  }

  .lib-video .vjs-control {
    height: 30px;
    width: 30px;
  }

  .vjs-hidden {
    display: none !important;
  }

  .playback-rate-wrap, .vjs-playback-rate {
    height: 30px;
    width: 45px;
  }

  .playback-rate-wrap {
    margin-right: 5px;
  }

  .volume-wrap {
    overflow: hidden;
    width: 25%;
    min-width: 80px;
    max-width: 150px;
  }

  .lib-video .interact-item {
    width: 88px;
    height: 30px;
    margin-right: 20px;
    margin-left: 10px;
  }

  .vjs-pip-control {
    background-image: url(https://gw.alicdn.com/tfs/TB1YB7vbipE_u4jSZKbXXbCUVXa-64-64.png);
    background-size: cover;
    content: "";
  }

  .progress-wrap {
    display: -webkit-box;
    width: 20%;
    flex: 1;
    overflow: hidden;
  }

  .volume-wrap {
    overflow: hidden;
    width: 25%;
    min-width: 80px;
    max-width: 150px;
  }

  .vjs-control-bar .volume-wrap.volume-show {
    display: block;
  }

  .vjs-progress-bar, .vjs-volume-bar {
    position: relative;
    width: 100%;
    display: flex;
    vertical-align: top;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .vjs-progress-bar .current-time, .vjs-progress-bar .total-time {
    color: #fff;
    text-align: center;
    display: inline-block;
    vertical-align: middle;
    font-weight: 400 !important;
  }

  .vjs-progress-bar .current-time, .vjs-progress-bar .total-time {
    line-height: 28px;
    height: 28px;
  }

  .vjs-progress-bar .current-time em, .vjs-progress-bar .total-time em {
    display: inline-block;
    font-weight: 400 !important;
    float: left;
    color: #fff;
    vertical-align: middle;
    font-style: normal;
    margin: 0 10px;
    font-size: 16px;
  }

  .vjs-icon-volume {
    width: 30px;
    height: 30px;
    margin-right: 10px;
    cursor: pointer;
  }

  .vjs-volume-bar .volume-bar {
    margin-right: 10px;
    width: 120px;
  }

  .vjs-progress-bar .progress-bar-wrap, .vjs-volume-bar .volume-bar {
    position: relative;
    width: 20%;
    flex: 1;
    background-color: hsla(0, 0%, 100%, .4);
  }

  .vjs-progress-bar .progress-bar {
    position: relative;
    display: block;
    width: 100%;
    background-color: hsla(0, 0%, 100%, .4);
  }

  .vjs-progress-bar .progress-bar, .vjs-volume-bar .volume-bar {
    height: 3px;
    border-radius: 3px;
  }

  .vjs-icon-volume:before {
    background-image: url(//gw.alicdn.com/tfs/TB1fdLdSFXXXXXAaXXXXXXXXXXX-80-80.png);
    background-repeat: no-repeat;
    background-position: 50%;
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    text-align: center;
    background-size: cover;

    width: 30px;
    height: 30px;
  }

  .vjs-progress-bar .progress-bar-wrap, .vjs-volume-bar .volume-bar {
    position: relative;
    -moz-box-flex: 1;
    -webkit-box-flex: 1;
    width: 20%;
    -webkit-flex: 1;
    -ms-flex: 1;
    flex: 1;
    background-color: hsla(0, 0%, 100%, .4);
  }

  .vjs-progress-bar .progress, .vjs-volume-bar .volume {
    width: 0;
    top: 0;
    left: 0;
    background: #ff5000;
    position: absolute;
  }

  .vjs-volume-bar .volume {
    margin-right: 10px;
  }

  .vjs-progress-bar .progress, .vjs-volume-bar .volume {
    border-radius: 3px;
    height: 3px;
    line-height: 3px;
  }

  .vjs-progress-bar .progress .control, .vjs-volume-bar .volume .control {
    position: absolute;
    background: 0 0;
    right: 0;
    top: 0;
  }

  .vjs-progress-bar .progress .control:after, .vjs-volume-bar .volume .control:after {
    position: absolute;
    content: "";
    border-radius: 100%;
    background: #fff;
  }

  .vjs-progress-bar .progress .control:after, .vjs-volume-bar .volume .control:after {
    top: -6px;
    left: -8px;
    width: 14px;
    height: 14px;
  }

  .lib-video .vjs-fullscreen-control, .vjs-icon-fullscreen-enter {
    background-image: url(//gw.alicdn.com/mt/TB1pIhEPVXXXXayXXXXXXXXXXXX-60-60.png);
    background-size: cover;
    content: "";
  }

</style>
