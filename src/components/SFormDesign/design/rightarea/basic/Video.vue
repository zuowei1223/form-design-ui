<template>
  <div v-if="!!activeData" class="lc-settings-tabs">
    <extra-panel :form-conf="formConf" :drawing-list="drawingList" :active-data="activeData" />
    <el-tabs v-model="activeTab" aria-setsize="mini" style="height:100%;">
      <el-tab-pane label="属性" name="prop">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <div class="lc-settings-pane">
            <div class="lc-settings-content">
              <div id="@design-Video-url" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title has-tip">视频地址<meta data-role="tip" data-tip-id="tips$ktjohdw2"></span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：url</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control"><input
                      class="ve-input"
                      placeholder="支持 mp4、flv、m3u8 格式"
                      type="text"
                      value="https://cloud.video.taobao.com/play/u/1804320196/p/1/e/6/t/1/287344840104.mp4"
                    ></div>
                    <div class="lc-setter-actions"><span class="lc-title has-tip only-icon"><b class="lc-title-icon"><svg
                      fill="currentColor"
                      preserveAspectRatio="xMidYMid meet"
                      width="24"
                      height="24"
                      viewBox="0 0 1024 1024"
                    ><path
                      d="M596.32 263.392c18.048 6.56 27.328 26.496 20.8 44.512l-151.04 414.912a34.72 34.72 0 1 1-65.28-23.744l151.04-414.912a34.72 34.72 0 0 1 44.48-20.768zM220.64 192H273.6v55.488H233.024c-26.112 0-38.464 14.4-38.464 44.544v134.304c0 42.496-19.936 71.264-59.104 85.664 39.168 16.448 59.104 44.544 59.104 85.664v134.976c0 28.8 12.352 43.84 38.464 43.84H273.6V832H220.672c-30.24 0-53.6-10.272-70.08-29.44-15.136-17.856-22.72-42.496-22.72-72.64v-128.832c0-19.872-4.096-34.24-12.352-43.2-9.6-10.944-26.784-16.416-51.52-17.792v-56.192c24.736-1.376 41.92-7.52 51.52-17.824 8.256-9.6 12.384-24 12.384-43.168V294.784c0-30.848 7.552-55.488 22.688-73.312C167.04 201.6 190.4 192 220.672 192z m529.792 0h52.896c30.24 0 53.6 9.6 70.08 29.44 15.136 17.856 22.72 42.496 22.72 73.344v128.128c0 19.2 4.096 34.24 13.024 43.84 8.96 9.6 26.112 15.776 50.848 17.152v56.192c-24.736 1.376-41.92 6.848-51.52 17.824-8.256 8.896-12.384 23.296-12.384 43.168v128.8c0 30.176-7.552 54.816-22.688 72.64-16.48 19.2-39.84 29.472-70.08 29.472h-52.896v-55.488h40.544c25.408 0 38.464-15.104 38.464-43.84v-135.04c0-41.088 19.232-69.184 59.104-85.632-39.872-14.4-59.104-43.168-59.104-85.664V292.032c0-30.144-13.056-44.544-38.464-44.544H750.4V192z"
                    /></svg></b><meta
                      data-role="tip"
                      data-tip-id="tips$ktjohdw3"
                    ></span></div>
                  </div>
                </div>
              </div>
              <div id="@design-Video-title" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">原生标题</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：title</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-text-control"><input class="ve-input" placeholder="请输入" type="text" value=""></div>
                    <div class="lc-setter-actions"><span class="lc-title has-tip only-icon"><b class="lc-title-icon"><svg
                      fill="currentColor"
                      preserveAspectRatio="xMidYMid meet"
                      width="24"
                      height="24"
                      viewBox="0 0 1024 1024"
                    ><path
                      d="M596.32 263.392c18.048 6.56 27.328 26.496 20.8 44.512l-151.04 414.912a34.72 34.72 0 1 1-65.28-23.744l151.04-414.912a34.72 34.72 0 0 1 44.48-20.768zM220.64 192H273.6v55.488H233.024c-26.112 0-38.464 14.4-38.464 44.544v134.304c0 42.496-19.936 71.264-59.104 85.664 39.168 16.448 59.104 44.544 59.104 85.664v134.976c0 28.8 12.352 43.84 38.464 43.84H273.6V832H220.672c-30.24 0-53.6-10.272-70.08-29.44-15.136-17.856-22.72-42.496-22.72-72.64v-128.832c0-19.872-4.096-34.24-12.352-43.2-9.6-10.944-26.784-16.416-51.52-17.792v-56.192c24.736-1.376 41.92-7.52 51.52-17.824 8.256-9.6 12.384-24 12.384-43.168V294.784c0-30.848 7.552-55.488 22.688-73.312C167.04 201.6 190.4 192 220.672 192z m529.792 0h52.896c30.24 0 53.6 9.6 70.08 29.44 15.136 17.856 22.72 42.496 22.72 73.344v128.128c0 19.2 4.096 34.24 13.024 43.84 8.96 9.6 26.112 15.776 50.848 17.152v56.192c-24.736 1.376-41.92 6.848-51.52 17.824-8.256 8.896-12.384 23.296-12.384 43.168v128.8c0 30.176-7.552 54.816-22.688 72.64-16.48 19.2-39.84 29.472-70.08 29.472h-52.896v-55.488h40.544c25.408 0 38.464-15.104 38.464-43.84v-135.04c0-41.088 19.232-69.184 59.104-85.632-39.872-14.4-59.104-43.168-59.104-85.664V292.032c0-30.144-13.056-44.544-38.464-44.544H750.4V192z"
                    /></svg></b><meta
                      data-role="tip"
                      data-tip-id="tips$ktjohdw4"
                    ></span></div>
                  </div>
                </div>
              </div>
              <div id="@design-Video-poster" class="lc-field lc-inline-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">上传封面</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：poster</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lc-field-body">
                  <div class="lc-setter-mixed">
                    <div class="ve-image-control vs-image"><input class="ve-input" type="text" placeholder="默认第一帧为封面" value=""><img src="" alt="" style="display: none;">
                      <div class="ve-icon-button ve-icon-button-default ve-image-trigger">
                        <svg
                          fill="currentColor"
                          preserveAspectRatio="xMidYMid meet"
                          width="16"
                          height="16"
                          viewBox="0 0 1024 1024"
                          class="ve-svgicon"
                          style="vertical-align: middle;"
                        >
                          <path
                            d="M793.6 358.4C768 227.2 652.8 128 512 128s-256 99.2-281.6 230.4C134.4 384 64 473.6 64 576c0 124.8 99.2 224 224 224h32v-64h-32c-89.6 0-160-70.4-160-160s70.4-160 160-160c0-124.8 99.2-224 224-224s224 99.2 224 224c89.6 0 160 70.4 160 160s-70.4 160-160 160h-32v64h32c124.8 0 224-99.2 224-224 0-102.4-70.4-192-166.4-217.6z"
                          />
                          <path
                            d="M540.8 489.6c-12.8-9.6-25.6-12.8-38.4-6.4-3.2 0-6.4 3.2-9.6 6.4l-96 92.8c-12.8 12.8-12.8 32 0 44.8 12.8 12.8 35.2 12.8 48 0l38.4-35.2v272c0 19.2 16 32 32 32 19.2 0 32-16 32-32V592l38.4 35.2c12.8 12.8 35.2 12.8 48 0 12.8-12.8 12.8-32 0-44.8l-92.8-92.8z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div class="lc-setter-actions"><span class="lc-title has-tip only-icon"><b class="lc-title-icon"><svg
                      fill="currentColor"
                      preserveAspectRatio="xMidYMid meet"
                      width="24"
                      height="24"
                      viewBox="0 0 1024 1024"
                    ><path
                      d="M596.32 263.392c18.048 6.56 27.328 26.496 20.8 44.512l-151.04 414.912a34.72 34.72 0 1 1-65.28-23.744l151.04-414.912a34.72 34.72 0 0 1 44.48-20.768zM220.64 192H273.6v55.488H233.024c-26.112 0-38.464 14.4-38.464 44.544v134.304c0 42.496-19.936 71.264-59.104 85.664 39.168 16.448 59.104 44.544 59.104 85.664v134.976c0 28.8 12.352 43.84 38.464 43.84H273.6V832H220.672c-30.24 0-53.6-10.272-70.08-29.44-15.136-17.856-22.72-42.496-22.72-72.64v-128.832c0-19.872-4.096-34.24-12.352-43.2-9.6-10.944-26.784-16.416-51.52-17.792v-56.192c24.736-1.376 41.92-7.52 51.52-17.824 8.256-9.6 12.384-24 12.384-43.168V294.784c0-30.848 7.552-55.488 22.688-73.312C167.04 201.6 190.4 192 220.672 192z m529.792 0h52.896c30.24 0 53.6 9.6 70.08 29.44 15.136 17.856 22.72 42.496 22.72 73.344v128.128c0 19.2 4.096 34.24 13.024 43.84 8.96 9.6 26.112 15.776 50.848 17.152v56.192c-24.736 1.376-41.92 6.848-51.52 17.824-8.256 8.896-12.384 23.296-12.384 43.168v128.8c0 30.176-7.552 54.816-22.688 72.64-16.48 19.2-39.84 29.472-70.08 29.472h-52.896v-55.488h40.544c25.408 0 38.464-15.104 38.464-43.84v-135.04c0-41.088 19.232-69.184 59.104-85.632-39.872-14.4-59.104-43.168-59.104-85.664V292.032c0-30.144-13.056-44.544-38.464-44.544H750.4V192z"
                    /></svg></b><meta
                      data-role="tip"
                      data-tip-id="tips$ktjohdw5"
                    ></span></div>
                  </div>
                </div>
              </div>
              <div id="@design-Video-undefined" class="lc-field lc-accordion-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">播放器设置</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：</div>
                      </div>
                    </div>
                  </div>
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" /></div>
                <div class="lc-field-body">
                  <div id="@design-Video-controlsList" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">定制原生控制条</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：controlsList</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="lc-setter-mixed">
                        <div class="ve-text-control"><input class="ve-input" placeholder="请输入" type="text" value=""></div>
                        <div class="lc-setter-actions"><span class="lc-title has-tip only-icon"><b class="lc-title-icon"><svg
                          fill="currentColor"
                          preserveAspectRatio="xMidYMid meet"
                          width="24"
                          height="24"
                          viewBox="0 0 1024 1024"
                        ><path
                          d="M596.32 263.392c18.048 6.56 27.328 26.496 20.8 44.512l-151.04 414.912a34.72 34.72 0 1 1-65.28-23.744l151.04-414.912a34.72 34.72 0 0 1 44.48-20.768zM220.64 192H273.6v55.488H233.024c-26.112 0-38.464 14.4-38.464 44.544v134.304c0 42.496-19.936 71.264-59.104 85.664 39.168 16.448 59.104 44.544 59.104 85.664v134.976c0 28.8 12.352 43.84 38.464 43.84H273.6V832H220.672c-30.24 0-53.6-10.272-70.08-29.44-15.136-17.856-22.72-42.496-22.72-72.64v-128.832c0-19.872-4.096-34.24-12.352-43.2-9.6-10.944-26.784-16.416-51.52-17.792v-56.192c24.736-1.376 41.92-7.52 51.52-17.824 8.256-9.6 12.384-24 12.384-43.168V294.784c0-30.848 7.552-55.488 22.688-73.312C167.04 201.6 190.4 192 220.672 192z m529.792 0h52.896c30.24 0 53.6 9.6 70.08 29.44 15.136 17.856 22.72 42.496 22.72 73.344v128.128c0 19.2 4.096 34.24 13.024 43.84 8.96 9.6 26.112 15.776 50.848 17.152v56.192c-24.736 1.376-41.92 6.848-51.52 17.824-8.256 8.896-12.384 23.296-12.384 43.168v128.8c0 30.176-7.552 54.816-22.688 72.64-16.48 19.2-39.84 29.472-70.08 29.472h-52.896v-55.488h40.544c25.408 0 38.464-15.104 38.464-43.84v-135.04c0-41.088 19.232-69.184 59.104-85.632-39.872-14.4-59.104-43.168-59.104-85.664V292.032c0-30.144-13.056-44.544-38.464-44.544H750.4V192z"
                        /></svg></b><meta
                          data-role="tip"
                          data-tip-id="tips$ktjohdw6"
                        ></span></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-sizeFit" class="lc-field lc-block-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">画面适配模式<meta data-role="tip" data-tip-id="tips$ktjohdw7"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：sizeFit</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="lc-setter-mixed">
                        <div class="ve-choice-control ve-compact"><span class="ve-option ve-active" data-tip="保持原有尺寸比例。长度和高度中短的那条边与播放器大小一致，长的那条等比缩放，可能会有留白" data-dir="top">默认</span><span
                          class="ve-option"
                          data-tip="内容拉伸填满整播放器，可能会变形"
                          data-dir="top"
                        >拉伸</span><span
                          class="ve-option"
                          data-tip="保持原有尺寸比例。宽度和高度中长的那条边跟容器大小一致，短的那条等比缩放。可能会有部分区域不可见"
                          data-dir="top"
                        >覆盖</span><span
                          class="ve-option"
                          data-tip="当内容大小设置了 none 或 contain，将导致具体对象变得更小"
                          data-dir="top"
                        >缩减</span><span
                          class="ve-option"
                          data-tip="移除元素内容，不调整大小以适应性内部元素的容器"
                          data-dir="top"
                        >不适配</span>
                        </div>
                        <div class="lc-setter-actions"><span class="lc-title has-tip only-icon"><b class="lc-title-icon"><svg
                          fill="currentColor"
                          preserveAspectRatio="xMidYMid meet"
                          width="24"
                          height="24"
                          viewBox="0 0 1024 1024"
                        ><path
                          d="M596.32 263.392c18.048 6.56 27.328 26.496 20.8 44.512l-151.04 414.912a34.72 34.72 0 1 1-65.28-23.744l151.04-414.912a34.72 34.72 0 0 1 44.48-20.768zM220.64 192H273.6v55.488H233.024c-26.112 0-38.464 14.4-38.464 44.544v134.304c0 42.496-19.936 71.264-59.104 85.664 39.168 16.448 59.104 44.544 59.104 85.664v134.976c0 28.8 12.352 43.84 38.464 43.84H273.6V832H220.672c-30.24 0-53.6-10.272-70.08-29.44-15.136-17.856-22.72-42.496-22.72-72.64v-128.832c0-19.872-4.096-34.24-12.352-43.2-9.6-10.944-26.784-16.416-51.52-17.792v-56.192c24.736-1.376 41.92-7.52 51.52-17.824 8.256-9.6 12.384-24 12.384-43.168V294.784c0-30.848 7.552-55.488 22.688-73.312C167.04 201.6 190.4 192 220.672 192z m529.792 0h52.896c30.24 0 53.6 9.6 70.08 29.44 15.136 17.856 22.72 42.496 22.72 73.344v128.128c0 19.2 4.096 34.24 13.024 43.84 8.96 9.6 26.112 15.776 50.848 17.152v56.192c-24.736 1.376-41.92 6.848-51.52 17.824-8.256 8.896-12.384 23.296-12.384 43.168v128.8c0 30.176-7.552 54.816-22.688 72.64-16.48 19.2-39.84 29.472-70.08 29.472h-52.896v-55.488h40.544c25.408 0 38.464-15.104 38.464-43.84v-135.04c0-41.088 19.232-69.184 59.104-85.632-39.872-14.4-59.104-43.168-59.104-85.664V292.032c0-30.144-13.056-44.544-38.464-44.544H750.4V192z"
                        /></svg></b><meta
                          data-role="tip"
                          data-tip-id="tips$ktjohdw8"
                        ></span></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-controls" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">控制条<meta data-role="tip" data-tip-id="tips$ktjohdw9"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：controls</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control ve-on">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-playbackRateControls" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">倍数播放<meta data-role="tip" data-tip-id="tips$ktjohdwa"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：playbackRateControls</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-muted" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">是否静音</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：muted</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-volumeControls" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">声音控件</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：volumeControls</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control ve-on">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-volume" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">音量大小</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：volume</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-number-control"><input type="text" class="ve-input" placeholder="请输入" value="1">
                        <div class="ve-ticks"><i class="ve-tick ve-tick-up" /><i class="ve-tick ve-tick-down" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-autoplay" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">自动播放<meta data-role="tip" data-tip-id="tips$ktjohdwb"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：autoplay</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-loop" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">循环播放<meta data-role="tip" data-tip-id="tips$ktjohdwc"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：loop</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                  <div id="@design-Video-pipControls" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">画中画<meta data-role="tip" data-tip-id="tips$ktjohdwd"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：pipControls</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-bool-control">
                        <div class="ve-slider"><i class="ve-block" /></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="@design-Video-undefined" class="lc-field lc-accordion-field">
                <div class="lc-field-head">
                  <div class="lc-field-title"><span class="lc-title">高级</span>
                    <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                      <div>
                        <div>属性：</div>
                      </div>
                    </div>
                  </div>
                  <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" /></div>
                <div class="lc-field-body">
                  <div id="@design-Video-fieldId" class="lc-field lc-inline-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title">唯一标识</span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：fieldId</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="lc-field-body">
                      <div class="ve-text-control"><input class="ve-input" placeholder="请输入唯一标识" type="text" value="video_ktjohar1"></div>
                    </div>
                  </div>
                  <div id="@design-Video-events" class="lc-field lc-accordion-field">
                    <div class="lc-field-head">
                      <div class="lc-field-title"><span class="lc-title has-tip">动作设置<meta data-role="tip" data-tip-id="tips$ktjohdwe"></span>
                        <div data-role="tip" data-position="top" data-theme="black" style="display: none;">
                          <div>
                            <div>属性：events</div>
                          </div>
                        </div>
                      </div>
                      <i class="next-icon next-icon-arrow-up next-xs lc-field-icon" /></div>
                    <div class="lc-field-body">
                      <div class="ve-event-setter">
                        <div class="ve-event-add-action">
                          <button type="button" class="vs-code-button">新建动作</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane v-if="activeData.contentStyleProp" label="样式" name="style">
        <el-scrollbar style="height: 100%; padding-bottom: 20px;">
          <s-page-style :style-prop="activeData.contentStyleProp" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import { ImageRoundList, ImageFitList } from "@/components/SFormDesign/config/basic/Image";
import { toggleClass } from "@/utils";

export default {
  name: 'SVideoProp',
  components: {
  },
  props: {
    formConf: {
      required: true,
      type: Object
    },
    drawingList: {
      required: true,
      type: Array
    },
    activeData: {
      required: true,
      type: Object
    }
  },
  data() {
    return {
      activeTab: 'prop',
      imageFilList: ImageFitList,
      imageRoundList: ImageRoundList
    }
  },
  mounted() {
    // console.log(this.activeData);
  },
  methods: {
    behaviorChange(val) {
      this.activeData.disabled = val === 'DISABLED';
      this.activeData.readonly = val === 'READONLY';
      this.activeData.hidden = val === 'HIDDEN';
    },
    clickActionEnabled(field) {
      const rawValue = !this.activeData.__config__[field];
      this.$set(this.activeData.__config__, field, rawValue);
      console.log(this.activeData.__config__)
    },
    toggleClass($event, className) {
      toggleClass($event.currentTarget.parentElement, className);
    }
  }
}
</script>
