<a href="https://ink110.github.io/behind-the-ui/"><img src="docs/cover.png" width="100%" alt="界面背后 · AI 说做好了，你怎么验收？从一杯扣了两次钱的咖啡开始。"></a>

<h3 align="center">
  <a href="https://ink110.github.io/behind-the-ui/#demo/start">先试一单咖啡 ↗</a>　·　
  <a href="https://ink110.github.io/behind-the-ui/">逛 20 个案例</a>　·　
  <a href="https://ink110.github.io/behind-the-ui/#projects">验收清单</a>　·　
  <a href="https://github.com/ink110/behind-the-ui/releases/latest">下载离线版</a>
</h3>

# 界面背后 · Behind the UI

**AI 说功能做好了，你怎么判断它会不会扣两次钱、丢数据或漏状态？**

面向设计师、产品经理与 AI 产品创作者的交互式技术判断课：**20 个可操作模拟案例 + 120 个高频术语 + 6 类项目验收清单**。帮你看懂界面背后的系统状态，把直觉变成能直接交给 AI 或研发的验收问题。

`免登录` · `无需写代码 / API Key` · `支持离线 HTML / EPUB`

### 三步上手

1. **亲手试错**：打开[咖啡扣款案例](https://ink110.github.io/behind-the-ui/#demo/start)，对比「重新付款」与「先查原订单」，直观看懂幂等性。
2. **快速查词**：翻开[记忆卡](https://ink110.github.io/behind-the-ui/#cards/L2-02)掌握术语用途与误判点，或检索 [120 个术语](https://ink110.github.io/behind-the-ui/#terms)。
3. **导出验收单**：进[项目验收](https://ink110.github.io/behind-the-ui/#projects)选择业务规则，一键导出 Markdown 清单发给 AI 或开发核验。

## 01　手机扣了 24 元，店里却没出单。再付一次吗？

试着点「重新付款」，再试「先查原订单」。盯住猫店员手里的杯子、小票上的单号和左上角的金额。

<a href="https://ink110.github.io/behind-the-ui/#demo/start">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="showcase/coffee.png">
    <img src="showcase/coffee.gif" width="100%" alt="模拟重新付款，出现 A317、A318 两张单，合计 48 元。换成查原单，补发通知后仍只做一杯。">
  </picture>
</a>

新付一次钱，产生了 **A318**。同一张 **A317** 的通知到了三次，门店仍然只做一杯。这就是这个场景里的**幂等性**。下次验收，你可以直接这样问。

> 让门店断网后再恢复。原单和补发通知同时到达时，能给我看一下 A317 最终打印了几张小票吗？

[亲手试两种结果 →](https://ink110.github.io/behind-the-ui/#demo/start)　[看实际导出的清单 →](showcase/checklist.md)

## 02　自己能回放语音，朋友就能听到吗？

在第 2 步模拟「松手时断网」。对照**我的手机、聊天服务、朋友手机**三栏，看看灰色气泡出现时，这段语音究竟到了哪里。

<a href="https://ink110.github.io/behind-the-ui/#read/L2-02/2">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="showcase/signal.png">
    <img src="showcase/signal.gif" width="100%" alt="沿六步地图追踪语音消息，模拟断网，观察保留待发气泡后两部手机与服务端的状态。">
  </picture>
</a>

[试一次断网 →](https://ink110.github.io/behind-the-ui/#read/L2-02/2)　[从头走完 6 步 →](https://ink110.github.io/behind-the-ui/#read/L2-02/1)

### 把刚才遇到的术语翻过来

正面给一个具体问题。先试着回答，再翻面看术语、用途和容易误判的地方。选「再看看」「有印象」或「能解释」，安排下一次复习。

<a href="https://ink110.github.io/behind-the-ui/#cards/L2-02">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="showcase/flip.png">
    <img src="showcase/flip.gif" width="100%" alt="翻开语音消息记忆卡，了解前端能展示什么、哪些结果还需要服务端确认，再标记复习时间。">
  </picture>
</a>

[翻一张语音卡 →](https://ink110.github.io/behind-the-ui/#cards/L2-02)　[查 120 个术语 →](https://ink110.github.io/behind-the-ui/#terms)

## 03　AI 交了成品，你来签字

十集电子书能打开，目录却只有四个入口。你能确定正文少了六篇吗？[先做这道判断题](https://ink110.github.io/behind-the-ui/#collab)，再选一个项目，回答三个有关业务规则的问题。清单会跟着选择改变。

[![手机端的 AI 交付判断题、批量导入条件选择和验收清单导出](showcase/mobile.png)](https://ink110.github.io/behind-the-ui/#projects)

| 你正在做的功能 | 最值得试的一件事 |
| --- | --- |
| [咖啡自提](https://ink110.github.io/behind-the-ui/#project/5/1) | 重复通知能不能让门店多打一张小票？ |
| [批量导入](https://ink110.github.io/behind-the-ui/#project/6/1) | 100 条里 98 条合格，最后写入了 98 条还是 0 条？ |
| [知识库助教](https://ink110.github.io/behind-the-ui/#project/3/1) | 两个人问同一个问题，会不会引用到对方的私人资料？ |
| [文件导出](https://ink110.github.io/behind-the-ui/#project/2/1) | 进度到了 100%，现在能关页面了吗？ |
| [音乐会员](https://ink110.github.io/behind-the-ui/#project/4/1) | 同一笔续费通知来了两次，到期日会多延一个月吗？ |
| [电子书交付](https://ink110.github.io/behind-the-ui/#project/1/1) | 换台设备、关掉网络，章节和图片还在吗？ |

每项都能记录实测依据，再复制给 AI 或导出 Markdown。模拟订单不会扣款，练习结果也不会自动标成项目验收通过。

---

### 随时接着学

- **在线**　[打开图书馆](https://ink110.github.io/behind-the-ui/) · [写一份 AI 任务单](https://ink110.github.io/behind-the-ui/#collab/tool) · [试试会动的墨滴](https://ink110.github.io/behind-the-ui/#brand)
- **离线**　下载 [单文件互动版 HTML](https://github.com/ink110/behind-the-ui/releases/latest/download/behind-the-ui.html)，用浏览器打开。喜欢用阅读器，可以选 [EPUB 阅读版](https://github.com/ink110/behind-the-ui/releases/latest/download/behind-the-ui.epub)。
- **换设备**　进度、笔记和项目记录保存在当前浏览器。到「我的」备份，再到新设备恢复。AI 值班室单独保存进度，任务单请另行下载。

<details>
<summary>本地运行与内容维护</summary>

下载仓库后，用浏览器打开 `docs/index.html`，保留同目录的 `media` 文件夹。也可以在仓库根目录执行下面的命令，使用 Python 3.9 或更新版本，无需安装第三方包。

```sh
python3 src/build.py
python3 tests/check.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

访问 [本地预览](http://127.0.0.1:8000/)。`docs/` 用于 GitHub Pages，`dist/` 生成单文件 HTML 与 EPUB。

- `src/courses.txt` 和 `src/deeper.txt` 包含术语、场景和判断题。
- `src/routes.txt`、`src/meaning.txt` 和 `src/collab.txt` 定义六步流程、术语解释和异常模拟。
- `src/handbook.json` 收录协作练习，`src/review.js` 定义项目条件和验收文档。
- `src/brand/` 包含墨滴和字标，`src/street.js`、`src/post.js` 绘制案例插画，`docs/media/` 是点击地图物件时使用的多视角图。

</details>

[反馈一个案例或问题](https://github.com/ink110/behind-the-ui/issues)　·　[更多 Ink 作品](https://github.com/ink110)
