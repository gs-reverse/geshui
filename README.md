# GS-REVERSE · 个税界面复刻练习版

> 把个税 App 的常用界面搬进手机——一步一步练熟，每一处数据都能自己改。
>
> **非官方学习工具**：不接入任何税务系统，不能用于真实申报、缴款、退税或开具纳税记录。

**发行页**：<https://gs-reverse.github.io/geshui/> · **最新版本**：v1.9.29（versionCode 10929）· **平台**：Android 5.0+

<p>
  <img src="screens/01-home.png" width="230" alt="GS-REVERSE 首页（标准版）">
  &nbsp;
  <img src="screens/08-care.png" width="230" alt="GS-REVERSE 关怀版首页">
  &nbsp;
  <img src="screens/03-records.png" width="230" alt="收入纳税明细查询结果（示例数据）">
</p>

*以上截图由 v1.9.29 内核实际渲染，展示时使用了脱敏示例数据（示例公司「星河示例科技有限公司」及示例税号、金额），仅用于呈现界面，安装包内置种子数据以实际打开为准；完整 13 张见[发行页界面预览](https://gs-reverse.github.io/geshui/#screens)。*

## 这是什么

GS-REVERSE 是一个用 **H5/WebView** 实现的个税 App 界面复刻练习版：26 个页面还原了首页、待办、办&查、消息、我的五大标签，以及收入纳税明细、个人资料、家庭成员、任职受雇、银行卡、综合所得年度汇算、纳税记录开具、关怀版等高频界面与流程。安装包约 **8.28 MiB**，轻量、启动快。

它适合：想提前熟悉个税 App 界面与操作路径的用户、做 UI/交互研究的设计师与开发者、以及想有一个可自由折腾的本地数据面板来练习汇算计算的人。

## 功能特性

- **还原首页与五大标签**：搜索栏、通知公告、年度汇算专题、重点服务推荐、常用服务网格；底部常驻首页 / 待办 / 办&查 / 消息 / 我的。
- **收入纳税明细**：按年度、税种、所得类型查询；合计与按月记录列表；单条记录可查看并编辑扣缴义务人、纳税人识别号、主管税务机关、申报渠道、各项扣除等完整字段。
- **资料随时可改**：个人资料、家庭成员、任职受雇、银行卡、消息均可随时增删改；本地改过的数据不会被后续默认值覆盖。
- **数据工具**：设置页内置按月网格编辑、按累计预扣法一键生成整年数据、从 Excel 复制粘贴批量导入（Excel/CSV/TSV）、JSON 数据包导出/导入、恢复默认、清空明细（多次确认）。
- **综合所得年度汇算（演示）**：查看收入与扣除、税款计算、应补（退）税额，按年度切换。
- **纳税记录开具（演示）**：选择证件与起止年月，拖动滑块后生成预览；激活后可导出凭证图片。
- **关怀版**：大字号、大图标、四宫格大卡片，一键在标准版 / 关怀版之间切换，数据互通。
- **激活与设备绑定**：Ed25519 v2 激活券（`GS2-` 开头），一码一机，联网兑换，解除未激活水印与只读限制；授权按所选档位计时，四档期限与到期说明见下文「授权档位与期限」。
- **实名两项单独管控**：仅「姓名 + 身份证号」每台设备限改 1 次，以服务端台账为准，卸载重装不清零；其余本地数据不受影响。

## 下载 v1.9.29

| 渠道 | 地址 |
| --- | --- |
| GitHub Releases（推荐） | <https://github.com/gs-reverse/geshui/releases/download/v1.9.29/geshui-1.9.29-dist.apk> |
| 发行站镜像（始终最新正式版） | <https://gs.g0v.info/dl/geshui-latest.apk> |
| 校验文件 | <https://github.com/gs-reverse/geshui/releases/download/v1.9.29/SHA256SUMS.txt> |

| 项目 | 值 |
| --- | --- |
| 文件名 | `geshui-1.9.29-dist.apk` |
| 包名 | `com.geshui.mvp` |
| 版本 | v1.9.29（versionCode 10929） |
| 大小 | 8,686,651 字节（约 8.28 MiB） |
| 系统 | Android 5.0（API 21）及以上，targetSdk 34 |
| **SHA-256** | `C86DBBD45B33640D52427014B897A88B0B9FA425A8854112159B5D1EFB288576` |

下载后请校验文件完整性（不一致请勿安装）：

```powershell
Get-FileHash .\geshui-1.9.29-dist.apk -Algorithm SHA256
```

```bash
sha256sum geshui-1.9.29-dist.apk
```

安装：本应用未上架应用商店。打开下载好的 APK，按系统提示允许「安装未知应用」，完成安装即可。详细步骤与常见问题见[使用说明书](https://gs-reverse.github.io/geshui/guide.html#install)。

## 文档

- [使用说明书](https://gs-reverse.github.io/geshui/guide.html)：安装、界面导览、激活、实名规则、明细编辑与批量导入、演示功能、隐私与联网、更新反馈。
- [免责声明](https://gs-reverse.github.io/geshui/disclaimer.html)：非官方声明、用途限制、数据与授权、知识产权、责任限制。
- [常见问题](https://gs-reverse.github.io/geshui/#faq)：11 个高频疑问的简明回答。
- [llms.txt](https://gs-reverse.github.io/geshui/llms.txt)：给 AI 工具阅读的站点摘要。

## 授权档位与期限

激活码由发行方按设备签发，一码一机、联网兑换。授权分为四档，参考价如下（人民币）：

| 档位 | 期限 | 参考价 |
| --- | --- | --- |
| 1个月 | 30 天 | 200 元 |
| 一个季度 | 90 天 | 250 元 |
| 半年 | 180 天 | 300 元 |
| 一年 | 365 天 | 400 元 |

其他公开价目：单独定制数据 50 元 / 次；成功推荐一位新用户返 30 元。

授权自激活兑换起按所选档位对应的天数计时。**到期后授权失效、完整功能不可用**，如需继续使用请续期或重新获取新的激活码；到期不会自动续费。激活、续期与授权状态校验需要联网，授权是否有效以发行方联网校验结果为准；到期、被吊销或与设备不匹配时授权失效。换机、清除应用数据或设备码变化后，需要重新获取激活码。

以上均为参考价，最新价目、办理与咨询方式以官方下载页「查看定价」为准（<https://gs.g0v.info/api/get>，页面列有微信号：MapleAndBook）。本发行页不提供在线支付，仓库与安装包内也不包含任何可用的激活码；也可在 [Issues](https://github.com/gs-reverse/geshui/issues) 中咨询（请勿在公开 Issue 中填写姓名、证件号码等个人信息）。

## 本仓库内容

本仓库是个税界面复刻练习版的**公开发行站点**（GitHub Pages）与版本发布记录：

```text
.
├── index.html          发行主页：功能 / 截图 / 下载与 SHA-256 / FAQ
├── guide.html          使用说明书
├── disclaimer.html     免责声明
├── assets/             站点样式与脚本（零外部依赖）
├── screens/            13 张 v1.9.29 界面截图（脱敏示例数据渲染）
├── favicon.svg
├── llms.txt / sitemap.xml / robots.txt
└── README.md
```

应用源码为独立私有工程，不在本仓库内；本仓库只承载对外发行物。

## 反馈

欢迎到 [GitHub Issues](https://github.com/gs-reverse/geshui/issues) 反馈问题或建议，请附版本号、机型、Android 版本与复现步骤，并避免上传真实敏感信息。

## 免责声明

GS-REVERSE 为非官方个人学习项目，与国家税务总局及任何税务机关无关联、未获其授权或认可。应用内展示的申报、缴款、退税与记录开具均为本地演示，不具任何法律效力。详见[免责声明](https://gs-reverse.github.io/geshui/disclaimer.html)。
