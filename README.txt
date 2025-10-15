AI MapleLink - 原型演示
----------------------

文件说明:
- index.html       主运行文件（在浏览器打开）
- style.css        样式文件
- app.js           前端逻辑（包含模拟的 AI 推荐逻辑）
- merchants.json   示例商家数据
- images/          示例图片（占位图）
- README.txt       本文件

运行方式:
1. 下载并解压本文件夹。
2. 用浏览器打开 index.html（直接双击打开即可）。
3. 在搜索框输入关键词或直接点击 AI 助手对话区进行测试。
4. 上传商家表单会把数据保存在浏览器本地(localStorage)，仅用于演示。

说明:
- 这是一个离线可运行的原型，AI 部分为本地模拟逻辑（关键词匹配）。
- 若要接入真实 AI（例如 OpenAI），请在 app.js 中将 chatAsk() 替换为调用 OpenAI API 的逻辑，或由后端代理 API Key。
- 我可以继续帮你把它部署到 GitHub Pages 或集成真实 AI 接口（如果你同意提供 API key 或让我生成后端代码）。

团队: SmartLeaf Tech
