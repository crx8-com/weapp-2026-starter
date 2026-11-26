const { isIOSPlatform } = require('../../utils/platform');
const { createRewardAd } = require('../../utils/ad-manager');

const rewardAd = createRewardAd(''); // 上线前填入流量主激励视频 adUnitId

Page({
  data: {
    isIOS: false,
  },
  onLoad() {
    this.setData({ isIOS: isIOSPlatform() });
  },
  onTapRewardFeature() {
    rewardAd.show(() => {
      wx.showToast({ title: '已解锁高级功能', icon: 'success' });
    });
  },
  onCopyText() {
    // 隐私弹窗会自动由 privacy-popup 拦截并询问用户授权
    wx.setClipboardData({
      data: 'https://weapp8.com',
    });
  },
  onShareAppMessage() {
    return {
      title: '推荐一个好用的小程序合规工具箱',
      path: '/pages/index/index',
    };
  },
});
