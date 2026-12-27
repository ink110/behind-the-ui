<a href="https://ink110.github.io/behind-the-ui/#demo/start"><img src="docs/cover.png" width="100%" alt="界面背后 · AI 说做好了，你怎么验收？从一杯扣了两次钱的咖啡开始。"></a>

# 界面背后 · Behind the UI

**手机已扣 24 元，咖啡店却没收到单。你会让顾客再付一次吗？**

如果你正在和 AI 或开发者做产品，可以在模拟订单里选一次，再换个做法，看扣款和小票发生了什么变化。最后带走一份可以修改、复制和导出的 **3 项验收清单**。

**[试一单咖啡 →](https://ink110.github.io/behind-the-ui/#demo/start)**　[直接看咖啡验收清单](https://ink110.github.io/behind-the-ui/#project/5/result)

浏览器内模拟，免登录，不会真实扣款。项目是否通过验收，需要在自己的产品里实测。

## 01　同一杯咖啡，为什么一次扣 48 元，一次扣 24 元？

<a href="https://ink110.github.io/behind-the-ui/#demo/start">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="showcase/coffee.png">
    <img src="showcase/coffee.gif" width="100%" alt="模拟重新付款，出现 A317、A318 两张单，合计 48 元。换成查原单，补发通知后仍只做一杯。">
  </picture>
</a>

- **重新付款 → 48 元、两杯。** 新订单 A318 先到了，网络恢复后原单 A317 也到了。两张小票，店员各做一杯。
- **先查原订单 → 24 元、一杯。** 确认 A317 已付款，沿用原单号通知门店。再点两次「再发一次通知」，同一张单的通知到了三次，门店仍只出一张小票。

同一张订单的通知重复送达，结果依然和只处理一次相同。这个场景里的「幂等性」，就体现在这张小票上。

> 让门店断网后再恢复。请给我看 A317 的付款记录和门店小票。原单和补发通知同时到达时，有几笔扣款、几张小票？

[按我的项目调整验收清单](https://ink110.github.io/behind-the-ui/#project/5/1)　[看导出的 Markdown 样例](showcase/checklist.md)

[浏览全部 20 个案例](https://ink110.github.io/behind-the-ui/)　[选择 6 类验收清单](https://ink110.github.io/behind-the-ui/#projects)　[下载离线版](https://github.com/ink110/behind-the-ui/releases/latest)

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
