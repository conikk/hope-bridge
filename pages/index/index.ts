// index.ts

// 定义页面数据类型
interface IndexPageData {
  message: string;
}

Page<IndexPageData, WechatMiniprogram.Page.Instance<IndexPageData, any>>({
  data: {
    message: '欢迎使用希望之桥小程序！'
  },
  onLoad(query?: any) {
    console.log('页面加载完成', query);
  },
  onShow() {
    console.log('页面显示');
  },
  onReady() {
    console.log('页面初次渲染完成');
  }
});