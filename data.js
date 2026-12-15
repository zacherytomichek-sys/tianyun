window.netFieldData = {
  airports: {
    title: "机场推荐",
    kicker: "01 / SERVICE DIRECTORY",
    description: "机场推荐与机场分享参考：按预算、线路、节点表现和首轮测评记录比较候选，为梯子或 VPN 选择提供辅助信息。",
    source: "https://vpsknow.com/airport-recommendations",
    categories: ["免费试用", "预算/性价比", "备用按量", "家宽/住宅节点", "高端专线"],
    takeaways: [
      { title: "从短周期开始", text: "陌生服务先体验或月付，确认常用时段和地区后再考虑长期套餐。" },
      { title: "比较实际证据", text: "关注节点可用性、晚高峰表现、流量倍率和协议兼容，不只看标价。" },
      { title: "把风险分开看", text: "节点标签不等于 IP 结论；不同出口和数据库结果都应分别复核。" }
    ],
    recommendations: [
      {
        type: "beginner",
        label: "BEGINNER PICKS",
        title: "萌新推荐机场",
        description: "优先看常见用途、接入门槛和是否适合短周期验证；推荐只作筛选起点。",
        items: [
          {
            name: "轻语机场",
            evidence: "首测 YouTube 4K60 约 84.96 Mbps、网站检查 82/82 成功，多项常见 AI 与流媒体样本可用。",
            caveat: "部分自动/免费节点超时，IP 检查也有代理与数据中心风险标签；建议从月付和常用节点开始。"
          },
          {
            name: "山水云",
            evidence: "通用订阅可见约 20 多个常用地区节点，美国样本完成 YouTube 4K、Claude 与 Cloudflare 检查。",
            caveat: "日本、香港及部分欧美节点出现 Timeout，首测没有可引用的持续测速值；先核对当前套餐并短期体验。"
          },
          {
            name: "锦云",
            evidence: "首轮美国节点的 ChatGPT、Claude、Gemini 与多项流媒体检测显示可用，且条目有体验套餐/流量包信息。",
            caveat: "首测没有测速、批量节点成功率或多日稳定性数据；下单前先确认体验资格和当前套餐。"
          }
        ]
      },
      {
        type: "speed",
        label: "HIGH-SPEED TEST SAMPLES",
        title: "骨灰极速机场",
        description: "按公开首测中记录的高吞吐样本列出候选。测试网络、工具和节点各不相同，不构成横向速度排名或长期保证。",
        items: [
          {
            name: "极速Cloud",
            evidence: "2026-07-11 北京电信、北京联通和上海移动高带宽批测中，多数常用地区节点达到数百 Mbps 至约 2 Gbps。",
            caveat: "个别澳门、迪拜、菲律宾节点出现 0 Mbps 或低速；高带宽测试环境不等于家庭网络体验。"
          },
          {
            name: "Nice 加速专线",
            evidence: "上海电信 2 Gbps 环境下，43 个可见节点的批测多数为 0% 丢包，下载结果约 200–796 Mbps；台湾 Hinet 的 4K60 约 100.48 Mbps。",
            caveat: "速度数据来自批测与指定台湾节点；不能推断其他运营商、节点或晚高峰表现，套餐还需核对倍率。"
          },
          {
            name: "ImmTelecom",
            evidence: "首测 YouTube 4K60 连接约 101.32 Mbps；网站检测 82 项中 81 项成功，提供了视频与网页连通样本。",
            caveat: "Cloudflare 与 Speedtest 结果差异明显，且有少量节点超时和 DNS 风险线索；仅作单次测试参考。"
          }
        ]
      }
    ],
    items: [
      {
        name: "轻语机场",
        category: "预算/性价比",
        tags: ["月付参考", "通用订阅"],
        description: "查看套餐、客户端兼容和近期测试记录；实际体验会因地区与时段不同。",
        firstRound: {
          date: "2026-06-25",
          environment: "Clash Verge + 桌面浏览器；本地运营商和带宽未披露。",
          summary: "首轮结论为入门月付谨慎推荐，基础浏览、AI 与视频样本表现可用。",
          results: [
            { label: "节点与线路", value: "Clash Verge 显示 28 个节点，包含 AnyTLS 中转、Shadowsocks IEPL、免费日本和故障转移节点。" },
            { label: "节点结构", value: "可见中转香港/新加坡/日本/台湾/美国线路、Shadowsocks IEPL 专线、免费日本节点和故障转移组；自动选择与免费节点中有 Timeout。" },
            { label: "YouTube 4K", value: "2026-06-25 23:05 样本为 3840×2160@60，连接速度约 84,960 Kbps，缓冲约 8.68 秒。" },
            { label: "网页连通", value: "国际网站检测 82/82 成功，平均约 0.67 秒，最低约 0.12 秒、最高约 5.54 秒。" },
            { label: "AI 与流媒体", value: "ChatGPT、Claude、Gemini、Netflix、Disney+、Prime Video、Spotify、TikTok 和 YouTube Premium 样本可用；哔哩哔哩港澳台不支持，Bahamut 测试失败。" },
            { label: "出口 IP", value: "样本指向 AS63150 BAGE CLOUD 机房；IPPure 系数 33%（中性），CV 安全分 85，但同时列出 VPN、代理、数据中心等风险标签。" }
          ],
          caveat: "单日、单批节点样本；部分节点出现超时，不能据此推断晚高峰或长期稳定性。",
          recommendation: {
            verdict: "低价入门候选，建议月付验证",
            reasons: [
              "首轮 YouTube 4K60 连接约 84.96 Mbps，国际网站检测 82/82 成功，为视频和网页连通性提供了可量化的初步依据。",
              "ChatGPT、Claude、Gemini 与多项主流流媒体样本可用，节点列表也包含中转、IEPL 和故障转移等不同线路类型。",
              "自动选择与免费节点出现 Timeout，IP 检查也带有代理/数据中心风险标签；适合先测常用节点，不足以支持长期稳定或低风控承诺。"
            ]
          }
        },
        status: "链接失效，建议联系供应商",
        statusType: "caution",
        updated: "链接验证失败",
        website: "https://go.uukk.de/qingyu",
        href: "https://vpsknow.com/airport-recommendations"
      },
      {
        name: "锦云",
        category: "免费试用",
        tags: ["体验套餐", "流量包"],
        description: "先核对当前可用套餐、订阅格式与目标地区节点表现。",
        firstRound: {
          date: "2026-06-27",
          environment: "Clash Verge 美国节点解锁测试；没有可核验的测速网络、客户端版本或带宽记录。",
          summary: "首轮为美国节点的 AI 与流媒体连通性检查，基础服务样本多数可用。",
          results: [
            { label: "首轮可用", value: "美国节点的检测记录中，ChatGPT iOS/Web、Claude、Gemini、Netflix、Disney+、Prime Video、Spotify、TikTok 和 YouTube Premium 显示可用。" },
            { label: "未通过项目", value: "哔哩哔哩港澳台与 Bahamut Anime 样本未通过。" },
            { label: "本轮未测", value: "没有可确认的吞吐速度、批量节点成功率、IP 风险评分或多日稳定性数据。" }
          ],
          caveat: "结果仅代表 2026-06-27 的美国节点检测；后续测速或 IP 检测不计入本轮结果。",
          recommendation: {
            verdict: "先确认体验资格，再做短测",
            reasons: [
              "单个美国节点的首轮脚本中，多项 AI 和流媒体服务显示可用，适合作为目标服务连通性的初筛。",
              "哔哩哔哩港澳台与 Bahamut 未通过，测试覆盖范围并非所有服务或地区。",
              "没有速度、批量节点成功率、IP 风险和多日稳定性数据；不建议仅凭这次解锁结果判断是否适合长期使用。"
            ]
          }
        },
        status: "先体验再选择",
        statusType: "neutral",
        updated: "更新访问链接",
        website: "https://216.236.63.115/#/register?code=ragaXtAd",
        href: "https://vpsknow.com/airport-recommendations"
      },
      {
        name: "Nice 加速专线",
        category: "家宽/住宅节点",
        tags: ["住宅 IP 线索", "月付"],
        description: "参考测评样本出现住宅 IP 识别结果；节点属性可能变化，购买前仍需逐节点核对。",
        firstRound: {
          date: "2026-07-01",
          environment: "上海电信 2 Gbps 测试环境；Clash Verge + 桌面浏览器；连接台湾 Hinet 节点。",
          summary: "台湾 Hinet 样本的播放、IP 识别与 Claude 检查结果较好，但只覆盖特定线路。",
          results: [
            { label: "节点与协议", value: "Clash Verge 显示 52 个 Vmess 节点；43 个可见节点的批量测速多数为 0% 丢包，截图下载结果约 200–796 Mbps。" },
            { label: "YouTube 4K", value: "台湾 Hinet 节点播放 3840×2160@60，连接速度约 100,477 Kbps，缓冲约 7.31 秒。" },
            { label: "批量解锁", value: "YouTube 80%、OpenAI 82%、TikTok 80%、Claude 82%、Netflix 52%、Disney+ 48%、Viu 88%；这些是节点检测比例，不代表每个节点都可用。" },
            { label: "IP 识别", value: "台湾出口被识别为 AS3462 中华电信、台北原生住宅 IP；IPPure 系数 1%，Claude 信任评分 98。" },
            { label: "套餐与倍率", value: "首轮可见节点包含 1.5× 与 2× 倍率标记；实际消耗需按订阅规则核对。" }
          ],
          caveat: "首轮为 2026-07-01 上海电信与指定台湾节点的单次样本；不能代表所有运营商、节点或长期晚高峰。",
          recommendation: {
            verdict: "台湾节点表现有依据，购买前逐节点验证",
            reasons: [
              "首轮 43 个节点的批测多数显示 0% 丢包；指定台湾 Hinet 节点的 4K60 连接约 100.48 Mbps。",
              "多项服务的节点解锁比例和台湾出口 IP 检查提供了比单节点截图更丰富的参考信息。",
              "速度与住宅属性结论仍来自特定网络和出口；测试未覆盖多日高峰，且存在 1.5×/2×倍率，需核对自己的流量预算。"
            ]
          }
        },
        status: "核对近期测评",
        statusType: "neutral",
        updated: "更新访问链接",
        website: "https://yao.nicecc.cc/#/register?code=6uwdxCk7",
        href: "https://vpsknow.com/reviews/airports/nicecc-airport-review/"
      },
      {
        name: "光速云",
        category: "预算/性价比",
        tags: ["按量套餐", "短期验证"],
        description: "服务表现可能随时间变化，重点查看近期可用性和复测结果。",
        firstRound: {
          date: "2026-10-31 20:03",
          environment: "专用客户端 + 桌面浏览器；首测时段约 20:03；本地运营商未披露。",
          summary: "首测时部分亚洲节点可连接，视频与 AI 样本可用，但网速检测失败。",
          results: [
            { label: "节点状态", value: "首轮客户端列表中，部分香港、新加坡、台湾和日本节点显示可用，同时也能看到少量超时。" },
            { label: "YouTube 4K", value: "4K30 播放连接速度约 10,537 Kbps，0 帧丢失，缓冲约 13.42 秒。" },
            { label: "流媒体与 AI", value: "Netflix 有正片播放记录；ChatGPT 与 Gemini 完成 SVG 生成。这些是单次会话结果，不等于连续使用稳定。" },
            { label: "测速页面", value: "Cloudflare/IPCheck 网速页面显示测试失败；页面残留下载数值不作为有效吞吐结果。" },
            { label: "本轮未覆盖", value: "首测未完成多晚复测、全节点可用率或长时间视频连续播放验证。" }
          ],
          caveat: "仅记录 20:03 首测；同日稍后的复测不纳入此处，单次可用不能证明全线稳定。",
          recommendation: {
            verdict: "只建议短时体验，不作速度型推荐",
            reasons: [
              "首轮部分亚洲节点可连接，4K30 播放约 10.54 Mbps 且未记录丢帧，Netflix 正片和单次 AI 会话也有可用记录。",
              "Cloudflare/IPCheck 测速失败，因此没有可靠的持续带宽数据可支持高速或高峰表现判断。",
              "节点超时、测试时段和本地运营商信息有限；先用短周期复核常用地区与连续播放，再考虑续费。"
            ]
          }
        },
        status: "留意复测记录",
        statusType: "caution",
        updated: "来源页核对",
        website: "https://go.uukk.de/lightspeed",
        href: "https://vpsknow.com/reviews/airports/guangsu-airport-review/"
      },
      {
        name: "喵喵网络",
        category: "备用按量",
        tags: ["一次性流量", "Hysteria2"],
        description: "参考测评包含一次性流量套餐；先确认设备数量限制和 IP 风险，再小额试用。",
        firstRound: {
          date: "2026-06-24",
          environment: "Clash Verge + 桌面浏览器；截图时间约 17:03–17:10；美国出口样本。",
          summary: "低价与常见 AI/视频样本可用，但出口 IP 风险和个别节点异常是主要限制。",
          results: [
            { label: "节点与协议", value: "Clash Verge 显示 35 个节点，以 Hysteria2/UDP 为主；美国 08 标 0.1×，德国/英国/土耳其等样本可见 0.5×–0.8×，部分节点 Error。" },
            { label: "YouTube 4K", value: "3840×2160@60 播放，连接速度约 13,725 Kbps，缓冲约 1.25 秒。" },
            { label: "网页连通", value: "国际网站检测 82/82 成功，0 失败；平均约 0.76 秒，最低约 0.13 秒、最高约 3.44 秒。" },
            { label: "服务解锁", value: "ChatGPT、Claude、Gemini、Netflix、TikTok 和 YouTube Premium 样本可用；Disney+、哔哩哔哩港澳台和 Bahamut 未通过。" },
            { label: "出口 IP", value: "样本指向 AS36352 HostPapa 数据中心；CV 安全分 53，IPPure 系数 75%（极高风险）；机器人流量占比约 87.6%，风险库口径不一。" }
          ],
          caveat: "单日测试不能代表节点长期状态；晚高峰、退款、工单和节点掉线率未在首轮验证。",
          recommendation: {
            verdict: "小额备用候选，需接受 IP 风险不确定性",
            reasons: [
              "网站连通检测 82/82 成功，ChatGPT、Claude、Gemini、Netflix 等样本可用，具备初步日常连通性依据。",
              "节点列表显示多地区和 Hysteria2/UDP 线路，并能看到不同倍率，适合按节点和实际扣量做小额验证。",
              "YouTube 4K 连接约 13.73 Mbps，部分节点报错，且 IP 风险库给出较高风险信号；不适合把首测当作干净出口或稳定速度保证。"
            ]
          }
        },
        status: "适合短期备用",
        statusType: "caution",
        updated: "更新访问链接",
        website: "https://app.miaonetwork.com/#/register?code=KM1IJ0bB",
        href: "https://vpsknow.com/reviews/airports/miaomiao-vpn-review/"
      },
      {
        name: "魔戒",
        category: "备用按量",
        tags: ["不限时流量包", "通用订阅"],
        description: "有小额和一次性流量套餐信息；节点可用性、出口属性与隐私状态需自行复核。",
        firstRound: {
          date: "2026-10-25 上午",
          environment: "Clash Verge + 浏览器；上午时段；美国洛杉矶优化节点样本。",
          summary: "美国样本可完成 4K 视频和 Netflix 播放，但 IP 风险与 DNS/WebRTC 结果需要谨慎看待。",
          results: [
            { label: "节点与协议", value: "Clash 可见 44 项（包含流量/到期提示项），协议有 VMess、AnyTLS、Hysteria2；香港 HKT、加拿大部分节点 Timeout，另有节点报错。" },
            { label: "Speedtest", value: "洛杉矶样本下载 121.95 Mbps、上传 4.20 Mbps、Ping 246 ms；满载下载延迟约 509 ms。" },
            { label: "YouTube 4K", value: "3840×2160@60，连接约 89.4 Mbps；4,905 帧中丢 13 帧，缓冲约 8.42 秒。" },
            { label: "流媒体与 AI", value: "Netflix 有实际播放记录，ChatGPT/Gemini 页面可访问；没有真实账号对话或长期播放记录。" },
            { label: "风险检查", value: "出口指向 AS30058 FDCservers 机房；IPPure 系数 75%（高风险），Scamalytics Fraud Score 0；DNS/WebRTC 检测有本地网络暴露线索。" }
          ],
          caveat: "仅为上午单节点/单时段样本；AI 页面可访问不等于账号对话成功，长期高峰和多日稳定性未验证。",
          recommendation: {
            verdict: "按量备用候选，隐私敏感用途谨慎",
            reasons: [
              "洛杉矶样本 Speedtest 下载约 121.95 Mbps，YouTube 4K60 约 89.4 Mbps，Netflix 也有实际播放记录。",
              "首测覆盖多个协议和节点，并提供了实际下载、播放与风险检查等不同类型的观察。",
              "Ping 246 ms、上传约 4.20 Mbps，且 IP 风险与 DNS/WebRTC 检查提示需谨慎；实时交互或隐私敏感场景应先独立复核。"
            ]
          }
        },
        status: "小额按量验证",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/mojie",
        href: "https://vpsknow.com/reviews/airports/mojie-airport-review/"
      },
      {
        name: "Gatern",
        category: "备用按量",
        tags: ["一次性套餐", "通用订阅"],
        description: "收录有周期与一次性套餐；一次性流量有有效期，购买前确认规则和当前套餐。",
        firstRound: {
          date: "暂无公开首测",
          environment: "未找到带日期、节点、客户端和网络条件的公开首测记录。",
          summary: "参考站当前仅有套餐、客户端与地区覆盖介绍，没有可核验的首轮实测报告。",
          results: [
            { label: "测试结果", value: "未找到可确认的节点测速、流媒体/AI 解锁或 IP 风险样本；不据宣传信息推断性能。" }
          ],
          caveat: "此条暂列待测；需取得带测试日期、节点与网络环境的实测记录后再补结论。",
          recommendation: {
            verdict: "暂无可核验首测，暂不作性能推荐",
            reasons: [
              "当前没有公开的首测日期、测试节点和网络环境，无法核对测速、节点连通或服务解锁情况。",
              "套餐和地区覆盖介绍不能替代独立的性能与稳定性记录。",
              "若仍考虑试用，应先核实当前套餐、有效期和退款规则，并自行完成短周期测试。"
            ]
          }
        },
        status: "核对有效期限",
        statusType: "neutral",
        updated: "来源页收录",
        website: "https://go.uukk.de/Gatern",
        href: "https://vpsknow.com/airport-recommendations"
      },
      {
        name: "秒秒云",
        category: "免费试用",
        tags: ["低价入门", "通用订阅"],
        description: "适合先核对入门套餐与近期晚间表现；不同节点的体验可能有差异。",
        firstRound: {
          date: "2026-11-09 22:36–23:26",
          environment: "Clash Verge + 浏览器；美国洛杉矶 AS38136 样本；节点列表另有 2026-10-25 记录。",
          summary: "晚间样本可完成部分视频、流媒体与 AI 测试，但同晚 4K 吞吐波动明显。",
          results: [
            { label: "节点与协议", value: "Clash 通用订阅中可见 VLESS 节点；测试记录有香港 3 号 Error、备用日本节点 Timeout 等局部异常。" },
            { label: "YouTube 4K", value: "同晚高连接样本约 111 Mbps；另一段卡顿样本约 1 Mbps，说明单晚表现也会波动。" },
            { label: "流媒体与 AI", value: "Netflix 首页与片头可用，ChatGPT/Gemini 完成生成测试；Disney+、Bahamut 与 YouTube Premium 检查未通过。" },
            { label: "网速检测", value: "Speedtest.net 返回 ERR_CONNECTION_CLOSED；IPCheck 下载约 0.5 MB/s，不将其解释为线路的稳定带宽。" },
            { label: "出口与 DNS", value: "美国洛杉矶样本指向 AS38136 Akari 机房；IPPure 系数约 43%，CleanIP 65/C、IPSuper 约 19 等结果不一致。DNS/WebRTC 检查出现本地解析或网络线索。" }
          ],
          caveat: "结果来自同一晚的有限样本，波动不能概括为稳定速度；多日晚高峰、扣量与售后待验证。",
          recommendation: {
            verdict: "波动较明显，仅建议月付或小额试用",
            reasons: [
              "晚间同一批记录中，YouTube 4K 连接速度既有约 111 Mbps 的样本，也出现约 1 Mbps 的卡顿样本，适合先验证自己的节点和时段。",
              "Netflix 与 ChatGPT/Gemini 有单次可用记录，但 Disney+、Bahamut 和 YouTube Premium 未通过，服务覆盖并不完整。",
              "测速工具结果异常，IP 与 DNS/WebRTC 检查也不一致；不能用单个高值推断稳定带宽或低风险出口。"
            ]
          }
        },
        status: "建议月付验证",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/miaomiaoyun",
        href: "https://vpsknow.com/reviews/airports/miaomiaoyun-airport-review/"
      },
      {
        name: "山水云",
        category: "预算/性价比",
        tags: ["通用订阅", "多地区节点"],
        description: "先确认常用地区节点的可用性，再结合套餐周期和近期复测选择。",
        firstRound: {
          date: "2026-09-13",
          environment: "Clash Verge + 桌面浏览器；美国节点样本；本地运营商、带宽和具体时段未披露。",
          summary: "低价通用订阅的美国节点首轮可完成视频与 AI 检查，部分其他地区节点超时。",
          results: [
            { label: "节点覆盖", value: "Clash Verge 可见约 20 多项，标签包含香港、日本、新加坡、台湾、美国、英国、加拿大、德国、法国和印度尼西亚；日本、香港及部分欧美节点 Timeout。" },
            { label: "协议与订阅", value: "首轮客户端截图为通用订阅，节点以 VLESS 等标签为主；未对所有线路逐一验证协议质量。" },
            { label: "视频与 AI", value: "美国样本包含 YouTube 4K、Claude 和 Cloudflare 检查，记录为可用；没有可引用的持续吞吐速度数值。" },
            { label: "IP 检查", value: "首轮记录使用 IPPure、ipinfo.cv 和 ping0.cc 等多源检测；结论只对应当时所测美国出口。" },
            { label: "待补数据", value: "来源未给出多日节点成功率、晚高峰速度或退款/工单结果，本页不补造这些数值。" }
          ],
          caveat: "单次美国节点结果不能推广到全部 20 多个节点或其他时段。",
          recommendation: {
            verdict: "低价通用订阅候选，先月付验证",
            reasons: [
              "首轮可见约 20 多个通用订阅节点，覆盖港澳台、日韩、新加坡、欧美和东南亚常用地区。",
              "美国样本完成 YouTube 4K、Claude 与 Cloudflare 检查，适合作为基础连通性的初步参考。",
              "日本、香港及部分欧美节点出现 Timeout，且没有可引用的持续测速值；建议按自己常用地区先测，不按节点列表数量推断稳定性。"
            ]
          }
        },
        status: "部分节点待复查",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/shanshuiyun",
        href: "https://vpsknow.com/reviews/airports/shanshuiyun-airport-review/"
      },
      {
        name: "Fastlink",
        category: "预算/性价比",
        tags: ["专用客户端", "短周期验证"],
        description: "收录有首轮测试记录；建议重点查看常用节点和高峰时段表现。",
        firstRound: {
          date: "2026-09-13",
          environment: "Fastlink 专用客户端 + 桌面浏览器；节点测试时段和本地运营商未披露。",
          summary: "专用客户端的常用地区和 AI/视频样本可用，少量节点超时，适合先短周期验证。",
          results: [
            { label: "节点规模", value: "客户端可见约 30 项节点，主要覆盖香港、台湾、新加坡、美国、英国、马来西亚、土耳其和阿根廷；这不是对独立可用节点数的确认。" },
            { label: "视频与 AI", value: "首轮 YouTube 4K 与 Claude 样本可用；Cloudflare 检查完成。来源没有提供可复现的持续带宽数值。" },
            { label: "异常节点", value: "少量节点显示 Timeout；记录没有说明这些节点是否在其他时段恢复。" },
            { label: "接入方式", value: "本轮使用专用客户端；不代表可导入 Clash、Shadowrocket 等通用客户端。" },
            { label: "待补数据", value: "尚无多日晚高峰、节点可用率、连续播放或退款/售后复核数据。" }
          ],
          caveat: "单节点/单时段样本；晚高峰、长期可用率及其他地区表现未在首轮确认。",
          recommendation: {
            verdict: "常用地区初筛可用，前提是接受专用客户端",
            reasons: [
              "首轮专用客户端显示约 30 项节点，覆盖香港、台湾、新加坡、美国、英国等常用地区。",
              "YouTube 4K、Claude 和 Cloudflare 样本有可用记录，可作为目标服务短测的起点。",
              "少量节点 Timeout，且没有持续带宽和多日晚高峰数据；如必须使用通用客户端，需先确认兼容性再考虑。"
            ]
          }
        },
        status: "先验证常用节点",
        statusType: "neutral",
        updated: "参考站有测评",
        website: "https://go.uukk.de/fastlink",
        href: "https://vpsknow.com/reviews/airports/fastlink-airport-review/"
      },
      {
        name: "极速Cloud",
        category: "预算/性价比",
        tags: ["通用订阅", "多地区"],
        description: "参考其近期测速和隐私检测记录；订阅可用不代表所有节点持续稳定。",
        firstRound: {
          date: "2026-07-11",
          environment: "北京电信 1 Gbps、北京联通 2 Gbps、上海移动 2 Gbps；三网批量测速与拓扑记录。",
          summary: "三网高带宽环境下多数常用地区节点测速较高，但个别节点结果为零或明显偏低。",
          results: [
            { label: "拓扑样本", value: "首轮拓扑图记录 11 条入口与 47 条出口结果，涉及多个上游网络；这是当时的路径截面，不是固定路由承诺。" },
            { label: "三网测速", value: "多数常用地区节点在高带宽环境中达到数百 Mbps 至约 2 Gbps；澳门、迪拜、菲律宾等个别节点出现 0 Mbps 或明显低速。" },
            { label: "结果差异", value: "同一批次同时存在高速节点与低速/零速节点，不能用最高值代表整个节点组。" },
            { label: "测试限制", value: "测试使用高带宽线路，未代表家庭接入、Wi-Fi、拥塞时段或长期连续下载表现。" },
            { label: "本轮未覆盖", value: "本条只整理 2026-07-11 首轮测速和拓扑；后续 4K、AI、套餐及 DNS/IP 检查不纳入。" }
          ],
          caveat: "这里只纳入 2026-07-11 首轮三网测速；之后的套餐、4K、IP 与隐私补测不计入本次摘要。",
          recommendation: {
            verdict: "三网高带宽测试结果值得关注，日常体验仍需复测",
            reasons: [
              "北京电信、北京联通和上海移动的首轮批测中，多数常用地区节点达到数百 Mbps 至约 2 Gbps，且留下了入口/出口拓扑记录。",
              "三网样本比单一线路更有比较价值，可用于筛选后续值得重点验证的地区节点。",
              "澳门、迪拜、菲律宾等个别节点出现 0 Mbps 或低速；测试环境带宽较高，不能直接代表家庭网络或晚高峰表现。"
            ]
          }
        },
        status: "注意隐私复核",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/jscloud",
        href: "https://vpsknow.com/reviews/airports/jisucloud-airport-review/"
      },
      {
        name: "极连云",
        category: "高端专线",
        tags: ["IPLC/IEPL", "专用客户端"],
        description: "服务页面以专线和多地区节点为主要信息；下单前核对套餐与实际使用限制。",
        firstRound: {
          date: "暂无公开首测",
          environment: "未找到可核验的测试日期、节点、客户端或网络环境。",
          summary: "参考资料目前只有服务方的线路、节点和解锁宣传，没有可核验的首轮实测记录。",
          results: [
            { label: "测试结果", value: "暂无独立测速、节点连通、流媒体/AI 解锁或 IP 风险样本；不将宣传描述写成实测结论。" }
          ],
          caveat: "此条暂列待测；取得实际测试日期、节点和网络环境后再补评测结果。",
          recommendation: {
            verdict: "没有公开首测，暂缓性能与线路推荐",
            reasons: [
              "目前没有可核验的测速、节点连通、流媒体/AI 或 IP 风险样本。",
              "服务介绍中的专线和地区覆盖信息不能证明实际延迟、吞吐或稳定性。",
              "在获得独立测试前，只能建议先核对套餐条款；如试用，应小额并自行记录实际网络表现。"
            ]
          }
        },
        status: "按需核对套餐",
        statusType: "neutral",
        updated: "来源页收录",
        website: "https://go.uukk.de/jly",
        href: "https://vpsknow.com/airport-recommendations"
      },
      {
        name: "速界",
        category: "高端专线",
        tags: ["专用客户端", "线路差异"],
        description: "来源页记录不同网络下的测试差异，建议用自己的运营商和常用节点短期验证。",
        firstRound: {
          date: "2026-08-28",
          environment: "恢复后首轮；美国节点分别经本地联通与手机电信 5G 测试。",
          summary: "恢复后的首轮测试显示，不同网络下速度差异明显；手机电信 5G 吞吐较高但延迟与抖动也高。",
          results: [
            { label: "本地联通", value: "美国节点 Speedtest 下载 8.56 Mbps、上传 2.96 Mbps、Ping 220 ms；负载下载/上传延迟约 252/405 ms。测试方说明本地上行有约 1 MB/s 上限。" },
            { label: "电信 5G", value: "下载 129 Mbps、上传 25.9 Mbps、Ping 255 ms、抖动 136 ms；负载延迟约 973/653 ms，吞吐较高但交互延迟偏高。" },
            { label: "出口风险", value: "美国出口样本指向 AS401243 Komi LLC；IPPure 标注机房 IP、系数 32% 中性，ipinfo.cv 为 72 分并标数据中心，其他库出现商业宽带/住宅标签。" },
            { label: "环境检测", value: "Codex IP 风险页信任分 93；WebRTC UDP 仍可能暴露中国出口。该检测不是 AI 账号长期可用性测试。" },
            { label: "待补数据", value: "缺少多日晚高峰、未受本地上行限制的联通复测、流媒体实际播放与售后/退款验证。" }
          ],
          caveat: "首轮为指定美国节点和两种接入网络的单次结果；不代表所有运营商或晚高峰稳定性。",
          recommendation: {
            verdict: "仅按运营商和节点短测，不作通用速度推荐",
            reasons: [
              "同一美国节点在本地联通与电信 5G 下的结果差异很大，可帮助用户判断是否需要按自身网络逐一试用。",
              "电信 5G 下载约 129 Mbps，但 Ping 255 ms、抖动 136 ms；本地联通下载约 8.56 Mbps，不能把单条线路的结果外推到其他用户。",
              "出口 IP 数据库标签冲突且 WebRTC 有风险线索；适合先做环境检查，不宜仅凭吞吐结果判断低延迟或低风控。"
            ]
          }
        },
        status: "线路表现有差异",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/speedworld",
        href: "https://vpsknow.com/reviews/airports/speedworld-airport-review/"
      },
      {
        name: "TAG",
        category: "高端专线",
        tags: ["通用订阅", "倍率核对"],
        description: "关注套餐有效流量、节点倍率及 DNS/WebRTC 检查，不要只按年付总价比较。",
        firstRound: {
          date: "2026-09-08",
          environment: "Clash Verge（SS/UDP）+ 桌面浏览器；美国洛杉矶与夏威夷节点；本地运营商未记录。",
          summary: "两个美国节点均完成 4K30 播放，但视频连接速度差距较大，DNS/WebRTC 仍需核查。",
          results: [
            { label: "洛杉矶 YouTube 4K", value: "3840×2160@30，连接 93,746 Kbps，缓冲约 16.13 秒，1,298 帧中丢 3 帧。" },
            { label: "夏威夷 YouTube 4K", value: "3840×2160@30，连接 7,088 Kbps，缓冲约 12.66 秒，2,601 帧中丢 3 帧；不同节点速度差距明显。" },
            { label: "AI 与流媒体", value: "ChatGPT、Claude、Disney+、Netflix、Prime Video、Spotify、TikTok 和 YouTube Premium 脚本检测显示支持；Gemini、Bahamut 测试失败，未完成真实 AI 对话。" },
            { label: "出口 IP", value: "夏威夷样本指向 AS36149 Hawaiian Telcom；IPPure 系数 1%、ipinfo.cv 安全分 97、Scamalytics 6/100、AbuseIPDB 0/100。不同评分口径不可直接横向比较。" },
            { label: "DNS/WebRTC", value: "检测结果出现潜在 DNS/WebRTC 风险；Cloudflare 验证页面通过，但不代表其他站点或账号长期可用。" }
          ],
          caveat: "首轮为不同美国节点、不同播放时刻的截面；节点倍率也会影响实际流量消耗。",
          recommendation: {
            verdict: "适合逐节点试播，不建议按单一速度概括",
            reasons: [
              "洛杉矶 4K30 连接约 93.75 Mbps、夏威夷约 7.09 Mbps，首轮数据清楚展示了节点间体验差异。",
              "多项流媒体脚本检测显示支持，可作为选择目标地区节点的初筛信息。",
              "Gemini 脚本未通过且没有真实对话验证，DNS/WebRTC 存在风险线索；家宽/星链倍率会影响扣量，购买前需核对节点与套餐规则。"
            ]
          }
        },
        status: "逐节点核对",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/tag",
        href: "https://vpsknow.com/reviews/airports/tag-airport-review/"
      },
      {
        name: "MESL",
        category: "高端专线",
        tags: ["通用订阅", "专用客户端"],
        description: "查看近期客户端或订阅要求及测评更新，再验证自己需要的平台和节点。",
        firstRound: {
          date: "2026-06-22",
          environment: "Clash Verge 通用订阅；2026-06-22 23:52–23:58 与 06-23 00:01–00:04 晚间样本。",
          summary: "首轮晚间体验记录显示节点覆盖广，4K 播放与网站连通性整体良好。",
          results: [
            { label: "节点规模", value: "Clash Verge 首轮列表显示约 173 个节点，覆盖主流与部分小众地区，含家宽/商宽标记。" },
            { label: "YouTube 4K", value: "3840×2160@60 播放，连接约 52 Mbps；该次统计 1/1,560 帧丢失。" },
            { label: "网站延迟", value: "国际网站检测 82 项中 81 项成功，平均约 0.72 秒；首轮页面将整体延迟评价为良好。" },
            { label: "首轮解锁", value: "当时记录为初步解锁检查，没有足够的逐项比例数据可在此列出；后续 AI/流媒体补测不计入。" },
            { label: "待补数据", value: "单晚样本未验证多日稳定性、月末高峰、工单响应或退款规则。" }
          ],
          caveat: "首轮为 2026-06-22 晚间样本；后续订阅升级、AI/流媒体补测和长期稳定性不包含在内。",
          recommendation: {
            verdict: "多节点主力候选，先短周期观察",
            reasons: [
              "首轮 Clash 列表约 173 个节点，覆盖主流及部分小众地区，具备较丰富的选择面。",
              "晚间 YouTube 4K60 连接约 52 Mbps、丢帧 1/1,560；网站检测 82 项中 81 项成功，平均约 0.72 秒。",
              "证据集中在一晚且解锁检查有限，未验证多日高峰和长期稳定；应以首轮作为候选筛选，不直接据此年付。"
            ]
          }
        },
        status: "先看最新说明",
        statusType: "neutral",
        updated: "参考站有测评",
        website: "https://go.uukk.de/mesl",
        href: "https://vpsknow.com/reviews/airports/mesl-airport-review/"
      },
      {
        name: "ImmTelecom",
        category: "高端专线",
        tags: ["多地区节点", "短周期验证"],
        description: "测评包含多地区节点与流媒体样本；出口风险和个别节点表现需单独核对。",
        firstRound: {
          date: "2026-07-14",
          environment: "Clash Verge + 桌面浏览器；节点与网站检查在 2026-07-14 进行，包含两种测速路径。",
          summary: "首轮多地区节点和常见流媒体样本较丰富，但速度结果差异、少量超时和 DNS 风险需要注意。",
          results: [
            { label: "节点与协议", value: "Clash 显示 108 项 AnyTLS/UDP 代理，覆盖亚洲、北美和欧洲；JPN 03、USA 14 延迟偏高，ISL 01、GBR 01/02 Timeout。" },
            { label: "AI 与流媒体", value: "ChatGPT、Claude、Netflix、Disney+、Prime Video、Spotify、TikTok 和 YouTube Premium 首轮可用；Gemini、Bahamut 与哔哩哔哩港澳台未通过。" },
            { label: "YouTube 4K", value: "4K60 连接约 101,322 Kbps，缓冲约 9.74 秒，6/6,995 帧丢失；这是单次白天样本。" },
            { label: "网站延迟", value: "82 项中 81 项成功，平均约 0.69 秒，最低约 0.14 秒、最高约 3.35 秒；Peacock 超时。" },
            { label: "两种速度测试", value: "Cloudflare 约 37.15/2.27 Mbps、延迟 217 ms；Speedtest 约 92.92/84.06 Mbps、Ping 151 ms。入口与路径不同，不能合并成单一带宽结论。" },
            { label: "IP 与 DNS", value: "样本包含 AS138997 Eons 与 AS38136 Akari 等机房出口；深度 DNS 检测出现大陆解析器，WebRTC 检查结果不一致。" }
          ],
          caveat: "结果只代表 2026-07-14 所测节点和网络环境，不代表长期稳定或全部出口质量。",
          recommendation: {
            verdict: "多地区需求候选，建议短周期复测",
            reasons: [
              "首轮显示 108 项代理，覆盖多地区；4K60 样本约 101.32 Mbps，网站检测 82 项中 81 项成功。",
              "ChatGPT、Claude 与多项主流流媒体脚本检测可用，适合先验证自己的常用地区和目标服务。",
              "少量节点超时，两种测速路径结果差异明显，且 DNS 检查出现大陆解析器；隐私敏感或依赖固定速度的场景应先复测。"
            ]
          }
        },
        status: "建议短期验证",
        statusType: "caution",
        updated: "参考站有测评",
        website: "https://go.uukk.de/immtele",
        href: "https://vpsknow.com/reviews/airports/immtelecom-airport-review/"
      }
    ]
  },
  "ip-tools": {
    title: "IP 工具箱",
    kicker: "02 / NETWORK DIAGNOSTICS",
    description: "按检测目的查找 IP 查询、网络诊断和隐私检测工具；不同数据库的结果可能存在差异。",
    source: "https://vpsknow.com/ip-check",
    categories: ["出口查询", "IP 数据库", "风险检测", "路由与 ASN", "隐私检测", "连通与测速", "公网暴露面"],
    takeaways: [
      { title: "代理前后各测一次", text: "记录直连和代理状态下的出口，再对比 IP、地区与 ASN 变化。" },
      { title: "交叉核对数据源", text: "风险分数、归属地和网络类型可能不一致；单项结果不能代替实际验证。" },
      { title: "只查授权资产", text: "公网暴露面工具仅用于自己拥有或获授权的 IP、域名和服务。" }
    ],
    items: [
      {
        name: "Ping0.cc",
        category: "出口查询",
        tags: ["IP 属性", "ASN"],
        description: "用于快速查看当前出口与 IP 属性线索；不同检测源可能给出不同判断。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://ping0.cc/"
      },
      {
        name: "IPinfo",
        category: "IP 数据库",
        tags: ["归属地", "数据接口"],
        description: "查询 IP 地址、网络归属与 ASN 等信息，可与其他数据库交叉参考。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://ipinfo.io/"
      },
      {
        name: "BGP.Tools",
        category: "路由与 ASN",
        tags: ["BGP", "ASN"],
        description: "查看 ASN、路由广播及网络互联相关信息，适合辅助了解线路背景。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://bgp.tools/"
      },
      {
        name: "IPLeak",
        category: "隐私检测",
        tags: ["DNS", "WebRTC"],
        description: "用于检查浏览器侧的 IP 与 DNS 泄露线索；检测结果受浏览器配置影响。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://ipleak.net/"
      },
      {
        name: "AbuseIPDB",
        category: "风险检测",
        tags: ["滥用记录", "社区数据"],
        description: "查询社区提交的 IP 举报记录；请结合报告时间、类别和其他来源判断。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://www.abuseipdb.com/check/"
      },
      {
        name: "ipwho.is",
        category: "IP 数据库",
        tags: ["地理位置", "ASN"],
        description: "快速查询 IP 地理位置、连接类型与 ASN，适合和其他数据库结果对照。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://ipwho.is/"
      },
      {
        name: "IPLocation",
        category: "IP 数据库",
        tags: ["多源查询", "归属地"],
        description: "聚合不同数据库的归属结果，便于发现地理位置或网络类型差异。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://www.iplocation.net/"
      },
      {
        name: "Scamalytics",
        category: "风险检测",
        tags: ["风险线索", "评分"],
        description: "提供 IP 风险信号；评分口径因服务而异，建议与其他来源交叉判断。",
        status: "结果仅作参考",
        statusType: "neutral",
        updated: "访问前核对",
        href: "https://scamalytics.com/ip"
      },
      {
        name: "RIPEstat",
        category: "路由与 ASN",
        tags: ["路由历史", "ASN"],
        description: "查询网络资源和路由相关公开数据，可辅助查看 ASN 与路由变化。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://stat.ripe.net/"
      },
      {
        name: "BrowserScan",
        category: "隐私检测",
        tags: ["浏览器指纹", "隐私"],
        description: "查看浏览器可暴露的部分指纹特征；报告结果取决于设备和浏览器设置。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://www.browserscan.net/"
      },
      {
        name: "ITDOG",
        category: "连通与测速",
        tags: ["多点 Ping", "路由"],
        description: "从多个网络节点检查延迟与连通性；测试点结果不等于你的本地体验。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://www.itdog.cn/"
      },
      {
        name: "Cloudflare Speed",
        category: "连通与测速",
        tags: ["上传下载", "延迟"],
        description: "测量当前网络的速度与延迟；建议固定设备和时段，多次测试作比较。",
        status: "外部工具",
        statusType: "good",
        updated: "访问前核对",
        href: "https://speed.cloudflare.com/"
      },
      {
        name: "Shodan",
        category: "公网暴露面",
        tags: ["资产盘点", "服务信息"],
        description: "查看公开采集到的服务信息；仅对自己拥有或获授权的公网资产进行检查。",
        status: "仅查授权资产",
        statusType: "caution",
        updated: "访问前核对",
        href: "https://www.shodan.io/"
      }
    ]
  },
  "proxy-apps": {
    title: "代理软件",
    kicker: "03 / CLIENT DIRECTORY",
    description: "浏览代理软件与 VPN 客户端目录，按设备和订阅格式选择；安装前确认项目维护状态与官方下载来源。",
    source: "https://vpsknow.com/proxy-tools",
    categories: ["Windows", "Android", "iOS", "macOS", "Linux", "HarmonyOS", "路由器", "电视"],
    takeaways: [
      { title: "先确认系统与架构", text: "核对 Windows/macOS 版本、CPU 架构和安装包类型，避免下载错平台。" },
      { title: "检查协议与订阅格式", text: "客户端、内核和订阅格式需要匹配；新协议还要确认当前版本支持。" },
      { title: "只从可信来源下载", text: "优先官方 Release，核对版本与 SHA-256；不要把订阅地址交给不可信网站。" }
    ],
    items: [
      {
        name: "Clash Verge Rev",
        category: "Windows",
        platforms: ["Windows"],
        tags: ["Mihomo", "桌面端"],
        description: "Mihomo 图形界面客户端。请通过项目官方发布页确认版本、平台与安装说明。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
      },
      {
        name: "Hiddify",
        category: "多平台",
        platforms: ["Windows", "Android", "iOS", "macOS", "Linux"],
        tags: ["跨平台", "Sing-box"],
        description: "跨平台客户端项目；导入订阅前先确认订阅来源可信并匹配支持格式。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/hiddify/hiddify-app/releases"
      },
      {
        name: "v2rayN",
        category: "Windows",
        platforms: ["Windows"],
        tags: ["Windows", "桌面端"],
        description: "Windows 客户端项目。下载前确认系统架构，并以官方发布页面为准。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/2dust/v2rayN/releases"
      },
      {
        name: "Karing",
        category: "多平台",
        platforms: ["Windows", "Android", "iOS", "macOS", "Linux"],
        tags: ["跨平台", "订阅管理"],
        description: "跨平台代理客户端项目；具体系统支持和订阅兼容性请查看官方说明。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/KaringX/karing/releases"
      },
      {
        name: "FlClash",
        category: "多平台",
        platforms: ["Windows", "Android", "macOS", "Linux"],
        tags: ["多平台", "Mihomo"],
        description: "基于 Mihomo 生态的客户端项目；请核对项目迁移信息及最新 Release。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/concord-net/FlClash/releases"
      },
      {
        name: "Happ",
        category: "多平台",
        platforms: ["Windows", "Android", "iOS", "macOS", "Linux", "电视"],
        tags: ["Xray", "跨平台"],
        description: "跨平台客户端项目，提供多个系统版本；实际协议支持请以官方说明为准。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/Happ-proxy"
      },
      {
        name: "Clash Mi",
        category: "多平台",
        platforms: ["Windows", "Android", "iOS", "macOS", "Linux"],
        tags: ["Mihomo", "跨平台"],
        description: "KaringX 团队的多平台 Mihomo 客户端，支持情况和版本以官方 Release 为准。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/KaringX/clashmi/releases"
      },
      {
        name: "GUI.for.SingBox",
        category: "多平台",
        platforms: ["Windows", "macOS", "Linux"],
        tags: ["Sing-box", "桌面端"],
        description: "面向桌面系统的 Sing-box 图形界面项目，适合需要管理配置的用户。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/GUI-for-Cores/GUI.for.SingBox/releases"
      },
      {
        name: "GUI.for.Clash",
        category: "多平台",
        platforms: ["Windows", "macOS", "Linux"],
        tags: ["Mihomo", "配置管理"],
        description: "Mihomo 图形界面项目，查看官方说明以确认当前支持的平台和功能。",
        status: "开源项目",
        statusType: "good",
        updated: "版本请看官方",
        href: "https://github.com/GUI-for-Cores/GUI.for.Clash/releases"
      },
      {
        name: "FlowZ",
        category: "多平台",
        platforms: ["Windows", "macOS", "Linux"],
        tags: ["Sing-box", "桌面端"],
        description: "桌面端客户端项目；因版本迭代较快，安装前请核对项目维护和发布状态。",
        status: "新项目，先核对",
        statusType: "neutral",
        updated: "版本请看官方",
        href: "https://github.com/zhangjh/FlowZ/releases"
      },
      {
        name: "Stash",
        category: "多平台",
        platforms: ["iOS", "macOS"],
        tags: ["付费客户端", "多设备"],
        description: "付费客户端项目，适用平台、订阅兼容和购买渠道请查看官方说明。",
        status: "付费软件",
        statusType: "neutral",
        updated: "版本请看官方",
        href: "https://stash.ws/download"
      },
      {
        name: "Swell Proxy",
        category: "Windows",
        platforms: ["Windows"],
        tags: ["Sing-box", "Windows"],
        description: "Windows 原生客户端项目；核对最新版本、安装包架构和项目的授权说明。",
        status: "版本请看官方",
        statusType: "neutral",
        updated: "版本请看官方",
        href: "https://github.com/yaog6700-bit/Swell-Proxy/releases"
      },
      {
        name: "ClashBox",
        category: "HarmonyOS",
        platforms: ["HarmonyOS"],
        tags: ["鸿蒙原生", "Mihomo"],
        description: "面向 HarmonyOS 的客户端项目；安装前确认系统版本、项目更新状态和官方发布说明。",
        status: "新平台，先核对",
        statusType: "neutral",
        updated: "版本请看官方",
        href: "https://github.com/xiaobaigroup/ClashBox/releases"
      },
      {
        name: "OpenClash",
        category: "路由器",
        platforms: ["路由器"],
        tags: ["OpenWrt", "Mihomo"],
        description: "OpenWrt 代理插件项目；部署涉及 DNS 与防火墙配置，先确认设备兼容并做好回退。",
        status: "注意系统兼容",
        statusType: "caution",
        updated: "版本请看官方",
        href: "https://github.com/vernesong/OpenClash/releases"
      },
      {
        name: "ShellCrash",
        category: "路由器",
        platforms: ["路由器"],
        tags: ["路由器", "命令行"],
        description: "可在 Linux、OpenWrt 等环境运行的代理管理项目；使用前审阅脚本来源和权限范围。",
        status: "先审阅脚本权限",
        statusType: "caution",
        updated: "版本请看官方",
        href: "https://github.com/juewuy/ShellCrash/releases"
      }
    ]
  },
  guides: {
    title: "使用指南",
    kicker: "04 / FIELD NOTES",
    description: "从基础概念到具体操作，选择与你当前阶段相关的主题。",
    source: "https://vpsknow.com/guides",
    categories: ["入门基础", "网络与代理", "故障排查", "部署实践", "系统与安全", "网络工具", "AI 网络"],
    takeaways: [
      { title: "先定位当前阶段", text: "先读概念和选型，再进入部署或排障，不必从头刷完整个目录。" },
      { title: "跟着步骤做验证", text: "每次只改一个关键项，保留日志、备份和回退方式。" },
      { title: "按场景选择路线", text: "建站、代理客户端和 AI 开发环境是不同路径，选择与你的目标相关的内容。" }
    ],
    items: [
      {
        name: "VPS 基础知识",
        category: "入门基础",
        tags: ["入门", "概念"],
        description: "了解 VPS 的常见用途、基础资源和自管维护成本，再决定是否适合自己。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/vps-basics/"
      },
      {
        name: "首次购买 VPS",
        category: "入门基础",
        tags: ["选购", "新手"],
        description: "按用途核对配置、线路、系统和支付等下单前事项。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/first-vps-purchase/"
      },
      {
        name: "代理路径怎么选",
        category: "网络与代理",
        tags: ["入门", "选型"],
        description: "了解常见网络访问方案的差异，再根据设备、维护能力与实际用途做选择。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/proxy-path-choice/"
      },
      {
        name: "机场怎么选与风险核对",
        category: "网络与代理",
        tags: ["套餐", "风险识别"],
        description: "从需求、套餐规则和可观察信号入手，建立购买前与首周验证清单。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/airport-selection-risk-checklist/"
      },
      {
        name: "机场测速方法",
        category: "网络与代理",
        tags: ["晚高峰", "节点测试"],
        description: "固定测试条件，分开记录订阅、节点、速度和常用服务的实际表现。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/airport-speed-test-guide/"
      },
      {
        name: "代理客户端如何下载与校验",
        category: "网络与代理",
        tags: ["安装", "SHA-256"],
        description: "了解官方发布页、平台架构与 SHA-256 校验的基本步骤。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/proxy-tools-download-verify/"
      },
      {
        name: "SSH 连接基础",
        category: "入门基础",
        tags: ["VPS", "命令行"],
        description: "从安全连接方式和基础操作入手，建立管理远程服务器的基本认知。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/ssh-basics/"
      },
      {
        name: "Web 服务器搭建",
        category: "部署实践",
        tags: ["Nginx", "HTTPS"],
        description: "了解 Web 服务、HTTPS 和反向代理配置，并关注变更回退与续期验证。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/web-server-setup/"
      },
      {
        name: "Docker 部署基础",
        category: "部署实践",
        tags: ["Docker", "Compose"],
        description: "从容器部署、持久化数据和健康检查开始，建立可恢复的更新流程。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/docker-deployment/"
      },
      {
        name: "Linux 系统优化",
        category: "系统与安全",
        tags: ["SSH", "系统维护"],
        description: "从检查、配置、验证和回退几个环节了解常见系统维护设置。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/linux-optimization/"
      },
      {
        name: "防火墙配置",
        category: "系统与安全",
        tags: ["UFW", "nftables"],
        description: "了解主机防火墙和容器端口的基础配置，并在变更后验证实际规则。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/firewall-setup/"
      },
      {
        name: "网络性能测试与优化",
        category: "网络工具",
        tags: ["MTR", "iPerf3"],
        description: "建立网络基线并逐项检查路径和性能，避免只凭单次测速调整配置。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/network-performance-and-optimization/"
      },
      {
        name: "SSH 连接失败排查",
        category: "故障排查",
        tags: ["SSH", "防锁机"],
        description: "从错误信息、服务状态和防火墙设置逐项定位，避免排障时锁死远程访问。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/ssh-connection-troubleshooting/"
      },
      {
        name: "域名 DNS 解析排查",
        category: "故障排查",
        tags: ["DNS", "域名"],
        description: "检查解析状态、权威 DNS 和缓存等环节，区分域名问题与源站问题。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/domain-dns-troubleshooting/"
      },
      {
        name: "稳定 AI 网络环境",
        category: "AI 网络",
        tags: ["网络", "开发"],
        description: "从出口、开发环境与凭据管理等角度了解网络环境规划要点。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/stable-ai-network-environment-guide/"
      },
      {
        name: "AI API Key 安全管理",
        category: "AI 网络",
        tags: ["API Key", ".env"],
        description: "了解密钥存放、提交前检查、远程部署和泄露后的基本处置流程。",
        status: "阅读参考指南",
        statusType: "neutral",
        updated: "参考站文章",
        href: "https://vpsknow.com/guides/ai-api-key-env-security-guide/"
      }
    ]
  }
};
