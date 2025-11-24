"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      news: [],
      defaultAvatar: "/static/tihuan.png"
    };
  },
  onLoad() {
    common_vendor.index.showLoading({
      title: "加载中..."
    });
    common_vendor.index.request({
      url: "https://unidemo.dcloud.net.cn/api/news",
      method: "GET",
      data: {},
      success: (res) => {
        this.news = res.data;
        common_vendor.index.hideLoading();
      },
      fail: () => {
      },
      complete: () => {
      }
    });
  },
  methods: {
    onImgError(index) {
      this.news[index].author_avatar = this.defaultAvatar;
    },
    openinfo(e) {
      var newsid = e.currentTarget.dataset.newsid;
      common_vendor.index.navigateTo({
        url: "../info/info?newsid=" + newsid
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.news, (item, index, i0) => {
      return {
        a: item.author_avatar,
        b: common_vendor.o(($event) => $options.onImgError(index), index),
        c: common_vendor.t(item.title),
        d: common_vendor.t(item.created_at),
        e: index,
        f: common_vendor.o((...args) => $options.openinfo && $options.openinfo(...args), index),
        g: item.post_id
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
