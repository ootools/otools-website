// Source-audited offline snapshot; no host imports or native bridge at runtime.
export const builtinDemos = {
  "otools-http": {
    "id": "otools-http",
    "label": "蓝鲸 HTTP",
    "family": "Developer",
    "kind": "request",
    "action": "发送演示请求",
    "expected": "200 OK",
    "navigation": [
      "请求集合",
      "环境变量",
      "历史记录"
    ],
    "source": "plugins/otools-http/src/App.vue"
  },
  "otools-mqtt": {
    "id": "otools-mqtt",
    "label": "MQTT 调试",
    "family": "Developer",
    "kind": "mqtt",
    "action": "连接演示 Broker",
    "expected": "CONNECTED",
    "navigation": [
      "连接管理",
      "订阅主题",
      "消息记录"
    ],
    "source": "plugins/otools-mqtt/src/App.vue"
  },
  "otools-pakcap": {
    "id": "otools-pakcap",
    "label": "Pakcap",
    "family": "Developer",
    "kind": "capture",
    "action": "开始模拟抓包",
    "expected": "GET /api/plugins",
    "navigation": [
      "会话列表",
      "HTTPS 证书",
      "过滤规则"
    ],
    "source": "plugins/otools-pakcap/src/App.vue"
  },
  "otools-term": {
    "id": "otools-term",
    "label": "墨鱼终端",
    "family": "Developer",
    "kind": "terminal",
    "action": "执行演示命令",
    "expected": "otools-demo",
    "navigation": [
      "SSH 连接",
      "本地演示",
      "SFTP"
    ],
    "source": "plugins/otools-term/src/App.vue"
  },
  "otools-ftp": {
    "id": "otools-ftp",
    "label": "蓝鱼 FTP",
    "family": "Developer",
    "kind": "ftp",
    "action": "连接演示站点",
    "expected": "public_html",
    "navigation": [
      "站点管理",
      "文件浏览",
      "传输队列"
    ],
    "source": "plugins/otools-ftp/src/App.vue"
  },
  "otools-sslgo": {
    "id": "otools-sslgo",
    "label": "SSL 证书",
    "family": "Developer",
    "kind": "certificate",
    "action": "签发演示证书",
    "expected": "demo.otools.test",
    "navigation": [
      "证书列表",
      "ACME 账户",
      "本地 CA"
    ],
    "source": "plugins/otools-sslgo/src/App.vue"
  },
  "otools-dev": {
    "id": "otools-dev",
    "label": "开发者工具",
    "family": "Developer",
    "kind": "developer",
    "action": "校验演示 Manifest",
    "expected": "校验通过",
    "navigation": [
      "开发中插件",
      "Manifest",
      "调试日志"
    ],
    "source": "src/platform/ui/tools/Tools.vue"
  },
  "otools-cftunnel": {
    "id": "otools-cftunnel",
    "label": "CFTunnel",
    "family": "Service",
    "kind": "tunnel",
    "action": "启动演示隧道",
    "expected": "运行中",
    "navigation": [
      "隧道",
      "公共主机名",
      "访问日志"
    ],
    "source": "plugins/otools-cftunnel/src/App.vue"
  },
  "otools-ngork": {
    "id": "otools-ngork",
    "label": "Ngork",
    "family": "Service",
    "kind": "tunnel",
    "action": "启动演示映射",
    "expected": "运行中",
    "navigation": [
      "隧道列表",
      "域名映射",
      "连接日志"
    ],
    "source": "plugins/otools-ngork/src/App.vue"
  },
  "otools-remote": {
    "id": "otools-remote",
    "label": "Remote",
    "family": "Service",
    "kind": "remote",
    "action": "连接演示桌面",
    "expected": "已连接",
    "navigation": [
      "我的设备",
      "远程控制",
      "文件传输"
    ],
    "source": "plugins/otools-remote/src/App.vue"
  },
  "otools-remotecrl": {
    "id": "otools-remotecrl",
    "label": "RemoteCtrl",
    "family": "Service",
    "kind": "remote",
    "action": "发起演示连接",
    "expected": "已连接",
    "navigation": [
      "连接",
      "受控端",
      "连接记录"
    ],
    "source": "plugins/remotecrl/src/App.vue"
  },
  "otools-servrun": {
    "id": "otools-servrun",
    "label": "珊瑚Env",
    "family": "Service",
    "kind": "services",
    "action": "启动演示服务",
    "expected": "运行中",
    "navigation": [
      "服务总览",
      "Nginx",
      "PHP",
      "MySQL",
      "Redis"
    ],
    "source": "plugins/otools-servrun/src/App.vue"
  },
  "otools-container": {
    "id": "otools-container",
    "label": "Podman容器",
    "family": "Service",
    "kind": "containers",
    "action": "启动演示容器",
    "expected": "运行中",
    "navigation": [
      "容器",
      "镜像",
      "卷",
      "Compose",
      "OpenClaw"
    ],
    "source": "plugins/otools-container/src/App.vue"
  },
  "otools-microvm": {
    "id": "otools-microvm",
    "label": "轻量虚拟机",
    "family": "Service",
    "kind": "vm",
    "action": "启动演示 microVM",
    "expected": "运行中",
    "navigation": [
      "虚拟机",
      "存储卷",
      "OpenClaw 网关"
    ],
    "source": "plugins/otools-microvm/src/App.vue"
  },
  "otools-easywsl": {
    "id": "otools-easywsl",
    "label": "轻羽 EasyWSL",
    "family": "Service",
    "kind": "vm",
    "action": "启动演示发行版",
    "expected": "运行中",
    "navigation": [
      "发行版",
      "资源配置",
      "常用命令"
    ],
    "source": "plugins/otools-easywsl/src/App.vue"
  },
  "otools-download": {
    "id": "otools-download",
    "label": "下载器",
    "family": "Service",
    "kind": "download",
    "action": "添加演示下载",
    "expected": "demo-video.mp4",
    "navigation": [
      "全部任务",
      "下载中",
      "已完成",
      "视频解析"
    ],
    "source": "plugins/otools-download/src/App.vue"
  },
  "otools-disk": {
    "id": "otools-disk",
    "label": "蓝鲸磁盘助手",
    "family": "System",
    "kind": "disk",
    "action": "扫描示例目录",
    "expected": "缓存扫描完成",
    "navigation": [
      "总览",
      "开发缓存",
      "大文件",
      "清理记录"
    ],
    "source": "plugins/otools-disk/src/App.vue"
  },
  "otools-portkill": {
    "id": "otools-portkill",
    "label": "虎鲸端口检测",
    "family": "System",
    "kind": "ports",
    "action": "扫描演示端口",
    "expected": "5173",
    "navigation": [
      "监听端口",
      "常用端口",
      "操作记录"
    ],
    "source": "plugins/otools-portkill/src/App.vue"
  },
  "otools-mac-helper": {
    "id": "otools-mac-helper",
    "label": "Mac 助手",
    "family": "System",
    "kind": "mac",
    "action": "切换演示滚轮方向",
    "expected": "已反转",
    "navigation": [
      "概览",
      "滚轮",
      "显示器",
      "电源",
      "登录项"
    ],
    "source": "plugins/otools-mac-helper/src/App.vue"
  },
  "otools-os-helper": {
    "id": "otools-os-helper",
    "label": "系统助手",
    "family": "System",
    "kind": "os",
    "action": "巡检演示启动项",
    "expected": "巡检完成",
    "navigation": [
      "垃圾清理",
      "启动项",
      "软件管理",
      "状态栏"
    ],
    "source": "plugins/otools-os-helper/src/App.vue"
  },
  "otools-nav": {
    "id": "otools-nav",
    "label": "沙丁鱼导航",
    "family": "System",
    "kind": "bookmarks",
    "action": "添加演示书签",
    "expected": "Vue 文档",
    "navigation": [
      "全部书签",
      "开发文档",
      "设计灵感",
      "最近添加"
    ],
    "source": "plugins/otools-nav/src/App.vue"
  },
  "otools-config": {
    "id": "otools-config",
    "label": "设置",
    "family": "System",
    "kind": "settings",
    "action": "保存演示设置",
    "expected": "已保存",
    "navigation": [
      "通用",
      "外观",
      "快捷键",
      "AI 服务",
      "网络代理"
    ],
    "source": "src/platform/ui/tools/Config.vue"
  },
  "otools-markdown": {
    "id": "otools-markdown",
    "label": "海草 Markdown",
    "family": "Editor",
    "kind": "markdown",
    "action": "切换演示预览",
    "expected": "阅读模式",
    "navigation": [
      "文档树",
      "README.md",
      "使用指南.md"
    ],
    "source": "plugins/otools-markdown/src/App.vue"
  },
  "otools-notes": {
    "id": "otools-notes",
    "label": "便笺",
    "family": "Editor",
    "kind": "notes",
    "action": "新增演示便笺",
    "expected": "新便笺",
    "navigation": [
      "全部便笺",
      "文字",
      "待办清单"
    ],
    "source": "plugins/otools-notes/src/App.vue"
  },
  "otools-aimp": {
    "id": "otools-aimp",
    "label": "公众号AI助手",
    "family": "Editor",
    "kind": "writer",
    "action": "生成示例文章",
    "expected": "桌面工作流",
    "navigation": [
      "选题策划",
      "文章列表",
      "草稿箱",
      "配图"
    ],
    "source": "plugins/otools-aimp/src/App.vue"
  },
  "otools-resume-helper": {
    "id": "otools-resume-helper",
    "label": "简历助手",
    "family": "Editor",
    "kind": "resume",
    "action": "生成示例简历",
    "expected": "项目经历",
    "navigation": [
      "个人信息",
      "求职意向",
      "项目经历",
      "简历预览"
    ],
    "source": "plugins/otools-resume-helper/src/App.vue"
  },
  "otools-ollama": {
    "id": "otools-ollama",
    "label": "Ollama",
    "family": "Editor",
    "kind": "chat",
    "action": "发送演示消息",
    "expected": "示例回答",
    "navigation": [
      "本地模型",
      "对话记录",
      "模型下载"
    ],
    "source": "plugins/otools-ollama/src/App.vue"
  },
  "otools-fanyi": {
    "id": "otools-fanyi",
    "label": "翻译集合",
    "family": "Editor",
    "kind": "translate",
    "action": "演示翻译",
    "expected": "桌面工具，随手打开。",
    "navigation": [
      "聚合翻译",
      "收藏",
      "历史记录"
    ],
    "source": "plugins/otools-fanyi/src/App.vue"
  },
  "otools-tts": {
    "id": "otools-tts",
    "label": "BelugaTTS",
    "family": "Editor",
    "kind": "speech",
    "action": "生成示例波形",
    "expected": "波形预览",
    "navigation": [
      "文本转语音",
      "音色库",
      "任务列表"
    ],
    "source": "plugins/otools-tts/src/App.vue"
  },
  "otools-crop": {
    "id": "otools-crop",
    "label": "截图",
    "family": "Canvas",
    "kind": "crop",
    "action": "框选演示区域",
    "expected": "640 × 360",
    "navigation": [
      "框选截图",
      "标注",
      "历史截图"
    ],
    "source": "plugins/otools-crop/src/App.vue"
  },
  "otools-cutout": {
    "id": "otools-cutout",
    "label": "抠图",
    "family": "Canvas",
    "kind": "cutout",
    "action": "演示去背景",
    "expected": "透明背景",
    "navigation": [
      "选择图片",
      "原图对比",
      "结果"
    ],
    "source": "plugins/otools-cutout/src/App.vue"
  },
  "otools-idphoto": {
    "id": "otools-idphoto",
    "label": "水母证件照",
    "family": "Canvas",
    "kind": "portrait",
    "action": "生成演示排版",
    "expected": "一寸 · 8 张",
    "navigation": [
      "证件照",
      "换底色",
      "排版",
      "导出"
    ],
    "source": "plugins/otools-idphoto/src/App.vue"
  },
  "otools-pic-collage": {
    "id": "otools-pic-collage",
    "label": "拼图",
    "family": "Canvas",
    "kind": "collage",
    "action": "切换演示布局",
    "expected": "三联布局",
    "navigation": [
      "模板",
      "素材",
      "图层",
      "导出"
    ],
    "source": "plugins/otools-pic-collage/src/App.vue"
  },
  "otools-imgup": {
    "id": "otools-imgup",
    "label": "PicBed 图床",
    "family": "Canvas",
    "kind": "upload",
    "action": "模拟上传图片",
    "expected": "https://demo.invalid/",
    "navigation": [
      "账号管理",
      "上传队列",
      "图片管理"
    ],
    "source": "plugins/otools-imgup/src/App.vue"
  },
  "otools-cad-viewer": {
    "id": "otools-cad-viewer",
    "label": "CAD 查看器",
    "family": "Canvas",
    "kind": "cad",
    "action": "切换演示图层",
    "expected": "家具层已隐藏",
    "navigation": [
      "图层",
      "布局",
      "图纸信息"
    ],
    "source": "plugins/otools-cad-viewer/src/App.vue"
  },
  "otools-excalidraw": {
    "id": "otools-excalidraw",
    "label": "Excalidraw",
    "family": "Canvas",
    "kind": "whiteboard",
    "action": "添加演示矩形",
    "expected": "新矩形",
    "navigation": [
      "选择",
      "矩形",
      "箭头",
      "文字"
    ],
    "source": "plugins/otools-excalidraw/src/App.vue"
  },
  "mind-map-free": {
    "id": "mind-map-free",
    "label": "思维导图",
    "family": "Canvas",
    "kind": "mindmap",
    "action": "插入演示子节点",
    "expected": "新想法",
    "navigation": [
      "大纲",
      "主题",
      "样式",
      "导出"
    ],
    "source": "plugins/mind-map/src/App.vue"
  },
  "facepack": {
    "id": "facepack",
    "label": "Facepack 表情包",
    "family": "Canvas",
    "kind": "meme",
    "action": "搜索示例表情",
    "expected": "找到 3 个",
    "navigation": [
      "表情搜索",
      "空白制作",
      "GIF 快编"
    ],
    "source": "plugins/facepack/src/App.vue"
  },
  "otools-audio": {
    "id": "otools-audio",
    "label": "AudioLab",
    "family": "Studio",
    "kind": "audio",
    "action": "播放演示音频",
    "expected": "播放中",
    "navigation": [
      "素材库",
      "轨道",
      "混音器",
      "导出"
    ],
    "source": "plugins/otools-audio/src/App.vue"
  },
  "gif": {
    "id": "gif",
    "label": "GIF 动图制作",
    "family": "Studio",
    "kind": "gif",
    "action": "添加示例帧",
    "expected": "4 帧",
    "navigation": [
      "项目",
      "素材",
      "逐帧编辑",
      "导出"
    ],
    "source": "plugins/gif/src/App.vue"
  },
  "otools-recording": {
    "id": "otools-recording",
    "label": "屏幕录制",
    "family": "Studio",
    "kind": "recording",
    "action": "开始模拟录制",
    "expected": "录制中",
    "navigation": [
      "区域录制",
      "屏幕",
      "摄像头",
      "录制历史"
    ],
    "source": "plugins/otools-recording/src/App.vue"
  },
  "otools-seal-play": {
    "id": "otools-seal-play",
    "label": "电子印章",
    "family": "Utility",
    "kind": "seal",
    "action": "生成演示印章",
    "expected": "印章预览",
    "navigation": [
      "公司章",
      "合同章",
      "个人章"
    ],
    "source": "plugins/otools-seal-play/src/App.vue"
  },
  "faith-gongde-plus": {
    "id": "faith-gongde-plus",
    "label": "功德+1",
    "family": "Utility",
    "kind": "merit",
    "action": "敲一下演示木鱼",
    "expected": "累计 1",
    "navigation": [
      "木鱼",
      "祈福",
      "累计记录"
    ],
    "source": "plugins/gongde-plus/src/App.vue"
  },
  "otools-reqwall": {
    "id": "otools-reqwall",
    "label": "需求墙",
    "family": "Utility",
    "kind": "requests",
    "action": "支持这个演示需求",
    "expected": "13",
    "navigation": [
      "全部需求",
      "功能",
      "优化",
      "修复",
      "发布需求"
    ],
    "source": "plugins/otools-reqwall/src/App.vue"
  },
  "otools-starfish": {
    "id": "otools-starfish",
    "label": "海星工具箱",
    "family": "Utility",
    "kind": "toolbox",
    "action": "格式化演示 JSON",
    "expected": "格式化完成",
    "navigation": [
      "JSON",
      "Base64",
      "时间戳",
      "URL 编解码"
    ],
    "source": "plugins/otools-starfish/src/App.vue"
  },
  "otools-git": {
    "id": "otools-git",
    "family": "existing"
  },
  "otools-dbm": {
    "id": "otools-dbm",
    "family": "existing"
  },
  "otools-scrcpy": {
    "id": "otools-scrcpy",
    "family": "existing"
  },
  "market": {
    "id": "market",
    "family": "existing"
  }
};
