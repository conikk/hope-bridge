/// <reference types="@types/wechat-miniprogram" />

// 扩展全局类型
interface AppOptions {
  globalData?: any;
}

// 扩展Page类型
interface PageOptions<TData = any, TCustomInstance = any> {
  data?: TData;
  onLoad?: (query?: Record<string, string>) => void;
  onShow?: () => void;
  onReady?: () => void;
  onHide?: () => void;
  onUnload?: () => void;
  onPullDownRefresh?: () => void;
  onReachBottom?: () => void;
  onShareAppMessage?: (options?: WechatMiniprogram.Page.ICustomShareContent) => WechatMiniprogram.Page.ICustomShareContent;
  [key: string]: any;
}