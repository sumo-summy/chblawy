/* 《雾起南山时》剧情与角色数据。纯静态数据，可直接扩写。 */

const CAST = {
  self: { name: "{name}", role: "策划部新成员" },
  narrator: { name: "旁白", role: "" },
  yaoyanzhuo: {
    name: "谣言卓", role: "策划部部长 · 大二", route: true,
    tagline: "可靠的人，也可以被接住", theme: "承担与信任",
    hair: "short", hairColor: "#292d3a", skin: "#f4c9ad", eye: "#45495c",
    top: "#91aacf", accent: "#e4eef8", bottom: "#6d83a7", prop: "clipboard"
  },
  hejiahao: {
    name: "何加号", role: "策划部部长 · 大二", route: true,
    tagline: "笑声停下以后，也有人留下", theme: "快乐与真心",
    hair: "fluffy", hairColor: "#604535", skin: "#f1c4a3", eye: "#6d4737",
    top: "#ee9b73", accent: "#ffe09a", bottom: "#7589ac", prop: "microphone"
  },
  helaoban: {
    name: "贺老板", role: "策划部部长 · 大二", route: true,
    tagline: "屏幕之后的她，也值得被看见", theme: "边界与表达",
    hair: "long", hairColor: "#313044", hairAccent: "#675d86", skin: "#f3c7ad", eye: "#665a83",
    top: "#b9a1c9", accent: "#eee2f5", bottom: "#8e7ba0", prop: "tablet"
  },
  zhaoweijin: {
    name: "赵围巾", role: "策划部部员 · 大一", route: true,
    tagline: "梗比代码先跑起来", theme: "玩梗与默契",
    hair: "bob", hairColor: "#242d3b", skin: "#f2c6ad", eye: "#3a7180",
    top: "#7da6b2", accent: "#8fd4c8", bottom: "#607f8b", prop: "laptop", accessory: "scarf"
  },
  zhangjie: {
    name: "张杰", role: "策划部部员 · 大一", route: true,
    tagline: "未完成的歌，等下一次心动", theme: "热爱与现实",
    hair: "twin", hairColor: "#34424a", hairAccent: "#4eb3ad", skin: "#f4c5a8", eye: "#297b80",
    top: "#78c2bd", accent: "#f7aebe", bottom: "#7d7897", prop: "guitar"
  },
  xuke: {
    name: "许可", role: "策划部部员 · 大一", route: true,
    tagline: "精心装点生活，也坦然面对素颜", theme: "印象与归属",
    hair: "wave", hairColor: "#6f473b", skin: "#efbf9e", eye: "#754b42",
    top: "#eda0a2", accent: "#f8d9ad", bottom: "#a77b96", prop: "handbag", accessory: "bow"
  },
  xiaoziming: {
    name: "子鸣哥", role: "策划部部员 · 大一", route: true,
    tagline: "这一次，他没有用笑声收尾", theme: "玩笑与认真",
    hair: "crop", hairColor: "#3c342f", skin: "#efc09f", eye: "#5a4b42",
    top: "#f1ba62", accent: "#fff0aa", bottom: "#6e98b8", prop: "basketball", accessory: "cap"
  },
  chentang: {
    name: "陈唐", role: "策划部部员 · 大一", route: true,
    tagline: "标准答案之外，是共同写下的以后", theme: "优秀与失败",
    hair: "neat", hairColor: "#242a35", skin: "#efc3a7", eye: "#344c6f",
    top: "#89acd0", accent: "#dceaf5", bottom: "#7486a3", prop: "book"
  },
  mengyi: {
    name: "梦怡姐", role: "策划部部员 · 大一", route: true,
    tagline: "照顾所有人的她，也该有休息日", theme: "温柔与依靠",
    hair: "longwave", hairColor: "#684b42", skin: "#f3c7aa", eye: "#725448",
    top: "#d4ab98", accent: "#f3dfc8", bottom: "#9e8ca5", prop: "thermos", accessory: "hairclip"
  },
  shiying: {
    name: "诗颖姐", role: "策划部部员 · 大一", route: true,
    tagline: "热闹世界里，与你安静读一页", theme: "热闹与独处",
    hair: "sidepony", hairColor: "#4a3032", skin: "#f1c1a1", eye: "#8d4d55",
    top: "#df8290", accent: "#f5bda5", bottom: "#9986a0", prop: "novel", accessory: "star"
  },
  houge: {
    name: "侯哥", role: "策划部部员 · 大一", route: true,
    tagline: "麦克风关闭后，才是真正的告白", theme: "表达与倾听",
    hair: "swept", hairColor: "#3b3030", skin: "#edbea1", eye: "#5d4243",
    top: "#aa7a8d", accent: "#e4c0ad", bottom: "#79758f", prop: "cuecard"
  },
  zhiyang: {
    name: "知阳姐", role: "策划部部员 · 大一", route: true,
    tagline: "群聊一半的笑点，都由她和奶龙承包", theme: "玩梗与真心",
    hair: "braid", hairColor: "#554136", skin: "#f2c4a5", eye: "#536c53",
    top: "#9fc88d", accent: "#f2d96f", bottom: "#8b929e", prop: "memephone", accessory: "star"
  },
  gengge: {
    name: "耿哥", role: "策划部部员 · 大一", route: true,
    tagline: "缺席许久的人，终于为自己到场", theme: "逃避与负责",
    hair: "messy", hairColor: "#453832", skin: "#efbf9e", eye: "#644d43",
    top: "#d47d73", accent: "#efb280", bottom: "#737c87", prop: "backpack", accessory: "earbuds"
  },
  tongtong: {
    name: "童童姐", role: "策划部部员 · 大一", route: true,
    tagline: "晴天也可以暂时不微笑", theme: "目光与真实",
    hair: "brightlong", hairColor: "#493b38", skin: "#f3c3a3", eye: "#477889",
    top: "#8bcbd1", accent: "#ffe3a0", bottom: "#8997b6", prop: "camera", accessory: "sun"
  },
  chenyuhao: {
    name: "陈雨豪", role: "策划部部员 · 大一", route: true,
    tagline: "话不多，却愿意陪你多走一段", theme: "安静与陪伴",
    hair: "shortsoft", hairColor: "#373a3b", skin: "#efc2a5", eye: "#4c5e54",
    top: "#99ad9f", accent: "#d5dfcf", bottom: "#788984", prop: "phone"
  },
  zhanghuoshan: {
    name: "张火山", role: "策划部主席 · 大三", route: true,
    tagline: "交接之后，也想和你继续联系", theme: "告别与以后",
    hair: "mature", hairColor: "#302f38", skin: "#eabca3", eye: "#565168",
    top: "#90748d", accent: "#c9a5a5", bottom: "#6b7087", prop: "keys"
  }
};

const ROUTE_IDS = Object.keys(CAST).filter(id => CAST[id].route);

const P = (id, position = "center", expression = "neutral") => ({ id, position, expression });
const L = (speaker, text, extra = {}) => ({ type: "line", speaker, text, ...extra });
const T = (text, extra = {}) => L("self", text, { ...extra, thought: true });
const C = (speaker, text, options, extra = {}) => ({ type: "choice", speaker, text, options, ...extra });
const H = (extra = {}) => ({ type: "routeHub", ...extra });
const E = (extra = {}) => ({ type: "ending", ...extra });

const COMMON_SCRIPT = () => [
  L("narrator", "九月的重庆还留着盛夏的温度。傍晚六点，山腰上的雾却先一步漫过教学楼，把远处的灯揉成模糊的光点。", { bg: "campus-dusk", chapter: ["序章", "山城新雨"], music: "daily-opening", sprites: [] }),
  T("手机屏幕上，学业互助中心策划部的招新通知已经被我打开了七遍。报名按钮近在指尖，我却迟迟没有按下去。"),
  L("self", "……只是一次面试而已。", { sprites: [] }),
  T("话说出口，连我自己都不信。初来乍到的校园像一张被雨水洇湿的地图，每条路都通向陌生的人群。我想抓住一点什么，证明自己也能在这里拥有位置。"),
  L("narrator", "我终于按下报名。三天后，面试通知如约而至。"),

  L("narrator", "面试当晚，我提前二十分钟来到活动室外。走廊空调有些冷，门缝里不时漏出笑声。", { bg: "corridor", chapter: ["第一章", "门外的三分钟"], sprites: [] }),
  T("自我介绍第一句是什么来着？名字、学院、爱好……越是默背，句子越像一串互相打结的耳机线。"),
  L("hejiahao", "同学，你再盯着那扇门看，它就要先替我们面试你了。", { sprites: [P("hejiahao", "right", "smile")] }),
  L("self", "啊？我、我只是……"),
  L("hejiahao", "紧张，对吧？正常。我第一次坐里面面试别人，比门外的人还紧张，差点问‘你的特长是紧张吗’。"),
  C("hejiahao", "所以现在还有三分钟。你打算怎么使用？", [
    { text: "老实承认：可以陪我说会儿话吗？", effects: { affection: { hejiahao: 1 }, traits: { honest: 1 } }, response: [L("self", "如果你不忙的话……能陪我说两分钟吗？"), L("hejiahao", "成交。两分钟聊天，剩下一分钟用来相信自己。", { sprites: [P("hejiahao", "right", "happy")] }), T("他没有说‘别紧张’，只是把我的紧张当成一件很普通、也可以被接住的事。肩膀竟真的松了下来。") ] },
    { text: "请他帮忙检查一遍自我介绍", effects: { affection: { yaoyanzhuo: 1 }, traits: { careful: 1 } }, response: [L("self", "能不能帮我听一下自我介绍？我怕自己漏掉重点。"), L("hejiahao", "当然。不过先删掉‘我没有什么特长’这句——来到这里的人，不必先把自己缩小。"), T("我低头划掉那一行，纸上的空白忽然没有那么可怕了。") ] },
    { text: "用玩笑回应：那门给我打几分？", effects: { affection: { hejiahao: 2 }, traits: { lively: 1 } }, response: [L("self", "那它目前给我打几分？"), L("hejiahao", "九十分。剩下十分扣在你没跟它打招呼。"), L("self", "门老师晚上好。"), L("hejiahao", "噗——行，你比我想象中更适合策划部。", { sprites: [P("hejiahao", "right", "happy")] }) ] }
  ], { sprites: [P("hejiahao", "right", "smile")] }),
  L("hejiahao", "轮到你了。进去以后先呼吸，答案说慢一点。要是实在卡住，就看我——我负责点头。"),

  L("narrator", "门内的桌子后坐着三个人。气氛没有想象中严肃，却比想象中安静。", { bg: "interview", sprites: [P("yaoyanzhuo", "left", "neutral"), P("helaoban", "right", "neutral"), P("hejiahao", "center", "smile")] }),
  L("yaoyanzhuo", "你好，我是谣言卓。先不用急，坐稳了再开始。", { sprites: [P("yaoyanzhuo", "left", "shy"), P("helaoban", "right", "neutral"), P("hejiahao", "center", "smile")] }),
  T("他的声音不高，桌角却已经替我放好了一杯温水，杯口朝向伸手最方便的位置。"),
  L("helaoban", "我是贺老板。桌上的题目没有标准答案，我们更想知道你会怎样想。", { sprites: [P("yaoyanzhuo", "left", "neutral"), P("helaoban", "right", "smile"), P("hejiahao", "center", "neutral")] }),
  L("hejiahao", "我是刚才被门打了九十分的何加号。现在负责点头。", { sprites: [P("yaoyanzhuo", "left", "neutral"), P("helaoban", "right", "smile"), P("hejiahao", "center", "happy")] }),
  L("narrator", "前几个问题顺利过去。最后，谣言卓合上记录本，看向我。"),
  L("yaoyanzhuo", "如果让你策划一场真正能帮助同学的活动，你最想做什么？"),
  C("self", "我握住纸杯。所谓‘帮助’，在我心里究竟是什么？", [
    { text: "让不敢求助的人，也能轻松迈出第一步", effects: { affection: { yaoyanzhuo: 1, helaoban: 1, zhaoweijin: 1, chentang: 1 }, traits: { gentle: 1 } }, response: [L("self", "我想降低求助的门槛。也许是匿名信箱，也许是一对一匹配——先让人不必因为‘不会’而羞愧。"), L("helaoban", "把感受放在形式前面……我喜欢这个顺序。", { sprites: [P("helaoban", "right", "smile"), P("yaoyanzhuo", "left"), P("hejiahao", "center")] })] },
    { text: "把学习活动做得像一场真正好玩的校园节", effects: { affection: { hejiahao: 1, zhangjie: 1, shiying: 1, tongtong: 1 }, traits: { creative: 1 } }, response: [L("self", "我想把它做得好玩。不是为了热闹，而是让大家发现，学习和互相认识并不冲突。"), L("hejiahao", "很好，我已经开始幻想闭幕晚会了。", { sprites: [P("hejiahao", "center", "happy"), P("yaoyanzhuo", "left"), P("helaoban", "right")] })] },
    { text: "先认真调研，再解决大家真正遇到的问题", effects: { affection: { chentang: 1, houge: 1, zhiyang: 1, xuke: 1 }, traits: { rational: 1 } }, response: [L("self", "我不会先决定活动长什么样。我想先问问大家真正缺少什么，再根据答案做方案。"), L("yaoyanzhuo", "先倾听，再行动。很稳妥。", { sprites: [P("yaoyanzhuo", "left", "smile"), P("helaoban", "right"), P("hejiahao", "center")] })] }
  ]),
  T("说完以后，我才意识到三个人都认真记了笔记。那份认真让我第一次觉得，我那些尚不成熟的想法，或许真的能被放进未来。"),
  L("yaoyanzhuo", "谢谢。今天的面试到这里。无论结果如何，回去路上注意安全。"),

  L("narrator", "两天后的晚课间隙，手机震动了一下。", { bg: "classroom", chapter: ["第二章", "一封录取通知"], sprites: [] }),
  L("self", "‘欢迎加入学业互助中心策划部。’"),
  T("我盯着那行字，直到屏幕暗下去。窗外刚下过雨，玻璃映出我的脸——那上面的笑意，比我想象中更明显。"),

  L("narrator", "正式例会前，三位部长先为新成员准备了一场迎新会。投影仪亮起时，第一页没有部门架构，也没有规章制度。", { bg: "orientation", chapter: ["第三章", "欢迎加入企鹅部"], sprites: [] }),
  L("narrator", "屏幕正中央，是一只戴着墨镜、撑着黑伞、系着领带的企鹅。图片下方还郑重其事地写着：‘高雅人士观察。’"),
  L("hejiahao", "欢迎各位加入学业互助中心策划部——民间通称，企鹅部！", { sprites: [P("yaoyanzhuo", "left", "shy"), P("hejiahao", "center", "happy"), P("helaoban", "right", "smile")] }),
  L("yaoyanzhuo", "这个称呼的来历其实没有很复杂。最开始只是有人在汇报PPT里放了一张企鹅表情包。后来……每届都留下了一些。"),
  L("helaoban", "准确来说，现在共享文件夹里有二百七十三张。已经按照撑伞、鼓掌、疑惑、赶DDL和不明所以分好类了。"),
  L("hejiahao", "其中一百零八张来自我的卓越贡献。"),
  L("helaoban", "所以PPT规范第五条写的是：正式汇报每人最多使用三张企鹅。"),
  T("我低头看了一眼迎新资料。封面右下角果然蹲着一只抱文件夹的企鹅，神情比在座所有人都严肃。"),
  C("self", "面对如此郑重的‘企鹅部文化’，我的第一反应是——", [
    { text: "把“企鹅部”三个字认真写进笔记", effects: { affection: { yaoyanzhuo: 1, helaoban: 1 }, traits: { careful: 1 } }, response: [L("self", "所以对外是策划部，对内是企鹅部。我记住了。"), L("yaoyanzhuo", "也、不用记得这么正式。", { sprites: [P("yaoyanzhuo", "left", "shy"), P("hejiahao", "center", "happy"), P("helaoban", "right", "smile")] }), L("helaoban", "没关系。愿意认真对待奇怪传统，也是一种可靠。") ] },
    { text: "举手申请成为企鹅表情包管理员", effects: { affection: { hejiahao: 2, helaoban: 1 }, traits: { lively: 1 } }, response: [L("self", "请问企鹅部还缺表情包管理员吗？我可以负责入库和查重。"), L("hejiahao", "好！新人第一天主动竞选核心岗位，前途不可限量！"), L("helaoban", "那一百零八张重复图，今晚先交给你们两个整理。"), L("hejiahao", "等一下，我申请撤回核心岗位。") ] },
    { text: "询问入部前是否要通过“企鹅浓度测试”", effects: { affection: { hejiahao: 1, yaoyanzhuo: 1 }, traits: { creative: 1 } }, response: [L("self", "请问转正之前需要进行企鹅浓度测试吗？"), L("hejiahao", "当然。第一题：策划案被打回时，应该发送哪一种企鹅？"), L("self", "撑伞观察型。保持优雅，等待暴雨过去。"), L("yaoyanzhuo", "……满分。虽然我不知道为什么真的开始评分了。", { sprites: [P("yaoyanzhuo", "left", "shy"), P("hejiahao", "center", "happy"), P("helaoban", "right", "smile")] }) ] }
  ]),
  L("narrator", "何加号翻到下一页，依旧是一只企鹅，只不过这次它举着写有‘欢迎’的牌子。笑声里，原本陌生的房间忽然没有那么令人紧张了。"),
  T("也许所谓部门文化，本来就不是写在墙上的口号。它只是一些被前人留下、又被后来者接住的小玩笑。"),

  L("narrator", "迎新会之后的第一次正式例会，活动室长桌被十几把不同颜色的椅子围满。", { bg: "clubroom", chapter: ["第四章", "策划部全员集合"], sprites: [P("zhanghuoshan", "center", "neutral")] }),
  L("zhanghuoshan", "张火山，大三，现任主席。欢迎你，{name}。这里没有‘新人只能旁观’的规矩，有想法就说。"),
  T("他的眼神里有一种很淡的疲惫，像是已经在这间活动室里看过许多次开始与结束。"),
  L("zhaoweijin", "赵围巾！线上页面归我，群聊里的烂梗也有一半归我。遇到报错别慌，先截图，方便以后做成表情包。", { sprites: [P("zhaoweijin", "left", "happy"), P("zhangjie", "right", "happy")] }),
  L("zhangjie", "她线下比群里还闹，上次开会五分钟接了八个梗。"),
  L("zhaoweijin", "不准确，是九个。刚才这句也接住了。"),
  L("xuke", "许可，海南人。活动形象和现场细节可以交给我——以及何加号如果说海南话太快，你可以找我翻译。", { sprites: [P("xuke", "left", "smile"), P("xiaoziming", "right", "happy")] }),
  L("xiaoziming", "子鸣哥。特长是让冷场变热场，让热场变失控。后一项我会努力控制。"),
  L("chentang", "陈唐，北京人。学习资料和数据审核我都能做；迎新要是需要节目，我还可以给大家打一段快板。", { sprites: [P("chentang", "left", "smile"), P("mengyi", "right", "smile")] }),
  L("narrator", "话音刚落，他真的从包里拿出一副快板。清脆的竹板声在活动室里一响，原本还拘谨的新成员立刻围了过来。"),
  L("chentang", "竹板这么一打，咱先不夸海口——欢迎各位进企鹅部，策划方案一起守！", { sprites: [P("chentang", "center", "happy")] }),
  L("xiaoziming", "好！建议陈唐以后负责用快板播报DDL。"),
  L("mengyi", "叫我梦怡姐就好。之后需要物资、药品或者只是忘记带伞，都可以问我。", { sprites: [P("chentang", "left"), P("mengyi", "right", "smile")] }),
  T("她说话的语气温柔得理所当然，像是照顾别人已经成为一种不需要思考的习惯。"),
  L("shiying", "诗颖！逛街、小说、探店、二次元——对了，学校周围的近路我都知道。", { sprites: [P("shiying", "left", "happy"), P("zhiyang", "right", "smile")] }),
  L("zhiyang", "知阳！策划部AI奶龙表情包指定供应商。开心奶龙、赶DDL奶龙、被高数创飞奶龙——你报情绪，我五分钟出图。", { sprites: [P("shiying", "left", "happy"), P("zhiyang", "right", "happy")] }),
  L("shiying", "谨慎点单。她上次给我生成了八块腹肌、脚踩火锅、手举策划案的奶龙限定版。"),
  L("zhiyang", "那张现在还是群聊镇群之宝，谢谢。"),
  L("houge", "侯哥。主持或者沟通都可以找我。第一次参加例会不用记住所有人，慢慢来。", { sprites: [P("houge", "left", "smile"), P("gengge", "right", "happy")] }),
  L("gengge", "耿哥。虽然早八经常见不到我，但部门活动肯定——尽量——不会缺席。"),
  L("tongtong", "童童。宣传拍照叫我就好，也欢迎随时来找我聊天！", { sprites: [P("tongtong", "center", "happy")] }),
  L("chenyuhao", "陈雨豪。资料整理……有需要的话，可以在群里找我。", { sprites: [P("chenyuhao", "left", "neutral"), P("zhanghuoshan", "right", "neutral")] }),
  T("他的声音不大，说完便安静地向我点了点头。比起站在人群中央，他似乎更习惯在不起眼的地方把事情做好。"),
  L("zhanghuoshan", "人到齐了。说正事——今年的核心项目，‘邮你同行·学业互助周’。"),

  L("yaoyanzhuo", "活动包含经验分享、学习搭子匹配、解忧信箱和闭幕晚会。初稿一个月后提交。", { bg: "clubroom", chapter: ["第五章", "一份没有标准答案的策划案"], sprites: [P("yaoyanzhuo", "left"), P("helaoban", "right"), P("hejiahao", "center", "smile")] }),
  L("helaoban", "我们会分成内容、技术、视觉与现场四组。可以选自己擅长的，也可以选想尝试的。"),
  C("self", "长桌上的报名表传到我面前。我想把名字写在哪一栏？", [
    { text: "内容组：调研、文案与解忧信箱", effects: { affection: { chentang: 1, zhiyang: 1, shiying: 1 }, traits: { words: 1 } }, response: [L("self", "我想试试内容组。先把大家真正想说的话听清楚。"), L("zhiyang", "好！我把去年的来信和‘高数把奶龙打成二维’系列一起发你。我们先认真调研，再决定哪种梗能让人笑完以后愿意求助。", { sprites: [P("zhiyang", "center", "happy")] })] },
    { text: "技术组：学习搭子匹配页面", effects: { affection: { zhaoweijin: 1, helaoban: 1, chentang: 1 }, traits: { tech: 1 } }, response: [L("self", "我想加入技术组。不会的地方很多，但我愿意学。"), L("zhaoweijin", "欢迎加入大型连续剧《代码为什么又红了》。不会就一起查，查不到就先把报错做成企鹅表情包。", { sprites: [P("zhaoweijin", "center", "happy")] })] },
    { text: "视觉组：主视觉、故事地图与主题曲", effects: { affection: { zhangjie: 1, xuke: 1, tongtong: 1 }, traits: { visual: 1 } }, response: [L("self", "我想让大家在看到海报的第一眼，就愿意再靠近一步。"), L("zhangjie", "好！那我们先从一个绝对不会像教务通知的主视觉开始！", { sprites: [P("zhangjie", "center", "happy")] })] },
    { text: "现场组：主持、场地与气氛", effects: { affection: { hejiahao: 1, houge: 1, xiaoziming: 1, mengyi: 1 }, traits: { action: 1 } }, response: [L("self", "我想做现场。计划写在纸上以后，总要有人让它真正发生。"), L("houge", "欢迎。现场最重要的不是嗓门大，是看见每个角落正在发生什么。", { sprites: [P("houge", "center", "smile")] })] }
  ]),
  L("zhanghuoshan", "分组只是开始。下周前，我们需要三十份有效访谈。别先假设同学需要什么，去校园里听他们自己说。"),
  L("narrator", "周六下午，企鹅部第一次集体外勤开始。每个人胸前贴着临时工作牌，背面还被何加号偷偷印了一只举话筒的企鹅。", { bg: "campus-dusk", chapter: ["第六章", "第一次校园调研"], sprites: [P("houge", "center", "smile")] }),
  L("houge", "目标是有效交流，不是拦够三十个人。有人不愿回答就礼貌道谢，不要追问。"),
  C("self", "大家分散到校园各处。我拿着访谈提纲，决定和谁一起行动？", [
    { text: "去图书馆出口，和赵围巾、陈唐整理线上问卷", effects: { affection: { zhaoweijin: 2, chentang: 1 }, traits: { rational: 1 } }, response: [L("narrator", "赵围巾把二维码举得像综艺节目手牌，主动招呼路过的同学；陈唐负责判断样本是否有效，我则帮忙解释活动内容。", { sprites: [P("zhaoweijin", "left", "happy"), P("chentang", "right", "neutral")] }), L("zhaoweijin", "同学，扫一下吧！不是诈骗，是企鹅部在线寻找被高数追杀的有缘人。"), L("self", "你这开场白真的不会把人吓跑吗？"), L("zhaoweijin", "目前十五份，转化率说明群众喜欢有梗的。下一位我们双人相声，你负责正经。", { sprites: [P("zhaoweijin", "left", "happy"), P("chentang", "right", "smile")] }) ] },
    { text: "沿校园拍摄，和张杰、童童姐收集视觉素材", effects: { affection: { zhangjie: 1, tongtong: 2 }, traits: { visual: 1 } }, response: [L("narrator", "张杰一路记录海报灵感，童童姐则把镜头对准自习室外等待朋友的人、共享伞架和写满公式的草稿纸。", { sprites: [P("zhangjie", "left", "happy"), P("tongtong", "right", "smile")] }), L("tongtong", "真正的互助好像不总是很宏大。替别人留个位置，也算。"), L("zhangjie", "那主视觉就别只画领奖台。画两个人分一把伞，怎么样？"), T("她们在取景框里寻找故事，我也开始注意到那些曾被匆匆路过的瞬间。") ] },
    { text: "去人最多的广场，加入诗颖姐和知阳姐", effects: { affection: { shiying: 1, zhiyang: 2 }, traits: { lively: 1 } }, response: [L("narrator", "知阳姐在展示板上贴了一只‘被高数打成纸片’的AI奶龙，不到五分钟就吸引来一圈同学。诗颖姐顺势把笑声变成了自然的访谈。", { sprites: [P("shiying", "left", "happy"), P("zhiyang", "right", "happy")] }), L("zhiyang", "来都来了，选一下你最近的精神状态：安详奶龙、裂开奶龙，还是正在加载奶龙？"), L("self", "这也是调研问题？"), L("zhiyang", "当然。先让人愿意停下，再认真听他说话。这叫策划的温柔。") ] },
    { text: "去食堂附近，和许可、梦怡姐照顾现场", effects: { affection: { xuke: 1, mengyi: 2, houge: 1 }, traits: { observe: 1 } }, response: [L("narrator", "许可重新调整了摊位方向，避免队伍挡住道路；梦怡姐准备了水和纸巾，还在工作牌上画了指路箭头。", { sprites: [P("xuke", "left", "smile"), P("mengyi", "right", "smile")] }), L("xuke", "让人愿意走近之前，先别给别人添麻烦。位置和动线都是交流的一部分。"), L("mengyi", "{name}，你已经站很久了。这里我看着，先喝点水。"), L("self", "那你也一起休息五分钟。照顾现场的人也在现场里面。", { sprites: [P("mengyi", "right", "shy"), P("xuke", "left", "smile")] }) ] }
  ]),
  L("narrator", "傍晚汇总时，还差两份有效访谈。陈雨豪没有多说什么，只把自己在返校路上补做的记录放到桌面，刚好补齐空缺。", { bg: "clubroom", sprites: [P("chenyuhao", "center", "smile")] }),
  L("chenyuhao", "对方同意用于调研。回答……我也整理过了。"),
  L("self", "谢谢。你什么时候做的？"),
  L("chenyuhao", "刚才。看见还缺，就顺便问了。"),
  T("他把‘帮上忙’说得像一件顺手的小事，却连每条回答后的停顿都认真标了出来。"),
  L("narrator", "凌晨一点，技术组终于把问卷数据接进测试页面。群聊先是沉默了半分钟，随后赵围巾突然发出一条全员消息。", { bg: "clubroom", sprites: [P("zhaoweijin", "center", "happy")] }),
  L("zhaoweijin", "天不生我策划部，cqupt万古如长夜。"),
  L("zhangjie", "来了，围巾的每日一句互联网圣经。"),
  L("hejiahao", "好！企鹅部技术之光！我宣布把这句话写进下一版迎新PPT！"),
  L("zhaoweijin", "写进PPT可以，但必须署名‘企鹅部首席网络文学家赵围巾’。"),
  C("self", "第二天见面，她刚进活动室就主动重播昨晚的名句。我决定——", [
    { text: "接上下一句，和她现场对梗", effects: { affection: { zhaoweijin: 2 }, traits: { lively: 1 } }, response: [L("self", "代码一朝乘风起——"), L("zhaoweijin", "扶摇直上九万里！可以，你已经通过企鹅部玩梗资格考试。", { sprites: [P("zhaoweijin", "center", "happy")] }), L("self", "页面也真的做得很好。"), L("zhaoweijin", "突然认真是犯规的啊，不过这句我收下。") ] },
    { text: "做一张企鹅举电脑的配套表情包发给她", effects: { affection: { zhaoweijin: 1, zhiyang: 1 }, traits: { creative: 1 } }, response: [L("self", "我给那句话做了配图：企鹅举着电脑，背后是万丈代码霞光。"), L("zhaoweijin", "很好，现在缺一个赛博木鱼和三行金色大字。"), L("zhiyang", "我来！再用AI加一条披风，直接作为企鹅部技术限定版发行。", { sprites: [P("zhaoweijin", "left", "happy"), P("zhiyang", "right", "happy")] }) ] },
    { text: "把截图设为群公告，让全体成员永久铭记", effects: { affection: { zhaoweijin: 1, hejiahao: 1 } }, response: [L("self", "如此名句，当然应该永久留档。"), L("zhaoweijin", "准了。朕今日龙心大悦，再赐群公告一个企鹅盖章。", { sprites: [P("zhaoweijin", "center", "happy")] }), T("她当场把自己的截图做成表情包，群里很快开始了第二轮接龙。") ] }
  ]),
  L("narrator", "那之后的两个星期，策划案在无数次讨论中长出形状。群消息从早到晚不停，活动室的白板贴满便签。"),
  T("我也渐渐习惯有人在深夜回复一句‘收到’，习惯路过活动室时推门看一眼。陌生校园里的某个房间，正在变成可以称作‘我们’的地方。"),
  L("narrator", "周末的活动室开放到很晚。大家把正式工作做完后，顺手发展出了几项完全不在策划书里的支线任务。", { bg: "clubroom", chapter: ["第六章·幕间", "活动室的自由时间"], sprites: [] }),
  C("self", "难得没有迫近的DDL，我决定把这段时间留给——", [
    { text: "陪陈唐排练快板，让子鸣哥负责捧哏", effects: { affection: { chentang: 2, xiaoziming: 1 }, traits: { lively: 1 } }, response: [L("narrator", "陈唐把快板节奏拆开教我，子鸣哥则坚持每一段都该有一个现挂。", { sprites: [P("chentang", "left", "happy"), P("xiaoziming", "right", "happy")] }), L("chentang", "北京快板讲究板眼清楚。你先别追求快，跟着我，一板一眼来。"), L("xiaoziming", "我负责提供现场观众的掌声，以及在忘词时制造合理混乱。"), L("self", "那你这个岗位为什么听起来最熟练？"), T("竹板清脆地一合，三个人同时笑出了声。陈唐又耐心地陪我从第一句重新练起。") ] },
    { text: "帮陈雨豪和张火山整理旧活动物资", effects: { affection: { chenyuhao: 2, zhanghuoshan: 1 }, traits: { careful: 1 } }, response: [L("narrator", "仓库里堆着历届活动留下的名牌、桌旗和企鹅立牌。陈雨豪默默清点，张火山在旁边补写去向。", { sprites: [P("chenyuhao", "left", "smile"), P("zhanghuoshan", "right", "smile")] }), L("self", "这只缺了一只脚的企鹅还要留吗？"), L("zhanghuoshan", "留吧。第一届迎新时它就站不稳，也算元老。"), L("chenyuhao", "我给它做个支架。下次还能用。"), T("他们对待旧物的认真，让我看见这个部门在我们到来之前已经走过的时间。") ] },
    { text: "和贺老板、许可调整报名页面的视觉细节", effects: { affection: { helaoban: 2, xuke: 1 }, traits: { visual: 1 } }, response: [L("helaoban", "按钮颜色太重了，会让第一次求助的人觉得像在提交考试。", { sprites: [P("helaoban", "left", "smile"), P("xuke", "right", "smile")] }), L("xuke", "那换成浅一点的粉色，图标也别画成警告标志。"), L("self", "文案改成‘从这里开始找搭子’，会不会更轻松？"), L("helaoban", "会。你注意到的不是好不好看，而是别人敢不敢点下去。这个很重要。") ] },
    { text: "加入赵围巾和知阳姐的表情包制作现场", effects: { affection: { zhaoweijin: 1, zhiyang: 2 }, traits: { creative: 1 } }, response: [L("narrator", "赵围巾负责写文案，知阳姐负责让AI奶龙摆出各种不可能的姿势。屏幕上已经排满了二十多个版本。", { sprites: [P("zhaoweijin", "left", "happy"), P("zhiyang", "right", "happy")] }), L("zhiyang", "这个叫‘奶龙看见DDL后连夜进化’。"), L("zhaoweijin", "旁边再放一只企鹅，文字写‘你的策划案正在渡劫’。"), L("self", "我负责劝你们至少留一张能放进正式PPT的。"), L("zhaoweijin", "很好，团队里终于出现了审核机制。") ] }
  ]),

  L("narrator", "第一次团建被何加号安排在周五，地点是三姐烧烤。烤架上的热气把玻璃蒙白，一群人从策划案聊到谁最能吃辣。", { bg: "canteen", chapter: ["第七章", "烧烤与没有唱完的歌"], music: "team-building", sprites: [P("hejiahao", "center", "happy"), P("xuke", "left", "smile"), P("xiaoziming", "right", "happy")] }),
  L("hejiahao", "吃完下一站KTV！部长报销不了，但部长可以献唱。"),
  L("xuke", "你说得像唱歌能抵房费。"),
  L("xiaoziming", "如果唱得够久，老板可能愿意花钱请他停下。"),
  L("narrator", "烤串很快堆满桌面，笑声混着孜然香气绕过每一个人。我忽然发现，自己已经能分辨大家说话前的那一点小习惯。"),
  C("self", "新一轮烤串端上来，长桌两边同时有人向我招手。我端着盘子走向——", [
    { text: "帮谣言卓和贺老板核对菜单，免得漏掉谁的口味", effects: { affection: { yaoyanzhuo: 1, helaoban: 2 }, traits: { careful: 1 } }, response: [L("helaoban", "这份不要辣，是赵围巾的。许可那份不要香菜。你居然都记住了？", { sprites: [P("yaoyanzhuo", "left", "smile"), P("helaoban", "right", "smile")] }), L("self", "写策划案之前，先把同桌的人照顾好。"), L("yaoyanzhuo", "那我负责把最后两份送过去。你也坐下吃一点。", { sprites: [P("yaoyanzhuo", "left", "shy"), P("helaoban", "right", "smile")] }) ] },
    { text: "加入何加号和子鸣哥的烧烤调料学术辩论", effects: { affection: { hejiahao: 2, xiaoziming: 1 }, traits: { lively: 1 } }, response: [L("hejiahao", "核心问题：烤苕皮到底应该甜辣还是重辣？这关系到企鹅部未来五年的团建方向。", { sprites: [P("hejiahao", "left", "happy"), P("xiaoziming", "right", "happy")] }), L("xiaoziming", "我提议AB测试。何部长负责吃甜辣，我负责吃重辣，{name}负责结账。"), L("self", "我反对实验预算分配。"), T("这场毫无意义的辩论持续了十分钟，最终以三个人一起加单收场。") ] },
    { text: "坐到赵围巾和张杰旁边，听她们分享歌单", effects: { affection: { zhaoweijin: 1, zhangjie: 2 }, traits: { observe: 1 } }, response: [L("zhangjie", "围巾的歌单名叫‘写代码时禁止随机到伤感情歌’，结果里面百分之八十都是伤感情歌。", { sprites: [P("zhaoweijin", "left", "happy"), P("zhangjie", "right", "happy")] }), L("zhaoweijin", "这叫反向提醒，和‘今晚一定早睡’同属一个文学流派。"), L("self", "那剩下百分之二十呢？"), L("zhaoweijin", "土味DJ。来，耳机分你一边，听完谁先笑谁请饮料。") ] },
    { text: "去看知阳姐、诗颖姐和童童姐制作企鹅部团建照", effects: { affection: { zhiyang: 2, shiying: 1, tongtong: 1 }, traits: { creative: 1 } }, response: [L("zhiyang", "来得正好！AI已经把我们的团建照改成企鹅围桌吃烧烤了，唯一的问题是生成了十九只手。", { sprites: [P("zhiyang", "left", "happy"), P("tongtong", "right", "happy")] }), L("tongtong", "原图我也留着。等大家毕业以后，可能还是这种有点乱的照片最好看。"), L("shiying", "先别毕业！先让{name}站中间，我们拍一张企鹅部全家福。"), T("快门按下时，每个人都在笑。照片不算整齐，却第一次让我产生了‘我也在其中’的实感。") ] }
  ]),
  L("narrator", "KTV里，张杰抱着借来的吉他试音，何加号抢着点歌，赵围巾举着麦克风给每首前奏乱配旁白。", { bg: "ktv", sprites: [P("zhangjie", "left", "happy"), P("hejiahao", "center", "happy"), P("zhaoweijin", "right", "happy")] }),
  C("self", "房间里很热闹。我端着饮料，视线却停在不同的角落。", [
    { text: "去听张杰弹那首还没写完的曲子", effects: { affection: { zhangjie: 2, zhaoweijin: 1 } }, response: [L("zhangjie", "嘘，只有前八小节。后面我还没想好。"), L("self", "那我先当这八小节的第一位听众。"), T("她拨动琴弦。嘈杂人声忽然退远，旋律像一颗刚刚亮起的星。") ] },
    { text: "接过赵围巾递来的麦克风，和她合唱", effects: { affection: { zhaoweijin: 2, helaoban: 1 } }, response: [L("zhaoweijin", "下一首双人任务，拒绝无效！唱错的人负责把企鹅部群名改成‘五音不全部’。"), L("self", "那你先保证不临时改词。"), L("zhaoweijin", "我只能保证改得押韵。来，三、二、一！"), T("她的笑声比伴奏先响起来。我被她拉进热闹中央，也忍不住跟着唱了起来。") ] },
    { text: "加入何加号和子鸣哥的抢麦大战", effects: { affection: { hejiahao: 1, xiaoziming: 2, houge: 1 } }, response: [L("xiaoziming", "新成员来了！现在是二打一，何部长请发表退场感言。"), L("hejiahao", "我申请侯哥主持公道。"), L("houge", "经现场裁定，麦克风归{name}。两位保持安静。"), T("我唱得并不完美，却第一次没有担心别人如何评价。") ] },
    { text: "去帮梦怡姐分发饮料，顺便看看安静的人", effects: { affection: { mengyi: 2, yaoyanzhuo: 1, helaoban: 1 }, traits: { observe: 1 } }, response: [L("mengyi", "你去玩就好，这些我来。"), L("self", "可我也想和你一起做。照顾大家不该总是一个人的工作。"), L("mengyi", "……那这边给你。谢谢。", { sprites: [P("mengyi", "center", "shy")] }) ] }
  ]),
  L("narrator", "团建结束后，大家三三两两往学校走。夜风把KTV里的喧闹吹散，回程反而留下了更适合聊天的空隙。", { bg: "city-night", chapter: ["第七章·幕间", "回校的夜路"], sprites: [] }),
  C("self", "在路口分开以前，我走向——", [
    { text: "和侯哥、何加号一起归还麦克风", effects: { affection: { houge: 2, hejiahao: 1 }, traits: { action: 1 } }, response: [L("houge", "线绕好了再装，不然下次拿出来一定打结。", { sprites: [P("houge", "left", "smile"), P("hejiahao", "right", "happy")] }), L("hejiahao", "侯哥对麦克风的爱比对我们耐心。"), L("self", "因为麦克风至少会按开关。"), L("houge", "你学坏得很快。来，最后一根线交给你。"), T("侯哥手把手教我固定接口，何加号则在一旁把收线过程解说成了体育赛事。") ] },
    { text: "陪张杰、童童姐筛选今晚的照片和录音", effects: { affection: { zhangjie: 1, tongtong: 2 }, traits: { visual: 1 } }, response: [L("tongtong", "这张大家都糊了，可是笑得最好。", { sprites: [P("zhangjie", "left", "smile"), P("tongtong", "right", "happy")] }), L("zhangjie", "录音也爆音了，不过能听见{name}在副歌唱错。"), L("self", "这一段可以依法销毁。"), L("tongtong", "驳回。好看的照片很多，但这种只有一张。"), T("她把那张模糊的合照标上收藏，张杰则把不完美的录音剪进了团建纪念片尾。") ] },
    { text: "和诗颖姐、耿哥去便利店买夜宵", effects: { affection: { shiying: 2, gengge: 1 }, traits: { observe: 1 } }, response: [L("shiying", "我刚才唱了三个小时，现在需要安静地吃一根烤肠。", { sprites: [P("shiying", "left", "smile"), P("gengge", "right", "smile")] }), L("gengge", "这句话的重点是安静，还是烤肠？"), L("self", "以诗颖姐的执行力，应该两个都要。"), L("shiying", "懂我。那你陪我坐窗边，五分钟谁都不讲话。"), T("便利店灯光很亮。我们并排坐着，沉默却没有让任何人觉得无聊。") ] },
    { text: "帮谣言卓、梦怡姐确认所有人都安全返校", effects: { affection: { yaoyanzhuo: 1, mengyi: 2 }, traits: { careful: 1 } }, response: [L("mengyi", "许可和童童已经回寝室，赵围巾还差一个回复。", { sprites: [P("yaoyanzhuo", "left", "smile"), P("mengyi", "right", "smile")] }), L("self", "她刚在群里发了宿舍楼下的企鹅，应该到了。你们也报个平安吧。"), L("yaoyanzhuo", "平时都是我们确认别人，第一次有人催我们。"), L("mengyi", "感觉还不错。{name}，你到寝室也要发消息，不许漏掉自己。") ] }
  ]),

  L("narrator", "快乐没有替策划案开绿灯。第二周，初稿因为预算过高、主题分散，被评审整份退回。", { bg: "clubroom", chapter: ["第八章", "被否决的初稿"], sprites: [P("yaoyanzhuo", "left", "serious"), P("zhanghuoshan", "right", "serious")] }),
  L("zhanghuoshan", "还有三天。保留真正重要的部分，其余全部重做。"),
  L("yaoyanzhuo", "今晚先散会。我会整理问题，明早发新的分工。"),
  T("他说得平静，可桌下攥紧的手暴露了疲惫。其他人也各自沉默——原来‘我们’不只意味着热闹，也意味着共同承担失败。"),
  L("narrator", "第三天深夜，重庆突然下起大雨。活动室断网，线上匹配页报错，打印店提前关门，场地又传来临时调整通知。", { bg: "rain", chapter: ["第九章", "雨夜危机"], sprites: [] }),
  L("self", "我去一趟活动室。总有什么是现在能做的。"),
  T("雨点砸在伞面上，像无数急促的倒计时。跑到岔路口时，我停了下来——在这团混乱中，我最先担心的那个人，会是谁？"),
  H({ bg: "rain", chapter: ["分线选择", "雨幕里想起的人"], sprites: [] })
];

const ROUTES = {
  yaoyanzhuo: {
    chapter: "可靠的人也需要被接住", startBg: "clubroom", finalBg: "rooftop",
    script: [
      L("narrator", "活动室的灯还亮着。谣言卓独自坐在白板前，桌上摊着三份被划得密密麻麻的方案。", { sprites: [P("yaoyanzhuo", "center", "tired")] }),
      L("yaoyanzhuo", "你怎么来了？群里不是说今晚暂停吗？"),
      T("他说话仍然很稳，眼下的疲惫却比任何一次失误都刺眼。所谓‘暂停’，似乎只暂停了其他人。"),
      C("self", "我应该怎样回应他的逞强？", [
        { text: "坐下来，把待办清单分成两半", effects: { affection: { yaoyanzhuo: 2 } }, response: [L("self", "这几项我带回去做。你不用先证明我能不能帮上忙——让我试。"), L("yaoyanzhuo", "……你连拒绝的空格都没给我留。", { sprites: [P("yaoyanzhuo", "center", "shy")] }), L("self", "因为你给自己留的空格也太少了。") ] },
        { text: "劝他马上回去休息", effects: { affection: { yaoyanzhuo: 1 } }, response: [L("self", "你已经很累了，先回去吧。"), L("yaoyanzhuo", "我知道。但知道和能停下，好像是两回事。") ] },
        { text: "相信部长可以处理，替他关好门", effects: { affection: { yaoyanzhuo: -1 } }, response: [L("self", "那我不打扰你。需要时在群里说。"), T("走出两步，我却听见里面压低的咳嗽声。那句‘需要时说’，对从不开口的人而言或许什么也没有改变。") ] }
      ]),
      L("narrator", "重新分工后，方案终于赶在清晨完成。可第二天彩排时，谣言卓因为记错场地时间，第一次在所有人面前出现失误。"),
      L("yaoyanzhuo", "抱歉。是我确认得不够仔细。之后我会——", { bg: "empty-room", sprites: [P("yaoyanzhuo", "center", "sad")] }),
      L("self", "之后我们会一起确认。"),
      T("他愣住了。那一刻我才明白，他害怕的并不是出错，而是那个‘可靠的自己’一旦裂开，就会让所有人失望。"),
      C("yaoyanzhuo", "如果有一天，我不再是最可靠的那个人呢？", [
        { text: "那就轮到我们可靠一次", effects: { affection: { yaoyanzhuo: 2 } }, response: [L("self", "你接住过所有人。偶尔站不稳的时候，就轮到我们可靠一次。"), L("yaoyanzhuo", "包括你吗？"), L("self", "尤其是我。", { sprites: [P("yaoyanzhuo", "center", "shy")] }) ] },
        { text: "一次失误不会改变大家对你的评价", effects: { affection: { yaoyanzhuo: 1 } }, response: [L("self", "没人会因为一次失误否定你。"), L("yaoyanzhuo", "谢谢。我会试着记住这句话。") ] },
        { text: "部长本来就应该更坚强", effects: { affection: { yaoyanzhuo: -1 } }, response: [L("self", "大家还在等你振作。"), L("yaoyanzhuo", "……也是。抱歉，让你担心了。"), T("他重新戴好了那副可靠的面具。我们之间的距离，也重新回到了礼貌的位置。") ] }
      ]),
      L("narrator", "互助周顺利闭幕。夜风吹过天台，他把下学期的计划表递给我，纸张边缘被捏得微微发皱。", { bg: "rooftop", sprites: [P("yaoyanzhuo", "center", "shy")] }),
      L("yaoyanzhuo", "以后……我能不能也把自己的事，交给你一点？"), E()
    ],
    endings: {
      best: ["并肩计划", "他不再把所有重担藏进沉默里。下学期的第一份计划表上，你们的名字被写在同一行。"],
      good: ["可靠的搭档", "你成为他愿意主动求助的第一个人。感情尚未说破，却已经悄悄越过普通同伴的距离。"],
      friend: ["部长与部员", "活动圆满完成，你敬佩他的可靠，他也认可你的能力。只是那份疲惫仍被留在他自己的夜晚。"]
    }
  },

  hejiahao: {
    chapter: "笑声停下以后", startBg: "ktv", finalBg: "empty-room",
    script: [
      L("narrator", "雨夜的KTV彩排室里，何加号对着伴奏张了张嘴，却只发出一声沙哑的气音。", { sprites: [P("hejiahao", "center", "tired")] }),
      L("hejiahao", "完了。策划部镇部之宝，喜剧歌王，今日正式报废。"),
      T("他仍然在笑。可当房间里没有其他人接话时，那笑容显得比沉默更勉强。"),
      C("self", "我把热水放到他手边。", [
        { text: "不接玩笑，只问：你是不是很难受？", effects: { affection: { hejiahao: 2 } }, response: [L("self", "现在不用逗我笑。你是不是很难受？"), L("hejiahao", "……你这样问，让我准备的三个包袱都没法用了。"), L("self", "那就先不用。"), T("他低下头，手指缓慢摩挲杯沿。沉默第一次没有被他立刻赶走。") ] },
        { text: "陪他一起吐槽倒霉的嗓子", effects: { affection: { hejiahao: 1 } }, response: [L("self", "至少你现在唱悲情歌很有氛围。"), L("hejiahao", "有道理。明天我就转型沧桑派。"), T("他笑得自然了一点，却仍绕开了真正的不安。") ] },
        { text: "立刻去找别人替换节目", effects: { affection: { hejiahao: -1 } }, response: [L("self", "我先联系替补，不能影响晚会。"), L("hejiahao", "对，活动要紧。你去吧。"), T("他点头点得太快。我解决了节目问题，却把他一个人留在了熄灭的屏幕前。") ] }
      ]),
      L("hejiahao", "你知道吗，我以前总觉得，只要我还在说笑，大家就不会散。", { bg: "empty-room" }),
      L("hejiahao", "可如果我既不能唱，也不能活跃气氛……你们还需要我做什么？"),
      T("原来他把‘被喜欢’理解成一项必须持续完成的工作。快乐是他的礼物，也是他不敢放下的职责。"),
      C("self", "我想让他知道——", [
        { text: "我留下，不是为了等你的下一个笑话", effects: { affection: { hejiahao: 2 } }, response: [L("self", "你安静、沮丧、甚至什么都不做的时候，我也想待在这里。"), L("hejiahao", "这句话很犯规。"), L("self", "那你可以不笑。"), L("hejiahao", "……可我现在是真的有点开心。", { sprites: [P("hejiahao", "center", "shy")] }) ] },
        { text: "大家喜欢的本来就是真实的你", effects: { affection: { hejiahao: 1 } }, response: [L("self", "你不需要靠表演换来大家留下。"), L("hejiahao", "我会慢慢学着相信。") ] },
        { text: "等嗓子恢复，一切都会和以前一样", effects: { affection: { hejiahao: -1 } }, response: [L("self", "别多想，恢复以后就好了。"), L("hejiahao", "嗯，恢复以后……就能继续逗大家开心了。") ] }
      ]),
      L("narrator", "闭幕晚会取消了他的独唱。散场后，空教室里只剩很轻的伴奏，他用尚未完全恢复的声音唱完那首歌。", { bg: "empty-room", sprites: [P("hejiahao", "center", "smile")] }),
      L("hejiahao", "这一遍不算演出。只唱给你听。"), E()
    ],
    endings: {
      best: ["只唱给你听", "笑声停下以后，你仍坐在他身边。从此他最喜欢的歌，不再需要满场掌声。"],
      good: ["安静的听众", "他开始允许自己偶尔沉默，而你总能分辨哪一种笑是真正的开心。"],
      friend: ["永不冷场", "他很快恢复了活力，继续成为人群中心。你们是默契的朋友，却没有走进笑声背后的房间。"]
    }
  },

  helaoban: {
    chapter: "屏幕另一端的真实心意", startBg: "clubroom", finalBg: "city-night",
    script: [
      L("narrator", "贺老板提出的‘虚拟学习助手’意外走红。可所有人都在讨论屏幕里的形象，没人知道脚本、声音和深夜回复都来自她。", { sprites: [P("helaoban", "center", "neutral")] }),
      L("helaoban", "躲在形象后面很轻松。只要它足够可爱，大家不会在意我是谁。"),
      T("她说的是轻松，指尖却停在‘发布幕后介绍’的按钮上，迟迟没有落下。"),
      C("self", "公开身份还是继续匿名，应该由谁决定？", [
        { text: "把选择权交给她，并陪她列出利弊", effects: { affection: { helaoban: 2 } }, response: [L("self", "你不欠任何人一次露脸。我们可以把公开和不公开的后果都写下来，最后由你选。"), L("helaoban", "你不会觉得我胆小吗？"), L("self", "设定边界不是胆小。"), T("她的肩膀松了一点，像是终于有人把‘被看见’从义务变回了选择。") ] },
        { text: "鼓励她勇敢公开，大家一定会喜欢", effects: { affection: { helaoban: 1 } }, response: [L("self", "大家知道是你以后，肯定会更喜欢这个项目。"), L("helaoban", "也许吧。但我还需要一点准备。") ] },
        { text: "替她发布幕后介绍，给她一个惊喜", effects: { affection: { helaoban: -1 } }, response: [L("self", "有时候只差别人推一把。"), L("helaoban", "……可我没有同意。"), T("她第一次用如此冷淡的语气对我说话。我所谓的帮助，越过了她最在意的边界。") ] }
      ]),
      L("narrator", "最终，她选择只公开一篇署名脚本，不露脸，也不公布声音。评论区第一次认真称赞了‘贺老板’本人。"),
      L("helaoban", "原来不必把全部的自己交出去，也可以得到回应。"),
      T("屏幕的光落在她眼里。我忽然很想知道，她愿意只向我展示的那一部分，会是什么样子。"),
      C("helaoban", "如果有些话，我只想让一个人听见，会不会太任性？", [
        { text: "那个人会认真保管它们", effects: { affection: { helaoban: 2 } }, response: [L("self", "不会。秘密不是负担，是你亲手交出的信任。"), L("helaoban", "那你靠近一点。", { sprites: [P("helaoban", "center", "shy")] }), L("helaoban", "虚拟助手最后一句告别语，是写给你的。") ] },
        { text: "想说的时候，我一直都在", effects: { affection: { helaoban: 1 } }, response: [L("self", "不用现在回答。我会等到你想说的时候。"), L("helaoban", "好。不要走太远。") ] },
        { text: "还是说出来比较轻松", effects: { affection: { helaoban: -1 } }, response: [L("self", "一直藏着会很累，早点说出来吧。"), L("helaoban", "……我会自己找合适的时间。") ] }
      ]),
      L("narrator", "活动结束的夜晚，她邀请我一起看直播。虚拟助手在屏幕里挥手告别，念出一句别人听不懂的暗号。", { bg: "city-night", sprites: [P("helaoban", "center", "smile")] }),
      L("helaoban", "这句的意思是：谢谢你看见我，又没有逼我站到灯下。"), E()
    ],
    endings: {
      best: ["只属于你的暗号", "她仍珍惜屏幕后的小世界，只是从今以后，那里面多了一把专门留给你的椅子。"],
      good: ["温柔的边界", "你尊重她被看见与不被看见的权利，信任在安静的相处中缓慢生长。"],
      friend: ["幕后署名", "项目取得成功，她也得到应有的认可。你们保持可靠的合作关系，却没有交换更私人的频道。"]
    }
  },

  zhaoweijin: {
    chapter: "今天这个梗只发给你", startBg: "clubroom", finalBg: "canteen",
    script: [
      L("narrator", "学习搭子页面在最终测试时突然报错。赵围巾当场把错误弹窗投到大屏幕上，还给它配上了企鹅跪地的表情包。", { sprites: [P("zhaoweijin", "center", "happy")] }),
      L("zhaoweijin", "各位观众晚上好，您正在收看大型灾难片《上线前一小时》。别慌，我已经找到问题了。"),
      T("她一边抛梗稳住气氛，一边迅速分配排查任务。线上线下，她都是最先把沉默变成笑声的那个人。"),
      C("self", "她把备用电脑推到我面前。我准备——", [
        { text: "坐到她旁边一起排查，顺便接住她的每个梗", effects: { affection: { zhaoweijin: 2 } }, response: [L("self", "报告导演，第二处问题也找到了。"), L("zhaoweijin", "很好，你正式升任《上线前一小时》联合主演。这里改完，我们就能大结局。"), T("键盘声和笑声交替响起。忙乱没有消失，却因为两个人并肩而变得没那么难熬。") ] },
        { text: "让她负责指挥，我安静检查数据", effects: { affection: { zhaoweijin: 1 } }, response: [L("self", "你继续控场，我把数据再过一遍。"), L("zhaoweijin", "收到！一个负责输出，一个负责不让输出出错，团队配置合理。") ] },
        { text: "只顾着和她玩梗，没有认真检查", effects: { affection: { zhaoweijin: -1 } }, response: [L("self", "要不先给报错起个名字？"), L("zhaoweijin", "梗可以晚点玩，问题得现在修。来，先帮我核对这一列。", { sprites: [P("zhaoweijin", "center", "serious")] }) ] }
      ]),
      L("narrator", "页面恢复后，她当面给每个人发了一张‘劫后余生’企鹅图。轮到我时，她却单独多发了一张。"),
      L("zhaoweijin", "这张是隐藏款，只给你。最近看到新梗，我第一个想到的人总是你。", { sprites: [P("zhaoweijin", "center", "smile")] }),
      T("她说得坦率，眼睛也没有躲开。平时能和所有人聊成一片的她，正在认真区分我和‘所有人’。"),
      C("self", "我看着那张只有我们才懂的图，回答她——", [
        { text: "因为我也喜欢你，所以总能接住", effects: { affection: { zhaoweijin: 2 } }, response: [L("self", "可能因为我也喜欢你。你发来的每句话，我都想接住。"), L("zhaoweijin", "那就说定了。以后烂梗和正经话都优先发给你。", { sprites: [P("zhaoweijin", "center", "shy")] }) ] },
        { text: "那我们建立一个只有两个人的聊天频道", effects: { affection: { zhaoweijin: 1 } }, response: [L("self", "要不要建一个只有我们两个人的频道？"), L("zhaoweijin", "可以，频道名就叫‘禁止把聊天记录上交群聊’。") ] },
        { text: "建议她把隐藏款发到群里", effects: { affection: { zhaoweijin: -1 } }, response: [L("self", "这么好笑，应该发到群里。"), L("zhaoweijin", "也行。那它就不算隐藏款了。"), T("她照常笑着把图片发进群，但那份只属于两个人的默契淡了一点。") ] }
      ]),
      L("narrator", "活动结束后，我们在食堂门口等饮料。周围仍然很吵，她却忽然把语气放得认真了一点。", { bg: "canteen", sprites: [P("zhaoweijin", "center", "smile")] }),
      L("zhaoweijin", "我喜欢你。不是在玩梗。你愿意和我试试吗？"),
      L("self", "愿意。"),
      L("zhaoweijin", "好，那这句话不撤回。"), E()
    ],
    endings: {
      best: ["不撤回的消息", "她依然在线上线下承包笑点，也会把认真直白地说给你听。你们成了最默契的搭档。"],
      good: ["双人频道", "只有两个人的聊天记录越来越长。玩笑之间，那份好感也在自然地变得清楚。"],
      friend: ["群聊搭子", "页面顺利上线，你们仍会在群里互相接梗，只是那张隐藏款不再只属于你。"]
    }
  },

  zhangjie: {
    chapter: "未完成的那首歌", startBg: "clubroom", finalBg: "rooftop",
    script: [
      L("narrator", "为了压缩预算，张杰设计的未来感主视觉和原创主题曲都被列入‘可删减项’。她抱着吉他，第一次没有反驳。", { sprites: [P("zhangjie", "center", "sad")] }),
      L("zhangjie", "可能他们说得对。喜欢的东西放进正式活动里，只会显得不实用。"),
      T("她说得轻描淡写，草稿边缘却全是反复擦掉的线。那不是任性，是她小心翼翼拿出来的一部分自己。"),
      C("self", "我想帮她保住创意，但该从哪里开始？", [
        { text: "一起把核心概念改成低成本可执行版本", effects: { affection: { zhangjie: 2 } }, response: [L("self", "不是在‘创意’和‘活动’里二选一。我们留下真正重要的感觉，再换一种能落地的做法。"), L("zhangjie", "比如把动态舞台改成网页彩蛋？"), L("self", "围巾可以帮技术，我们今晚先做最小版本。"), L("zhangjie", "好。创意不退场，只换一条路上台。", { sprites: [P("zhangjie", "center", "happy")] }) ] },
        { text: "坚持要求保留她的全部方案", effects: { affection: { zhangjie: 1 } }, response: [L("self", "这么好的方案不该删。我们再去争取预算。"), L("zhangjie", "谢谢你站我这边。但如果争取不到，我也要学会调整。") ] },
        { text: "劝她先完成活动，以后再做喜欢的东西", effects: { affection: { zhangjie: -1 } }, response: [L("self", "时间不够了，爱好可以以后再继续。"), L("zhangjie", "……嗯。以后。"), T("‘以后’有时不是约定，只是让遗憾暂时听起来没那么像遗憾。") ] }
      ]),
      L("narrator", "缩减后的视觉方案通过审核，主题曲也保住了八小节。彩排结束，她拉我到无人的楼梯间试听。"),
      L("zhangjie", "后半段还是写不出来。也许是因为，我不知道这首歌最后该去哪里。"),
      T("旋律停在半空，像一句等待回应的话。"),
      C("self", "我听见自己的心跳混在余音里。", [
        { text: "告诉她：写到下一次心动发生的地方", effects: { affection: { zhangjie: 2 } }, response: [L("self", "不用现在写完。等下一次让你心动的事情发生，再把它接上。"), L("zhangjie", "如果已经发生了呢？"), L("self", "那我想听你写出来。"), L("zhangjie", "……笨蛋。这句已经是副歌了。", { sprites: [P("zhangjie", "center", "shy")] }) ] },
        { text: "和她一起哼唱可能的下一段", effects: { affection: { zhangjie: 1 } }, response: [L("self", "我不会写歌，但可以提供一个跑调版本。"), L("zhangjie", "噗，那我要抢救旋律了。") ] },
        { text: "建议参考一首现成歌曲", effects: { affection: { zhangjie: -1 } }, response: [L("self", "找首类似的歌参考会不会更快？"), L("zhangjie", "会更快，但那就不是我想写的这一首了。") ] }
      ]),
      L("narrator", "闭幕式上，那八小节旋律短暂响起。散场后，她把写着半首歌的谱子递给我。", { bg: "rooftop", sprites: [P("zhangjie", "center", "smile")] }),
      L("zhangjie", "剩下的部分，等下一次心动的时候，我们一起写。"), E()
    ],
    endings: {
      best: ["未完待续的副歌", "未完成不再代表失败。你们把未来留成空白小节，约定用一次次心动将它填满。"],
      good: ["最初的八小节", "你守住了她最珍视的创意。那首曲子尚未写完，但你始终拥有第一排听众席。"],
      friend: ["被保留的草稿", "活动顺利完成，她也继续画画与弹琴。你见证了作品，却没有成为它后来指向的人。"]
    }
  },

  xuke: {
    chapter: "精心打扮不是她的全部", startBg: "canteen", finalBg: "city-night",
    script: [
      L("narrator", "许可为活动设计的礼仪动线被一句‘不就是好看吗’轻描淡写地否定。她笑着收起方案，转身后却很久没有说话。", { sprites: [P("xuke", "center", "sad")] }),
      L("xuke", "会打扮的人，好像做什么都容易被当成只顾表面。"),
      T("我翻开她的方案：签到台高度、雨伞收纳、迷路指引，甚至有人紧张时可以暂坐的角落。每一项都不是为了好看。"),
      C("self", "这次，我不想只说一句‘别难过’。", [
        { text: "整理她方案中被忽略的细节，重新提案", effects: { affection: { xuke: 2 } }, response: [L("self", "你的方案不是装饰，是在替每个来到现场的人提前考虑。我们把这些依据一项项讲清楚。"), L("xuke", "你真的全看完了？"), L("self", "连备用发圈放在哪里都看了。"), L("xuke", "那可是最高机密。", { sprites: [P("xuke", "center", "shy")] }) ] },
        { text: "称赞她的方案确实非常漂亮", effects: { affection: { xuke: 1 } }, response: [L("self", "至少视觉效果真的很好，大家最后会明白的。"), L("xuke", "谢谢。不过我希望他们明白的不只是漂亮。") ] },
        { text: "建议她别太在意别人的随口评价", effects: { affection: { xuke: -1 } }, response: [L("self", "他们可能没恶意，你别放在心上。"), L("xuke", "没有恶意，就不会让人难受吗？") ] }
      ]),
      L("narrator", "重新提案通过那天，她请我吃了一顿海南口味的小吃。重庆夜色很亮，她却忽然提起离家时的机场。"),
      L("xuke", "我总把自己收拾得很好，因为不想让家里看出我不习惯这里。"),
      T("原来精心打扮既是她的热爱，也是一层让思念不至于溢出的包装。"),
      C("xuke", "如果我今天什么都没准备，也不够好看，你还会想和我拍照吗？", [
        { text: "我想留住的是现在和我说话的你", effects: { affection: { xuke: 2 } }, response: [L("self", "照片不是证明你有多完美。只是我舍不得忘记现在这一刻。"), L("xuke", "那不许开美颜。"), L("self", "遵命。"), L("xuke", "也不许删。", { sprites: [P("xuke", "center", "shy")] }) ] },
        { text: "你怎样都很好看", effects: { affection: { xuke: 1 } }, response: [L("self", "你不准备也很好看。"), L("xuke", "这句很甜，不过只能得八十分。") ] },
        { text: "等你准备好了再拍也没关系", effects: { affection: { xuke: -1 } }, response: [L("self", "那我们下次状态好的时候再拍。"), L("xuke", "嗯。下次吧。") ] }
      ]),
      L("narrator", "快门按下时，我们都没看镜头。照片被夜风晃得有些模糊，她却把它设成了收藏。", { bg: "city-night", sprites: [P("xuke", "center", "smile")] }),
      L("xuke", "因为这是我在重庆，第一次不用准备也想留下的样子。"), E()
    ],
    endings: {
      best: ["不用准备的合照", "照片不够完美，却记录了两个人最坦然的靠近。她在遥远山城拥有了第二种归属。"],
      good: ["被看见的细节", "你认真看见了她在漂亮外表之外的用心，也成为她愿意分享思乡情绪的人。"],
      friend: ["最佳形象设计", "她的方案获得认可，你们留下许多好看的活动照片，却没有拍到那张最真实的合影。"]
    }
  },

  xiaoziming: {
    chapter: "玩笑的安全距离", startBg: "canteen", finalBg: "rain",
    script: [
      L("narrator", "彩排时，子鸣哥一句无心的打趣让紧张的志愿者当场离开。他想追出去，却又用夸张动作把现场逗笑。", { sprites: [P("xiaoziming", "center", "sad")] }),
      L("xiaoziming", "我是不是只要继续搞笑，刚才那件事就能显得没那么严重？"),
      T("他终于收起笑容。玩笑替他靠近过许多人，也替他逃开了所有需要认真承担的时刻。"),
      C("self", "现在最需要的不是替他圆场，而是——", [
        { text: "陪他找到对方，但让他亲自认真道歉", effects: { affection: { xiaoziming: 2 } }, response: [L("self", "我陪你去，但道歉必须由你自己说。不要加包袱，也别说‘开不起玩笑’。"), L("xiaoziming", "如果他不原谅呢？"), L("self", "道歉不是交换原谅，是承认你确实伤到了人。"), L("xiaoziming", "……好。这次我认真说。") ] },
        { text: "替他向对方解释只是无心玩笑", effects: { affection: { xiaoziming: 1 } }, response: [L("self", "我先去解释你没有恶意。"), L("xiaoziming", "谢谢。但我好像不能一直靠‘没有恶意’过关。") ] },
        { text: "告诉他大家都习惯了，不必小题大做", effects: { affection: { xiaoziming: -1 } }, response: [L("self", "大家知道你只是开玩笑，过一会儿就好了。"), L("xiaoziming", "对，过一会儿就好了。"), T("他重新笑起来，却没有变得轻松。") ] }
      ]),
      L("narrator", "道歉之后，他安静了整整一天。撤场的雨夜，我们并肩搬着最后一箱物资。"),
      L("xiaoziming", "我要是喜欢你怎么办？", { bg: "rain", sprites: [P("xiaoziming", "center", "shy")] }),
      T("语气和往常一样轻快，手指却牢牢扣住纸箱边缘。他提前为自己铺好了退路：如果我拒绝，他就可以说‘开玩笑的’。"),
      C("self", "这一次，我决定不让他躲回笑声里。", [
        { text: "停下来：请你认真地再说一遍", effects: { affection: { xiaoziming: 2 } }, response: [L("self", "别用‘要是’。看着我，认真说一遍。"), L("xiaoziming", "……我喜欢你。不是段子，没有下一句，也不需要全场笑。"), L("self", "那我的回答也是认真的。", { sprites: [P("xiaoziming", "center", "shy")] }) ] },
        { text: "笑着说：那我就考虑一下", effects: { affection: { xiaoziming: 1 } }, response: [L("self", "那我就认真考虑一下。"), L("xiaoziming", "好。考虑的时候不许跳过我的优点。") ] },
        { text: "顺着玩笑岔开话题", effects: { affection: { xiaoziming: -1 } }, response: [L("self", "那你可要排队了。"), L("xiaoziming", "哈哈，也是。"), T("笑声落进雨里。我们都没有再提起。") ] }
      ]),
      L("narrator", "雨停后，他把纸箱放下，第一次不带任何夸张动作向我伸出手。", { sprites: [P("xiaoziming", "center", "smile")] }),
      L("xiaoziming", "正式重新认识一下。子鸣哥，优点是幽默，正在学习认真。"), E()
    ],
    endings: {
      best: ["没有下一句的告白", "他终于明白，真心不需要笑声保护。你也成为唯一能让他认真到忘记准备包袱的人。"],
      good: ["认真考虑中", "玩笑依然是你们的日常，但重要的话开始拥有清楚的句号。"],
      friend: ["最佳气氛组", "他仍是最会活跃气氛的伙伴。那句混在雨里的试探，被你们共同当作了一个普通玩笑。"]
    }
  },

  chentang: {
    chapter: "标准答案之外", startBg: "classroom", finalBg: "library",
    script: [
      L("narrator", "公开课上，陈唐在推导关键步骤时写错了公式。台下的窃窃私语让他停在黑板前，脸色发白。", { sprites: [P("chentang", "center", "sad")] }),
      L("chentang", "录屏能删掉吗？我明天重新讲一遍，不要让别人知道。"),
      T("他不是不能接受一个错误，而是不能接受‘陈唐也会错’这件事被别人看见。优秀已经从荣誉变成不允许松手的栏杆。"),
      C("self", "我看向还没擦掉的错误步骤。", [
        { text: "陪他公开更正，并把错误变成教学案例", effects: { affection: { chentang: 2 } }, response: [L("self", "不用删。我们补一段更正，解释为什么会错。有人可能正需要看见，成绩好的人也会走错一步。"), L("chentang", "那会显得我不够专业。"), L("self", "承认错误并讲清楚，才是专业。"), L("chentang", "……你陪我录。") ] },
        { text: "答应删除录屏，保护他的形象", effects: { affection: { chentang: 1 } }, response: [L("self", "如果你现在无法面对，我们先撤掉。"), L("chentang", "谢谢。但我知道，下次我还是会害怕。") ] },
        { text: "告诉他谁都会犯错，没必要紧张", effects: { affection: { chentang: -1 } }, response: [L("self", "只是一个小错误，没人会记得。"), L("chentang", "对你是小错误。对我……不是。") ] }
      ]),
      L("narrator", "更正视频获得的回应比原公开课更多。有人留言说，自己终于不再因为一道题不会而羞愧。"),
      L("chentang", "原来展示‘不会’，也可能帮到别人。"),
      T("他说这句话时，像是第一次允许自己从标准答案旁边抬头。"),
      C("chentang", "如果以后我不再总是第一名，你还会觉得我值得依靠吗？", [
        { text: "我依靠的是你，不是排名", effects: { affection: { chentang: 2 } }, response: [L("self", "排名不会陪我熬夜改方案，也不会记得我不吃香菜。我依靠的是你。"), L("chentang", "这道题……我好像知道答案了。"), L("self", "不许写标准解。"), L("chentang", "那我当面回答：我喜欢你。", { sprites: [P("chentang", "center", "shy")] }) ] },
        { text: "你的认真不会因为分数消失", effects: { affection: { chentang: 1 } }, response: [L("self", "真正可靠的是你的认真，不是某次成绩。"), L("chentang", "我会把这句话记在笔记第一页。") ] },
        { text: "以你的能力，不会掉出第一名", effects: { affection: { chentang: -1 } }, response: [L("self", "别担心，你肯定还能保持。"), L("chentang", "嗯。我会更努力。"), T("他重新抓紧了那根栏杆。") ] }
      ]),
      L("narrator", "期末前，他送我一本整理工整的笔记。最后一页没有公式，只有一句手写的问题。", { bg: "library", sprites: [P("chentang", "center", "smile")] }),
      L("chentang", "后面的内容没有参考答案。你愿意和我一起写吗？"), E()
    ],
    endings: {
      best: ["没有标准答案的以后", "他第一次不计算正确率，便交出了自己的心意。你们共同写下的未来允许涂改，也允许空白。"],
      good: ["更正之后", "你让他知道失败并不会削弱价值。他仍然优秀，也终于能在你面前说一句‘我不会’。"],
      friend: ["满分讲义", "公开课与资料都得到好评，他继续维持完美表现。你收到了一份满分笔记，却没有翻到最后的提问。"]
    }
  },

  mengyi: {
    chapter: "照顾者的休息日", startBg: "clubroom", finalBg: "campus-dusk",
    script: [
      L("narrator", "活动前一天，梦怡姐仍在替所有人清点物资、买药、改签到表。直到保温杯从手里滑落，大家才发现她在发烧。", { sprites: [P("mengyi", "center", "tired")] }),
      L("mengyi", "没关系，物资还差两箱。我送到现场就回去。"),
      T("她把照顾自己排在清单最末，甚至觉得这是理所当然。可温柔如果永远只向外流，也会有干涸的一天。"),
      C("self", "我接过她怀里的清单。", [
        { text: "重新分配全部工作，并陪她去校医院", effects: { affection: { mengyi: 2 } }, response: [L("self", "现在最重要的物资是你。群里我来协调，医院我陪你去。"), L("mengyi", "可是大家会乱。"), L("self", "如果少了你大家就什么都不会，那不是你照顾得好，是我们没有学会负责。"), L("mengyi", "……这话有点重，但你说得对。", { sprites: [P("mengyi", "center", "shy")] }) ] },
        { text: "替她完成剩下的两箱物资", effects: { affection: { mengyi: 1 } }, response: [L("self", "两箱给我，你先回去睡觉。"), L("mengyi", "那我把注意事项发你。只有十二条。"), L("self", "这叫‘先回去’吗？") ] },
        { text: "尊重她的坚持，送完后再休息", effects: { affection: { mengyi: -1 } }, response: [L("self", "那我陪你送完，别勉强。"), L("mengyi", "好，很快的。"), T("她又一次得到了继续勉强自己的许可。") ] }
      ]),
      L("narrator", "活动结束后，我准备了一次‘什么都不需要负责’的散步。路线、雨伞、饮料，全都由我安排。"),
      L("mengyi", "你这样让我很不习惯。好像忘了做什么。", { bg: "campus-dusk", sprites: [P("mengyi", "center", "smile")] }),
      T("她下意识检查包里的纸巾和药。我按住她的手，第一次看见这位总像姐姐一样可靠的女孩露出茫然。"),
      C("mengyi", "如果我今天什么都不替你做，你会失望吗？", [
        { text: "不会，我只是想和你待在一起", effects: { affection: { mengyi: 2 } }, response: [L("self", "我邀请的是梦怡，不是全天候照顾服务。你困了可以睡，累了可以靠过来。"), L("mengyi", "那……借我靠一会儿。"), T("她闭上眼，手指却轻轻抓住我的衣角，像终于允许自己成为被照顾的那一个。") ] },
        { text: "你照顾好自己，就已经帮了我", effects: { affection: { mengyi: 1 } }, response: [L("self", "你今天唯一的任务是照顾自己。"), L("mengyi", "这个任务，我可能需要你监督。") ] },
        { text: "偶尔一次没关系", effects: { affection: { mengyi: -1 } }, response: [L("self", "今天就当给你放假。"), L("mengyi", "嗯，明天我会恢复正常的。") ] }
      ]),
      L("narrator", "夕阳落到山后，她靠着我睡了很短的一觉。醒来时，第一句话不是道歉。", { sprites: [P("mengyi", "center", "shy")] }),
      L("mengyi", "下次休息日，也可以和你一起吗？"), E()
    ],
    endings: {
      best: ["照顾者的休息日", "她依然温柔可靠，却不再把被照顾视作亏欠。你的身边成了她最安心的休息处。"],
      good: ["双向清单", "你学会分担她的工作，她也开始把自己的需要写进清单。某些心意仍等待正式命名。"],
      friend: ["永远的梦怡姐", "她继续照顾着部门里的每个人，也真诚感谢你的帮忙。只是她疲惫时，仍习惯一个人撑过去。"]
    }
  },

  shiying: {
    chapter: "热闹世界的隐藏章节", startBg: "city-night", finalBg: "library",
    script: [
      L("narrator", "诗颖姐设计的校园故事地图广受欢迎，她却把自己的行程排得越来越满：聚餐、探店、社团、夜游，一天也不肯空下来。", { sprites: [P("shiying", "center", "happy")] }),
      L("shiying", "走走走，今晚还有一家书店！只营业到十二点，我们不能浪费周五。"),
      T("她笑得很亮，手机里却同时弹出三条未完成作业提醒。那份热闹像不停向前的公交，只要不下车，就不必面对独自站在站台的自己。"),
      C("self", "我应该陪她继续跑，还是让这一晚慢下来？", [
        { text: "陪她坐上返校公交，认真问她在躲什么", effects: { affection: { shiying: 2 } }, response: [L("self", "书店下次还在。你这周只睡了多少小时？"), L("shiying", "不要突然变成梦怡姐二号嘛。"), L("self", "我不是管你。我只是觉得你看起来不快乐。"), L("shiying", "……一停下来，我就会想自己到底想去哪里。可我还不知道答案。") ] },
        { text: "陪她完成全部行程，再帮忙赶作业", effects: { affection: { shiying: 1 } }, response: [L("self", "那就去。但回去以后我陪你把作业做完。"), L("shiying", "成交！你是全重庆最可靠的旅行搭子。") ] },
        { text: "让她自己玩，先处理好任务", effects: { affection: { shiying: -1 } }, response: [L("self", "你该为自己的时间负责，我先回去了。"), L("shiying", "好吧，那我再叫别人。"), T("她的联系人很多，所以少一个人似乎也不会留下空位。") ] }
      ]),
      L("narrator", "我们提前返校。第一次，她没有用新的目的地填满沉默，而是在空教室里翻开一本看过很多次的小说。"),
      L("shiying", "我朋友很多。可有时我会想，如果我不再有趣，他们还会不会找我？"),
      T("热闹不是虚假，只是她也需要一个不靠热闹维持的位置。"),
      C("self", "我在她身旁坐下。", [
        { text: "今天不用有趣，我们安静读同一本书", effects: { affection: { shiying: 2 } }, response: [L("self", "我留下不是因为行程好玩。今天什么都不发生也没关系。"), L("shiying", "那你读左页，我读右页。翻页要一起。"), T("肩膀轻轻碰在一起。她第一次把‘什么都不做’也当成了值得收藏的约会。") ] },
        { text: "大家喜欢的是完整的你", effects: { affection: { shiying: 1 } }, response: [L("self", "你不需要一直提供快乐。"), L("shiying", "那我以后也给你看没电版本的我。") ] },
        { text: "你这么受欢迎，完全不用担心", effects: { affection: { shiying: -1 } }, response: [L("self", "你朋友那么多，怎么会没人找你？"), L("shiying", "是啊，我朋友很多。"), T("问题被数量盖住，却没有得到回答。") ] }
      ]),
      L("narrator", "互助周后，她拒绝了一场热闹聚会，抱着两本小说来找我。", { bg: "library", sprites: [P("shiying", "center", "smile")] }),
      L("shiying", "今天哪儿也不去。我们的目的地是下一章。"), E()
    ],
    endings: {
      best: ["安静的下一章", "她依然热爱广阔世界，也终于拥有一个不需要表演有趣的角落。那角落就在你身旁。"],
      good: ["固定旅行搭子", "你陪她看遍山城，也偶尔陪她停下。一本尚未读完的小说，成为下一次见面的理由。"],
      friend: ["城市冒险地图", "她带你认识了许多地方和朋友。地图越来越丰富，你却仍是热闹行程中的普通一站。"]
    }
  },

  houge: {
    chapter: "麦克风交给你", startBg: "empty-room", finalBg: "rooftop",
    script: [
      L("narrator", "主持比赛失利后，侯哥仍微笑着安慰所有来支持他的人。直到后台只剩我们，他才把皱成一团的主持稿塞进口袋。", { sprites: [P("houge", "center", "tired")] }),
      L("houge", "评委说我‘太正确’，听不到我自己。可主持不就是让所有人舒服吗？"),
      T("他很会选择恰当的话，以至于自己的声音被藏在每一个完美回答之后。"),
      C("self", "这次我不想立刻安慰他。", [
        { text: "请他不用组织语言，把难过说得乱一点", effects: { affection: { houge: 2 } }, response: [L("self", "别先考虑我想听什么。语序乱也可以，难听也可以。"), L("houge", "我……不服气。也嫉妒，也觉得丢脸。我明明准备了很久。"), L("self", "嗯，我听见了。"), L("houge", "原来这些话说出来，世界也没有塌。") ] },
        { text: "分析评委意见，帮他调整表达风格", effects: { affection: { houge: 1 } }, response: [L("self", "我们可以拆解一下评分，下一次加入更多个人故事。"), L("houge", "好。解决问题我很擅长，只是情绪还没那么快。") ] },
        { text: "称赞他在自己心里就是最佳主持", effects: { affection: { houge: -1 } }, response: [L("self", "评委不懂，你在我心里就是最好。"), L("houge", "谢谢。你总知道怎样安慰人。"), T("他礼貌地接受了，却又一次没有谈到真正的自己。") ] }
      ]),
      L("narrator", "闭幕式当天，他临时删掉了稿件里最漂亮的一段套话，换成一段关于求助与失败的亲身感受。现场安静了很久，然后响起掌声。"),
      L("houge", "刚才那段不够流畅，却是我第一次觉得麦克风里真的是自己的声音。"),
      T("他把关闭的麦克风递到我面前，像是在邀请我进入一个没有观众的舞台。"),
      C("houge", "现在轮到你了。你最想对我说什么？", [
        { text: "我喜欢你，不是主持台上的你，是现在这个你", effects: { affection: { houge: 2 } }, response: [L("self", "我喜欢你。不是因为你会照顾所有人，是因为你终于肯让我听见真实的你。"), L("houge", "这个回答没有修辞。"), L("self", "不够好吗？"), L("houge", "是我听过最好的现场发挥。", { sprites: [P("houge", "center", "shy")] }) ] },
        { text: "以后也把不够漂亮的话说给我听", effects: { affection: { houge: 1 } }, response: [L("self", "下次不用等到后台，我都愿意听。"), L("houge", "那我可能会说得越来越贪心。") ] },
        { text: "祝贺他完成了一次成功主持", effects: { affection: { houge: -1 } }, response: [L("self", "恭喜，今天主持得很成功。"), L("houge", "谢谢。也谢谢你的支持。"), T("标准答案重新回到我们之间。") ] }
      ]),
      L("narrator", "天台没有灯光，也没有观众。他收起麦克风，用略显生涩的句子完成了只属于我的返场。", { bg: "rooftop", sprites: [P("houge", "center", "smile")] }),
      L("houge", "我喜欢你。这次没有稿子，所以每个字都算数。"), E()
    ],
    endings: {
      best: ["闭麦后的告白", "最擅长语言的人，把最笨拙也最真实的一句话交给了你。无需掌声，你已经给出回应。"],
      good: ["后台听众", "你成为他愿意卸下完美表达的人。麦克风关闭后，总还有一段话只说给你听。"],
      friend: ["最佳主持", "闭幕式圆满完成，他继续体贴地照顾所有人。你赞美了台上的他，却错过了后台的停顿。"]
    }
  },

  zhiyang: {
    chapter: "表情包禁止替本人发言", startBg: "clubroom", finalBg: "city-night",
    script: [
      L("narrator", "方案被退回的晚上，知阳姐往群里一口气发了三十六张AI奶龙表情包：抱头痛哭的、扛着策划案跑的，还有一张肌肉奶龙徒手掰预算表。", { sprites: [P("zhiyang", "center", "happy")] }),
      L("zhiyang", "第三十七张正在生成！关键词是‘甲方说整体不错但是需要全部重做’，谁要八块腹肌版？"),
      T("群聊一半的笑点几乎都由她承包。她讲话快、接梗更快，走到哪里都能把沉默变成大型表情包素材采集现场——和‘文静’两个字完全不沾边。"),
      L("narrator", "可她提出的‘AI解压表情包工坊’被评审评价为不够严肃。她只回了一个笑到打滚的奶龙，随后把方案窗口缩到了最小。"),
      C("self", "她嘴上还在讲段子，我却看见鼠标停在删除键上。", [
        { text: "先问她最想保留什么，再一起把玩梗做成可执行方案", effects: { affection: { zhiyang: 2 } }, response: [L("self", "先别删。你真正想留下的是奶龙，还是让压力大的人能笑出来？"), L("zhiyang", "当然都要。没有奶龙的灵魂和没有火锅底料的火锅有什么区别？"), L("self", "那就把匿名情绪收集、AI生成规范和使用边界写清楚。证明它好笑，但不只好笑。"), L("zhiyang", "可以啊{name}老师！从今天起你就是本工作室首席人类审核员。", { sprites: [P("zhiyang", "center", "happy")] }) ] },
        { text: "加入她的表情包大战，帮她生成更离谱的版本", effects: { affection: { zhiyang: 1 } }, response: [L("self", "八块腹肌不够，给它加一条火锅围巾。"), L("zhiyang", "天才！你已经掌握了AI奶龙艺术的核心：逻辑可以没有，气势必须拉满。"), T("她重新笑了起来，但被否定的方案仍停在后台。") ] },
        { text: "劝她正式活动还是少玩梗比较好", effects: { affection: { zhiyang: -1 } }, response: [L("self", "评审也有道理，正式活动最好严肃一点。"), L("zhiyang", "收到！那我给奶龙生成一套西装，严肃程度直接提高百分之二百。"), T("她笑着把话接了过去。我却没能分清那是段子，还是不想让我看见的失落。") ] }
      ]),
      L("narrator", "修改后的工坊大受欢迎。同学们匿名提交烦恼，再把它们变成不会攻击任何人的解压梗图。知阳姐整场笑得最大声，却在散场后突然安静了十秒。"),
      L("zhiyang", "其实我特别在意这个方案。只是大家都觉得我什么都能哈哈哈过去，我要是突然认真，他们可能会以为我被盗号。", { sprites: [P("zhiyang", "center", "neutral")] }),
      T("她不是不会认真，而是太擅长让所有人开心。梗抛得越快，别人就越难发现，有些情绪其实没有被笑声解决。"),
      L("narrator", "当晚，她私聊发来一张新图：一只黄澄澄的奶龙举着牌子，上面写着‘我有一个朋友，好像喜欢你’。三秒后，她立刻撤回。"),
      L("zhiyang", "AI抽风了！关键词理解错误！当没看见哈！哈哈！哈哈哈哈！"),
      C("self", "屏幕上连续跳出十二个大笑表情。我几乎能想象她在另一端慌张敲字的样子。", [
        { text: "表情包我收下，但想听制作人本人亲口说", effects: { affection: { zhiyang: 2 } }, response: [L("self", "图我已经保存了，撤回无效。不过表情包不能替制作人告白。明天见面，你亲口告诉我那个朋友是谁。"), L("zhiyang", "等一下，我平时不是这么教你接梗的！"), L("self", "这次不接梗，接你。"), L("zhiyang", "……完蛋。超级搞笑女被你一句话打到系统过热。", { sprites: [P("zhiyang", "center", "shy")] }) ] },
        { text: "回赠一张‘我也喜欢你’的奶龙表情包", effects: { affection: { zhiyang: 1 } }, response: [L("self", "巧了，我的AI也抽风了。"), L("zhiyang", "你这张构图不行，字也太小。明天我当面教你——顺便确认一下文案是不是真的。", { sprites: [P("zhiyang", "center", "shy")] }) ] },
        { text: "回复一串哈哈哈，把它当成普通玩笑", effects: { affection: { zhiyang: -1 } }, response: [L("self", "哈哈哈哈，这张也太怪了。"), L("zhiyang", "是吧！纯抽象艺术，没有任何现实含义！"), T("她熟练地把认真重新包装成笑话。我也顺着笑了过去。") ] }
      ]),
      L("narrator", "第二天晚上，她在校园台阶上拦住我。手机里准备了二十八张告白奶龙，她滑到一半，忽然把屏幕按灭。", { bg: "city-night", sprites: [P("zhiyang", "center", "shy")] }),
      L("zhiyang", "算了，这次不让AI替我说。我是真的喜欢你。你要是答应，我给我们做一辈子用不完的情侣表情包。"),
      L("zhiyang", "你要是拒绝……那第二十九张是奶龙连夜逃离重庆。先说好，我更想删掉第二十九张。"), E()
    ],
    endings: {
      best: ["表情包本人亲自告白", "群聊里最会接梗的人，终于没有给真心加上撤回按钮。从此你既是她的首席人类审核员，也是所有情侣奶龙的唯一指定收件人。"],
      good: ["置顶的第301张", "你们仍用表情包互相试探，但那张‘我也喜欢你’被她悄悄置顶。见面时的笑声，开始多出一点心照不宣。"],
      friend: ["群聊首席表情包供应商", "AI解压工坊圆满成功，她继续承包策划部一半的笑点。那张被撤回的告白奶龙，最终没有再发第二次。"]
    }
  },

  gengge: {
    chapter: "缺席的人", startBg: "classroom", finalBg: "classroom",
    script: [
      L("narrator", "耿哥频繁逃课的事终于传到中心。有人质疑：连自己的学业都不面对，凭什么参与学业互助活动？", { sprites: [P("gengge", "center", "serious")] }),
      L("gengge", "退出就退出呗。反正我这种人待在这里，本来就挺讽刺。"),
      T("他笑着收拾工牌，动作却慢得像在等待谁阻止。可阻止他离开，不等于替他逃避后果。"),
      C("self", "我拦住门，却没有替他找借口。", [
        { text: "要求他亲自说明情况，并制定能执行的补课计划", effects: { affection: { gengge: 2 } }, response: [L("self", "我不替你证明‘其实你没问题’。你有问题，而且得自己面对。但如果你愿意改，我陪你做第一份计划。"), L("gengge", "你这安慰方式真够凶。"), L("self", "我不是来安慰你。我是来问，你到底还想不想留下。"), L("gengge", "……想。比我承认的更想。") ] },
        { text: "帮他解释最近状态不好，请求一次机会", effects: { affection: { gengge: 1 } }, response: [L("self", "我可以帮你向中心解释，但下一步必须由你做。"), L("gengge", "行。欠你的这次，我用出勤还。") ] },
        { text: "认为退出也许更轻松", effects: { affection: { gengge: -1 } }, response: [L("self", "如果真的不适合，退出也不是坏事。"), L("gengge", "对，我就知道你会理解。"), T("他终于得到逃走的许可，笑容却一点也不轻松。") ] }
      ]),
      L("narrator", "补课并没有让他突然爱上所有课程。他仍会抱怨早八，却开始寻找自己真正愿意投入的方向，并为缺席一项项承担后果。"),
      L("gengge", "原来我不是学不会。我只是怕认真以后还做不好，所以提前装成不在乎。"),
      T("这一次改变不属于我。我只是站在旁边，看他自己迈出每一步。"),
      C("gengge", "明天早八。你觉得我能到吗？", [
        { text: "我不负责监督你，但可以和你一起去", effects: { affection: { gengge: 2 } }, response: [L("self", "起不起床是你的责任。不过你要是到了，我会坐你旁边。"), L("gengge", "这奖励很危险。我可能从此爱上早八。"), L("self", "先别吹，明早见。"), L("gengge", "明早见。说到做到。", { sprites: [P("gengge", "center", "shy")] }) ] },
        { text: "发消息和电话叫他起床", effects: { affection: { gengge: 1 } }, response: [L("self", "我可以打电话，但只负责叫一次。"), L("gengge", "一次够了。第二遍让我自己来。") ] },
        { text: "相信他肯定会准时", effects: { affection: { gengge: -1 } }, response: [L("self", "你已经改变了，肯定没问题。"), L("gengge", "别这么早给我颁奖。我怕接不住。") ] }
      ]),
      L("narrator", "第二天，我推开教室门，他已经坐在窗边，桌上放着两杯豆浆。", { bg: "classroom", sprites: [P("gengge", "center", "smile")] }),
      L("gengge", "我不是来证明给谁看。就是觉得……答应了你，我想在场。"), E()
    ],
    endings: {
      best: ["为你，也为自己到场", "他没有变成完美学生，却不再用缺席回避失败。每一个准时出现的清晨，都有他主动选择的未来。"],
      good: ["第二遍闹钟", "你陪他走过最难的开头，也把责任留给他自己。两杯豆浆成为固定的早八约定。"],
      friend: ["偶尔出席", "活动危机暂时解决，他仍在寻找方向。你尊重他的选择，却没能成为让他愿意认真赴约的人。"]
    }
  },

  tongtong: {
    chapter: "晴天也会下雨", startBg: "rain", finalBg: "campus-dusk",
    script: [
      L("narrator", "宣传拍摄连续三天，所有人都默认童童姐该站在镜头中央。负面评论出现时，也默认她会笑着说没关系。", { sprites: [P("tongtong", "center", "sad")] }),
      L("tongtong", "我今天不想拍了。可如果我说不想，大家会不会觉得我很难相处？"),
      T("她最擅长的笑容，此刻像一盏被要求永远亮着的灯。阳光开朗是真实的她，疲惫难过也同样是。"),
      C("self", "拍摄进度很紧，但她不是一项素材。", [
        { text: "暂停拍摄，并替她守住拒绝镜头的边界", effects: { affection: { tongtong: 2 } }, response: [L("self", "今天不拍。进度由我去解释，你不需要先证明自己有多难受。"), L("tongtong", "如果大家失望呢？"), L("self", "失望也不能越过你的同意。"), T("她慢慢放下整理头发的手，脸上没有笑，却第一次真正放松。") ] },
        { text: "把拍摄改成背影和环境镜头", effects: { affection: { tongtong: 1 } }, response: [L("self", "我们不露脸，只拍你愿意拍的部分。任何时候都可以停。"), L("tongtong", "好。今天让我站在镜头后面。") ] },
        { text: "请她坚持拍完最后一组", effects: { affection: { tongtong: -1 } }, response: [L("self", "只剩最后一组，拍完就休息。"), L("tongtong", "好呀，没问题。"), T("她立刻露出熟悉的笑容。我却知道，那并不是她真正的回答。") ] }
      ]),
      L("narrator", "休息日，我们没有安排拍摄。她举着相机记录天空、树影和路边积水，却始终把自己留在画面之外。"),
      L("tongtong", "有时候我担心，别人只记得我好不好看、开不开心。"),
      T("相机能框住一个瞬间，也可能把人困在某一种被期待的样子里。"),
      C("tongtong", "如果照片里的我不好看，也没有笑，你会留下吗？", [
        { text: "会，因为那也是你真实存在的一刻", effects: { affection: { tongtong: 2 } }, response: [L("self", "我不会只收藏你最漂亮的几秒。你不看镜头、皱眉、走神的时候，也都是我想记住的你。"), L("tongtong", "那你来拍。只拍一张，不许指导我笑。"), L("self", "好。你想看哪里就看哪里。"), L("tongtong", "那我看你。", { sprites: [P("tongtong", "center", "shy")] }) ] },
        { text: "你怎么拍都会很好看", effects: { affection: { tongtong: 1 } }, response: [L("self", "你不用担心不好看。"), L("tongtong", "你很会夸人。不过我想听的，好像不只是这个。") ] },
        { text: "不喜欢的照片删掉就好", effects: { affection: { tongtong: -1 } }, response: [L("self", "拍完不满意可以删。"), L("tongtong", "嗯。可我不想把不完美的自己也一起删掉。") ] }
      ]),
      L("narrator", "快门声响起。照片里她没有看镜头，也没有刻意微笑，眼睛却亮得像雨后的天空。", { bg: "campus-dusk", sprites: [P("tongtong", "center", "smile")] }),
      L("tongtong", "这张不修。因为我看向的人，已经让我觉得自己很好。"), E()
    ],
    endings: {
      best: ["不看镜头的照片", "她依然像晴天一样明亮，却也拥有下雨的自由。那张看向你的照片，成为最真实的心动证据。"],
      good: ["镜头之后", "你尊重她每一次说不的权利，也渐渐成为她愿意卸下笑容的人。"],
      friend: ["最佳宣传照", "活动照片广受好评，她仍是大家眼中阳光漂亮的童童姐。只是镜头之外的疲惫没有被你看见。"]
    }
  },

  chenyuhao: {
    chapter: "并肩走一段", startBg: "clubroom", finalBg: "campus-dusk",
    script: [
      L("narrator", "活动结束后的晚上，其他人陆续离开。陈雨豪留在活动室，把剩余物资一件件清点装箱。", { sprites: [P("chenyuhao", "center", "neutral")] }),
      L("chenyuhao", "这里我收就行。你忙了一天，可以先回去。"),
      T("他总是很少解释，只会安静地把缺口补上。可我不想让他的可靠变成理所当然。"),
      C("self", "我看了看桌上还没整理完的纸箱——", [
        { text: "留下来和他一起整理", effects: { affection: { chenyuhao: 2 } }, response: [L("self", "两个人会快一点。我负责登记，你负责装箱。"), L("chenyuhao", "好。那结束以后，我请你吃点东西。", { sprites: [P("chenyuhao", "center", "smile")] }), T("他说得很平常，却自然地把‘一起’延长到了工作之外。") ] },
        { text: "帮他分好区域，再各自整理", effects: { affection: { chenyuhao: 1 } }, response: [L("self", "我们一人一边，收完在门口汇合。"), L("chenyuhao", "可以。你那边重的箱子留给我。") ] },
        { text: "相信他能处理，先行离开", effects: { affection: { chenyuhao: -1 } }, response: [L("self", "那就辛苦你了，我先走。"), L("chenyuhao", "嗯，路上注意安全。"), T("门在身后合上，活动室里又只剩下他一个人。") ] }
      ]),
      L("narrator", "整理结束后，我们沿着校园慢慢往宿舍走。路过便利店时，他买了两瓶水，把其中一瓶递给我。"),
      L("chenyuhao", "我不太会找话题。不过和你一起的时候，安静也不会觉得尴尬。"),
      C("chenyuhao", "周末要不要一起去图书馆？不一定学习，坐一会儿也行。", [
        { text: "答应他，并坦白自己也喜欢和他待在一起", effects: { affection: { chenyuhao: 2 } }, response: [L("self", "好。我也喜欢和你待在一起，不只是因为安静。"), L("chenyuhao", "我明白。其实我也是。", { sprites: [P("chenyuhao", "center", "shy")] }) ] },
        { text: "先约好时间，慢慢了解彼此", effects: { affection: { chenyuhao: 1 } }, response: [L("self", "好，周六下午怎么样？"), L("chenyuhao", "可以。我提前去占位置。") ] },
        { text: "说最近很忙，以后再看", effects: { affection: { chenyuhao: -1 } }, response: [L("self", "最近可能没时间，以后再说吧。"), L("chenyuhao", "好，没关系。") ] }
      ]),
      L("narrator", "走到宿舍楼下，他停了一会儿，像是在确认这句话确实应该说出口。", { sprites: [P("chenyuhao", "center", "smile")] }),
      L("chenyuhao", "我喜欢你。你愿意和我在一起吗？"),
      L("self", "我愿意。"), E()
    ],
    endings: {
      best: ["安静的同行", "没有复杂的仪式，也没有刻意准备的台词。你们只是从并肩做事，走到了愿意一起生活的日常里。"],
      good: ["周六的座位", "他总会提前替你留好位置。相处仍然安静，但你们都知道彼此正在慢慢靠近。"],
      friend: ["可靠的搭档", "你们依然会默契地补上活动里的空缺，只是那次图书馆邀约没有再被提起。"]
    }
  },

  zhanghuoshan: {
    chapter: "交接之后", startBg: "empty-room", finalBg: "campus-dusk",
    script: [
      L("narrator", "学期末，张火山在空活动室里整理交接材料。钥匙、旧策划书和历届合照被整齐地分成几摞。", { sprites: [P("zhanghuoshan", "center", "neutral")] }),
      L("zhanghuoshan", "最后一版交接清单还差人复核。你如果有空，能帮我看一遍吗？"),
      C("self", "我接过那份写满批注的清单——", [
        { text: "认真陪他逐项检查，也问问他自己的打算", effects: { affection: { zhanghuoshan: 2 } }, response: [L("self", "部门的以后写得很清楚。那你自己的以后呢？"), L("zhanghuoshan", "准备实习，也准备毕业。原本觉得离开就该干脆一点，现在倒有些舍不得。"), L("self", "舍不得也可以常回来。"), L("zhanghuoshan", "如果这里还有想见的人，我会的。", { sprites: [P("zhanghuoshan", "center", "shy")] }) ] },
        { text: "先核对最重要的物资和账号", effects: { affection: { zhanghuoshan: 1 } }, response: [L("self", "先把容易遗漏的账号和物资确认好吧。"), L("zhanghuoshan", "好。你做事很稳，我可以放心交给你。") ] },
        { text: "只签字确认，没有仔细查看", effects: { affection: { zhanghuoshan: -1 } }, response: [L("self", "看起来没问题，我签字了。"), L("zhanghuoshan", "还是逐项看一遍吧。交接不是走形式。") ] }
      ]),
      L("narrator", "忙完时天已经暗了。他锁好活动室，没有立刻离开，而是和我沿着熟悉的道路慢慢往下走。"),
      L("zhanghuoshan", "交接结束以后，我就不再是每天都能见到的主席了。你还愿意和我保持联系吗？"),
      C("self", "他的语气很平静。我回答——", [
        { text: "愿意，因为我喜欢的本来就是你", effects: { affection: { zhanghuoshan: 2 } }, response: [L("self", "愿意。我在意的不是主席这个身份，我喜欢的是你。"), L("zhanghuoshan", "我也喜欢你。那以后就以张火山的身份联系。", { sprites: [P("zhanghuoshan", "center", "smile")] }) ] },
        { text: "当然，毕业后也可以经常聊天", effects: { affection: { zhanghuoshan: 1 } }, response: [L("self", "当然。毕业以后也可以聊天，有空就回来看看。"), L("zhanghuoshan", "好。我会记得。") ] },
        { text: "部门有事时再联系", effects: { affection: { zhanghuoshan: -1 } }, response: [L("self", "部门有需要的时候，我会联系你。"), L("zhanghuoshan", "明白。那就先把工作交接好。") ] }
      ]),
      L("narrator", "走到岔路口，他停下脚步，没有准备特别的场面，只是认真看着我。", { bg: "campus-dusk", sprites: [P("zhanghuoshan", "center", "smile")] }),
      L("zhanghuoshan", "我喜欢你。如果你愿意，我们可以试着在一起。"),
      L("self", "好。"), E()
    ],
    endings: {
      best: ["以自己的名字", "交接结束后，你们不再只因部门事务联系。没有盛大的约定，只是认真地把彼此写进了以后的安排。"],
      good: ["毕业后联系", "他离校以后仍会分享近况，也会偶尔回到活动室。你们的关系在一次次普通聊天里慢慢靠近。"],
      friend: ["完成交接", "钥匙顺利交到后来的人手中。你们保留了工作上的联系，也各自走向新的阶段。"]
    }
  }
};
