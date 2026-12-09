# 全文搜（FullSearch）隐私政策 / Privacy Policy

- **产品名称（Name）：** 全文搜 / FullSearch
- **版本（Version）：** 1.0.0
- **生效日期（Effective date）：** 2026-12-07
- **开发者 / 数据控制者（Developer / Data controller）：** 蔡陈水（Caichenshui）
- **联系方式（Contact）：** 7988069@qq.com
- **适用平台（Platform）：** Windows 10 / 11（x64），Microsoft Store 分发

> 本文件为中文与英文双语，两种语言具有同等效力。

---

## 1. 概要 / Summary

全文搜是一款**完全离线**的桌面工具，用于在您指定的本地文件夹中批量查找和替换 Office 文档及纯文本文件中的文本。

- 本应用**不收集、不上传、不出售、不共享**任何个人信息或文件内容。
- 本应用**不含**网络通信、账号系统、广告、分析（统计）SDK 或自动崩溃上报。
- 所有数据仅在您的本机处理和存储；除您主动保存或使用外，数据不会离开您的设备。
- 唯一的“个人信息”是您选择关联 `.fs`/`.fsa` 文件时写入注册表的一项普通显示名称（见第 4 节），该名称不是您的 Windows 账户名或电子邮件地址。

---

## 2. 我们处理哪些数据，以及为什么 / What we process and why

本应用仅在您的设备本地、为了完成您请求的功能而访问以下数据：

| 数据类别 | 内容 | 用途 | 存储位置 | 是否离开设备 |
| --- | --- | --- | --- | --- |
| 您选择的工作目录内容 | 您添加的文件夹中受支持文件的文件名、路径、扩展名、大小、创建/修改时间与提取出的文本 | 建立本次会话索引，以执行查找与替换 | 会话临时数据库 | 否 |
| 项目文件 `.fs` | 工作目录、排除规则、查找/替换与匹配配置、替换历史、替换前后快照、备份记录、复制映射 | 让您保存并恢复工作 | 您选择的保存位置 | 否（除非您自行移动/发送） |
| 动作文件 `.fsa` | 匹配方式、查找/替换内容、条件、文件类型、数量限制 | 录制/导入/回放多步替换 | 您选择的保存位置 | 否（除非您自行移动/发送） |
| 设置 `fs-settings.ini` | 界面语言、主题、数据目录、自动保存目录、运行模式、文件类型等**配置项** | 记住您的偏好 | `%LocalAppData%\FullSearch\` | 否 |
| 诊断日志 `diagnostics.log` | 仅在您手动开启后写入的运行日志（时间戳、级别、类别、错误描述，可能含涉及的文件路径） | 故障排查 | `%LocalAppData%\FullSearch\` 或您自定义位置 | 否 |
| 文件关联显示名 | 当您选择让本应用关联 `.fs`/`.fsa` 时，写入注册表的一个普通名称（用于资源管理器“打开方式”显示） | 文件关联 | `HKCU\Software\Classes\FullSearch.*` | 否 |

**我们不处理：** 账户信息、密码、支付信息、生物识别信息、精确位置、联系人、日历、照片/相机/麦克风数据、浏览历史、设备标识符或遥测数据。

---

## 3. 网络通信 / Network

本应用**不发起任何网络连接**，不使用任何 HTTP/HTTPS/Socket API，也不包含第三方分析、广告或崩溃上报组件。因此不会向开发者或任何第三方传输数据。

本应用亦不依赖在线授权、在线更新或云端服务。若未来版本增加任何需要联网的功能，我们将在此之前更新本政策并在 Microsoft Store 商店页与关于页面中明确说明，并可能需要在 Store 提交中申报相应的能力。

---

## 4. 系统能力与权限 / Capabilities and permissions

本应用打包为标准桌面应用（Windows Win32），不申请 UWP 敏感能力（如 `internetClient`、`location`、`webcam`、`microphone`、`contacts`、`picturesLibrary` 等）。它会访问：

- **您显式选择的文件和文件夹**（通过标准系统对话框“添加目录…”、“打开项目”、“另存为”等）。仅在这些位置读写。
- **本应用的每用户数据目录** `%LocalAppData%\FullSearch\`（设置与诊断日志）。这是安装目录只读时的标准做法。
- **系统临时目录下的会话数据库** `%LocalAppData%\Temp\FullSearch\`，程序正常退出时自动删除；异常退出后由下次启动清理残留。
- **注册表 `HKEY_CURRENT_USER\Software\Classes`**：仅当您主动选择“关联文件类型”时写入本应用专用的 `.fs` 与 `.fsa` 打开方式；选择“取消关联”时删除本应用写入的这些键，不会修改与其他程序共享的键。（说明：在 Microsoft Store 的 MSIX 分发包中，这些写入会被系统限制在本应用私有的注册表视图中，文件改由包清单声明，行为等价但可见范围不同。）
- **升级兼容**：早期版本若把 `fs-settings.ini` 放在安装目录旁，本应用会在首次启动时读取一次并迁移到 `%LocalAppData%\FullSearch\`，随后删除旧文件；该文件只包含配置项，不含文档内容。
- **备份模式**下，在源文件同目录创建 `原文件名.bak`；**复制模式**下，仅向您指定的目标目录写入副本。是否写入完全由您选择的运行模式决定。

应用不会访问网络、摄像头、麦克风、定位、通讯录或其他与功能无关的个人数据。

---

## 5. 数据保留与删除 / Retention and deletion

- **会话临时数据库：** 正常关闭时自动删除；异常退出后于下次启动清理。
- **设置与诊断日志：** 保留于 `%LocalAppData%\FullSearch\`，直到您删除该文件夹或在设置中关闭日志。
- **`.fs` / `.fsa` 文件：** 完全由您保管；删除即彻底删除。
- **备份 `.bak` 与复制副本：** 由您控制的普通文件。“删除所有备份文件…”只会删除本应用记录在案的备份，不会扫描或删除其他来源的 `.bak`。
- **卸载应用：** 通过 Windows 或 Microsoft Store 卸载将移除应用本体；`%LocalAppData%\FullSearch\` 下的设置与日志、以及您手动保存的项目/动作文件不会自动删除，需要时可自行删除。

---

## 6. 第三方组件 / Third-party components

本应用静态链接开源 **SQLite 3.54.1**（公有领域，public domain），用于本地会话与项目数据库。SQLite 不进行网络通信、不收集数据、不采集遥测。其余仅使用 Windows 系统提供的组件（Common Controls、GDI/GDI+、DirectWrite 等），它们遵循 Microsoft 自己的隐私条款。

本应用不包含其他会收集或传输数据的第三方 SDK。

---

## 7. 儿童隐私 / Children's privacy

本应用面向一般生产力用户，不面向儿童定向，不收集任何儿童个人数据。

---

## 8. 您的权利 / Your rights

由于本应用不在远端存储任何数据，也不与开发者共享任何数据，您对自己的数据拥有完全控制权：您可以随时查看、修改、移动或删除本地文件与设置目录。若您就隐私问题需要联系，请使用第 1 节中的邮箱。

---

## 9. 安全 / Security

- 数据处理在本地进行，无远程传输，因此降低了数据外泄风险。
- 替换等写操作采用“先预览、确认后写入”的流程；替换前会将原文件字节快照存入数据库，以便历史还原。
- 代码签名与商店分发包由 Microsoft Store 提供完整性保护。

请注意：任何本地软件都无法完全消除设备被他人访问或磁盘损坏的风险。请定期备份重要文档。

---

## 10. 政策变更 / Changes to this policy

如果本政策发生实质性变化（例如新增联网功能或数据上报），我们将在应用内“关于”页面和本文件顶部更新“生效日期”，并在 Microsoft Store 提交中同步更新隐私申报。继续使用更新后的版本即视为您接受更新后的政策。

---

## 11. Microsoft Store 隐私申报对应关系 / Mapping to Store privacy declaration

提交 Store 时，可在“隐私”部分的“数据收集”问题中按下列方式回答（以本政策为准）：

| 商店问题 | 回答 | 依据 |
| --- | --- | --- |
| 应用是否收集个人信息？ | 否 / No | 第 2 节 |
| 应用是否与第三方共享数据？ | 否 / No | 第 2、3、6 节 |
| 应用是否使用位置/相机/麦克风/通讯录等 | 否 / No | 第 4 节 |
| 应用是否使用广告或分析 | 否 / No | 第 3 节 |
| 是否面向儿童 | 否 / No | 第 7 节 |
| 隐私政策 URL | 需托管本文件后填写 | — |

> 说明：全文搜处理您选择的本地文件（包括其中的文本），但该处理完全在设备本地为您的利益完成，不上传、不共享，按照 Microsoft 对“收集”的定义不构成进入云端的个人数据收集。若 Store 审核要求针对“本地文件访问”补充说明，可直接引用本政策第 2、4 节。

---

## 12. English version

**FullSearch** is a fully offline Windows desktop tool that batch-searches and replaces text in Office documents and plain-text files inside folders you select. The developer is 蔡陈水 (Caichenshui); contact: 7988069@qq.com. Version 1.0.0. Effective: 2026-12-07.

- The application collects, uploads, sells, or shares **no** personal information and no file contents.
- It contains **no** networking code, accounts, ads, analytics SDKs, or automatic crash reporting.
- Data processed locally, only to perform the function you asked for: the names, paths, extensions, sizes, timestamps and extracted text of files inside folders you add (used to build a session index); `.fs` project files and `.fsa` action files you choose to save; the `fs-settings.ini` configuration under `%LocalAppData%\FullSearch\`; and an optional diagnostic log you enable yourself. A plain display name is written to `HKCU\Software\Classes` only if you choose to register `.fs`/`.fsa` file associations. In the Microsoft Store (MSIX) build, that registry write is confined to the app's private registry view and the file types are declared by the package manifest instead — equivalent behaviour, different visibility.
- We do **not** process account or payment data, passwords, biometrics, precise location, contacts, calendar, photos, camera or microphone input, browsing history, device identifiers, or telemetry.
- Network: none. The application makes no HTTP/HTTPS/socket connection, ships no analytics, advertising or crash-reporting component, and needs no online licence or update check.
- Sessions and the computer: read/write happens only in folders you choose with the standard dialogs, in `%LocalAppData%\FullSearch\`, and in the session database under `%LocalAppData%\Temp\FullSearch\` (deleted on normal exit, orphans cleaned on next launch). Backup mode writes `original-name.bak` beside the file it changes; copy mode writes only into the target directory you specify.
- Retention: the session database is removed on normal exit. Settings and logs stay until you delete `%LocalAppData%\FullSearch\` (or turn logging off). `.fs`/`.fsa` files and `.bak` copies are ordinary files under your control. Uninstalling removes the application itself; it does not delete the local settings folder or any project/action file you saved.
- Legacy upgrade: an old `fs-settings.ini` next to the executable is read once at first launch and migrated to `%LocalAppData%\FullSearch\`, then deleted. It contains configuration values only, never document contents.
- Third party: SQLite 3.54.1 (public domain), statically linked for local databases; it performs no networking and collects no telemetry. Other components are Windows system components subject to Microsoft's privacy terms.
- The app is not directed at children.
- Your rights: nothing is stored remotely, so you hold, view, move or delete all of it locally at any time; contact the address above for any privacy question.
- Changes to this policy will update the effective date above and the in-app About page before any new data-handling feature ships.

**Microsoft Store privacy declaration:** the app collects no personal data, shares nothing with third parties, uses no location/camera/microphone/contacts, shows no ads or analytics, and is not directed at children — see the mapping table in section 11.

---

*本政策最后更新：2026-12-08 / Last updated: 2026-12-08*
