---
title: 关于
date: 2025-03-19 12:00:00
layout: page
profile_hats:
---

<!--
  - 小粉红
  - 基本盘
  - 海盗党
  - 原批
  - 左翼民粹份子
  - 皇汉
-->

<link rel="stylesheet" href="/about/glass-card.css">
<script src="/about/hats.js" defer></script>

<div class="glass-card" style="--bg-image: url('/images/about-background.jpg')">
  <div class="profile-peek" role="img" aria-label="中国球探头说 Ni hao."></div>
  <div class="profile-portrait">
    {% if profile_hats | length %}
    <ul class="profile-hats" aria-label="帽子上的自我标签" data-hats="{{ profile_hats | dump | escape }}" style="--hat-count:{{ profile_hats | length }}"></ul>
    {% endif %}
    <a href="/" class="avatar-link">
      <img src="/images/kaleid-new.jpg" alt="Kaleid Scoper 的头像" class="profile-avatar">
    </a>
  </div>
  <div class="profile-info">
    <h2 class="profile-name">Kaleid Scoper</h2>
    <p>安徽大学 | 网络安全 | UI/UX | Shader</p>
    <!--p class="profile-title">安徽大学 | 网络安全 | UI/UX | Shader</p-->
    <p>
    <!--p class="profile-desc"-->
      欢迎来到我的博客！我是 Kaleid，一名关注视觉创意的个人开发者。
    </p>
  </div>
</div>

<div class="social-links">
  <a href="https://github.com/KaleidScoper" target="_blank" title="GitHub" class="social-icon" style="--brand-color: #8534F3">
    <i class="ri-github-fill"></i>
  </a>
  <a href="https://space.bilibili.com/1577779901" target="_blank" title="Bilibili" class="social-icon" style="--brand-color: #FF6699">
    <i class="ri-bilibili-fill"></i>
  </a>
  <a href="https://x.com/KaleidScoper" target="_blank" title="Twitter / X" class="social-icon" style="--brand-color: #1DA1F2">
    <i class="ri-twitter-fill"></i>
  </a>
  <a href="https://steamcommunity.com/profiles/76561199070595111/" target="_blank" title="Steam" class="social-icon" style="--brand-color: #66C0F4">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a10 10 0 0 0-9.96 9.04l5.35 2.21a2.83 2.83 0 0 1 1.6-.49h.06l2.39-3.46v-.05a3.77 3.77 0 1 1 3.77 3.77h-.08l-3.4 2.43a2.85 2.85 0 0 1-5.66.39L1.1 13.56A10 10 0 1 0 12 2Zm-5.33 14.85l-1.72-.71a2.13 2.13 0 0 0 3.86.6 2.13 2.13 0 0 0-1.12-2.8l1.78.74a1.57 1.57 0 1 1-2.8 2.17Zm8.68-5.28a2.52 2.52 0 1 0-2.52-2.51 2.52 2.52 0 0 0 2.52 2.51Zm0-4.15a1.64 1.64 0 1 1-1.64 1.64 1.64 1.64 0 0 1 1.64-1.64Z"/></svg>
  </a>
  <a href="mailto:kaleided.scoper@gmail.com" title="Email" class="social-icon" style="--brand-color: #EA4335">
    <i class="ri-mail-fill"></i>
  </a>
</div>

此网站用来收录我的所有胡思乱想与碎碎念。话虽如此，如果它们能对你有所帮助，一切就真的太棒了！

网站源码中接近 50% 的自定义代码由 Claude Code 辅助生成，其他来自 Hexo 等开源项目或手工编写；100% 的文章/页面内容由我手工编写，不含有 AI 生成内容。

网站使用的主题为 **自研主题 [Ayeria](https://kaleidscoper.github.io/ayeria)**，其 UI/UX 设计、配色方案等均饱含爱意地手工完成！

本站所有的由我原创的信息，包括源代码、文章、交互设计、美术作品等，均不带限制地**允许**用于 AI 训练。

网站无任何评论审核、封禁、禁言、敏感词条等规则，这也意味着您可能看见始料未及的恶意内容。<strong>您在此处发布的内容最好遵守您居住地的相关法律法规。</strong>

<strong>When you share, everyone wins.</strong>

**隐私政策：**

- 当您留下评论时，我可能会收集评论表单数据、您的IP地址、浏览器UA等信息。
- 当您上传包含“嵌入地理位置信息（EXIF）”的图片，此网站的访客将可以下载并提取图片中的位置信息。
- 除非您或公安机关要求我提供、删除您的个人数据，否则您留下的任何信息将被无限期保存。
- 此站点上的文章可能会包含嵌入的内容（如视频、图片、文章等）。来自其他站点的嵌入内容的行为和您直接访问这些其他站点没有区别。这些站点可能会收集关于您的数据、使用cookies、嵌入额外的第三方跟踪程序，监视您与这些嵌入内容的交互，包括在您有这些站点的账户并登录了这些站点时，跟踪您与嵌入内容的交互。我对此不提供技术支持、也不负任何责任。

<!--我说实话，这些tag还不如打在文章上——你写出文章比给自己打一堆标签要好得多
**查成分：**
  - 欧陆风云
  - 设定控
  - 冷媒 Airsoft
  - 乐高
  - 倭刀
  - 汝瓷
  - 汉服
  - 海盗党
  - 左翼民粹主义
-->

<div class="about-footer-art" role="img" aria-label="美国球">
  <img src="/images/usa.png" alt="" width="500" height="500" loading="lazy" decoding="async">
</div>
