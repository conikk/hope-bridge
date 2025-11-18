#!/bin/bash

echo "开始构建项目..."

# 执行TypeScript编译
echo "正在编译TypeScript文件..."
npx tsc --project tsconfig.json

# 检查编译结果
if [ $? -eq 0 ]; then
    echo "TypeScript编译成功！"
else
    echo "TypeScript编译失败！"
    exit 1
fi

# 检查生成的文件
echo "检查生成的JavaScript文件..."
if [ -f "pages/index/index.js" ]; then
    echo "找到pages/index/index.js文件！"
else
    echo "未找到pages/index/index.js文件！"
    exit 1
fi

echo "构建完成！项目可以在微信开发者工具中运行了。"