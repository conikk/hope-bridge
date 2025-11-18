// ci.config.js
const path = require('path');

module.exports = {
  // 小程序AppID
  appid: 'wxb38ae555b310f9d8',
  // 项目路径
  projectPath: path.resolve(__dirname, '.'),
  // 私钥路径，需要从微信公众平台下载
  privateKeyPath: path.resolve(__dirname, 'private.key'),
  // 上传时是否自动压缩代码
  ignores: ['node_modules/**/*'],
  // 版本号
  version: require('./package.json').version,
  // 上传描述
  desc: '使用miniprogram-ci上传',
  // 是否开启线程池构建
  threads: false
};