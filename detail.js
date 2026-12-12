(() => {
  const data = window.netFieldData;
  const sectionPaths = {
    airports: "./airports.html",
    "ip-tools": "./ip-tools.html",
    "proxy-apps": "./proxy-apps.html",
    guides: "./guides.html"
  };
  const sectionNumbers = {
    airports: "01",
    "ip-tools": "02",
    "proxy-apps": "03",
    guides: "04"
  };
  const section = new URLSearchParams(window.location.search).get("section");
  const itemName = new URLSearchParams(window.location.search).get("item");
  const content = document.querySelector("#detail-content");
  const notFound = document.querySelector("#detail-not-found");
  const sectionSeoKeywords = {
    airports: ["机场推荐", "机场分享", "机场评测", "梯子推荐", "VPN推荐"],
    "ip-tools": ["IP工具箱", "IP查询", "DNS检测", "网络测速"],
    "proxy-apps": ["代理软件", "代理客户端", "VPN软件", "官方下载"],
    guides: ["网络使用指南", "代理软件教程", "VPN使用指南", "VPS教程"]
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  function updateSeo(title, description, keywords, canonicalUrl) {
    document.title = title;
    document.querySelector('meta[name="description"]').setAttribute("content", description);
    document.querySelector('meta[name="keywords"]').setAttribute("content", keywords);
    document.querySelector('meta[property="og:title"]').setAttribute("content", title);
    document.querySelector('meta[property="og:description"]').setAttribute("content", description);
    document.querySelector('meta[property="og:url"]').setAttribute("content", canonicalUrl);
    document.querySelector('meta[name="twitter:title"]').setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]').setAttribute("content", description);
    document.querySelector('link[rel="canonical"]').setAttribute("href", canonicalUrl);
  }

  const guidance = {
    airports: {
      title: "从短期实测开始",
      intro: "服务名称和套餐信息只作为比较线索。线路、出口和高峰表现会随时间与地区变化，先验证自己的实际场景。",
      steps: [
        "先写下常用设备、目的地区、每月流量和使用时段，再确认条目类别是否符合需求。",
        "优先短周期或小额体验；在相同设备与时段测试常用节点，不要只依据宣传峰值。",
        "确认流量倍率、有效期、自动续费、退款和设备数量限制，并分别复核所需节点的表现。"
      ],
      note: "本站仅整理服务方网站入口，不代表对服务质量作保证。套餐、线路与服务状态可能变化，购买前请自行核对服务方的最新条款。"
    },
    "ip-tools": {
      title: "先明确问题，再交叉验证",
      intro: "单一数据库或一次测试不足以得出结论。把工具用于排查线索，并记录测试条件，便于前后对照。",
      steps: [
        "先明确要检查出口、归属、路由、隐私泄露还是连通性，避免把不同指标混为一谈。",
        "在直连与代理等不同状态下分别测试，记录时间、网络环境和结果；需要时用第二个独立数据源复核。",
        "注意工具可能接收请求 IP、浏览器或查询信息；只检查自己拥有或获授权的地址与资产。"
      ],
      note: "地理位置、风险分数和 ASN 资料可能有延迟或误差。不要把单项结果当成身份、风险或服务质量的最终结论。"
    },
    "proxy-apps": {
      title: "安装前核对兼容与来源",
      intro: "客户端、系统版本、协议内核和订阅格式需要匹配。平台列表代表条目记录的适用范围，不保证所有版本均可用。",
      steps: [
        "确认设备系统版本与 CPU 架构，并检查项目当前是否仍维护、目标平台是否仍受支持。",
        "核对订阅格式和协议是否兼容客户端内核；来源不明的配置或订阅不要导入。",
        "从项目可信发布渠道自行核对安装包、版本说明和校验信息；安装或更新前保留配置备份。"
      ],
      note: "下载链接会打开项目页面或应用商店。请勿把订阅地址、令牌或账号信息提交给不可信的第三方。"
    },
    guides: {
      title: "按步骤完成并验证",
      intro: "下方路线按主题给出入门检查顺序。每次只改一个关键项，并在操作前准备备份或回退方式。",
      note: "操作细节会随系统、软件版本和服务商策略变化。执行前请对照当前官方文档，并确认你有权限管理相关设备与服务。"
    }
  };

  const guideSteps = {
    "入门基础": [
      "先明确目标用途、预期使用量和维护时间，判断是否需要自管服务器或仅需现成服务。",
      "比较总成本与关键资源，核对系统镜像、备份能力、续费和退款规则。",
      "首次连接后更新系统、设置安全登录方式，并确认仍有可用的控制台或恢复入口。"
    ],
    "网络与代理": [
      "先确定需要解决的是设备兼容、出口位置、稳定性还是访问路径，再选择相应客户端或服务类型。",
      "按设备和协议选择客户端，使用可信来源的配置；保存原始配置，避免一次改动多个变量。",
      "在常用时段测试连接、DNS 和实际目标服务，并记录问题出现时的节点、网络和客户端版本。"
    ],
    "故障排查": [
      "记录完整错误、发生时间、影响范围和最近一次变更，先区分单设备、单网络还是全局故障。",
      "从本机配置、DNS、路由、服务状态逐层检查；每次只调整一项并记录结果。",
      "修改远程连接或防火墙前先保留现有会话和控制台恢复方式，避免把自己锁在服务器之外。"
    ],
    "部署实践": [
      "部署前列出域名、端口、运行服务和持久化数据位置，确认资源与依赖版本。",
      "先做数据备份并准备回滚步骤，再分阶段配置服务、反向代理和 HTTPS。",
      "部署后检查健康状态、日志、证书续期和重启恢复，确认服务故障时能按预案回退。"
    ],
    "系统与安全": [
      "变更前确认管理权限和控制台恢复入口，备份配置并了解当前防火墙规则。",
      "采用最小必要权限，逐项检查 SSH、账号、开放端口和更新状态。",
      "每次安全配置调整后从新连接验证访问，再关闭旧会话；保留变更记录和回退办法。"
    ],
    "网络工具": [
      "先设定要测量的指标与目标地址，并确认测试对象属于自己或已获授权。",
      "固定设备、网络、时段和测试参数重复测量，区分本地网络、路由路径和目标服务问题。",
      "对照基线再做一项调整；保留原始输出，避免用单次测速结果推断长期性能。"
    ],
    "AI 网络": [
      "先确认应用需要访问的服务、运行环境和网络限制，避免把凭据或业务数据交给不必要的服务。",
      "将 API Key 放在环境变量或受保护的密钥存储中，不写入仓库、日志或客户端公开配置。",
      "验证网络连通性与访问范围；若密钥意外泄露，立即撤销并轮换，同时检查近期使用记录。"
    ]
  };

  const itemSteps = {
    "ip-tools": {
      "Ping0.cc": [
        "分别在直连和目标代理节点下打开检测页，记录出口 IP、ASN、网络类型与检测时间。",
        "将显示的运营商和地区当作数据库线索，不把地理定位直接等同于设备或服务器的物理位置。",
        "再用另一家 IP 数据库核对同一出口；结论冲突时保留差异并复测。"
      ],
      "IPinfo": [
        "查询目标 IP 后记录 ASN、组织名称、国家/地区及连接类型等字段。",
        "区分网络注册信息和实际地理位置；IP 数据库可能使用不同更新时间与来源。",
        "需要判断线路背景时，再对照 BGP 路由信息，不单凭归属地字段推断路由质量。"
      ],
      "BGP.Tools": [
        "从目标 IP 查找关联的 ASN、公告前缀和上游/互联信息。",
        "记录查询时间与前缀，比较不同来源或时间点的路由变化。",
        "路由公告只能说明公开的控制面信息，不直接代表你的实时数据路径、延迟或带宽。"
      ],
      "IPLeak": [
        "在同一浏览器和网络条件下，分别检查直连与代理时的公网 IP、DNS 和 WebRTC 结果。",
        "确认检测到的解析器与预期网络是否相符；不同 DNS 测试点可能显示不同结果。",
        "调整浏览器或客户端设置后重新测试，并保留原始配置以便回退。"
      ],
      "AbuseIPDB": [
        "检查举报数量、最近报告时间、类别和置信度，而不是只看单一总分。",
        "考虑共享出口、动态 IP 和历史举报的影响；旧记录不一定代表当前使用者行为。",
        "用其他风险数据库和真实目标服务的结果交叉判断，避免因单一社区报告下结论。"
      ],
      "ipwho.is": [
        "查询后记录 IP、ASN、组织、国家/地区和连接类型等返回字段。",
        "将地理位置作为粗略归属线索；代理出口、移动网络和数据库更新都会影响结果。",
        "若结果与其他数据库不一致，记录各来源和查询时间后再进行独立复核。"
      ],
      "IPLocation": [
        "查看聚合结果中各数据库给出的国家/地区、网络组织与类型。",
        "重点找出不同来源之间的分歧，而不是把聚合页面的某一个结论视为权威答案。",
        "需要排查出口归属时，再用 ASN/RPKI 或服务商公开资料辅助验证。"
      ],
      "Scamalytics": [
        "先确认查询的是当前实际出口 IP，并记录查询时间和页面给出的风险字段。",
        "把评分理解为该服务自身的风险信号，不与其他网站的分数直接换算或排名。",
        "结合目标网站的真实验证结果与其他 IP 来源判断；风险评分本身不等于账号必然受限。"
      ],
      "RIPEstat": [
        "输入 IP 或 ASN，查看资源注册、路由公告和历史变化等公开信息。",
        "注明时间范围和查询对象，区分历史路由记录与当前网络状态。",
        "RIPEstat 数据不能替代本地 traceroute/MTR，也不能单独证明端到端链路质量。"
      ],
      "BrowserScan": [
        "在目标浏览器中检查页面实际展示的语言、时区、屏幕和浏览器特征等信息。",
        "将报告用于了解浏览器可见面，不将其当作匿名性或隐私安全的保证。",
        "变更浏览器配置后重测；不同设备、扩展和系统版本可能产生不同结果。"
      ],
      "ITDOG": [
        "仅对自己管理或获授权的域名/IP发起测试，并选择与用户所在地相关的测试点。",
        "多次记录延迟、丢包和可达性，区分单个探测点异常与普遍故障。",
        "将多地探测与本地网络测试对照；探测点结果不能直接代表你的终端体验。"
      ],
      "Cloudflare Speed": [
        "固定设备、网络和测试时段，避免同时进行大流量下载或上传。",
        "多次记录下载、上传、空载延迟和负载延迟，比较趋势而非只看峰值。",
        "与本地运营商测速和目标服务实际体验分开记录；单次网页测速不等于全天可用带宽。"
      ],
      "Shodan": [
        "只查询自己拥有或获授权管理的公网 IP、域名和资产。",
        "把搜索结果当作可能过期的暴露线索，回到资产本身确认端口、服务和版本。",
        "发现不必要的服务后，按维护流程限制访问或关闭端口，并从外部复测确认。"
      ]
    },
    "proxy-apps": {
      "Clash Verge Rev": [
        "从项目发布页选择与操作系统和处理器架构匹配的安装包，阅读该版本说明。",
        "导入订阅前确认来源可信、格式受当前内核支持，并避免将订阅链接粘贴到第三方解析站。",
        "连接后先验证目标节点、DNS 与规则命中；更新配置前保留可恢复的副本。"
      ],
      "Hiddify": [
        "分别查看目标平台的官方安装说明，跨平台不代表各端界面和功能完全一致。",
        "仅添加自己信任的订阅或配置来源，先确认其格式与当前版本兼容。",
        "连接后检查实际出口和目标服务；遇到异常先更新应用或配置，再按官方排障说明处理。"
      ],
      "v2rayN": [
        "核对 Windows 版本、处理器架构及发布页中的安装/运行要求。",
        "导入配置前确认服务来源可信，并确认客户端内核支持配置所用协议。",
        "连接后验证节点状态与目标流量是否按预期转发；保留原配置以便回退。"
      ],
      "Karing": [
        "先按设备系统查看官方发布说明，确认目标版本仍支持该平台。",
        "核对订阅格式、协议与客户端当前核心的兼容情况，不凭软件名称推断支持范围。",
        "首次导入后逐项检查节点、DNS 和分流结果，避免未验证就覆盖已有配置。"
      ],
      "FlClash": [
        "安装前阅读项目当前的维护、迁移和版本说明，确认下载来源与目标系统。",
        "核对配置所需功能是否受当前版本支持，并检查导入文件是否来自可信服务方。",
        "更新前导出或备份现有配置；更新后验证启动、节点选择和规则效果。"
      ],
      "Happ": [
        "通过项目官方入口确认目标设备对应的版本、安装方式和最新支持说明。",
        "逐项核对服务方提供的订阅格式与客户端支持范围，避免导入不明配置。",
        "测试前记录原有网络设置，连接后检查出口与 DNS；需要卸载或切换时按官方指引恢复。"
      ],
      "Clash Mi": [
        "先确认目标平台的官方版本与系统要求，再从项目发布页获取安装包。",
        "核对配置与当前 Mihomo 核心的兼容性；不同客户端间的规则文件不一定可直接复用。",
        "导入后分别验证节点、规则和 DNS；升级前备份配置并查看版本变更说明。"
      ],
      "GUI.for.SingBox": [
        "确认目标桌面系统和安装包架构，并阅读发布页对运行环境的要求。",
        "检查配置文件是否符合当前 sing-box 版本格式，避免直接复用未经核验的旧配置。",
        "启动后查看核心运行状态和日志；调整路由前保存原配置并准备恢复方式。"
      ],
      "GUI.for.Clash": [
        "核对项目发布页列出的系统版本和当前 Mihomo 核心要求。",
        "导入配置后检查配置解析状态、代理组和规则，不要只以界面显示“已连接”作为验证。",
        "修改核心或订阅前保存可恢复副本，并在更新后重测常用目标。"
      ],
      "FlowZ": [
        "由于项目版本迭代较快，先核对最近发布、维护说明和目标平台支持状态。",
        "确认配置文件与当前 sing-box 版本匹配；不要在未审阅来源时导入远程配置。",
        "更新前保留配置和版本记录，出现异常时优先回到最近可用版本并复测。"
      ],
      "Stash": [
        "从官方渠道核对当前支持的 Apple 设备、系统版本、购买方式和适用地区。",
        "确认服务方提供的配置格式与当前版本兼容，并理解订阅/配置的隐私来源。",
        "首次连接后验证规则、DNS 和实际目标服务；付费前确认退款与应用商店政策。"
      ],
      "Swell Proxy": [
        "核对 Windows 安装包的处理器架构、发布者和版本说明，并确认项目授权条款。",
        "只从项目可信发布页获取程序；首次运行前检查所需权限和系统提示。",
        "导入可信配置后先测试单个节点，记录版本与配置状态，更新前备份。"
      ],
      "ClashBox": [
        "先确认设备的 HarmonyOS 版本、应用分发来源和项目当前兼容说明。",
        "不要将其他平台的安装包或配置格式直接套用；以项目对当前版本的说明为准。",
        "安装后检查权限请求、连接状态和 DNS 行为；遇到兼容问题先回退配置再反馈项目。"
      ],
      "OpenClash": [
        "确认路由器型号、OpenWrt 固件版本、CPU 架构与插件依赖后再安装。",
        "变更前备份路由器配置，并确认本地管理入口和恢复方式仍可用。",
        "部署后从 LAN 设备检查 DNS、IPv4/IPv6 和规则命中；验证失败时按备份回退。"
      ],
      "ShellCrash": [
        "先阅读项目脚本和安装说明，确认来源、需要的权限及其对系统配置的改动。",
        "在 Linux/OpenWrt 设备上核对系统版本与架构，并备份网络、DNS 和防火墙设置。",
        "执行后检查服务状态与日志，验证局域网访问和回退入口；不要在不了解内容时以高权限运行远程脚本。"
      ]
    },
    guides: {
      "VPS 基础知识": [
        "先分清 VPS 与共享主机、托管服务的区别，列出需要的系统权限、运行时长和维护能力。",
        "比较 CPU、内存、存储、流量和网络限制，并把备份、监控、续费与管理时间计入总成本。",
        "用低风险用途熟悉控制台、快照和重装流程；不要把唯一副本留在单台服务器上。"
      ],
      "首次购买 VPS": [
        "按用途估算资源需求，核对实例规格、带宽/流量计费、数据中心地区和系统镜像。",
        "阅读续费价格、退款、备份、IP 更换和滥用处理规则，比较首年与续费总成本。",
        "首次购买选可承受的短周期，创建后验证控制台、网络连通、快照和销毁流程。"
      ],
      "代理路径怎么选": [
        "先确定设备数量、目标应用、可接受维护成本和是否需要自管服务器。",
        "比较现成服务、客户端代理和自建转发在隐私、可维护性、成本与可用性上的差异。",
        "从小范围、短周期验证开始，记录 DNS、目标服务和常用网络下的实际表现。"
      ],
      "机场怎么选与风险核对": [
        "把月流量、节点地区、设备数、协议兼容、付款周期和退款条件列成核对表。",
        "试用时记录节点、时间、运营商、客户端和测速路径；将宣传标签与实测证据分开。",
        "先验证常用节点与目标服务，再决定是否续费；共享 IP 或单次解锁结果不代表长期保证。"
      ],
      "机场测速方法": [
        "记录测试日期、时段、运营商、设备、客户端、节点和本地接入方式，尽量固定变量。",
        "分别做节点连通、重复下载/上传、延迟/抖动和实际应用播放测试，不混用不同工具的峰值。",
        "跨多个时段重复测量并保存失败样本；不要把一次测速或单个节点推广到整项服务。"
      ],
      "代理客户端如何下载与校验": [
        "从项目官网或官方仓库进入发布页，核对仓库归属、版本说明和目标平台安装包。",
        "若官方提供校验和或签名，按其文档验证下载文件；哈希只能证明文件与发布值一致，不能替代来源核验。",
        "安装前备份配置并检查系统权限；不要运行来源不明的脚本或提交订阅链接给在线转换服务。"
      ],
      "SSH 连接基础": [
        "从服务商控制台核对公网地址、系统用户名、SSH 端口和认证方式。",
        "首次连接时检查主机指纹；使用密钥登录时妥善保管私钥并限制其文件权限。",
        "确认新会话能正常登录后再关闭旧会话，保留控制台或救援入口以防配置错误。"
      ],
      "Web 服务器搭建": [
        "先明确域名、应用监听地址、对外端口和静态/动态内容的部署方式。",
        "配置反向代理时逐项检查上游地址、请求头、TLS 证书和续期方式，避免暴露不需要的管理端口。",
        "部署后从外部验证 HTTP/HTTPS、重启恢复与证书续期，并保留已知可用配置用于回滚。"
      ],
      "Docker 部署基础": [
        "明确镜像来源、版本标签、端口、环境变量和需要持久化的数据目录。",
        "使用 Compose 管理服务时分离敏感变量与版本控制，限制容器权限并设置必要的健康检查。",
        "升级前备份卷数据并记录镜像版本；更新后检查日志、服务健康和重启后的数据完整性。"
      ],
      "Linux 系统优化": [
        "先采集 CPU、内存、磁盘、网络和服务状态基线，确认瓶颈后再调整参数。",
        "一次只改一个配置，理解其影响范围并保留原值；避免直接复制不适用于当前内核的调优脚本。",
        "变更后比较同条件指标并检查重启行为；无收益或出现异常时恢复原配置。"
      ],
      "防火墙配置": [
        "列出必须开放的管理和业务端口，确认云厂商安全组与系统防火墙规则两层配置。",
        "改 SSH 或默认拒绝策略前，先保留现有会话并准备控制台恢复方式。",
        "从新连接验证允许/拒绝结果，再检查容器端口映射与 IPv4/IPv6 规则是否符合预期。"
      ],
      "网络性能测试与优化": [
        "定义目标地址和测量指标，区分 DNS、连接建立、往返时延、丢包和吞吐。",
        "在授权范围内用固定端点、时段和参数重复测试，结合本地与远端结果定位问题位置。",
        "一次只调整 MTU、路由或服务配置中的一项，并保存原始结果以判断调整是否有效。"
      ],
      "SSH 连接失败排查": [
        "记录客户端错误、发生时间、源网络和最近变更，先确认服务器是否在线及地址/端口是否正确。",
        "在保持现有会话或控制台可用的前提下，依次核对服务状态、认证、监听端口和防火墙/安全组。",
        "修复后从新终端建立连接并确认密钥认证，再检查日志；不要在未验证恢复前关闭救援入口。"
      ],
      "域名 DNS 解析排查": [
        "检查域名注册状态、权威 DNS、A/AAAA/CNAME 记录和 TTL，确认记录指向预期地址。",
        "比较权威服务器与不同递归解析器的回答，区分缓存延迟、记录错误和源站不可达。",
        "解析修正后分别验证 DNS、TCP/HTTPS 和应用响应；不要仅凭浏览器缓存判断已全球生效。"
      ],
      "稳定 AI 网络环境": [
        "先确认目标产品的官方地区、网络和服务要求，并记录实际出口、DNS 与客户端环境。",
        "在开发环境中将网络配置与应用凭据分开管理，避免把 API Key 放进公开客户端或日志。",
        "通过官方状态页和小规模请求验证连通性；网络可达不等于服务资格、账号或模型可用性保证。"
      ],
      "AI API Key 安全管理": [
        "将密钥保存在环境变量或受控密钥管理系统中，禁止提交到代码仓库、前端代码和截图。",
        "配置最小权限、用量限额与轮换策略；在 CI/CD 中使用受保护的 Secret，不打印密钥值。",
        "发现泄露时立即撤销并重新生成，检查使用记录和账单，同时清理仓库历史与构建日志中的暴露副本。"
      ]
    }
  };

  function detailUrl(targetSection, item) {
    const params = new URLSearchParams({ section: targetSection, item: item.name });
    return `./detail.html?${params.toString()}`;
  }

  function renderPagination(items, index, sectionTitle) {
    const previous = items[index - 1];
    const next = items[index + 1];
    const previousMarkup = previous
      ? `<a class="detail-page-link" href="${escapeHtml(detailUrl(section, previous))}"><span>← 上一条</span><strong>${escapeHtml(previous.name)}</strong></a>`
      : `<a class="detail-page-link detail-page-back" href="${escapeHtml(sectionPaths[section])}"><span>← 返回栏目</span><strong>${escapeHtml(sectionTitle)}</strong></a>`;
    const nextMarkup = next
      ? `<a class="detail-page-link detail-page-next" href="${escapeHtml(detailUrl(section, next))}"><span>下一条 →</span><strong>${escapeHtml(next.name)}</strong></a>`
      : `<a class="detail-page-link detail-page-next detail-page-back" href="${escapeHtml(sectionPaths[section])}"><span>浏览完成</span><strong>返回${escapeHtml(sectionTitle)}</strong></a>`;
    document.querySelector("#detail-pagination").innerHTML = `${previousMarkup}${nextMarkup}`;
  }

  function showNotFound() {
    updateSeo(
      "条目不存在 — 天沄极速",
      "未找到对应的天沄极速栏目条目。返回机场推荐、IP 工具箱、代理软件或使用指南继续浏览。",
      "天沄极速,机场推荐,IP工具箱,代理软件,使用指南",
      "https://tianyuntuijian.com/"
    );
    document.querySelector('meta[name="robots"]').setAttribute("content", "noindex,follow");
    notFound.hidden = false;
  }

  if (!sectionPaths[section] || !data[section]) {
    showNotFound();
    return;
  }

  const items = data[section].items;
  const index = items.findIndex((item) => item.name === itemName);
  if (index < 0) {
    showNotFound();
    return;
  }

  const item = items[index];
  const sectionTitle = data[section].title;
  const recommendations = guidance[section];
  const steps = itemSteps[section]?.[item.name] || (section === "guides"
    ? guideSteps[item.category] || guideSteps["入门基础"]
    : recommendations.steps);
  const platforms = item.platforms || [];
  const tags = [...new Set([...(item.tags || []), ...platforms])];

  const seoTitle = `${item.name}｜${sectionTitle} — 天沄极速`;
  const seoDescription = section === "airports"
    ? `关于「${item.name}」的机场推荐参考：首轮测评摘要、测试条件、推荐理由和风险提示。${item.description}`
    : `${item.name}：${item.description}查看天沄极速整理的${sectionTitle}资料、使用建议与核对清单。`;
  const seoKeywords = [...new Set([
    item.name,
    item.category,
    ...(item.tags || []),
    ...(item.platforms || []),
    ...sectionSeoKeywords[section],
    "天沄极速"
  ])].join(",");
  const canonicalUrl = new URL("https://tianyuntuijian.com/detail.html");
  canonicalUrl.search = new URLSearchParams({ section, item: item.name }).toString();
  updateSeo(seoTitle, seoDescription.slice(0, 160), seoKeywords, canonicalUrl.href);
  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    const selected = link.dataset.page === section;
    link.classList.toggle("is-active", selected);
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector("#detail-breadcrumb").innerHTML =
    `<a href="${escapeHtml(sectionPaths[section])}">← 返回${escapeHtml(sectionTitle)}</a><span> / ${escapeHtml(item.category)}</span>`;
  document.querySelector("#detail-kicker").textContent =
    `${sectionNumbers[section]} / ${sectionTitle.toLocaleUpperCase("zh-CN")} / ${String(index + 1).padStart(2, "0")}`;
  document.querySelector("#detail-title").textContent = item.name;
  document.querySelector("#detail-summary").textContent = item.description;
  document.querySelector("#detail-status").innerHTML =
    `<i></i>${escapeHtml(item.status)}`;
  document.querySelector("#detail-tags").innerHTML = tags
    .map((tag) => `<span class="card-tag">${escapeHtml(tag)}</span>`)
    .join("");
  if (section === "airports" && item.firstRound) {
    const firstRound = item.firstRound;
    const hasMeasuredData = !firstRound.date.startsWith("暂无公开");
    document.querySelector("#airport-test-kicker").textContent = hasMeasuredData
      ? "FIRST ROUND / TEXT ONLY"
      : "FIRST-ROUND DATA / NOT PUBLISHED";
    document.querySelector("#airport-test-title").textContent = hasMeasuredData
      ? "首轮实测结果"
      : "首轮资料状态";
    document.querySelector("#airport-test-date").textContent = firstRound.date;
    document.querySelector("#airport-test-environment").textContent = firstRound.environment;
    document.querySelector("#airport-test-summary").textContent = firstRound.summary;
    document.querySelector("#airport-test-results").innerHTML = firstRound.results
      .map((result) => `<div><dt>${escapeHtml(result.label)}</dt><dd>${escapeHtml(result.value)}</dd></div>`)
      .join("");
    document.querySelector("#airport-test-recommendation-title").textContent = hasMeasuredData
      ? "首测后的推荐理由"
      : "暂缓推荐的依据";
    document.querySelector("#airport-test-recommendation-verdict").textContent =
      firstRound.recommendation.verdict;
    document.querySelector("#airport-test-recommendation-reasons").innerHTML =
      firstRound.recommendation.reasons
        .map((reason) => `<li>${escapeHtml(reason)}</li>`)
        .join("");
    document.querySelector("#airport-test-caveat").textContent = firstRound.caveat;
    document.querySelector("#airport-test-source").textContent = hasMeasuredData
      ? "资料依据：参考站公开的首轮测评记录。这里只呈现文字摘要，不转载原始实测截图。"
      : "资料核对：参考站当前未公开首轮实测；此处不将服务介绍或宣传语写成测试结果。";
    document.querySelector("#airport-test-card").hidden = false;
  }
  document.querySelector("#detail-advice-title").textContent =
    section === "guides" ? `「${item.category}」建议路线` : recommendations.title;
  document.querySelector("#detail-advice-intro").textContent =
    section === "guides"
      ? `围绕「${item.name}」的目标，按以下顺序逐项完成；遇到不符合预期时先停下来复核。`
      : recommendations.intro;
  document.querySelector("#detail-steps").innerHTML = steps
    .map((step, stepIndex) => `<li><span class="detail-step-number">0${stepIndex + 1}</span><p>${escapeHtml(step)}</p></li>`)
    .join("");
  document.querySelector("#detail-category").textContent = item.category;
  document.querySelector("#detail-platforms").textContent = platforms.length
    ? platforms.join("、")
    : "浏览器或通用环境";
  document.querySelector("#detail-updated").textContent = item.updated;
  document.querySelector("#detail-note-text").textContent = recommendations.note;
  const isAirport = section === "airports";
  const isIpTool = section === "ip-tools";
  const resourceUrl = isAirport ? item.website : item.href;
  if (["airports", "ip-tools", "proxy-apps"].includes(section) && /^https:\/\/[^\s]+$/i.test(resourceUrl || "")) {
    document.querySelector("#detail-resource-kicker").textContent = isAirport
      ? "AIRPORT WEBSITE"
      : isIpTool
        ? "OPEN TOOL"
        : "DOWNLOAD";
    document.querySelector("#detail-resource-title").textContent = isAirport
      ? "访问机场官网"
      : isIpTool
        ? "访问对应网站"
        : "获取软件";
    document.querySelector("#detail-resource-description").textContent = isAirport
      ? "打开机场服务方网站。套餐、付款与服务条款请以官网当前说明为准。"
      : isIpTool
        ? "打开该工具的对应网站。输入 IP 或域名等信息前，请先确认目标与查询内容适合提交给第三方服务。"
        : "打开项目下载页后，按设备系统和处理器架构选择对应版本。";
    document.querySelector("#detail-resource-link").href = resourceUrl;
    document.querySelector("#detail-resource-link-label").textContent = isAirport
      ? "打开机场官网"
      : isIpTool
        ? "打开工具网站"
        : "打开项目下载页";
    document.querySelector("#detail-resource-panel").hidden = false;
  }
  renderPagination(items, index, sectionTitle);
  content.hidden = false;
})();
