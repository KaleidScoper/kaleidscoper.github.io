# kaleidscoper.github.io

## 关于

我原本是采用 WordPress + VPS 的方案部署的博客，该方案优缺点如下：

1. 锻炼自己的全栈能力（更像缺点）；
2. 服务器控制权在你，所以能做一些很好玩的 web 小玩具；
3. WordPress 功能丰富，颜值和性能还可以；
4. 域名和服务器代价高昂；
5. 境内需要备案而境外太卡；
6. 并不“优雅”，我无数次想要是能一键 push 文章该有多爽。

而 Hexo + Github Page 就比较扬长避短：

1. 部署相对来说简单一点，成本也更低；
2. 一键 push 更新，更新博文连浏览器都不用开，还能反映到Github活跃度。
3. GitHub 提供 CDN ，国内访问速度比较好。

## 部署

本网站为单仓库，工程文件与站点不分离，push不提交本地生成的静态网站`public`，以期能在任何设备上更新网站。

构建方法：GitHub Page -> Action，具体代码位于`\.github\workflows\pages.yml`

## 许可协议

本仓库采用多协议划分，不同目录与内容适用以下许可协议：

- **仓库自建代码、脚本与配置**（除下述主题与博文内容外）：采用 **GNU General Public License v3.0 (GPLv3)**，完整协议文本见根目录 [LICENSE](LICENSE)。
- **博客文章与原创图文内容**（`source/_posts/` 等正文内容）：采用 **CC BY-SA 4.0**（知识共享署名-相同方式共享 4.0 国际许可协议）。
- **博客主题目录**（`themes/ayeria/`）：**明确排除**在根目录 GPLv3 授权范围之外，沿用原主题的 **SATA License**（见 [themes/ayeria/LICENSE](themes/ayeria/LICENSE)）。
