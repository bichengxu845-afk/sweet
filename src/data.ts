import { DramaProject, Milestone } from "./types";

export const dramaProjects: DramaProject[] = [
  {
    id: "qingqing",
    title: "卿卿日常",
    role: "李薇",
    size: 72,
    color: "#FFF5E6", // 杏桔白
    borderColor: "#D4AF7F", // 香槟金
    glowColor: "rgba(212, 175, 127, 0.4)",
    desc: "饰演温婉可爱、热衷美食的李薇。凭借人畜无害的甜美长相与浑然天成的灵动演技，深受全国观众喜爱。戏剧在播期间创下平台多项纪录，实现全网国民度爆发，奠定爆款戏剧代表地位。",
    rating: "播放热度火速破万",
    year: "2022",
    tags: ["治愈美食", "平台破万大爆款", "灵动小吃货"],
    satellites: [
      { name: "九川美食", speed: 0.022, radius: 100, color: "#FFA07A" },
      { name: "先婚后爱", speed: -0.016, radius: 120, color: "#D4AF7F" },
      { name: "成长自主", speed: 0.014, radius: 140, color: "#FFA07A" }
    ],
    stats: { sweetness: 99, breakthrough: 90, popularity: 97 }
  },
  {
    id: "dafeng",
    title: "大奉打更人",
    role: "临安公主",
    size: 68,
    color: "#FFF0F2", // 樱粉红
    borderColor: "#FF8E9E", // 珊瑚娇红
    glowColor: "rgba(255, 142, 158, 0.4)",
    desc: "出演顶级网文改编热剧中的二公主「临安」。角色娇蛮娇憨又不失善良赤诚，被粉丝亲切称为「小牝猫」。角色定妆造型华贵明艳，在各大社交媒体引发极高热度与催播狂潮。",
    rating: "平台预约突破400万人",
    year: "2024 / 待播",
    tags: ["大IP顶流作", "傲娇猫系公主", "华丽古装视觉"],
    satellites: [
      { name: "许七安", speed: 0.018, radius: 95, color: "#A8DADC" },
      { name: "小牝猫", speed: -0.024, radius: 115, color: "#FF8E9E" },
      { name: "皇家贵胄", speed: 0.012, radius: 135, color: "#E0A96D" }
    ],
    stats: { sweetness: 94, breakthrough: 92, popularity: 99 }
  },
  {
    id: "ziyegui",
    title: "子夜归",
    role: "武祯",
    size: 62,
    color: "#EEF3FB", // 玄青月夜蓝
    borderColor: "#5F85DB", // 唐风琉璃蓝
    glowColor: "rgba(95, 133, 219, 0.4)",
    desc: "极具颠覆性的唐风异闻玄妙之作。白天是尊贵优雅的齐国公府小娘子，夜晚化身为纵横百鬼、身负绝技的长安玄查总领。黑白双面角色，彰显极具英气的大女主飒爽风姿与情感张力。",
    rating: "极高神秘幻想张力",
    year: "2024 / 待播",
    tags: ["唐风志怪", "御姐统领", "双面酷甜反差"],
    satellites: [
      { name: "大统领", speed: -0.015, radius: 85, color: "#5F85DB" },
      { name: "百鬼夜行", speed: 0.025, radius: 105, color: "#90B4EC" },
      { name: "非遗夜行衣", speed: -0.01, radius: 125, color: "#FF9F1C" }
    ],
    stats: { sweetness: 82, breakthrough: 98, popularity: 94 }
  },
  {
    id: "lovely",
    title: "如此可爱的我们",
    role: "黄橙子",
    size: 58,
    color: "#EAF9EE", // 橡木碧叶绿
    borderColor: "#4F9D69", // 校园盛夏绿
    glowColor: "rgba(79, 157, 105, 0.3)",
    desc: "高人气白月光级网络神剧。饰演大大咧咧、善良可爱的心碎作家少女黄橙子。该剧以真挚感人的竹马温情与清新的叙事，成为无数剧迷逢冬必刷的青春神作，黄橙子更被封为年度最治愈角色。",
    rating: "口碑斩获傲人 8.1 评分",
    year: "2020",
    tags: ["青春经典", "白月光黄橙子", "治愈小太阳"],
    satellites: [
      { name: "谈宋", speed: 0.025, radius: 80, color: "#4F9D69" },
      { name: "江德二中", speed: -0.018, radius: 100, color: "#98D7C2" }
    ],
    stats: { sweetness: 99, breakthrough: 86, popularity: 93 }
  },
  {
    id: "tiangeng",
    title: "田耕纪",
    role: "连蔓儿",
    size: 54,
    color: "#FFFCF0", // 金穗麦田
    borderColor: "#C5935E", // 醇香木褐
    glowColor: "rgba(197, 147, 94, 0.3)",
    desc: "古代农耕系统趣味戏剧。化解沉重逆境，扮演聪明干练、机敏灵动，智斗多方奇葩亲戚的种田流女主「连蔓儿」。戏剧画风精致如画，逗趣幽默，开辟了独特的网络互动游戏风爽剧流派。",
    rating: "首部古装种田流爆款",
    year: "2023",
    tags: ["古代系统流", "精明致富", "爆笑爽快斗奇葩"],
    satellites: [
      { name: "金穗丰收", speed: -0.02, radius: 75, color: "#C5935E" },
      { name: "智勇挣钱", speed: 0.015, radius: 95, color: "#F0C27B" }
    ],
    stats: { sweetness: 87, breakthrough: 93, popularity: 91 }
  },
  {
    id: "lady推理",
    title: "女子推理社",
    role: "推理主力",
    size: 50,
    color: "#F6F0FF", // 紫罗兰轻薰
    borderColor: "#9D72E1", // 酷智罗兰紫
    glowColor: "rgba(157, 114, 225, 0.3)",
    desc: "高口碑全女性实景推理解密真人秀。田曦薇在节目中全方位展现了高智商高反射弧、超强环境洞察力，多次解开硬核密码。其面对黑暗恐惧时的坚定勇敢和姐妹互助的温暖，极富人情味魅力。",
    rating: "硬核脑力脑力狂飙",
    year: "2023",
    tags: ["高智商担当", "心跳解谜", "勇气值拉满"],
    satellites: [
      { name: "硬核推理", speed: 0.03, radius: 70, color: "#9D72E1" },
      { name: "高敏锐度", speed: -0.022, radius: 90, color: "#D1B3FF" }
    ],
    stats: { sweetness: 80, breakthrough: 95, popularity: 90 }
  }
];

export const milestones: Milestone[] = [
  {
    year: "2018",
    event: "正式步入荧屏",
    detail: "主演青春爱情剧《在悠长的时光里等你》宣告出道，凭借一双扑闪的水灵大眼引起大众的初步瞩目。"
  },
  {
    year: "2020",
    event: "收获青春白月光",
    detail: "《如此可爱的我们》黄橙子纯真出圈。极具代入感的邻家元气让角色爆红，该片以豆瓣超高口碑成为经典之作。"
  },
  {
    year: "2022",
    event: "平台破万，国民晋升",
    detail: "轻喜剧巨制《卿卿日常》实现单日全网数据登顶。李薇一角浑然天成，深入人心，成功跻身95后大势演技流量之列。"
  },
  {
    year: "2023",
    event: "反差拓宽，综艺黑马",
    detail: "《田耕纪》连蔓儿以灵巧智谋开拓种田流，芒果TV头牌口碑《女子推理社》中靠极硬核的思考和高亮勇气值实现大爆粉。"
  },
  {
    year: "2024+",
    event: "双重古装，重磅待飞",
    detail: "相继主演《大奉打更人》傲娇骄憨二公主及《子夜归》白天国公府千金、深夜百鬼斩领武祯，双星承接，未来无可限量！"
  }
];
