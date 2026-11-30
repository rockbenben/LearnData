import { hopeTheme } from "vuepress-theme-hope";
import navbar from "./navbar.js";
import sidebar from "./sidebar.js";

export default hopeTheme(
  {
    // 主题选项：https://theme-hope.vuejs.press/zh/config/theme/layout.html
    hostname: "https://newzone.top",
    author: {
      name: "LearnData",
      url: "https://newzone.top",
    },

    // 现代浏览器优先用朱砂色 SVG，老浏览器自动 fallback 到 /favicon.ico
    favicon: "/logo.svg",
    logo: "/logo.svg",

    // 网站文章的版权声明
    license: "CC BY-NC-ND 4.0",

    // 分隔符用「·」，与站内其它中文并列处一致；原来用 ASCII 连字符加一个孤立竖线，
    // 读起来像日志行。两行之间用 <br /> 分开，中英各占一行。
    copyright: `
  版权声明：自由转载 · 非商用 · 非衍生 · 保持署名<a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">（创意共享 4.0 许可证）</a><br />
  Copyright © 2023-present LearnData
  `,
    displayFooter: true,
    // 页脚，支持使用 HTMLString 以显示备案信息等
    // footer: `CC BY-NC-ND 4.0 Licensed`,

    // 是否全局启用路径导航
    breadcrumb: true,

    // 覆盖主题自带 zh 文案里的三处问题（vuepress-theme-hope 的 routerLocales / paginationLocales）：
    // 1. skipToContent 是「跳至主要內容」，「內」是繁体字。这条只有读屏软件会念到，
    //    但它是全站每一页的第一个可聚焦元素。
    // 2. 404 的四条提示（「这里什么也没有」「这 是 四 零 四 !」…）只表达情绪，
    //    不说明发生了什么、下一步能做什么；按钮「带我回家」也不如直说去哪。
    // 3. 分页输错页码时的提示是「请输入 1 到 $page 之前的页码！」。主题按
    //    String.raw`\$page`（带反斜杠）做替换，而 locale 串里是 `$page`，永远替换不上，
    //    于是模板变量原样端给用户；「之前」也应是「之间」。替换既然坏掉，
    //    这里直接改成不需要插值的句子。
    // routerLocales 不在 LayoutLocaleOptions 的类型里（只在 LayoutLocaleData 上），
    // 但 getThemeData 会把 locales["/"] 整体并进 locale data，运行时生效。
    locales: {
      "/": {
        routerLocales: {
          skipToContent: "跳到主要内容",
          notFoundTitle: "页面不存在",
          // 主题从这个数组里随机取一条，所以拆成两句的写法永远只会显示其中一句。
          // 合并成一条：说明发生了什么 + 下一步能做什么。
          notFoundMsg: [
            "这个地址下没有内容，可能已经改名或移走了。可以用上方搜索找标题，或从下面两个入口继续。",
          ],
          back: "返回上一页",
          home: "回到首页",
        },
        paginationLocales: {
          errorText: "没有这一页，请从上面的页码里选。",
        },
      },
    } as never,

    // 页面元数据：贡献者，最后修改时间，编辑链接
    contributors: false,
    lastUpdated: true,
    editLink: false,

    // 深色模式配置
    // 用 toggle（默认浅色 + 一键切深色），不用 switch 的三态 auto：
    // 抽样 120 张站内图片，亮度中位数 0.828、p75 0.918——大量是近白底的截图。
    // 对照页面底色（宣纸 0.925 / 墨底 0.010），深色模式下有 62% 的图片
    // 比背景亮 0.6 以上，整篇文章变成一串灯箱；浅色模式下这个数字是 0。
    // 这是内容属性，配色改不动。而且「极简东方」的主背景本就是宣纸，浅色即设计主张。
    darkmode: "toggle",
    // 全屏按钮
    fullscreen: true,

    // 默认为 GitHub. 同时也可以是一个完整的 URL
    repo: "rockbenben/LearnData",
    // 自定义仓库链接文字。默认从 `repo` 中自动推断为 "GitHub" / "GitLab" / "Gitee" / "Bitbucket" 其中之一，或是 "Source"。
    repoLabel: "GitHub",
    // 是否在导航栏内显示仓库链接，默认为 `true`
    repoDisplay: true,
    // 文档存放路径
    docsDir: "src",

    // navbar
    navbar: navbar,
    // 导航栏布局
    navbarLayout: {
      start: ["Brand"],
      center: ["Links"],
      end: ["SocialLink", "Repo", "Outlook", "Search"],
    },
    // 是否在向下滚动时自动隐藏导航栏
    // navbarAutoHide: "always",

    // sidebar
    sidebar: sidebar,
    // 侧边栏排序规则
    // sidebarSorter: ['readme', 'order', 'title'],

    // 页面布局 Frontmatter 配置：https://theme-hope.vuejs.press/zh/config/frontmatter/layout.html#pageinfo
    pageInfo: ["Category", "Tag", "Word", "ReadingTime", "PageView"],

    // 主题功能选项：https://theme-hope.vuejs.press/zh/config/theme/feature.html
    blog: {
      articleInfo: ["Date", "Category", "ReadingTime", "PageView"],
      name: "清顺",
      avatar: "/avatar_self.webp",
      description:
        "迷信新工具，热衷于研究开源软件、心理学理论，定期分享探索成果",
      intro: "/intro.html",
      medias: {
        GitHub: "https://github.com/rockbenben",
        Zhihu: "https://www.zhihu.com/people/qingwhat",
        少数派: {
          icon: "https://newzone.top/icons/sspai.svg",
          link: "https://sspai.com/u/zqj05i4v/posts",
        },
        Wechat: "https://img.newzone.top/wechat.svg",
        Email: "mailto:learndata@newzone.top",
        Discord: "https://discord.gg/PZTQfJ4GjX",
        RSS: "/rss.xml",
      },
    },

    // 隐藏打印按钮
    // print: false,

    markdown: {
      // shiki 代码高亮主题
      highlighter: {
        type: "shiki",
        // 代码块底色仍是 styles/config.scss 里的暖宣纸，这里只定 token 配色。
        // 换掉 vitesse 是因为实测对比度：vitesse-light 的注释只有 2.02:1、
        // 标点 2.47:1，而本站代码块里大量是中文注释；vitesse-dark 标点也只有 3.27:1。
        // 逐个量过 shiki 全部内置主题后，github 的高对比版是唯一各项 token 都过 4.5 的
        // （浅色最低 4.36，深色最低 8.86）。
        themes: {
          light: "github-light-high-contrast",
          dark: "github-dark-high-contrast",
        },
      },
      align: true, // 启用自定义对齐
      attrs: true, // 使用特殊标记为 Markdown 元素添加属性
      mark: true, // 使用 == == 进行标记，注意两边需要有空格
      // spoiler: true, // 使用 !! !! 标记剧透剧透文字，注意两边需要有空格
      sup: true, // 上下角标
      sub: true,
      include: true, // 导入文件
      footnote: true, // 页脚格式支持
      tasklist: true, // 启用任务列表格式支持，您可以传递一个对象来配置任务列表
      component: true, // 使用 component 代码块来在 Markdown 中添加组件，YAML 和 JSON 的数据格式均受支持
      figure: true, // 启用 figure
      imgLazyload: true, // 启用图片懒加载
      // imgMark: true, // 启用图片标记
      imgSize: true, // 启用图片大小
      hint: true, // 启用提示容器，默认启用
      alert: true, // 启用 GFM 警告
    },

    plugins: {
      blog: true,

      // 设置为 { global: true, disableCopy: false } 则在复制 100 字符以上时显示版权，设置为 { global: true, disableCopy: true } 则是禁用复制
      //copyright: { global: true, disableCopy: false },

      icon: {
        // https://theme-hope.vuejs.press/zh/guide/interface/icon.html
        // 公用 CDN 在部分浏览器中可能无法正确显示图标。2024.07 开始，uBlock Origin 将拦截公有 CDN 的 js 请求。
        // https://icon-sets.iconify.design/
        assets: "iconify",
      },

      // 评论配置（仅做样例，记得更换）
      comment: {
        /*
      // 在本地运行 `pnpm docs:dev` 并使用非 localhost 域名时，容易出现 403 错误，移除本部分即可解决
      provider: "Waline",
      serverURL: "https://waline.newzone.top",
      reaction: [
        "https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-y/twemoji/13.1.0/72x72/1f44d.png",
        "https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-y/twemoji/13.1.0/72x72/1f44f.png",
        "https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-y/twemoji/13.1.0/72x72/1f60e.png",
        "https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-y/twemoji/13.1.0/72x72/1f602.png",
        "https://lf3-cdn-tos.bytecdntp.com/cdn/expire-1-y/twemoji/13.1.0/72x72/1f635-200d-1f4ab.png",
      ],
      // 部署 Waline：https://waline.js.org/guide/get-started.html
      // pageview: true, // 浏览量统计
      locales: {
        "/": {
          // 表情互动提示文字
          reactionTitle: "已到达文章底部，欢迎留言、表情互动~",
          reaction0: "赞一个",
          reaction1: "支持下",
          reaction2: "有点酷",
          reaction3: "啥玩意",
          reaction4: "看不懂",
          // Waline 等级标签
          admin: "盛年不重来，一日难再晨",
          level0: "锻体",
          level1: "炼气",
          level2: "筑基",
          level3: "金丹",
          level4: "元婴",
          level5: "化神",
        },
      },
      */

        // Giscus
        provider: "Giscus",
        repo: "rockbenben/giscus-comment",
        repoId: "R_kgDOM_MPJA",
        category: "Comments",
        categoryId: "DIC_kwDOM_MPJM4CjS0P",
      },

      // 组件库
      components: {
        components: ["Badge"],
      },

      media: {
        embeds: ["bilibili"],
      },

      // Algolia 全文搜索：需要自己设置爬虫并生成下方配置，如不会设置，启用下方本地搜索
      /* 
      docsearch: {
        // indices 是 DocSearch 的必填项。只给 indexName 时，点击搜索按钮会在
        // 初始化阶段抛 "Cannot read properties of undefined (reading 'map')"，
        // 而插件的点击回调是一次性的，抛错之后按钮就永久没有反应了。
        indices: ["<INDEX_NAME>"],
        appId: "<APP_ID>",
        apiKey: "<API_KEY>",
      },
      */

      // 本地搜索，和上方二选一
      slimsearch: {
        // 索引全部内容
        indexContent: true,
      },

      feed: {
        atom: true,
        json: true,
        rss: true,
        count: 10,
        sorter: (a, b) =>
          Number(b.frontmatter.date) - Number(a.frontmatter.date),
      },
    },
    // https://theme-hope.vuejs.press/zh/guide/feature/encrypt.html
    // 加密配置样例（不需要可删除）注意，受到 VuePress 的限制，在未解密前，文章内容仅仅被隐藏，访问者仍可以从源码中获取文章的内容。
    encrypt: {
      config: {
        // 这会加密整个 encrypt 目录，并且两个密码都是可用的
        "/encrypt/": {
          password: ["1234", "5678"],
          hint: "从 xxx 获取密码",
        },
        // 这只会加密 /apps/encrypt03.html 页面
        "/apps/encrypt03.html": {
          password: "1234",
          hint: "从 xxx 获取密码",
        },
      },
    },

    // 开发模式下是否启动热更新，显示所有更改并重新渲染
    hotReload: true,
  },
  { custom: true },
);
