/**
 * 微信小程序流量主激励视频封装
 * 防止重复创建实例与连续点击导致的异常。
 */
function createRewardAd(adUnitId) {
  let videoAd = null;
  let onRewardCallback = null;

  if (wx.createRewardedVideoAd && adUnitId) {
    videoAd = wx.createRewardedVideoAd({ adUnitId });
    videoAd.onError((err) => {
      console.warn('[AdManager] 激励视频加载异常:', err);
    });
    videoAd.onClose((res) => {
      if (res && res.isEnded && typeof onRewardCallback === 'function') {
        onRewardCallback();
      } else {
        wx.showToast({ title: '需完整观看视频才能解锁', icon: 'none' });
      }
      onRewardCallback = null;
    });
  }

  return {
    show(onSuccess) {
      if (!videoAd) {
        // 未配置广告位 ID 时直接放行（方便本地开发调试）
        if (typeof onSuccess === 'function') onSuccess();
        return;
      }
      onRewardCallback = onSuccess;
      videoAd.show().catch(() => {
        videoAd.load()
          .then(() => videoAd.show())
          .catch(() => {
            wx.showToast({ title: '暂无合适广告，请稍后再试', icon: 'none' });
          });
      });
    },
  };
}

module.exports = {
  createRewardAd,
};
