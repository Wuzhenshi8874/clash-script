# 👆 极简长按菜单拦截

**Wuzhenshi** · **v2.1.3** · [源码](video-longpress-menu-block.user.js)

脚本管理器里搜 **「彻底禁用长按」**，完整名称是「彻底禁用长按弹出菜单（极简无UI版）」。

## ✨ 为什么做它

我在安卓 Vivaldi 看视频时，想长按画面加速，扩展菜单却抢先弹出来。双指长按偶尔能用，但每次都得换手势。早期我把整页长按菜单都拦了，接着发现有些文字长按后没法复制。 (｡•́︿•̀｡)

**v2.1.3 只在视频画面和能识别的播放器蒙层处理菜单事件**，把链接、图片、输入框和原生视频控件底部的菜单留回来。播放速度仍由网站的播放器决定，脚本没有悬浮按钮。

## 📲 安装与使用

1. 用 **脚本猫**或 **Tampermonkey** 打开 [脚本文件](video-longpress-menu-block.user.js) 的 **Raw** 页面并安装。脚本猫也可以从 **工具 → 导入文件** 选择下载的 `.user.js`。
2. 启用后刷新普通视频网站，播放视频，长按**画面中央**测试。再长按视频外的文字或链接，确认复制和菜单仍可用。
3. 如果网页内有效、进全屏却仍会弹菜单，可以对照测试播放器的网页全屏。浏览器或系统独立弹出的界面，只有把可取消的菜单事件交给网页时，脚本才有机会拦截。

🧩 这份极简版按规则跳过 YouTube。原来 YouTube 网页的长按倍速问题对应另一条 **YouTube Long Press Fix**。想沿用原个人备份里的 Google 排除规则，可以在脚本设置里添加 `*://www.google.com/*`。

安装参考 [脚本猫](https://docs.scriptcat.org/docs/use/script_installation/) · [Tampermonkey](https://www.tampermonkey.net/faq.php?locale=en&q=Q102)
