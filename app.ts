// app.ts
App<AppOptions>({
  onLaunch() {
    // 展示本地存储能力
    const logs: number[] = wx.getStorageSync('logs') || [];
    logs.unshift(Date.now());
    wx.setStorageSync('logs', logs);

    // 登录
    wx.login({
      success: (res: WechatMiniprogram.LoginSuccessCallbackResult) => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        console.log('登录成功', res.code);
      },
      fail: (err: WechatMiniprogram.GeneralCallbackResult) => {
        console.error('登录失败', err);
      }
    });
  },
  globalData: {
    userInfo: null as WechatMiniprogram.UserInfo | null
  }
});