/**
 * 平台与合规检测工具
 * 用于隔离 iOS 虚拟支付入口，避免提审因苹果内购限制被拒。
 */
function isIOSPlatform() {
  try {
    const info = wx.getDeviceInfo ? wx.getDeviceInfo() : wx.getSystemInfoSync();
    return info.platform === 'ios';
  } catch (e) {
    return false;
  }
}

module.exports = {
  isIOSPlatform,
};
