Component({
  data: {
    visible: false,
    privacyName: '《用户隐私保护指引》',
  },
  lifetimes: {
    attached() {
      if (!wx.onNeedPrivacyAuthorization) return;
      wx.onNeedPrivacyAuthorization((resolve) => {
        this._resolvePrivacy = resolve;
        this.setData({ visible: true });
      });
      if (wx.getPrivacySetting) {
        wx.getPrivacySetting({
          success: (res) => {
            if (res.privacyContractName) {
              this.setData({ privacyName: res.privacyContractName });
            }
          },
        });
      }
    },
  },
  methods: {
    onOpenContract() {
      if (wx.openPrivacyContract) wx.openPrivacyContract();
    },
    onAgree() {
      this.setData({ visible: false });
      if (typeof this._resolvePrivacy === 'function') {
        this._resolvePrivacy({ buttonId: 'agree-btn', event: 'agree' });
        this._resolvePrivacy = null;
      }
    },
    onDisagree() {
      this.setData({ visible: false });
      if (typeof this._resolvePrivacy === 'function') {
        this._resolvePrivacy({ event: 'disagree' });
        this._resolvePrivacy = null;
      }
    },
  },
});
