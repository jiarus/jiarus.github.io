const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "关闭导航" : "打开导航");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "打开导航");
  });
});

const anchors = [...document.querySelectorAll(".nav a[href^='#']")];
const sections = [...document.querySelectorAll("main section[id]")];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      anchors.forEach((anchor) => {
        anchor.classList.toggle("active", anchor.getAttribute("href") === \`#\${id}\`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
}

/* PIXEL SHELL COMMANDS
   A small navigation and content-search interface for this website.
   It does not execute operating-system commands. */
(() => {
  const form = document.querySelector("#console-form");
  const input = document.querySelector("#console-input");
  const output = document.querySelector("#console-output");
  if (!form || !input || !output) return;

  const pages = [
    { title: "私人网盘：手机电脑都能访问", keywords: ["网盘", "nextcloud", "文件存储", "同步"], url: "notes/private-cloud-drive-nextcloud.html", type: "教程" },
    { title: "网页文章整理成个人知识库", keywords: ["知识库", "网页剪藏", "obsidian", "收藏"], url: "notes/obsidian-web-clipper-knowledge-base.html", type: "教程" },
    { title: "家里的电脑变成远程文件服务器", keywords: ["远程文件", "文件服务器", "tailscale", "家里电脑"], url: "notes/home-pc-remote-file-server-tailscale.html", type: "教程" },
    { title: "不会写代码也能搭建个人网站", keywords: ["个人网站", "建站", "google sites", "网站"], url: "notes/no-code-free-personal-website-google-sites.html", type: "教程" },
    { title: "长视频提取字幕并整理成文字稿", keywords: ["视频", "字幕", "转文字", "whisper", "文字稿"], url: "notes/ai-video-transcription-subtitle-edit.html", type: "教程" },
    { title: "用 AI 整理和清洗 Excel 数据", keywords: ["excel", "表格", "数据清洗", "数据整理"], url: "notes/ai-excel-cleanup-chatgpt.html", type: "教程" },
    { title: "Oracle Cloud 免费云服务器申请", keywords: ["oracle", "服务器", "云服务器", "免费资源"], url: "notes/oracle-free-cloud-server.html", type: "教程" },
    { title: "用 Skill 润色和总结 X 推文", keywords: ["skill", "x", "推文", "内容整理"], url: "notes/x-post-editor.html", type: "Skill" }
  ];

  const addLine = (text, className = "") => {
    const line = document.createElement("div");
    line.className = `console-line ${className}`.trim();
    line.textContent = text;
    output.appendChild(line);
  };

  const addLink = (label, href, description = "") => {
    const line = document.createElement("div");
    line.className = "console-result";
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    line.appendChild(link);
    if (description) {
      const hint = document.createElement("span");
      hint.textContent = ` — ${description}`;
      line.appendChild(hint);
    }
    output.appendChild(line);
  };

  const printHelp = () => {
    addLine("可用命令：", "console-accent");
    addLine("help                       显示帮助");
    addLine("about                      这里是什么");
    addLine("ls                         列出主要内容");
    addLine("search <关键词>             搜索教程和笔记");
    addLine("open projects|practice|notes|resources");
    addLine("clear                      清空终端");
    addLine("命令只用于浏览本站，不会执行系统操作。", "console-muted");
  };

  const runCommand = (raw) => {
    const command = raw.trim();
    if (!command) return;
    addLine(`guest@pixels:~$ ${command}`, "console-command");
    const [verb, ...rest] = command.split(/\s+/);
    const arg = rest.join(" ").trim();
    const normalized = verb.toLowerCase();

    if (normalized === "clear") {
      output.innerHTML = "";
      return;
    }
    if (normalized === "help") {
      printHelp();
    } else if (normalized === "about" || normalized === "whoami") {
      addLine("像素与参数 / 一个公开记录 AI 工具、数字资源与实用项目的个人实验室。");
      addLine("把复杂的东西跑通，再整理成别人也能复现的方法。", "console-muted");
    } else if (normalized === "ls") {
      addLine("DIRECTORIES");
      addLink("projects/", "#projects", "正在构建的项目");
      addLink("practice/", "#practice", "实践主题");
      addLink("notes/", "notes.html", "教程与实践记录");
      addLink("resources/", "resources.html", "免费资源实验室");
    } else if (normalized === "search") {
      if (!arg) {
        addLine("用法：search <关键词>，例如 search 网盘", "console-error");
      } else {
        const needle = arg.toLowerCase();
        const matches = pages.filter((page) =>
          page.title.toLowerCase().includes(needle) ||
          page.keywords.some((keyword) => keyword.toLowerCase().includes(needle))
        );
        if (!matches.length) {
          addLine(`没有找到“${arg}”相关内容。试试：AI、网盘、网站、Excel、视频。`, "console-muted");
        } else {
          addLine(`找到 ${matches.length} 条相关内容：`, "console-accent");
          matches.forEach((page) => addLink(page.title, page.url, page.type));
        }
      }
    } else if (normalized === "open") {
      const routes = {
        projects: "#projects",
        practice: "#practice",
        notes: "notes.html",
        resources: "resources.html",
        home: "#home",
        console: "#console"
      };
      const target = routes[arg.toLowerCase()];
      if (target) {
        addLine(`正在打开：${arg}`, "console-accent");
        window.location.href = target;
      } else {
        addLine("未知入口。可用：projects、practice、notes、resources、home。", "console-error");
      }
    } else {
      addLine(`命令未找到：${verb}。输入 help 查看可用命令。`, "console-error");
    }
    output.scrollTop = output.scrollHeight;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runCommand(input.value);
    input.value = "";
    input.focus();
  });

  document.querySelectorAll("[data-console-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.getAttribute("data-console-command") || "";
      input.value = command;
      runCommand(command);
      input.value = "";
      input.focus();
    });
  });
})();
