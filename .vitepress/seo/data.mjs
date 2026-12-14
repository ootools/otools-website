/**
 * 全站 SEO / GEO 数据源（构建期使用，Node 环境）。
 *
 * ⚠️ 为什么数据放在这里而不是 locale JSON：
 *  - **竞品关键词**是语言无关的产品名（phpstudy / mqttx …），放locale 会污染翻译；
 *  - **品类长尾词**必须逐语言写死，运行时从页面组件里凑不出来；
 *  - 这一层同时被 `transformPageData`（写进 HTML head）和 `scripts/gen-seo.mjs`
 *    （写 sitemap / llms.txt）消费，两边共用一份定义，不会互相脱节。
 *
 * 竞品词的作用：用户搜「phpstudy 替代」「mqttx alternative」时能命中我们。
 * 这是长尾流量里转化最高的一类词，必须显式写出来，不要指望正文里自然出现。
 */

/** 语言前缀 → hreflang。与 .vitepress/config.ts 的 locales 一致。 */
export const LOCALES = [
  { prefix: '', hreflang: 'zh-CN', ogLocale: 'zh_CN' },
  { prefix: 'en', hreflang: 'en-US', ogLocale: 'en_US' },
  { prefix: 'ja', hreflang: 'ja-JP', ogLocale: 'ja_JP' },
  { prefix: 'ko', hreflang: 'ko-KR', ogLocale: 'ko_KR' },
  { prefix: 'fr', hreflang: 'fr-FR', ogLocale: 'fr_FR' },
  { prefix: 'es', hreflang: 'es-ES', ogLocale: 'es_ES' },
  { prefix: 'de', hreflang: 'de-DE', ogLocale: 'de_DE' },
  { prefix: 'ru', hreflang: 'ru-RU', ogLocale: 'ru_RU' },
];

/**
 * 「X 替代」这个句式必须逐语言写。
 * 直接拼 `${竞品} 替代` 会让德语页的 keywords 里出现中文（构建产物实测过）。
 */
export const VS_FORMAT = {
  '': '${c} 替代',
  en: '${c} alternative',
  ja: '${c} 代替',
  ko: '${c} 대안',
  fr: 'alternative à ${c}',
  es: 'alternativa a ${c}',
  de: '${c} Alternative',
  ru: 'альтернатива ${c}',
};

export const LOCALE_BY_PREFIX = Object.fromEntries(LOCALES.map((l) => [l.prefix, l]));

/** 相对路径 → 语言前缀。第一段命中 locales 就是该语言，否则算根（中文）。 */
export function localePrefixOf(relativePath) {
  const first = String(relativePath).split('/')[0];
  return LOCALES.some((l) => l.prefix && l.prefix === first) ? first : '';
}

/**
 * 每个插件的 SEO 档案。
 *
 * - `competitors`：竞品/替代品关键词，产品名本身不翻译，8 语言共用。
 * - `terms`：品类长尾词 + **品牌修饰词**（如「Git 客户端」/「Git client」），
 *   必须**逐语言**给全：搜索行为是语言相关的，
 *   而硬编码中文品牌词会漏进德语/日语页的 keywords（构建产物实测过）。
 * - `advantages`：对比优势，写给 llms.txt 与 JSON-LD 的 ItemList，
 *   AI 检索尤其吃「A 相比 B 好在哪」这种显式对比。
 */
export const PLUGIN_SEO = {
  'otools-git': {
    name: 'Git',
    competitors: [
      'SourceTree', 'GitKraken', 'GitHub Desktop', 'TortoiseGit',
      'Fork', 'Tower', 'Git Extensions', 'Lazygit', 'git-credential-manager',
    ],
    terms: {
      '': ['Git 插件', 'Git 独立版', 'Git 客户端', 'Git 图形化界面', 'Git 可视化工具', 'Git 仓库管理', 'Git 提交历史查看', 'Git 分支管理', 'Git 冲突解决工具', 'Git 桌面客户端'],
      en: ['Git plugin', 'Git standalone', 'git gui client', 'git desktop app', 'git client', 'git gui', 'git desktop client', 'git repository manager', 'git history viewer', 'git branch manager', 'git conflict resolver', 'git gui windows'],
      ja: ['Git プラグイン', 'Git 独立版', 'git クライアント Windows', 'git クライアント', 'git GUI', 'git 可視化ツール', 'git リポジトリ管理', 'git 履歴閲覧', 'git ブランチ管理', 'git デスクトップ'],
      ko: ['Git 플러그인', 'Git 독립형', 'git 클라이언트 Windows', 'git 클라이언트', 'git GUI', 'git 시각화 도구', 'git 저장소 관리', 'git 기록 보기', 'git 브랜치 관리', 'git 데스크톱'],
      fr: ['plugin git', 'git autonome', 'client git windows', 'outil git', 'client git', 'interface graphique git', 'outil git visuel', 'gestionnaire de dépôt git', 'historique git', 'gestion des branches git'],
      es: ['plugin git', 'git independiente', 'cliente git windows', 'herramienta git', 'cliente git', 'interfaz gráfica git', 'herramienta visual git', 'gestor de repositorios git', 'historial git', 'gestor de ramas git'],
      de: ['git plugin', 'git eigenständig', 'git client windows', 'git werkzeug', 'git client', 'git gui', 'visuelles git tool', 'git repository manager', 'git verlauf ansehen', 'git branch verwaltung'],
      ru: ['git плагин', 'git автономный', 'git клиент windows', 'инструмент git', 'git клиент', 'git gui', 'визуальный git инструмент', 'менеджер репозиториев', 'история git', 'управление ветками git'],
    },
    advantages: [
      '不依赖 Java/JRE 的原生桌面实现，启动即用，不需要像 Eclipse 系工具那样先配 JDK。',
      '仓库列表、提交历史、文件树、Diff、终端四合一，同屏完成「看改动 → 写命令 → 再看结果」，不必在多个窗口间来回切。',
      '每个功能都有独立版可下载，能单独当纯 Git GUI 用，不必先装整个平台。',
      '支持 SSH / HTTPS 凭据管理、签名提交与 .gitignore 可视化编辑，新仓库上手不需要背命令。',
    ],
  },

  'otools-dbm': {
    name: 'DBM',
    competitors: [
      'Navicat', 'DBeaver', 'DataGrip', 'HeidiSQL', 'Sequel Pro',
      'TablePlus', 'Beekeeper Studio', 'phpMyAdmin', 'Adminer', 'Toad for Oracle',
    ],
    terms: {
      '': ['DBM 插件', '数据库管理插件', '数据库客户端独立版', '数据库管理工具', 'SQL 客户端', 'SQL 查询工具', 'MySQL 客户端', 'PostgreSQL 客户端', 'SQLite 可视化工具', '数据库图形化界面', 'SQL 脚本编辑器', '数据库连接管理'],
      en: ['DBM plugin', 'database plugin', 'standalone database client', 'db admin tool', 'database management tool', 'sql client', 'sql query tool', 'mysql client', 'postgresql client', 'sqlite gui', 'database gui', 'sql script editor', 'db connection manager'],
      ja: ['DBM プラグイン', 'データベース プラグイン', 'DB クライアント 独立版', 'データベース管理ツール', 'SQL クライアント', 'SQL クエリツール', 'MySQL クライアント', 'PostgreSQL クライアント', 'SQLite GUI', 'DB 接続管理'],
      ko: ['DBM 플러그인', '데이터베이스 플러그인', '독립형 DB 클라이언트', '데이터베이스 관리 도구', 'SQL 클라이언트', 'SQL 질의 도구', 'MySQL 클라이언트', 'PostgreSQL 클라이ян트', 'SQLite GUI', 'DB 연결 관리'],
      fr: ['plugin dbm', 'plugin base de données', 'client base de données autonome', 'outil de gestion de base de données', 'client SQL', 'outil de requête SQL', 'client MySQL', 'client PostgreSQL', 'interface SQLite', 'gestionnaire de connexions'],
      es: ['plugin dbm', 'plugin de base de datos', 'cliente de base de datos independiente', 'herramienta de gestión de bases de datos', 'cliente SQL', 'herramienta de consultas SQL', 'cliente MySQL', 'cliente PostgreSQL', 'interfaz SQLite', 'gestor de conexiones'],
      de: ['dbm plugin', 'datenbank plugin', 'eigenständiger datenbank client', 'Datenbankverwaltungstool', 'SQL-Client', 'SQL-Abfragewerkzeug', 'MySQL-Client', 'PostgreSQL-Client', 'SQLite-GUI', 'Datenbankverbindungen'],
      ru: ['плагин dbm', 'плагин баз данных', 'автономный клиент бд', 'менеджер баз данных', 'sql клиент', 'инструмент sql запросов', 'mysql клиент', 'postgresql клиент', 'sqlite gui', 'управление подключениями'],
    },
    advantages: [
      '单文件多数据库：一个工作区同时挂MySQL / PostgreSQL / SQLite / SQL Server 等十六种数据库，切换不用换软件。',
      '表结构页把「新增 / 修改 / 删除」三种状态并排展示，改字段前就能确认影响面，比逐条点开确认快得多。',
      '查询页支持多结果集并排对比，JSON 结果自动格式化，调试存储过程与复杂 join 时不用先手工整理输出。',
      '内置备份与导出到文件的能力，备份链路不依赖额外的命令行工具。',
    ],
  },

  'otools-term': {
    name: 'Term',
    competitors: [
      'Xshell', 'MobaXterm', 'FinalShell', 'PuTTY', 'SecureCRT',
      'Tabby', 'WezTerm', 'Electerm', 'Royal TS', 'Termius', 'WinSCP', 'Termscp',
    ],
    terms: {
      '': ['Term 插件', 'SSH 工具插件', '终端插件独立版', 'SSH 客户端', 'SFTP 客户端', '终端模拟器', '远程登录工具', 'SSH 终端', '端口转发工具', '批量 SSH 管理', 'Linux 远程桌面客户端'],
      en: ['Term plugin', 'ssh tool plugin', 'standalone terminal app', 'ssh terminal client', 'ssh client', 'sftp client', 'terminal emulator', 'remote login tool', 'ssh terminal', 'port forwarding tool', 'ssh session manager', 'linux remote desktop client'],
      ja: ['Term プラグイン', 'SSH ツール プラグイン', 'ターミナル 独立版', 'SSH クライアント', 'SFTP クライアント', 'ターミナルエミュレータ', 'リモートログイン', 'ポートフォワーディング', 'SSH セッション管理'],
      ko: ['Term 플러그인', 'ssh 도구 플러그인', '독립형 터미널 앱', 'ssh 클라이언트', 'sftp 클라이언트', '터미널 에뮬레이터', '원격 로그인', '포트 포워딩', 'ssh 세션 관리'],
      fr: ['plugin term', 'plugin ssh', 'terminal autonome', 'client ssh windows', 'client ssh', 'client sftp', 'émulateur de terminal', 'outil de connexion à distance', 'transfert de port', 'gestionnaire de sessions ssh'],
      es: ['plugin term', 'plugin ssh', 'terminal independiente', 'cliente ssh windows', 'cliente ssh', 'cliente sftp', 'emulador de terminal', 'herramienta de acceso remoto', 'redirección de puertos', 'gestor de sesiones ssh'],
      de: ['term plugin', 'ssh werkzeug plugin', 'eigenständiges terminal', 'ssh client windows', 'ssh client', 'sftp client', 'terminal emulator', 'fernzugriff werkzeug', 'portweiterleitung', 'ssh sitzungsverwaltung'],
      ru: ['плагин term', 'плагин ssh', 'автономный терминал', 'ssh клиент windows', 'ssh клиент', 'sftp клиент', 'эмулятор терминала', 'инструмент удалённого доступа', 'проброс портов', 'менеджер ssh сессий'],
    },
    advantages: [
      'SSH 与 SFTP 同一个窗口：左侧远程文件树、右侧终端，拖拽上传的同时能敲命令看结果，不用在两个工具间来回切。',
      '会话配置集中管理，主机、端口、账号、密钥分组保存，新机器接入只需填一次。',
      '端口转发可视化配置，本地服务（数据库、调试端口）可以直接映射到远程，省掉手写 ssh -L 的记忆负担。',
      '终端渲染与文件传输走不同的并发通道，大文件传输不会把交互式命令卡住。',
    ],
  },

  'otools-mqtt': {
    name: 'MQTT',
    competitors: [
      'MQTTX', 'EQMX', 'MQTT Explorer', 'MQTTBox', 'HiveMQ MQTT Explorer',
      'Mosquitto', 'EMQX', 'Charles', 'Wireshark', 'mqtt.js',
    ],
    terms: {
      '': ['MQTT 插件', 'MQTT 调试插件', 'MQTT 客户端独立版', 'MQTT 客户端', 'MQTT 调试工具', 'MQTT 消息查看工具', 'MQTT 订阅工具', 'MQTT 5.0 客户端', '物联网调试工具', 'MQTT 主题树', 'MQTT 消息重放'],
      en: ['MQTT plugin', 'MQTT debugging plugin', 'standalone MQTT client', 'MQTTX alternative', 'MQTT client for Windows', 'mqtt client', 'mqtt debugger', 'mqtt message viewer', 'mqtt subscribe tool', 'mqtt 5.0 client', 'iot debugging tool', 'mqtt topic tree', 'mqtt message replay', 'mqttx alternative', 'mqtt explorer alternative'],
      ja: ['MQTT プラグイン', 'MQTT デバッグ プラグイン', 'MQTT クライアント 独立版', 'MQTTX 代替', 'MQTT クライアント', 'MQTT デバッグツール', 'MQTT メッセージビューア', 'MQTT 購読ツール', 'MQTT 5.0 クライアント', 'IoT 開発ツール'],
      ko: ['MQTT 플러그인', 'MQTT 디버깅 플러그인', '독립형 MQTT 클라이언트', 'MQTTX 대안', 'mqtt 클라이언트', 'mqtt 디버깅 도구', 'mqtt 메시지 뷰어', 'mqtt 구독 도구', 'mqtt 5.0 클라이언트', 'iot 개발 도구', 'mqttx 대체'],
      fr: ['plugin mqtt', 'plugin de débogage mqtt', 'client mqtt autonome', 'alternative MQTTX', 'client mqtt', 'outil de débogage mqtt', 'visualiseur de messages mqtt', 'outil d’abonnement mqtt', 'client mqtt 5.0', 'outil de développement iot', 'alternative à mqttx'],
      es: ['plugin mqtt', 'plugin de depuración mqtt', 'cliente mqtt independiente', 'alternativa a MQTTX', 'cliente mqtt', 'herramienta de depuración mqtt', 'visor de mensajes mqtt', 'herramienta de suscripción mqtt', 'cliente mqtt 5.0', 'herramienta de desarrollo iot', 'alternativa a mqttx'],
      de: ['mqtt plugin', 'mqtt debug plugin', 'eigenständiger mqtt client', 'mqttx alternative', 'mqtt client', 'mqtt debug werkzeug', 'mqtt nachrichten viewer', 'mqtt abonnement werkzeug', 'mqtt 5.0 client', 'iot entwicklungswerkzeug'],
      ru: ['плагин mqtt', 'плагин отладки mqtt', 'автономный mqtt клиент', 'альтернатива MQTTX', 'mqtt клиент', 'инструмент отладки mqtt', 'просмотр сообщений mqtt', 'инструмент подписки mqtt', 'mqtt 5.0 клиент', 'инструмент разработки iot', 'альтернатива mqttx'],
    },
    advantages: [
      '会话打开即见消息流：连接、会话、订阅树、消息日志在同一视图里，不用先点开一堆标签才能开始调试。',
      '载荷多格式解析：纯文本 / JSON / Base64 / Hex / CBOR 一键切换，JSON 自动格式化，硬件上报的十六进制包不用手工解码。',
      '历史消息一键重发到任意主题，复现「偶发上报」类问题不必再去生产环境捞包。',
      '支持 MQTT 3.1.1 与 5.0、TLS 与遗嘱消息，Broker 侧差异不用换客户端验证。',
      '开源免费且跨平台，Windows / macOS 行为一致，不必为一台机器单独换工具。',
    ],
  },

  'otools-ftp': {
    name: 'FTP',
    competitors: [
      'FileZilla', 'WinSCP', 'FlashFXP', 'Xftp', 'Cyberduck',
      'Transmit', 'Total Commander', 'Termius', 'ForkLift',
    ],
    terms: {
      '': ['FTP 插件', 'FTP 客户端插件', '文件传输工具独立版', 'FTP 客户端', 'SFTP 客户端', '文件传输工具', 'FTP 上传下载工具', 'FTP 断点续传', '远程文件管理器', '批量文件上传'],
      en: ['FTP plugin', 'FTP client plugin', 'standalone file transfer tool', 'FTP client for Windows', 'ftp client', 'sftp client', 'file transfer tool', 'ftp upload download tool', 'ftp resume transfer', 'remote file manager', 'bulk file upload'],
      ja: ['FTP プラグイン', 'FTP クライアント プラグイン', 'ファイル転送 独立版', 'FTP クライアント', 'SFTP クライアント', 'ファイル転送ツール', 'FTP アップロード', 'リモートファイルマネージャー', '批量アップロード'],
      ko: ['FTP 플러그인', 'FTP 클라이언트 플러그인', '독립형 파일 전송 도구', 'ftp 클라이언트', 'sftp 클라이언트', '파일 전송 도구', 'ftp 업로드 다운로드', '원격 파일 관리자', '대량 업로드'],
      fr: ['plugin ftp', 'plugin client ftp', 'outil de transfert autonome', 'client ftp windows', 'client ftp', 'client sftp', 'outil de transfert de fichiers', 'outil de téléchargement ftp', 'reprise de transfert', 'gestionnaire de fichiers distant'],
      es: ['plugin ftp', 'plugin de cliente ftp', 'herramienta de transferencia independiente', 'cliente ftp windows', 'cliente ftp', 'cliente sftp', 'herramienta de transferencia de archivos', 'herramienta de subida ftp', 'reanudar transferencia', 'gestor de archivos remoto'],
      de: ['ftp plugin', 'ftp client plugin', 'eigenständiges übertragungswerkzeug', 'ftp client windows', 'ftp client', 'sftp client', 'dateiübertragungswerkzeug', 'ftp upload werkzeug', 'übertrag fortsetzen', 'entfernter dateimanager'],
      ru: ['плагин ftp', 'плагин ftp клиента', 'автономный инструмент передачи', 'ftp клиент windows', 'ftp клиент', 'sftp клиент', 'инструмент передачи файлов', 'загрузка файлов по ftp', 'возобновление передачи', 'удалённый файловый менеджер'],
    },
    advantages: [
      'FTP 与 SFTP 同一套双栏文件管理界面，切换协议不用换软件，也不用重新适应两套快捷键。',
      '队列 + 断点续传：大批量上传中断后从断点继续，不用整包重来。',
      'TLS / FTPS / SSH 密钥等安全选项直接写在连接配置里，公司内网要求加密时不用另想办法。',
      '可独立下载运行，不占平台资源，也不需要常驻后台服务。',
    ],
  },

  'otools-servrun': {
    name: 'Env',
    competitors: [
      'phpstudy', 'phpStudy', 'phpenv', 'wampserver', 'WampServer',
      'xampp', 'XAMPP', 'laragon', 'MAMP', 'ServBay', '宝塔面板',
      'btpanel', '小皮狼', 'Docker Desktop',
    ],
    terms: {
      '': ['Env 插件', 'ServRun 插件', 'phpstudy 替代品', 'phpStudy 替代', 'xampp 替代', 'wampserver 替代', '本地服务管理面板', 'phpstudy 替代', 'phpStudy 替代品', 'php 环境搭建工具', '本地服务器管理面板', 'Nginx 管理工具', 'MySQL 管理工具', 'Redis 管理工具', 'PHP 多版本管理', '虚拟主机管理工具', '一键启停服务', '本地开发环境'],
      en: ['Env plugin', 'ServRun plugin', 'phpstudy replacement', 'xampp replacement', 'wampserver alternative', 'local services dashboard', 'php dev environment manager', 'phpstudy alternative', 'phpenv alternative', 'xampp alternative', 'local server manager', 'php development environment', 'nginx management tool', 'mysql management tool', 'redis management tool', 'php version manager', 'virtual host manager', 'one click service start stop'],
      ja: ['Env プラグイン', 'ServRun プラグイン', 'phpstudy 代替ソフト', 'xampp 代替', 'ローカル サービス パネル', 'phpstudy 代替', 'ローカル サーバー 管理', 'php 開発環境構築', 'nginx 管理ツール', 'mysql 管理ツール', 'php バージョン管理', '仮想ホスト管理', 'サービス 一括 起動 停止'],
      ko: ['Env 플러그인', 'ServRun 플러그인', 'phpstudy 대체', 'xampp 대체', '로컬 서비스 대시보드', 'phpstudy 대안', 'xampp 대안', '로컬 서버 관리', 'php 개발 환경 구축', 'nginx 관리 도구', 'mysql 관리 도구', 'php 버전 관리', '가상 호스트 관리', '서비스 일괄 시작 중지'],
      fr: ['plugin env', 'plugin servrun', 'remplace phpstudy', 'alternative xampp', 'tableau de bord services locaux', 'alternative à phpstudy', 'alternative à xampp', 'alternative à wampserver', 'gestionnaire de serveur local', 'environnement de développement php', 'outil de gestion nginx', 'outil de gestion mysql', 'gestionnaire de versions php', 'gestionnaire de vhosts', 'démarrage arrêt à laクリック des services'],
      es: ['plugin env', 'plugin servrun', 'reemplazo de phpstudy', 'alternativa a xampp', 'panel de servicios locales', 'alternativa a phpstudy', 'alternativa a wampserver', 'gestor de servidor local', 'entorno de desarrollo php', 'herramienta de gestión nginx', 'herramienta de gestión mysql', 'gestor de versiones php', 'gestor de vhosts'],
      de: ['env plugin', 'servrun plugin', 'phpstudy ersatz', 'xampp alternative', 'dashboard lokale dienste', 'phpstudy alternative', 'wampserver alternative', 'lokaler server manager', 'php entwicklungsumgebung', 'nginx verwaltungswerkzeug', 'mysql verwaltungswerkzeug', 'php versionsverwaltung', 'vhost verwaltung'],
      ru: ['плагин env', 'плагин servrun', 'замена phpstudy', 'альтернатива xampp', 'панель локальных сервисов', 'альтернатива phpstudy', 'альтернатива wampserver', 'менеджер локального сервера', 'среда разработки php', 'инструмент управления nginx', 'инструмент управления mysql', 'управление версиями php', 'управление виртуальными хостами'],
    },
    advantages: [
      '不只是「装环境」：安装状态、运行状态、监听端口与版本号集中在一张面板里，哪几个服务没起来一眼看到。',
      'Nginx 虚拟主机可视化编辑，域名、根目录、SSL 证书在同一处配置，不用改完配置再去验证文件语法。',
      'PHP 多版本共存与切换，Composer 版本检测与更新内置，兼容性调试时不用反复重装整个环境。',
      '服务配置文件可在线浏览与编辑，改完能一键回滚，改坏了不用凭记忆复原。',
      '不需要额外常驻的容器运行时或面板服务，纯本地进程管理，启动快、占用低。',
    ],
  },

  'otools-scrcpy': {
    name: 'Android Mirror',
    competitors: [
      'scrcpy', 'Vysor', 'ApowerMirror', 'AirDroid', 'AnyDesk',
      'TeamViewer', '向日葵', 'ToDesk', 'LetsView', 'Samsung DeX', 'Mirroid',
    ],
    terms: {
      '': ['投屏插件', '安卓投屏工具', 'Android Mirror 插件', '免 ROOT 投屏', '安卓投屏', 'Android 投屏软件', '手机投屏电脑', '安卓远程控制', 'adb 投屏工具', '安卓设备控制工具', '手机屏幕映射电脑'],
      en: ['mirror plugin', 'android mirroring tool', 'Android Mirror plugin', 'scrcpy alternative', 'no-root android mirroring', 'android mirroring', 'android screen mirror', 'mirror phone to pc', 'android remote control', 'scrcpy gui', 'adb screen mirror tool', 'android device manager'],
      ja: ['ミラーリング プラグイン', 'Android ミラーリング ツール', 'scrcpy 代替', 'root 不要 ミラー', 'Android ミラーリング', '安卓 投屏 ツール', 'スマホ 画面 パソコン 投影', 'Android リモート 操作', 'scrcpy GUI'],
      ko: ['미러링 플러그인', '안드로이드 미러링 도구', 'scrcpy 대안', '루트 불필요 미러링', '안드로이드 미러링', '핸드폰 화면 pc 투영', '안드로이드 원격 제어', 'scrcpy gui', 'adb 화면 미러링'],
      fr: ['plugin de miroitage', 'outil de miroir android', 'alternative scrcpy', 'miroir sans root', 'miroir android', 'écran android vers pc', 'télécommande android', 'miroir scrcpy', 'gestionnaire d’appareils android'],
      es: ['plugin de espejo', 'herramienta de espejo android', 'alternativa a scrcpy', 'espejo sin root', 'espejo android', 'pantalla android a pc', 'control remoto android', 'espejo scrcpy', 'gestor de dispositivos android'],
      de: ['spiegelungs plugin', 'android spiegelung werkzeug', 'scrcpy alternative', 'spiegeln ohne root', 'android spiegelung', 'handy bild auf pc', 'android fernsteuerung', 'scrcpy gui', 'android geräteverwaltung'],
      ru: ['плагин зеркалирования', 'инструмент зеркала android', 'альтернатива scrcpy', 'зеркалирование без root', 'зеркалирование android', 'экран android на пк', 'удалённое управление android', 'scrcpy gui', 'управление устройствами android'],
    },
    advantages: [
      '基于开源 scrcpy 链路，不依赖投屏软件自带的私有服务，也不需要账号登录或付费解锁。',
      '图形化设备列表代替反复敲 adb connect，设备多的时候切换成本明显更低。',
      '控制与画面同步在同一窗口，演示、调试、录屏场景都能直接用。',
      '可独立版运行，与其他 OTools 工具互不依赖。',
    ],
  },
  'facepack': {
    name: 'Facepack',
    competitors: [],
    terms: {"":["Facepack 插件","Facepack 客户端","Facepack 表情包","facepack"],"en":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"],"ja":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"],"ko":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"],"fr":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"],"es":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"],"de":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"],"ru":["Facepack plugin","Facepack desktop app","Facepack 表情包","facepack"]},
    advantages: [
      'Facepack 表情包，把常用工作装进 OTools 工作台',
      '多源表情搜索、空白表情制作和 GIF 快编导出。',
    ],
  },
  'faith-gongde-plus': {
    name: '功德+1',
    competitors: [],
    terms: {"":["功德+1 插件","功德+1 客户端","功德+1","faith-gongde-plus"],"en":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"],"ja":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"],"ko":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"],"fr":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"],"es":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"],"de":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"],"ru":["功德+1 plugin","功德+1 desktop app","功德+1","faith-gongde-plus"]},
    advantages: [
      '功德+1，把常用工作装进 OTools 工作台',
      '选择不同信仰场景，在各自的法器或象征物上点击一次，完成一次本地持久化的功德+1。',
    ],
  },
  'gif': {
    name: 'GIF',
    competitors: [],
    terms: {"":["GIF 插件","GIF 客户端","GIF 动图制作","gif"],"en":["GIF plugin","GIF desktop app","GIF 动图制作","gif"],"ja":["GIF plugin","GIF desktop app","GIF 动图制作","gif"],"ko":["GIF plugin","GIF desktop app","GIF 动图制作","gif"],"fr":["GIF plugin","GIF desktop app","GIF 动图制作","gif"],"es":["GIF plugin","GIF desktop app","GIF 动图制作","gif"],"de":["GIF plugin","GIF desktop app","GIF 动图制作","gif"],"ru":["GIF plugin","GIF desktop app","GIF 动图制作","gif"]},
    advantages: [
      'GIF 动图制作，把常用工作装进 OTools 工作台',
      'GIF、视频、图片序列导入，逐帧时间线编辑与工程二次导出。',
    ],
  },
  'kelp-qrcode': {
    name: 'QRCode',
    competitors: [],
    terms: {"":["QRCode 插件","QRCode 客户端","海带二维码","kelp-qrcode"],"en":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"],"ja":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"],"ko":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"],"fr":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"],"es":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"],"de":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"],"ru":["QRCode plugin","QRCode desktop app","海带二维码","kelp-qrcode"]},
    advantages: [
      '海带二维码，把二维码生成装进 OTools 工作台',
      '输入一段短文本，生成网页内的二维码预览。',
    ],
  },
  'mind-map-free': {
    name: '思维导图',
    competitors: [],
    terms: {"":["思维导图 插件","思维导图 客户端","思维导图","mind-map-free"],"en":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"],"ja":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"],"ko":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"],"fr":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"],"es":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"],"de":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"],"ru":["思维导图 plugin","思维导图 desktop app","思维导图","mind-map-free"]},
    advantages: [
      '思维导图，把常用工作装进 OTools 工作台',
      '开源思维导图，完整官方 UI + 胶囊风格界面，内置「青瓷」主题（釉面开片 + 青花瓷器剪影背景），支持多格式导入导出。',
    ],
  },
  'otools-ai-switch': {
    name: 'AI Switch · AI本地网关',
    competitors: [],
    terms: {"":["AI Switch · AI本地网关 插件","AI Switch · AI本地网关 客户端","AI Switch · AI本地网关","otools-ai-switch"],"en":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"],"ja":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"],"ko":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"],"fr":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"],"es":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"],"de":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"],"ru":["AI Switch · AI本地网关 plugin","AI Switch · AI本地网关 desktop app","AI Switch · AI本地网关","otools-ai-switch"]},
    advantages: [
      'AI Switch · AI本地网关，把模型网关装进 OTools 工作台',
      '统一管理 AI 账号、模型路由和客户端接入，提供本地 AI 接口、用量统计、MCP 与 Skills 管理。',
    ],
  },
  'otools-aigv': {
    name: 'Novella Studio',
    competitors: [],
    terms: {"":["Novella Studio 插件","Novella Studio 客户端","AI 漫剧创作","otools-aigv"],"en":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"],"ja":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"],"ko":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"],"fr":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"],"es":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"],"de":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"],"ru":["Novella Studio plugin","Novella Studio desktop app","AI 漫剧创作","otools-aigv"]},
    advantages: [
      'AI 漫剧创作，把内容策划装进 OTools 工作台',
      '从一句话梗概切出可检查的镜头卡片。',
    ],
  },
  'otools-aimp': {
    name: 'AIMP Writer',
    competitors: [],
    terms: {"":["AIMP Writer 插件","AIMP Writer 客户端","公众号AI助手","otools-aimp"],"en":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"],"ja":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"],"ko":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"],"fr":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"],"es":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"],"de":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"],"ru":["AIMP Writer plugin","AIMP Writer desktop app","公众号AI助手","otools-aimp"]},
    advantages: [
      '公众号AI助手，把常用工作装进 OTools 工作台',
      'AI 公众号写作工作台，支持策划、流式生成、去 AI 化和配图。',
    ],
  },
  'otools-almanac': {
    name: 'Chronos Almanac',
    competitors: [],
    terms: {"":["Chronos Almanac 插件","Chronos Almanac 客户端","岁纪 · 万年历与倒数日","otools-almanac"],"en":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"],"ja":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"],"ko":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"],"fr":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"],"es":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"],"de":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"],"ru":["Chronos Almanac plugin","Chronos Almanac desktop app","岁纪 · 万年历与倒数日","otools-almanac"]},
    advantages: [
      '岁纪 · 万年历与倒数日，把日历管理装进 OTools 工作台',
      '展示本地固定日期的日历信息。',
    ],
  },
  'otools-audio': {
    name: 'AudioLab',
    competitors: [],
    terms: {"":["AudioLab 插件","AudioLab 客户端","AudioLab","otools-audio"],"en":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"],"ja":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"],"ko":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"],"fr":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"],"es":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"],"de":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"],"ru":["AudioLab plugin","AudioLab desktop app","AudioLab","otools-audio"]},
    advantages: [
      'AudioLab，把音频处理装进 OTools 工作台',
      '音频剪辑与工程。',
    ],
  },
  'otools-cad-viewer': {
    name: 'CAD 查看器',
    competitors: [],
    terms: {"":["CAD 查看器 插件","CAD 查看器 客户端","CAD 查看器","otools-cad-viewer"],"en":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"],"ja":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"],"ko":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"],"fr":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"],"es":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"],"de":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"],"ru":["CAD 查看器 plugin","CAD 查看器 desktop app","CAD 查看器","otools-cad-viewer"]},
    advantages: [
      'CAD 查看器，把矢量绘图装进 OTools 工作台',
      '在 OTools 中查看 DXF / DWG CAD 图纸，支持矢量解析、DWG 原生预览、缩放、平移和暗色画布。',
    ],
  },
  'otools-cftunnel': {
    name: 'CFTunnel',
    competitors: [],
    terms: {"":["CFTunnel 插件","CFTunnel 客户端","CFTunnel","otools-cftunnel"],"en":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"],"ja":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"],"ko":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"],"fr":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"],"es":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"],"de":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"],"ru":["CFTunnel plugin","CFTunnel desktop app","CFTunnel","otools-cftunnel"]},
    advantages: [
      'CFTunnel，把常用工作装进 OTools 工作台',
      'Cloudflare Tunnel 管理。',
    ],
  },
  'otools-clipboard': {
    name: 'Clipboard History',
    competitors: [],
    terms: {"":["Clipboard History 插件","Clipboard History 客户端","剪贴板历史","otools-clipboard"],"en":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"],"ja":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"],"ko":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"],"fr":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"],"es":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"],"de":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"],"ru":["Clipboard History plugin","Clipboard History desktop app","剪贴板历史","otools-clipboard"]},
    advantages: [
      '剪贴板历史，把剪贴板管理装进 OTools 工作台',
      '保存文本与图片剪贴板历史，支持搜索、置顶、暂停，以及通过宿主按需同步。',
    ],
  },
  'otools-colorpicker': {
    name: 'Color Picker',
    competitors: [],
    terms: {"":["Color Picker 插件","Color Picker 客户端","屏幕取色","otools-colorpicker"],"en":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"],"ja":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"],"ko":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"],"fr":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"],"es":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"],"de":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"],"ru":["Color Picker plugin","Color Picker desktop app","屏幕取色","otools-colorpicker"]},
    advantages: [
      '屏幕取色，把颜色工具装进 OTools 工作台',
      '启动即进入原生全屏取色并自动复制，手动打开面板查看色卡、格式和最近颜色。',
    ],
  },
  'otools-concat': {
    name: 'Concat',
    competitors: [],
    terms: {"":["Concat 插件","Concat 客户端","Concat 剪辑","otools-concat"],"en":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"],"ja":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"],"ko":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"],"fr":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"],"es":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"],"de":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"],"ru":["Concat plugin","Concat desktop app","Concat 剪辑","otools-concat"]},
    advantages: [
      'Concat 剪辑，把时间线编辑装进 OTools 工作台',
      '本地优先的快剪视频编辑器：多轨时间线、剪切拼接、变速、文字与滤镜，离线导出 MP4。',
    ],
  },
  'otools-compositor': {
    name: '合成器专业版',
    competitors: [],
    terms: {"":["合成器专业版 插件","合成器专业版 客户端","合成器","otools-compositor"],"en":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"],"ja":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"],"ko":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"],"fr":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"],"es":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"],"de":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"],"ru":["合成器专业版 plugin","合成器专业版 desktop app","合成器","otools-compositor"]},
    advantages: [
      '合成器，把常用工作装进 OTools 工作台',
      '切换预置图层，查看合成器画布。',
    ],
  },
  'otools-container': {
    name: 'Podman Container',
    competitors: [],
    terms: {"":["Podman Container 插件","Podman Container 客户端","Podman容器","otools-container"],"en":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"],"ja":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"],"ko":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"],"fr":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"],"es":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"],"de":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"],"ru":["Podman Container plugin","Podman Container desktop app","Podman容器","otools-container"]},
    advantages: [
      'Podman容器，把常用工作装进 OTools 工作台',
      '管理 Podman 容器、镜像、卷、Compose 项目与 OpenClaw 工作区。',
    ],
  },
  'otools-crop': {
    name: 'CropStudio',
    competitors: [],
    terms: {"":["CropStudio 插件","CropStudio 客户端","截图","otools-crop"],"en":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"],"ja":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"],"ko":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"],"fr":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"],"es":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"],"de":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"],"ru":["CropStudio plugin","CropStudio desktop app","截图","otools-crop"]},
    advantages: [
      '截图，把常用工作装进 OTools 工作台',
      '截图框选、编辑与导出。',
    ],
  },
  'otools-cutout': {
    name: '抠图',
    competitors: [],
    terms: {"":["抠图 插件","抠图 客户端","抠图","otools-cutout"],"en":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"],"ja":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"],"ko":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"],"fr":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"],"es":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"],"de":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"],"ru":["抠图 plugin","抠图 desktop app","抠图","otools-cutout"]},
    advantages: [
      '抠图，把常用工作装进 OTools 工作台',
      '基于 macOS Vision API 进行图片抠图，支持拖拽对比原图和透明背景结果。',
    ],
  },
  'otools-daymark': {
    name: 'Daymark',
    competitors: [],
    terms: {"":["Daymark 插件","Daymark 客户端","朝夕 · 倒数日","otools-daymark"],"en":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"],"ja":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"],"ko":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"],"fr":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"],"es":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"],"de":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"],"ru":["Daymark plugin","Daymark desktop app","朝夕 · 倒数日","otools-daymark"]},
    advantages: [
      '朝夕 · 倒数日，把日历管理装进 OTools 工作台',
      '倒数日只保存在当前网页演示实例。',
    ],
  },
  'otools-disk': {
    name: 'DiskCleaner',
    competitors: [],
    terms: {"":["DiskCleaner 插件","DiskCleaner 客户端","蓝鲸磁盘助手","otools-disk"],"en":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"],"ja":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"],"ko":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"],"fr":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"],"es":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"],"de":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"],"ru":["DiskCleaner plugin","DiskCleaner desktop app","蓝鲸磁盘助手","otools-disk"]},
    advantages: [
      '蓝鲸磁盘助手，把常用工作装进 OTools 工作台',
      '扫描常见开发缓存与大体积目录，支持多路径勾选清理。',
    ],
  },
  'otools-doudizhu': {
    name: 'Fight the Landlord',
    competitors: [],
    terms: {"":["Fight the Landlord 插件","Fight the Landlord 客户端","斗地主","otools-doudizhu"],"en":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"],"ja":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"],"ko":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"],"fr":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"],"es":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"],"de":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"],"ru":["Fight the Landlord plugin","Fight the Landlord desktop app","斗地主","otools-doudizhu"]},
    advantages: [
      '斗地主，把卡牌游戏装进 OTools 工作台',
      '三人牌局只使用固定的网页样本。',
    ],
  },
  'otools-download': {
    name: 'Download',
    competitors: [],
    terms: {"":["Download 插件","Download 客户端","下载器","otools-download"],"en":["Download plugin","Download desktop app","下载器","otools-download"],"ja":["Download plugin","Download desktop app","下载器","otools-download"],"ko":["Download plugin","Download desktop app","下载器","otools-download"],"fr":["Download plugin","Download desktop app","下载器","otools-download"],"es":["Download plugin","Download desktop app","下载器","otools-download"],"de":["Download plugin","Download desktop app","下载器","otools-download"],"ru":["Download plugin","Download desktop app","下载器","otools-download"]},
    advantages: [
      '下载器，把常用工作装进 OTools 工作台',
      '支持 ed2k/bt/m3u8/网页视频解析选择下载的多协议下载器。',
    ],
  },
  'otools-draftcalc': {
    name: 'Draft Calculator',
    competitors: [],
    terms: {"":["Draft Calculator 插件","Draft Calculator 客户端","稿纸计算器","otools-draftcalc"],"en":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"],"ja":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"],"ko":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"],"fr":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"],"es":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"],"de":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"],"ru":["Draft Calculator plugin","Draft Calculator desktop app","稿纸计算器","otools-draftcalc"]},
    advantages: [
      '稿纸计算器，把算式验算装进 OTools 工作台',
      '稿纸上手写算式自动识别计算：四则、分数、乘方、根号，写完等号即出结果，验算自动打分。',
    ],
  },
  'otools-easel': {
    name: 'Easel',
    competitors: [],
    terms: {"":["Easel 插件","Easel 客户端","Easel 内容工坊","otools-easel"],"en":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"],"ja":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"],"ko":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"],"fr":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"],"es":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"],"de":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"],"ru":["Easel plugin","Easel desktop app","Easel 内容工坊","otools-easel"]},
    advantages: [
      'Easel 内容工坊，把常用工作装进 OTools 工作台',
      '画像驱动的社媒内容工作台（移植自 ZJU-REAL/Easel）：账号画像、技能库与发现/策划/创作对话，一条工作流做到成稿。',
    ],
  },
  'otools-easywsl': {
    name: 'EasyWSL',
    competitors: [],
    terms: {"":["EasyWSL 插件","EasyWSL 客户端","轻羽 EasyWSL","otools-easywsl"],"en":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"],"ja":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"],"ko":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"],"fr":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"],"es":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"],"de":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"],"ru":["EasyWSL plugin","EasyWSL desktop app","轻羽 EasyWSL","otools-easywsl"]},
    advantages: [
      '轻羽 EasyWSL，把虚拟机管理装进 OTools 工作台',
      '独立原生插件：在 Windows 上管理 WSL 发行版、.wslconfig 与常用命令。',
    ],
  },
  'otools-excalidraw': {
    name: 'Excalidraw',
    competitors: [],
    terms: {"":["Excalidraw 插件","Excalidraw 客户端","Excalidraw","otools-excalidraw"],"en":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"],"ja":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"],"ko":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"],"fr":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"],"es":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"],"de":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"],"ru":["Excalidraw plugin","Excalidraw desktop app","Excalidraw","otools-excalidraw"]},
    advantages: [
      'Excalidraw，把常用工作装进 OTools 工作台',
      '在 OTools 中直接打开 Excalidraw 白板，并提供外部打开与快速刷新入口。',
    ],
  },
  'otools-fanyi': {
    name: 'Fanyi',
    competitors: [],
    terms: {"":["Fanyi 插件","Fanyi 客户端","翻译集合","otools-fanyi"],"en":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"],"ja":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"],"ko":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"],"fr":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"],"es":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"],"de":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"],"ru":["Fanyi plugin","Fanyi desktop app","翻译集合","otools-fanyi"]},
    advantages: [
      '翻译集合，把常用工作装进 OTools 工作台',
      '九大在线翻译入口：顶部标签切换、站点开关配置；百度/搜狗/必应支持预填，其他站提供手动粘贴及浏览器兜底。',
    ],
  },
  'otools-feixingqi': {
    name: 'Aeroplane Chess',
    competitors: [],
    terms: {"":["Aeroplane Chess 插件","Aeroplane Chess 客户端","飞行棋","otools-feixingqi"],"en":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"],"ja":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"],"ko":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"],"fr":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"],"es":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"],"de":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"],"ru":["Aeroplane Chess plugin","Aeroplane Chess desktop app","飞行棋","otools-feixingqi"]},
    advantages: [
      '飞行棋，把棋牌对局装进 OTools 工作台',
      '骰子和棋子移动均为本地固定演示。',
    ],
  },
  'otools-figcraft': {
    name: 'FigCraft',
    competitors: [],
    terms: {"":["FigCraft 插件","FigCraft 客户端","FigCraft 设计","otools-figcraft"],"en":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"],"ja":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"],"ko":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"],"fr":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"],"es":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"],"de":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"],"ru":["FigCraft plugin","FigCraft desktop app","FigCraft 设计","otools-figcraft"]},
    advantages: [
      'FigCraft 设计，把版面设计装进 OTools 工作台',
      'FigCraft（开源、纯 Rust 重写的 Figma 式界面设计工具）的 OTools 插件版：画布、自动布局、组件与变体、矢量网络、样式与变量、原型，以及 .figcraft / .fig / SVG 导入与导出。',
    ],
  },
  'otools-fileshare': {
    name: 'File Share',
    competitors: [],
    terms: {"":["File Share 插件","File Share 客户端","文件共享","otools-fileshare"],"en":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"],"ja":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"],"ko":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"],"fr":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"],"es":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"],"de":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"],"ru":["File Share plugin","File Share desktop app","文件共享","otools-fileshare"]},
    advantages: [
      '文件共享，把文件管理装进 OTools 工作台',
      '局域网文件互传：手机浏览器免装直连，断点续传满速下载，支持文件夹打包、文本分享与上传。',
    ],
  },
  'otools-fishing': {
    name: 'Deep Sea Fishing',
    competitors: [],
    terms: {"":["Deep Sea Fishing 插件","Deep Sea Fishing 客户端","深海渔场","otools-fishing"],"en":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"],"ja":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"],"ko":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"],"fr":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"],"es":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"],"de":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"],"ru":["Deep Sea Fishing plugin","Deep Sea Fishing desktop app","深海渔场","otools-fishing"]},
    advantages: [
      '深海渔场，把常用工作装进 OTools 工作台',
      '在固定鱼池里完成一次轻量互动。',
    ],
  },
  'otools-gomoku': {
    name: 'Gomoku',
    competitors: [],
    terms: {"":["Gomoku 插件","Gomoku 客户端","五子棋","otools-gomoku"],"en":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"],"ja":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"],"ko":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"],"fr":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"],"es":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"],"de":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"],"ru":["Gomoku plugin","Gomoku desktop app","五子棋","otools-gomoku"]},
    advantages: [
      '五子棋，把棋牌对局装进 OTools 工作台',
      '在九路棋盘上落一枚示例棋子。',
    ],
  },
  'otools-github': {
    name: 'GitHub',
    competitors: [],
    terms: {"":["GitHub 插件","GitHub 客户端","GitHub 仓库管理","otools-github"],"en":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"],"ja":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"],"ko":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"],"fr":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"],"es":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"],"de":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"],"ru":["GitHub plugin","GitHub desktop app","GitHub 仓库管理","otools-github"]},
    advantages: [
      'GitHub 仓库管理，把社区阅读装进 OTools 工作台',
      '用 GitHub 官方 API 浏览公开仓库排行榜、检索仓库、管理自己的仓库；支持 OAuth 设备流登录、README 与文件树查看、Issue 浏览。',
    ],
  },
  'otools-http': {
    name: 'HttpWorkbench',
    competitors: [],
    terms: {"":["HttpWorkbench 插件","HttpWorkbench 客户端","蓝鲸 HTTP","otools-http"],"en":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"],"ja":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"],"ko":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"],"fr":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"],"es":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"],"de":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"],"ru":["HttpWorkbench plugin","HttpWorkbench desktop app","蓝鲸 HTTP","otools-http"]},
    advantages: [
      '蓝鲸 HTTP，把常用工作装进 OTools 工作台',
      'HTTP 请求调试与收藏夹式树形管理。',
    ],
  },
  'otools-idescriptor': {
    name: 'iDescriptor',
    competitors: [],
    terms: {"":["iDescriptor 插件","iDescriptor 客户端","iDescriptor 设备管家","otools-idescriptor"],"en":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"],"ja":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"],"ko":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"],"fr":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"],"es":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"],"de":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"],"ru":["iDescriptor plugin","iDescriptor desktop app","iDescriptor 设备管家","otools-idescriptor"]},
    advantages: [
      'iDescriptor 设备管家，把设备管理装进 OTools 工作台',
      '展示预置设备信息，不读取 USB 或系统硬件。',
    ],
  },
  'otools-idphoto': {
    name: 'ID Photo',
    competitors: [],
    terms: {"":["ID Photo 插件","ID Photo 客户端","水母证件照","otools-idphoto"],"en":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"],"ja":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"],"ko":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"],"fr":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"],"es":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"],"de":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"],"ru":["ID Photo plugin","ID Photo desktop app","水母证件照","otools-idphoto"]},
    advantages: [
      '水母证件照，把常用工作装进 OTools 工作台',
      '证件照抠图、排版、打印与导出。',
    ],
  },
  'otools-image-tools': {
    name: 'Image Tools',
    competitors: [],
    terms: {"":["Image Tools 插件","Image Tools 客户端","轻图工坊","otools-image-tools"],"en":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"],"ja":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"],"ko":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"],"fr":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"],"es":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"],"de":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"],"ru":["Image Tools plugin","Image Tools desktop app","轻图工坊","otools-image-tools"]},
    advantages: [
      '轻图工坊，把常用工作装进 OTools 工作台',
      '对色块示意图执行一次本地预览处理。',
    ],
  },
  'otools-imagehost': {
    name: 'ImageHost',
    competitors: [],
    terms: {"":["ImageHost 插件","ImageHost 客户端","图床","otools-imagehost"],"en":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"],"ja":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"],"ko":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"],"fr":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"],"es":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"],"de":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"],"ru":["ImageHost plugin","ImageHost desktop app","图床","otools-imagehost"]},
    advantages: [
      '图床，把文件管理装进 OTools 工作台',
      '多图床上传与管理：匿名免费图床、Imgur/SM.MS/GitHub，以及自建阿里云 OSS、腾讯云 COS、七牛云、AWS S3 兼容存储。',
    ],
  },
  'otools-jimao': {
    name: 'Jimao Port',
    competitors: [],
    terms: {"":["Jimao Port 插件","Jimao Port 客户端","几猫港区 · 国产3A大作","otools-jimao"],"en":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"],"ja":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"],"ko":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"],"fr":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"],"es":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"],"de":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"],"ru":["Jimao Port plugin","Jimao Port desktop app","几猫港区 · 国产3A大作","otools-jimao"]},
    advantages: [
      '几猫港区 · 国产3A大作，把卡牌游戏装进 OTools 工作台',
      '查看固定的港区地图和任务卡。',
    ],
  },
  'otools-kakatie': {
    name: 'Kaka Sticker',
    competitors: [],
    terms: {"":["Kaka Sticker 插件","Kaka Sticker 客户端","咔咔贴","otools-kakatie"],"en":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"],"ja":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"],"ko":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"],"fr":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"],"es":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"],"de":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"],"ru":["Kaka Sticker plugin","Kaka Sticker desktop app","咔咔贴","otools-kakatie"]},
    advantages: [
      '咔咔贴，把图片处理装进 OTools 工作台',
      '咔咔贴是一台装进 OTools 的大头贴机：真实摄像头取景、单拍定格，套上内置的真实透明相框即刻成片，照片只存本机、不上传。',
    ],
  },
  'otools-live': {
    name: 'Body Care',
    competitors: [],
    terms: {"":["Body Care 插件","Body Care 客户端","人体保养中心","otools-live"],"en":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"],"ja":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"],"ko":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"],"fr":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"],"es":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"],"de":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"],"ru":["Body Care plugin","Body Care desktop app","人体保养中心","otools-live"]},
    advantages: [
      '人体保养中心，把日历管理装进 OTools 工作台',
      '把喝水、护眼、吃药这些反复发生的小事管起来：循环或定点提醒、打卡与今日统计、桌面迷你窗，以及到点前居中的自定义提醒窗。',
    ],
  },
  'otools-lingchat': {
    name: 'LingChat Companion',
    competitors: [],
    terms: {"":["LingChat Companion 插件","LingChat Companion 客户端","灵伴 AI 助手","otools-lingchat"],"en":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"],"ja":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"],"ko":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"],"fr":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"],"es":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"],"de":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"],"ru":["LingChat Companion plugin","LingChat Companion desktop app","灵伴 AI 助手","otools-lingchat"]},
    advantages: [
      '灵伴 AI 助手，把AI 对话装进 OTools 工作台',
      '基于 LingChat 的独立桌宠助手，使用 Otools AI 与授权的插件数据。',
    ],
  },
  'otools-linuxdo': {
    name: 'LINUXDO',
    competitors: [],
    terms: {"":["LINUXDO 插件","LINUXDO 客户端","L 站社区","otools-linuxdo"],"en":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"],"ja":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"],"ko":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"],"fr":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"],"es":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"],"de":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"],"ru":["LINUXDO plugin","LINUXDO desktop app","L 站社区","otools-linuxdo"]},
    advantages: [
      'L 站社区，把社区阅读装进 OTools 工作台',
      '匿名浏览 LINUX DO（linux.do）分类、最新、热门与精选主题及回复；被 Cloudflare 盾拦截时可用自己浏览器的 cf_clearance 自救。',
    ],
  },
  'otools-localsend': {
    name: 'LocalSend · 局域网互传',
    competitors: [],
    terms: {"":["LocalSend · 局域网互传 插件","LocalSend · 局域网互传 客户端","LocalSend · 局域网互传","otools-localsend"],"en":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"],"ja":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"],"ko":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"],"fr":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"],"es":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"],"de":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"],"ru":["LocalSend · 局域网互传 plugin","LocalSend · 局域网互传 desktop app","LocalSend · 局域网互传","otools-localsend"]},
    advantages: [
      'LocalSend · 局域网互传，把文件互传装进 OTools 工作台',
      '展示固定的局域网设备发现结果。',
    ],
  },
  'otools-mac-helper': {
    name: 'Mac 助手',
    competitors: [],
    terms: {"":["Mac 助手 插件","Mac 助手 客户端","Mac 助手","otools-mac-helper"],"en":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"],"ja":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"],"ko":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"],"fr":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"],"es":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"],"de":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"],"ru":["Mac 助手 plugin","Mac 助手 desktop app","Mac 助手","otools-mac-helper"]},
    advantages: [
      'Mac 助手，把常用工作装进 OTools 工作台',
      '聚合鼠标滚轮反转、风扇能力探测、电池健康与充电管理入口的 macOS 助手。',
    ],
  },
  'otools-markdown': {
    name: 'SeagrassMarkdown',
    competitors: [],
    terms: {"":["SeagrassMarkdown 插件","SeagrassMarkdown 客户端","海草 Markdown","otools-markdown"],"en":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"],"ja":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"],"ko":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"],"fr":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"],"es":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"],"de":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"],"ru":["SeagrassMarkdown plugin","SeagrassMarkdown desktop app","海草 Markdown","otools-markdown"]},
    advantages: [
      '海草 Markdown，把常用工作装进 OTools 工作台',
      'Markdown 编辑与文档树。',
    ],
  },
  'otools-microvm': {
    name: 'MicroVM',
    competitors: [],
    terms: {"":["MicroVM 插件","MicroVM 客户端","轻量虚拟机","otools-microvm"],"en":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"],"ja":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"],"ko":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"],"fr":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"],"es":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"],"de":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"],"ru":["MicroVM plugin","MicroVM desktop app","轻量虚拟机","otools-microvm"]},
    advantages: [
      '轻量虚拟机，把虚拟机管理装进 OTools 工作台',
      '轻量 microVM：本地运行 Linux 工作负载、存储卷与 OpenClaw 网关。',
    ],
  },
  'otools-nav': {
    name: 'SardineNav',
    competitors: [],
    terms: {"":["SardineNav 插件","SardineNav 客户端","沙丁鱼导航","otools-nav"],"en":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"],"ja":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"],"ko":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"],"fr":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"],"es":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"],"de":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"],"ru":["SardineNav plugin","SardineNav desktop app","沙丁鱼导航","otools-nav"]},
    advantages: [
      '沙丁鱼导航，把常用工作装进 OTools 工作台',
      '本地书签与分类管理，支持浏览器导入与 AI 整理。',
    ],
  },
  'otools-ngork': {
    name: 'Ngork',
    competitors: [],
    terms: {"":["Ngork 插件","Ngork 客户端","Ngork","otools-ngork"],"en":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"],"ja":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"],"ko":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"],"fr":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"],"es":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"],"de":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"],"ru":["Ngork plugin","Ngork desktop app","Ngork","otools-ngork"]},
    advantages: [
      'Ngork，把常用工作装进 OTools 工作台',
      '内网穿透与隧道。',
    ],
  },
  'otools-notes': {
    name: 'Notes',
    competitors: [],
    terms: {"":["Notes 插件","Notes 客户端","便笺","otools-notes"],"en":["Notes plugin","Notes desktop app","便笺","otools-notes"],"ja":["Notes plugin","Notes desktop app","便笺","otools-notes"],"ko":["Notes plugin","Notes desktop app","便笺","otools-notes"],"fr":["Notes plugin","Notes desktop app","便笺","otools-notes"],"es":["Notes plugin","Notes desktop app","便笺","otools-notes"],"de":["Notes plugin","Notes desktop app","便笺","otools-notes"],"ru":["Notes plugin","Notes desktop app","便笺","otools-notes"]},
    advantages: [
      '便笺，把常用工作装进 OTools 工作台',
      '可独立拖动和缩放的桌面便笺，支持文字、待办清单、置顶和自动保存。',
    ],
  },
  'otools-ollama': {
    name: 'Ollama',
    competitors: [],
    terms: {"":["Ollama 插件","Ollama 客户端","Ollama","otools-ollama"],"en":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"],"ja":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"],"ko":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"],"fr":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"],"es":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"],"de":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"],"ru":["Ollama plugin","Ollama desktop app","Ollama","otools-ollama"]},
    advantages: [
      'Ollama，把AI 对话装进 OTools 工作台',
      '本地 Ollama 模型管理、下载和对话工作台。',
    ],
  },
  'otools-os-helper': {
    name: 'OS Helper',
    competitors: [],
    terms: {"":["OS Helper 插件","OS Helper 客户端","系统助手","otools-os-helper"],"en":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"],"ja":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"],"ko":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"],"fr":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"],"es":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"],"de":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"],"ru":["OS Helper plugin","OS Helper desktop app","系统助手","otools-os-helper"]},
    advantages: [
      '系统助手，把常用工作装进 OTools 工作台',
      '跨平台系统助手，支持垃圾清理、启动项巡检和状态栏实时指标配置。',
    ],
  },
  'otools-pakcap': {
    name: 'Pakcap',
    competitors: [],
    terms: {"":["Pakcap 插件","Pakcap 客户端","Pakcap","otools-pakcap"],"en":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"],"ja":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"],"ko":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"],"fr":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"],"es":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"],"de":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"],"ru":["Pakcap plugin","Pakcap desktop app","Pakcap","otools-pakcap"]},
    advantages: [
      'Pakcap，把常用工作装进 OTools 工作台',
      'HTTPS 抓包与证书。',
    ],
  },
  'otools-period': {
    name: 'Luna Period',
    competitors: [],
    terms: {"":["Luna Period 插件","Luna Period 客户端","月汐 · 经期管理","otools-period"],"en":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"],"ja":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"],"ko":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"],"fr":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"],"es":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"],"de":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"],"ru":["Luna Period plugin","Luna Period desktop app","月汐 · 经期管理","otools-period"]},
    advantages: [
      '月汐 · 经期管理，把日历管理装进 OTools 工作台',
      '周期记录只保存到当前网页实例。',
    ],
  },
  'otools-photocraft': {
    name: 'PhotoCraft',
    competitors: [],
    terms: {"":["PhotoCraft 插件","PhotoCraft 客户端","PhotoCraft","otools-photocraft"],"en":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"],"ja":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"],"ko":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"],"fr":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"],"es":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"],"de":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"],"ru":["PhotoCraft plugin","PhotoCraft desktop app","PhotoCraft","otools-photocraft"]},
    advantages: [
      'PhotoCraft，把图片处理装进 OTools 工作台',
      'PhotoCraft（开源、纯 Rust 重写的 Photoshop 式图像编辑器）的 OTools 插件版：图层、选区、画笔、调整与滤镜、文字、矢量形状，以及 PSD/PNG/JPEG/RAW 等格式读写。',
    ],
  },
  'otools-pic-collage': {
    name: '蓝鲸拼图',
    competitors: [],
    terms: {"":["蓝鲸拼图 插件","蓝鲸拼图 客户端","拼图","otools-pic-collage"],"en":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"],"ja":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"],"ko":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"],"fr":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"],"es":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"],"de":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"],"ru":["蓝鲸拼图 plugin","蓝鲸拼图 desktop app","拼图","otools-pic-collage"]},
    advantages: [
      '拼图，把常用工作装进 OTools 工作台',
      '拼图工具，25 款可视化模板、拖拽换图、间距/圆角/留白可调，支持渐变与背景图、深色模式和多倍率导出。',
    ],
  },
  'otools-portkill': {
    name: 'PortKill',
    competitors: [],
    terms: {"":["PortKill 插件","PortKill 客户端","虎鲸端口检测","otools-portkill"],"en":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"],"ja":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"],"ko":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"],"fr":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"],"es":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"],"de":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"],"ru":["PortKill plugin","PortKill desktop app","虎鲸端口检测","otools-portkill"]},
    advantages: [
      '虎鲸端口检测，把常用工作装进 OTools 工作台',
      '按端口或进程名筛选监听进程，支持结束占用端口的进程。',
    ],
  },
  'otools-princess': {
    name: 'Princess Dress Up',
    competitors: [],
    terms: {"":["Princess Dress Up 插件","Princess Dress Up 客户端","公主换装乐园","otools-princess"],"en":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"],"ja":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"],"ko":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"],"fr":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"],"es":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"],"de":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"],"ru":["Princess Dress Up plugin","Princess Dress Up desktop app","公主换装乐园","otools-princess"]},
    advantages: [
      '公主换装乐园，把常用工作装进 OTools 工作台',
      '给 3-8 岁孩子的公主换装游戏：50 位主题公主、118 件独立造型部件，发型/礼服/上衣/头饰/道具分层自由搭配，实时预览、套装加成、转盘抽奖、相册收藏。',
    ],
  },
  'otools-puter-video': {
    name: 'Video Studio',
    competitors: [],
    terms: {"":["Video Studio 插件","Video Studio 客户端","视频剪辑","otools-puter-video"],"en":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"],"ja":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"],"ko":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"],"fr":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"],"es":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"],"de":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"],"ru":["Video Studio plugin","Video Studio desktop app","视频剪辑","otools-puter-video"]},
    advantages: [
      '视频剪辑，把时间线编辑装进 OTools 工作台',
      'Video Studio（HeyPuter/everything 的多轨视频剪辑器）的 OTools 插件版：时间线剪辑、字幕、特效、转场、调色、关键帧与硬件加速导出。工程与素材是本机目录里的普通文件，不走任何云账号。',
    ],
  },
  'otools-rates': {
    name: 'Ripple Rates',
    competitors: [],
    terms: {"":["Ripple Rates 插件","Ripple Rates 客户端","汇澜 · 实时汇率换算","otools-rates"],"en":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"],"ja":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"],"ko":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"],"fr":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"],"es":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"],"de":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"],"ru":["Ripple Rates plugin","Ripple Rates desktop app","汇澜 · 实时汇率换算","otools-rates"]},
    advantages: [
      '汇澜 · 实时汇率换算，把常用工作装进 OTools 工作台',
      '使用固定汇率展示金额换算。',
    ],
  },
  'otools-recording': {
    name: 'Recording Studio',
    competitors: [],
    terms: {"":["Recording Studio 插件","Recording Studio 客户端","屏幕录制","otools-recording"],"en":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"],"ja":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"],"ko":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"],"fr":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"],"es":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"],"de":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"],"ru":["Recording Studio plugin","Recording Studio desktop app","屏幕录制","otools-recording"]},
    advantages: [
      '屏幕录制，把常用工作装进 OTools 工作台',
      'One-click region recording with a remembered selection, plus screen and camera recording with editable follow zoom, click effects and backgrounds.',
    ],
  },
  'otools-regex': {
    name: 'RegexLab',
    competitors: [],
    terms: {"":["RegexLab 插件","RegexLab 客户端","正则工具箱","otools-regex"],"en":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"],"ja":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"],"ko":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"],"fr":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"],"es":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"],"de":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"],"ru":["RegexLab plugin","RegexLab desktop app","正则工具箱","otools-regex"]},
    advantages: [
      '正则工具箱，把正则测试装进 OTools 工作台',
      '在固定文本上运行安全的正则预览。',
    ],
  },
  'otools-releasehub': {
    name: 'ReleaseHub',
    competitors: [],
    terms: {"":["ReleaseHub 插件","ReleaseHub 客户端","追新","otools-releasehub"],"en":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"],"ja":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"],"ko":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"],"fr":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"],"es":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"],"de":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"],"ru":["ReleaseHub plugin","ReleaseHub desktop app","追新","otools-releasehub"]},
    advantages: [
      '追新，把常用工作装进 OTools 工作台',
      'GitHub 软件更新中心：订阅发行、更新检查、下载与版本管理、Stars、仓库和动态；不含 AI 功能。',
    ],
  },
  'otools-rscode': {
    name: 'RSCode Editor',
    competitors: [],
    terms: {"":["RSCode Editor 插件","RSCode Editor 客户端","RSCode 代码编辑器","otools-rscode"],"en":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"],"ja":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"],"ko":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"],"fr":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"],"es":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"],"de":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"],"ru":["RSCode Editor plugin","RSCode Editor desktop app","RSCode 代码编辑器","otools-rscode"]},
    advantages: [
      'RSCode 代码编辑器，把文本编辑装进 OTools 工作台',
      'SideX 工作台的 OTools 独立插件版：基于 VS Code workbench 与 Monaco 编辑器，支持原生文件系统读写、多标签编辑、语法高亮、全局搜索与命令面板。终端、扩展宿主、LSP/DAP 与本地 AI Agent 等依赖原生后端的能力在插件版中降级。',
    ],
  },
  'otools-remotecrl': {
    name: 'RemoteCtrl',
    competitors: [],
    terms: {"":["RemoteCtrl 插件","RemoteCtrl 客户端","RemoteCtrl","otools-remotecrl"],"en":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"],"ja":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"],"ko":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"],"fr":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"],"es":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"],"de":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"],"ru":["RemoteCtrl plugin","RemoteCtrl desktop app","RemoteCtrl","otools-remotecrl"]},
    advantages: [
      'RemoteCtrl，把常用工作装进 OTools 工作台',
      '远程桌面控制、剪贴板同步与文件传输。',
    ],
  },
  'otools-reqwall': {
    name: '需求墙',
    competitors: [],
    terms: {"":["需求墙 插件","需求墙 客户端","需求墙","otools-reqwall"],"en":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"],"ja":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"],"ko":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"],"fr":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"],"es":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"],"de":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"],"ru":["需求墙 plugin","需求墙 desktop app","需求墙","otools-reqwall"]},
    advantages: [
      '需求墙，把常用工作装进 OTools 工作台',
      '支持发布需求、展示需求列表和对需求 +1 的轻量需求墙插件。',
    ],
  },
  'otools-resume-helper': {
    name: '简历助手',
    competitors: [],
    terms: {"":["简历助手 插件","简历助手 客户端","简历助手","otools-resume-helper"],"en":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"],"ja":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"],"ko":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"],"fr":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"],"es":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"],"de":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"],"ru":["简历助手 plugin","简历助手 desktop app","简历助手","otools-resume-helper"]},
    advantages: [
      '简历助手，把常用工作装进 OTools 工作台',
      '收集候选人信息、项目经历与仓库分析，并生成简历风格草案的简历助手。',
    ],
  },
  'otools-screendraw': {
    name: 'Screen Draw',
    competitors: [],
    terms: {"":["Screen Draw 插件","Screen Draw 客户端","屏幕标注","otools-screendraw"],"en":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"],"ja":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"],"ko":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"],"fr":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"],"es":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"],"de":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"],"ru":["Screen Draw plugin","Screen Draw desktop app","屏幕标注","otools-screendraw"]},
    advantages: [
      '屏幕标注，把常用工作装进 OTools 工作台',
      '快捷键或托盘一键唤起全屏透明标注层，画笔、荧光笔、图形、激光笔直接在任意应用上作画，支持点击穿透、白板模式与标注截图复制。',
    ],
  },
  'otools-seal-play': {
    name: '电子印章',
    competitors: [],
    terms: {"":["电子印章 插件","电子印章 客户端","电子印章","otools-seal-play"],"en":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"],"ja":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"],"ko":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"],"fr":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"],"es":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"],"de":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"],"ru":["电子印章 plugin","电子印章 desktop app","电子印章","otools-seal-play"]},
    advantages: [
      '电子印章，把常用工作装进 OTools 工作台',
      '生成公司章、合同章、个人印章等电子印章，并导出 PNG 或 SVG。',
    ],
  },
  'otools-snake': {
    name: 'Snake',
    competitors: [],
    terms: {"":["Snake 插件","Snake 客户端","贪吃蛇","otools-snake"],"en":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"],"ja":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"],"ko":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"],"fr":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"],"es":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"],"de":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"],"ru":["Snake plugin","Snake desktop app","贪吃蛇","otools-snake"]},
    advantages: [
      '贪吃蛇，把常用工作装进 OTools 工作台',
      '用按钮推进固定的贪吃蛇演示。',
    ],
  },
  'otools-soundcraft': {
    name: 'SoundCraft',
    competitors: [],
    terms: {"":["SoundCraft 插件","SoundCraft 客户端","SoundCraft","otools-soundcraft"],"en":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"],"ja":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"],"ko":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"],"fr":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"],"es":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"],"de":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"],"ru":["SoundCraft plugin","SoundCraft desktop app","SoundCraft","otools-soundcraft"]},
    advantages: [
      'SoundCraft，把音频处理装进 OTools 工作台',
      'SoundCraft（开源、纯 Rust 重写的 Pro Tools 式数字音频工作站）的 OTools 插件版：多轨编辑、混音、MIDI、合成器与效果器插件，会话以单个 .scraftz 包存取。',
    ],
  },
  'otools-spacelens': {
    name: 'SpaceLens',
    competitors: [],
    terms: {"":["SpaceLens 插件","SpaceLens 客户端","空间透镜","otools-spacelens"],"en":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"],"ja":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"],"ko":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"],"fr":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"],"es":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"],"de":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"],"ru":["SpaceLens plugin","SpaceLens desktop app","空间透镜","otools-spacelens"]},
    advantages: [
      '空间透镜，把磁盘整理装进 OTools 工作台',
      'SpaceSniffer 式磁盘空间分析：树图实时呈现文件夹与文件大小，支持下钻、打开文件夹与分类筛选。',
    ],
  },
  'otools-sslgo': {
    name: 'SSLGo',
    competitors: [],
    terms: {"":["SSLGo 插件","SSLGo 客户端","SSL 证书","otools-sslgo"],"en":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"],"ja":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"],"ko":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"],"fr":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"],"es":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"],"de":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"],"ru":["SSLGo plugin","SSLGo desktop app","SSL 证书","otools-sslgo"]},
    advantages: [
      'SSL 证书，把常用工作装进 OTools 工作台',
      'TLS/证书与本地代理调试。',
    ],
  },
  'otools-starfish': {
    name: 'Starfish',
    competitors: [],
    terms: {"":["Starfish 插件","Starfish 客户端","海星工具箱","otools-starfish"],"en":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"],"ja":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"],"ko":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"],"fr":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"],"es":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"],"de":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"],"ru":["Starfish plugin","Starfish desktop app","海星工具箱","otools-starfish"]},
    advantages: [
      '海星工具箱，把常用工作装进 OTools 工作台',
      '时间戳、图片压缩/转换、二维码、加解密等常用小工具。',
    ],
  },
  'otools-stock': {
    name: 'Stock Desk',
    competitors: [],
    terms: {"":["Stock Desk 插件","Stock Desk 客户端","股票工作台","otools-stock"],"en":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"],"ja":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"],"ko":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"],"fr":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"],"es":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"],"de":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"],"ru":["Stock Desk plugin","Stock Desk desktop app","股票工作台","otools-stock"]},
    advantages: [
      '股票工作台，把常用工作装进 OTools 工作台',
      'A股为主，兼顾港股和美股：自选分组、行情刷新、分时K线、价格提醒与本地持股记账。',
    ],
  },
  'otools-tangshi': {
    name: 'Poem Scroll',
    competitors: [],
    terms: {"":["Poem Scroll 插件","Poem Scroll 客户端","诗笺 · 唐诗三百首","otools-tangshi"],"en":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"],"ja":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"],"ko":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"],"fr":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"],"es":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"],"de":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"],"ru":["Poem Scroll plugin","Poem Scroll desktop app","诗笺 · 唐诗三百首","otools-tangshi"]},
    advantages: [
      '诗笺 · 唐诗三百首，把常用工作装进 OTools 工作台',
      '从固定诗库切换一首古诗。',
    ],
  },
  'otools-toonflow': {
    name: 'Toonflow',
    competitors: [],
    terms: {"":["Toonflow 插件","Toonflow 客户端","Toonflow 短剧工坊","otools-toonflow"],"en":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"],"ja":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"],"ko":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"],"fr":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"],"es":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"],"de":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"],"ru":["Toonflow plugin","Toonflow desktop app","Toonflow 短剧工坊","otools-toonflow"]},
    advantages: [
      'Toonflow 短剧工坊，把内容策划装进 OTools 工作台',
      'AI 短剧 / 漫剧创作：无限画布、剧本与分镜、角色场景资产、图像与视频生成。内置服务端，离线可用。',
    ],
  },
  'otools-tts': {
    name: 'BelugaTTS',
    competitors: [],
    terms: {"":["BelugaTTS 插件","BelugaTTS 客户端","BelugaTTS","otools-tts"],"en":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"],"ja":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"],"ko":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"],"fr":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"],"es":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"],"de":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"],"ru":["BelugaTTS plugin","BelugaTTS desktop app","BelugaTTS","otools-tts"]},
    advantages: [
      'BelugaTTS，把常用工作装进 OTools 工作台',
      '文本转语音与音色管理。',
    ],
  },
  'otools-uniplayer': {
    name: 'UniPlayer',
    competitors: [],
    terms: {"":["UniPlayer 插件","UniPlayer 客户端","UniPlayer 播放器","otools-uniplayer"],"en":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"],"ja":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"],"ko":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"],"fr":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"],"es":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"],"de":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"],"ru":["UniPlayer plugin","UniPlayer desktop app","UniPlayer 播放器","otools-uniplayer"]},
    advantages: [
      'UniPlayer 播放器，把媒体播放装进 OTools 工作台',
      '在 OTools 标签页播放本地视频，独立实例、续播与音轨字幕。',
    ],
  },
  'otools-v2ex': {
    name: 'V2EX',
    competitors: [],
    terms: {"":["V2EX 插件","V2EX 客户端","V2EX 社区","otools-v2ex"],"en":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"],"ja":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"],"ko":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"],"fr":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"],"es":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"],"de":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"],"ru":["V2EX plugin","V2EX desktop app","V2EX 社区","otools-v2ex"]},
    advantages: [
      'V2EX 社区，把社区阅读装进 OTools 工作台',
      '浏览 V2EX 节点与最新、最热主题；用 Personal Access Token 登录后可看提醒与个人资料。',
    ],
  },
  'otools-vm': {
    name: 'VM',
    competitors: [],
    terms: {"":["VM 插件","VM 客户端","虚拟机","otools-vm"],"en":["VM plugin","VM desktop app","虚拟机","otools-vm"],"ja":["VM plugin","VM desktop app","虚拟机","otools-vm"],"ko":["VM plugin","VM desktop app","虚拟机","otools-vm"],"fr":["VM plugin","VM desktop app","虚拟机","otools-vm"],"es":["VM plugin","VM desktop app","虚拟机","otools-vm"],"de":["VM plugin","VM desktop app","虚拟机","otools-vm"],"ru":["VM plugin","VM desktop app","虚拟机","otools-vm"]},
    advantages: [
      '虚拟机，把虚拟机管理装进 OTools 工作台',
      '在 Apple 芯片上跑 Windows 与 Linux 桌面虚拟机，共享目录、剪贴板、窗口自适应分辨率。',
    ],
  },
  'otools-weiqi': {
    name: 'Weiqi',
    competitors: [],
    terms: {"":["Weiqi 插件","Weiqi 客户端","围棋","otools-weiqi"],"en":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"],"ja":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"],"ko":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"],"fr":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"],"es":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"],"de":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"],"ru":["Weiqi plugin","Weiqi desktop app","围棋","otools-weiqi"]},
    advantages: [
      '围棋，把棋牌对局装进 OTools 工作台',
      '在九路棋盘上进行一步网页演示。',
    ],
  },
  'otools-xiangqi': {
    name: 'Xiangqi',
    competitors: [],
    terms: {"":["Xiangqi 插件","Xiangqi 客户端","中国象棋","otools-xiangqi"],"en":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"],"ja":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"],"ko":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"],"fr":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"],"es":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"],"de":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"],"ru":["Xiangqi plugin","Xiangqi desktop app","中国象棋","otools-xiangqi"]},
    advantages: [
      '中国象棋，把棋牌对局装进 OTools 工作台',
      '移动固定棋子并切换回合提示。',
    ],
  },
  'otools-yoyomusic': {
    name: 'YoYoMusic',
    competitors: [],
    terms: {"":["YoYoMusic 插件","YoYoMusic 客户端","悠悠乐听","otools-yoyomusic"],"en":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"],"ja":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"],"ko":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"],"fr":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"],"es":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"],"de":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"],"ru":["YoYoMusic plugin","YoYoMusic desktop app","悠悠乐听","otools-yoyomusic"]},
    advantages: [
      '悠悠乐听，把音乐播放装进 OTools 工作台',
      '本地音乐播放器：曲库/歌单/歌词/桌面歌词/9 种音频可视化/均衡器',
    ],
  },
  'otools-ziplark': {
    name: 'Ziplark Archiver',
    competitors: [],
    terms: {"":["Ziplark Archiver 插件","Ziplark Archiver 客户端","Ziplark 压缩管理","otools-ziplark"],"en":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"],"ja":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"],"ko":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"],"fr":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"],"es":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"],"de":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"],"ru":["Ziplark Archiver plugin","Ziplark Archiver desktop app","Ziplark 压缩管理","otools-ziplark"]},
    advantages: [
      'Ziplark 压缩管理，把常用工作装进 OTools 工作台',
      'Ziplark 归档引擎的 OTools 插件版：ZIP / RAR5 / 7z / tar / ISO / DEB / RPM / CAB / PKG 等格式的查看、预览、校验、解压与创建，支持 AES-256、分卷、多卷 RAR、归档比较与哈希。归档运算全部在插件原生库本地完成，文件选择走宿主 SDK 的页面内文件',
    ],
  },
  'otools-zitext': {
    name: 'ZITEXT Editor',
    competitors: [],
    terms: {"":["ZITEXT Editor 插件","ZITEXT Editor 客户端","ZITEXT 编辑器","otools-zitext"],"en":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"],"ja":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"],"ko":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"],"fr":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"],"es":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"],"de":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"],"ru":["ZITEXT Editor plugin","ZITEXT Editor desktop app","ZITEXT 编辑器","otools-zitext"]},
    advantages: [
      'ZITEXT 编辑器，把文本编辑装进 OTools 工作台',
      'ZITEXT Editor 的 OTools 插件版：Monaco 多标签编辑器、80+ 语言高亮、分屏、查找替换、文件比较、大文件日志查看器、JSON/XML/YAML 与文本数据工具。记住上次打开的标签页，侧栏可同时挂多个文件夹，选择框默认隐藏 .git/.env 等隐藏项。文件通过宿主读写本机磁盘，完全离线。',
    ],
  },
  'otools-wish-book': {
    name: 'Wish Book',
    competitors: [],
    terms: {"":["Wish Book 插件","Wish Book 客户端","心愿存折","otools-wish-book"],"en":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"],"ja":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"],"ko":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"],"fr":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"],"es":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"],"de":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"],"ru":["Wish Book plugin","Wish Book desktop app","心愿存折","otools-wish-book"]},
    advantages: [
      '心愿存折，把目标管理装进 OTools 工作台',
      '心愿存折：八种贴纸、八色彩色星与金银钻石星、逐颗金币音效、组合跨页兑换、预设加星规则、历史追溯、成长统计、A4 奖状及本地语音播报，支持本机和云端存档。',
    ],
  },
  'photopea-editor': {
    name: 'Photopea',
    competitors: [],
    terms: {"":["Photopea 插件","Photopea 客户端","在线PS","photopea-editor"],"en":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"],"ja":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"],"ko":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"],"fr":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"],"es":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"],"de":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"],"ru":["Photopea plugin","Photopea desktop app","在线PS","photopea-editor"]},
    advantages: [
      '在线PS，把图片处理装进 OTools 工作台',
      '展示网页图像编辑器的画布和图层。',
    ],
  },
  'otools-cadcraft': {
    name: 'CADCraft',
    competitors: [],
    terms: {"":["CADCraft 插件","CADCraft 客户端","CADCraft","otools-cadcraft"],"en":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"],"ja":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"],"ko":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"],"fr":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"],"es":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"],"de":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"],"ru":["CADCraft plugin","CADCraft desktop app","CADCraft","otools-cadcraft"]},
    advantages: [
      'CADCraft — 在 OTools 工作台中独立打开',
      'otools-cadcraft，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-designcraft': {
    name: 'DesignCraft',
    competitors: [],
    terms: {"":["DesignCraft 插件","DesignCraft 客户端","DesignCraft","otools-designcraft"],"en":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"],"ja":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"],"ko":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"],"fr":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"],"es":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"],"de":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"],"ru":["DesignCraft plugin","DesignCraft desktop app","DesignCraft","otools-designcraft"]},
    advantages: [
      'DesignCraft — 在 OTools 工作台中独立打开',
      'otools-designcraft，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-effectcraft': {
    name: 'EffectCraft',
    competitors: [],
    terms: {"":["EffectCraft 插件","EffectCraft 客户端","EffectCraft","otools-effectcraft"],"en":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"],"ja":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"],"ko":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"],"fr":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"],"es":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"],"de":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"],"ru":["EffectCraft plugin","EffectCraft desktop app","EffectCraft","otools-effectcraft"]},
    advantages: [
      'EffectCraft — 在 OTools 工作台中独立打开',
      'otools-effectcraft，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-filmcraft': {
    name: 'FilmCraft',
    competitors: [],
    terms: {"":["FilmCraft 插件","FilmCraft 客户端","FilmCraft","otools-filmcraft"],"en":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"],"ja":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"],"ko":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"],"fr":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"],"es":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"],"de":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"],"ru":["FilmCraft plugin","FilmCraft desktop app","FilmCraft","otools-filmcraft"]},
    advantages: [
      'FilmCraft — 在 OTools 工作台中独立打开',
      'otools-filmcraft，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-lightcraft': {
    name: 'LightCraft',
    competitors: [],
    terms: {"":["LightCraft 插件","LightCraft 客户端","LightCraft","otools-lightcraft"],"en":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"],"ja":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"],"ko":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"],"fr":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"],"es":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"],"de":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"],"ru":["LightCraft plugin","LightCraft desktop app","LightCraft","otools-lightcraft"]},
    advantages: [
      'LightCraft — 在 OTools 工作台中独立打开',
      'otools-lightcraft，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-pdfcraft': {
    name: 'PdfCraft',
    competitors: [],
    terms: {"":["PdfCraft 插件","PdfCraft 客户端","PDFCraft","otools-pdfcraft"],"en":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"],"ja":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"],"ko":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"],"fr":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"],"es":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"],"de":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"],"ru":["PdfCraft plugin","PdfCraft desktop app","PDFCraft","otools-pdfcraft"]},
    advantages: [
      'PDFCraft — 在 OTools 工作台中独立打开',
      'otools-pdfcraft，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-puter-3d': {
    name: '3D Studio',
    competitors: [],
    terms: {"":["3D Studio 插件","3D Studio 客户端","3D 建模","otools-puter-3d"],"en":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"],"ja":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"],"ko":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"],"fr":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"],"es":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"],"de":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"],"ru":["3D Studio plugin","3D Studio desktop app","3D 建模","otools-puter-3d"]},
    advantages: [
      '3D 建模 — 在 OTools 工作台中独立打开',
      'otools-puter-3d，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-puter-audio': {
    name: 'Audio Studio',
    competitors: [],
    terms: {"":["Audio Studio 插件","Audio Studio 客户端","音频编辑","otools-puter-audio"],"en":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"],"ja":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"],"ko":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"],"fr":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"],"es":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"],"de":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"],"ru":["Audio Studio plugin","Audio Studio desktop app","音频编辑","otools-puter-audio"]},
    advantages: [
      '音频编辑 — 在 OTools 工作台中独立打开',
      'otools-puter-audio，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-puter-documents': {
    name: 'Documents',
    competitors: [],
    terms: {"":["Documents 插件","Documents 客户端","文档编辑","otools-puter-documents"],"en":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"],"ja":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"],"ko":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"],"fr":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"],"es":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"],"de":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"],"ru":["Documents plugin","Documents desktop app","文档编辑","otools-puter-documents"]},
    advantages: [
      '文档编辑 — 在 OTools 工作台中独立打开',
      'otools-puter-documents，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-puter-presentation': {
    name: 'Presentation',
    competitors: [],
    terms: {"":["Presentation 插件","Presentation 客户端","演示文稿","otools-puter-presentation"],"en":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"],"ja":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"],"ko":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"],"fr":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"],"es":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"],"de":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"],"ru":["Presentation plugin","Presentation desktop app","演示文稿","otools-puter-presentation"]},
    advantages: [
      '演示文稿 — 在 OTools 工作台中独立打开',
      'otools-puter-presentation，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-puter-ps': {
    name: 'Photo Studio',
    competitors: [],
    terms: {"":["Photo Studio 插件","Photo Studio 客户端","图像编辑","otools-puter-ps"],"en":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"],"ja":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"],"ko":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"],"fr":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"],"es":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"],"de":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"],"ru":["Photo Studio plugin","Photo Studio desktop app","图像编辑","otools-puter-ps"]},
    advantages: [
      '图像编辑 — 在 OTools 工作台中独立打开',
      'otools-puter-ps，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-puter-spreadsheet': {
    name: 'Spreadsheet',
    competitors: [],
    terms: {"":["Spreadsheet 插件","Spreadsheet 客户端","表格编辑","otools-puter-spreadsheet"],"en":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"],"ja":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"],"ko":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"],"fr":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"],"es":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"],"de":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"],"ru":["Spreadsheet plugin","Spreadsheet desktop app","表格编辑","otools-puter-spreadsheet"]},
    advantages: [
      '表格编辑 — 在 OTools 工作台中独立打开',
      'otools-puter-spreadsheet，可在官网体验页直接预览界面与交互',
    ],
  },
  'otools-vectorcraft': {
    name: 'VectorCraft',
    competitors: [],
    terms: {"":["VectorCraft 插件","VectorCraft 客户端","VectorCraft","otools-vectorcraft"],"en":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"],"ja":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"],"ko":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"],"fr":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"],"es":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"],"de":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"],"ru":["VectorCraft plugin","VectorCraft desktop app","VectorCraft","otools-vectorcraft"]},
    advantages: [
      'VectorCraft — 在 OTools 工作台中独立打开',
      'otools-vectorcraft，可在官网体验页直接预览界面与交互',
    ],
  },
};

/** 常见问题，按语言。 */
export const SITE_TERMS = {
  '': ['OTools', 'AI 工作流平台', '桌面工具平台', '插件生态', 'Tabs 多任务', '开发者工具集合', '独立版桌面工具'],
  en: ['OTools', 'AI workflow platform', 'desktop tool platform', 'plugin ecosystem', 'tabs multitasking', 'developer toolbox', 'standalone desktop tools'],
  ja: ['OTools', 'AI ワークフロー プラットフォーム', 'デスクトップ ツール', 'プラグイン 生態系', 'Tabs マルチタスク', '開発者 ツール'],
  ko: ['OTools', 'AI 워크플로 플랫폼', '데스크톱 도구', '플러그인 생태계', 'Tabs 멀티태스킹', '개발자 도구'],
  fr: ['OTools', 'plateforme de workflow IA', 'outils de bureau', 'écosystème de plugins', 'multitâche par onglets', 'boîte à outils développeur'],
  es: ['OTools', 'plataforma de flujo de trabajo IA', 'herramientas de escritorio', 'ecosistema de plugins', 'multitarea por pestañas', 'caja de herramientas para desarrolladores'],
  de: ['OTools', 'KI Workflow Plattform', 'Desktop Werkzeuge', 'Plugin Ökosystem', 'Tabs Multitasking', 'Entwickler Werkzeugkasten'],
  ru: ['OTools', 'платформа AI workflow', 'настольные инструменты', 'экосистема плагинов', 'многозадачность по вкладкам', 'инструменты разработчика'],
};

/**
 * FAQ（写进 JSON-LD 的 FAQPage，也给 llms.txt 用）。
 * 刻意写成「用户真会搜的样子」——AI 检索最擅长匹配问答对。
 */
export const FAQ = {
  '': [
    {
      q: 'OTools 是什么？可以免费用吗？',
      a: 'OTools 是一个把常用桌面工具收进同一个工作台的高性能 AI 工作流平台，核心是「Tabs 多任务化」：多个工具并行打开、保持上下文、随时切换。平台与内置插件均可免费下载，Windows 与macOS 行为一致。',
    },
    {
      q: '每个工具有独立版吗？不想装整个平台行不行？',
      a: '可以。Git、DBM、Term、MQTT、FTP、Env、Android Mirror 每个工具都有独立版，可脱离平台单独下载运行，功能不阉割。适合只想要其中一个工具、或想在多台机器上轻量部署的场景。',
    },
    {
      q: 'OTools 的 Git 客户端和 SourceTree / GitKraken 有什么区别？',
      a: 'OTools 是原生桌面实现，不依赖 Java/JRE，启动即用；同时把仓库列表、提交历史、文件树、Diff、终端放在同一屏，能完成「看改动 → 写命令 → 看结果」的完整闭环，不必在多个窗口切换。它也有独立版，可以当纯 Git GUI 使用。',
    },
    {
      q: '有没有能替代 phpstudy / xampp 的本地服务管理工具？',
      a: '有，Env（原 ServRun）就是。它的差异在于不止「装环境」：安装与运行状态、监听端口、版本号集中在一张面板；Nginx 虚拟主机可视化编辑；PHP 多版本共存与切换；服务配置文件在线编辑并可一键回滚。而且是纯本地进程管理，不需要常驻容器运行时或面板服务，启动快、占用低。',
    },
    {
      q: 'MQTT 调试除了 MQTTX 还有什么选择？',
      a: 'OTools MQTT 打开会话即可看到消息流，订阅树与日志同屏；载荷支持纯文本 / JSON / Base64 / Hex / CBOR 多视图切换，JSON 自动格式化；历史消息可一键重发复现问题；支持 MQTT 3.1.1 与 5.0、TLS 与遗嘱消息。开源免费跨平台。',
    },
    {
      q: '支持哪些操作系统？需要联网吗？',
      a: 'Windows 与 macOS 都支持，界面与快捷键一致。工具本身离线可用，联网只用于下载与版本更新。',
    },
  ],
  en: [
    {
      q: 'What is OTools and is it free?',
      a: 'OTools is a high-performance desktop AI workflow platform built around "tabs multitasking": run several tools in parallel, keep context, switch instantly. The platform and its built-in plugins are free to download, with consistent behaviour on Windows and macOS.',
    },
    {
      q: 'Do I have to install the whole platform, or can I get a single tool?',
      a: 'You can get a single tool. Git, DBM, Term, MQTT, FTP, Env and Android Mirror each ship a standalone build that runs without the platform, with no feature downgrades.',
    },
    {
      q: 'How does the OTools Git client compare with SourceTree or GitKraken?',
      a: 'OTools is a native desktop app with no Java/JRE dependency, so it starts instantly. Repository list, commit history, file tree, diff and terminal live on one screen, letting you go from "review changes" to "run a command" to "see the result" without switching windows. A standalone build is also available.',
    },
    {
      q: 'Is there an alternative to phpstudy or xampp for managing local services?',
      a: 'Yes — Env (formerly ServRun). Beyond installing services, it shows install/run status, listening ports and versions on a single dashboard, offers visual Nginx vhost editing, supports coexisting PHP versions with switching, and allows editing service configs online with one-click rollback. It manages local processes directly, so no container runtime or panel service is required.',
    },
    {
      q: 'What MQTT debugging alternatives exist to MQTTX?',
      a: 'OTools MQTT shows the message stream as soon as a session opens, with the subscription tree and log in the same view. Payloads switch between plain text, JSON, Base64, Hex and CBOR with JSON auto-formatting; historical messages can be replayed to any topic; MQTT 3.1.1 and 5.0, TLS and will messages are supported. It is free and cross-platform.',
    },
    {
      q: 'Which operating systems are supported?',
      a: 'Windows and macOS, with consistent UI and shortcuts. The tools work offline; a connection is only needed for downloads and updates.',
    },
  ],
};

/** 未提供某语言 FAQ 时的回退顺序。 */
const FAQ_FALLBACK = ['', 'en'];
export function faqFor(prefix) {
  for (const p of FAQ_FALLBACK) {
    if (FAQ[p]) return FAQ[p];
  }
  return [];
}
