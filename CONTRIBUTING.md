# 参与贡献 · Contributing to EonLociDB-website

先搜索已有 Issues。缺陷请注明版本、平台、最小复现、预期与实际结果。只上传合成数据。涉及安全问题请使用[私密报告流程](SECURITY.md)。

Search existing issues. Include versions, platform, a minimal reproduction and expected and actual behavior. Share synthetic data only. Use the [private reporting process](SECURITY.md) for security concerns.

## 提交前 · Before opening a pull request

1. 从 main 创建分支，一次处理一个问题。Branch from main and keep the change focused.
2. 中英文一起修改，核对移动端、键盘导航与语言切换。Keep both languages aligned and check mobile, keyboard navigation and locale links.
3. 在仓库根目录运行检查，并在 PR 中附上结果和已知限制。Run the checks below from the repository root. Include results and limitations in the PR.

~~~sh
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm test:browser
~~~

遵守[行为准则](CODE_OF_CONDUCT.md)，保留许可和第三方声明。Follow the code of conduct and preserve applicable licenses and notices.
