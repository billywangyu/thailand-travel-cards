export interface TravelCard {
  id: string;
  category: 'entry' | 'entertainment' | 'accommodation' | 'attractions' | 'return';
  title: string;
  subtitle: string;
  icon: string;
  image: string;
  frontContent: string;
  backContent: string;
  keyPoints: string[];
  completed: boolean;
}

export const TRAVEL_CARDS: TravelCard[] = [
  {
    id: 'entry-1',
    category: 'entry',
    title: '登机入境',
    subtitle: '准备文件与TDAC申报',
    icon: '✈️',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/entry-immigration-4j3UKxkATK3ZaRRwSN3hL6.webp',
    frontContent: '泰国入境需要准备护照、TDAC电子入境卡、回程机票和住宿证明。',
    backContent: `必需文件：
• 护照（有效期6个月以上）
• TDAC电子入境卡（2025年5月起强制使用）
• 回程机票证明
• 泰国住宿证明
• 财力证明（每人2万泰銖）

TDAC申请步骤：
1. 访问 https://tdac.immigration.go.th/arrival-card/
2. 选择"Arrival Card"
3. 填写个人资料和行程信息
4. 完成健康申报
5. 保存QR Code
6. 入境时出示QR Code与护照

免签政策：香港、澳门护照享30天免签证待遇`,
    keyPoints: ['护照有效期6个月+', 'TDAC电子入境卡', '回程机票', '住宿证明'],
    completed: false,
  },
  {
    id: 'entry-2',
    category: 'entry',
    title: '海关通关',
    subtitle: '入境流程与限制物品',
    icon: '🛂',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/entry-immigration-4j3UKxkATK3ZaRRwSN3hL6.webp',
    frontContent: '了解泰国海关规定和入境限制物品。',
    backContent: `入境限制物品：
• 酒类：不超过1,000cc
• 烟类：香烟不超过1条(200支)；雪茄/烟草不超过250克
• 个人物品：价值不超过2万泰銖
• 现金：建议携带2万泰銖；出境不超过5万泰銖
• 外币：超过2万美元需申报

海关通关流程：
1. 走红色通道（有申报物品）或绿色通道（无申报物品）
2. 出示TDAC QR Code与护照
3. 如有限制物品，需向海关申报
4. 缴纳相关税费

禁止物品：毒品、武器、受保护动物等`,
    keyPoints: ['红色/绿色通道', '限制物品申报', '现金限额', '禁止物品'],
    completed: false,
  },
  {
    id: 'entertainment-1',
    category: 'entertainment',
    title: '赌场与娱乐',
    subtitle: '泰国娱乐综合体与合法化进展',
    icon: '🎰',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/entertainment-casino-4Eexvu3DfzpMzzLsbSK9Qh.webp',
    frontContent: '泰国赌场合法化进程与娱乐综合体信息。',
    backContent: `赌场合法化现状：
• 政策进展：泰国内阁于2025年1月通过赌场合法化草案
• 实施时间：预计2026年第一季度开始实施
• 形式：通过"娱乐综合体"设置赌场
• 包含内容：赌博、会展、文旅、电竞、零售餐饮

经济影响：
• 预计外国游客增加5-10%
• 旅游收入增加1,200-2,200亿泰銖
• 创造9,000-15,000个就业机会

入场资格（草案建议）：
• 泰国国民需拥有5,000万泰銖定期存款（6个月以上）
• 外国游客的具体要求待定
• 线上赌博仍为非法

安全提示：避免参与非法赌博和地下赌场`,
    keyPoints: ['2026年实施', '娱乐综合体', '合法赌场', '安全提示'],
    completed: false,
  },
  {
    id: 'entertainment-2',
    category: 'entertainment',
    title: '夜生活与文化',
    subtitle: '夜市、SPA、传统表演',
    icon: '🌙',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/entertainment-casino-4Eexvu3DfzpMzzLsbSK9Qh.webp',
    frontContent: '探索泰国丰富的夜生活和文化体验。',
    backContent: `夜市推荐：
• 恰图恰周末市集（Chatuchak Weekend Market）：东南亚最大市集
• Asiatique河滨码头夜市：购物和美食天堂
• 火车夜市（Train Market）：独特的铁轨旁市集
• JJ Market：复古市集
• Jodd Fairs：创意夜市

SPA与按摩：
• 泰国传统按摩，价格低廉
• 高级SPA、性价比高的按摩都有
• 可提前预约

传统表演与文化：
• 寺庙参观和宗教活动
• 传统泰国舞蹈表演
• 文化体验工作坊

美食体验：
• 冬阴功汤（Tom Yum）
• 蟹肉炒饭（Crab Fried Rice）
• 咖喱蟹（Curry Crab）
• 街头小吃`,
    keyPoints: ['恰图恰市集', '传统SPA', '文化表演', '泰国美食'],
    completed: false,
  },
  {
    id: 'accommodation-1',
    category: 'accommodation',
    title: '住宿选择',
    subtitle: '曼谷、清迈、布吉岛等主要城市',
    icon: '🏨',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/accommodation-hotel-8FGP6KHQVsjBtwDGeKKgrZ.webp',
    frontContent: '选择适合您的泰国住宿地点和类型。',
    backContent: `主要城市：
• 曼谷（Bangkok）：首都，交通便利，景点众多
• 清迈（Chiang Mai）：文化古都，寺庙众多
• 布吉岛（Phuket）：海滩度假胜地
• 华欣（Hua Hin）：皇家度假地
• 芭堤雅（Pattaya）：海滨城市，夜生活丰富

住宿类型：
• 五星酒店：高端服务，无边际泳池，SPA等设施
• 中档酒店：性价比高，服务良好
• 民宿/客栈：经济实惠，体验当地文化
• 度假村：全包式服务，适合家庭

预订建议：
• 提前预订可获得更好价格
• 使用Klook、Booking等平台对比价格
• 确保酒店地址准确（用于TDAC申报）
• 靠近BTS轻轨站的酒店便利性高`,
    keyPoints: ['曼谷/清迈/布吉', '五星到经济型', '提前预订', '确认地址'],
    completed: false,
  },
  {
    id: 'accommodation-2',
    category: 'accommodation',
    title: '住宿体验',
    subtitle: '豪华度假与文化民宿',
    icon: '🛏️',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/accommodation-hotel-8FGP6KHQVsjBtwDGeKKgrZ.webp',
    frontContent: '享受泰国特色的住宿体验。',
    backContent: `豪华度假村特色：
• 无边际泳池俯瞰海景
• 泰式建筑与现代设施结合
• 世界级SPA和餐饮服务
• 私人海滩和水上活动
• 管家服务和个性化体验

文化民宿体验：
• 传统泰式木屋建筑
• 当地家庭经营，体验真实泰国生活
• 便宜且友好的氛围
• 学习泰国烹饪和文化

新酒店推介（2025）：
• 曼谷新酒店：无边际泳池、人气打卡、近BTS站
• 设计酒店：融合现代与传统元素
• 精品酒店：独特的设计和服务

住宿小贴士：
• 提前预订旺季房间
• 查看评价和照片
• 确认取消政策
• 预留充足的交通时间`,
    keyPoints: ['豪华度假', '文化民宿', '新酒店', '预订技巧'],
    completed: false,
  },
  {
    id: 'attractions-1',
    category: 'attractions',
    title: '曼谷景点',
    subtitle: '大皇宫、四面佛、卧佛寺',
    icon: '🏛️',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/attractions-landmarks-7TPMn9TB7twB7Bb7ZPvqtT.webp',
    frontContent: '探索曼谷最著名的历史文化景点。',
    backContent: `必去景点：
• 大皇宫（Grand Palace）：泰国最著名的建筑，金色尖顶
• 四面佛（Erawan Shrine）：著名宗教景点，信徒众多
• 卧佛寺（Wat Pho）：供奉卧佛的古刹，金色卧佛壮观
• 玉佛寺（Wat Phra Kaew）：供奉翡翠佛像的寺庙

市集与购物：
• 恰图恰周末市集：东南亚最大市集，周末营业
• Asiatique河滨码头夜市：购物和美食天堂
• 火车夜市：独特的铁轨旁市集
• JJ Market：复古市集
• Jodd Fairs：创意夜市

文化体验：
• 寺庙参观（需穿着得体）
• 传统泰国舞蹈表演
• 泰式烹饪课程
• 传统工艺品购买

交通提示：
• 使用BTS轻轨最便捷
• 打车应使用Grab应用
• 出租车需上车前确认价格`,
    keyPoints: ['大皇宫', '四面佛', '卧佛寺', '市集购物'],
    completed: false,
  },
  {
    id: 'attractions-2',
    category: 'attractions',
    title: '近郊与海岛',
    subtitle: '大城府、布吉岛、皮皮岛',
    icon: '🏖️',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/attractions-landmarks-7TPMn9TB7twB7Bb7ZPvqtT.webp',
    frontContent: '体验泰国多样的自然和文化景观。',
    backContent: `曼谷近郊：
• 大城府（Ayutthaya）：古都，历史遗迹众多，距曼谷1小时
• 北碧府（Kanchanaburi）：自然风景，桂河大桥，瀑布
• 佛统府（Nakhon Pathom）：宗教文化中心，大塔寺

海岛目的地：
• 布吉岛（Phuket）：海滩度假胜地，水上活动丰富
• 皮皮岛（Phi Phi Islands）：一日游热门地点，浮潜
• 甲米（Krabi）：石灰岩悬崖，美丽海滩

其他景点：
• 清迈：古城寺庙、夜间动物园、丛林探险
• 真理寺（Sanctuary of Truth）：木制建筑奇观
• 华欣：皇家度假地，海滩宁静

活动体验：
• 潜水和浮潜
• 长尾船游览
• 丛林探险
• 象营体验（选择负责任的象营）

最佳旅游季节：
• 干季：11月-4月，天气凉爽，最适合旅游
• 雨季：5月-10月，降雨频繁`,
    keyPoints: ['大城府', '布吉岛', '皮皮岛', '水上活动'],
    completed: false,
  },
  {
    id: 'attractions-3',
    category: 'attractions',
    title: '美食与购物',
    subtitle: '泰国特色美食与手信',
    icon: '🍜',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/attractions-landmarks-7TPMn9TB7twB7Bb7ZPvqtT.webp',
    frontContent: '品尝泰国美食，购买特色手信。',
    backContent: `必尝美食：
• 冬阴功汤（Tom Yum）：酸辣汤，泰国国民汤
• 绿咖喱（Green Curry）：椰浆咖喱，香辣可口
• 蟹肉炒饭（Crab Fried Rice）：鲜香美味
• 咖喱蟹（Curry Crab）：肉质鲜嫩
• 芒果糯米饭（Mango Sticky Rice）：甜品必点
• 泰式烤鸡（Gai Yang）：街头小吃
• 炒粿条（Pad Thai）：经典面食

必买手信：
• 零食：芒果干、椰子糖、泰国咖啡
• 药妆：虎标膏、青草膏、护肤品
• 工艺品：丝绸制品、陶器、木雕
• 特产：泰国茶、香料、手工艺品
• 服装：泰国丝绸衣服、传统服饰

购物地点：
• 夜市：最便宜，讨价还价
• 商场：固定价格，质量保证
• 免税店：机场购物优惠

美食建议：
• 街头小吃卫生，价格便宜
• 尝试当地餐厅，体验真正的泰国味道
• 告诉店员辣度偏好（不辣/微辣/中辣/很辣）`,
    keyPoints: ['冬阴功汤', '芒果糯米饭', '泰国手信', '夜市购物'],
    completed: false,
  },
  {
    id: 'return-1',
    category: 'return',
    title: '出境准备',
    subtitle: '回程前的准备事项',
    icon: '🛫',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/entry-immigration-4j3UKxkATK3ZaRRwSN3hL6.webp',
    frontContent: '确保顺利完成泰国之行的最后环节。',
    backContent: `出境前准备：
• 护照检查：确保护照仍有效
• 行李打包：检查是否超重或违禁品
• 购物手信：最后采购泰国特产
• 财务清算：兑换剩余泰銖

出境限制：
• 泰銖出境：不超过5万泰銖
• 往邻国：不超过50万泰銖（缅甸、寮国、柬埔寨、马来西亚、越南）
• 外币：超过2万美元需申报

泰国手信推荐：
• 零食：芒果干、椰子糖、泰国咖啡
• 药妆：虎标膏、青草膏、护肤品
• 工艺品：丝绸制品、陶器、木雕
• 特产：泰国茶、香料、手工艺品

机场流程：
1. 到达机场提前2-3小时
2. 办理值机和行李托运
3. 通过安检
4. 前往登机口
5. 登机

延签选项：
• 如需延长停留，可在泰国移民局申请延签
• 免签延签7天：费用1,900泰銖
• 旅游签可延长30天`,
    keyPoints: ['出境限制', '手信购买', '机场流程', '延签选项'],
    completed: false,
  },
  {
    id: 'return-2',
    category: 'return',
    title: '旅程总结',
    subtitle: '回顾与建议',
    icon: '📸',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663505674044/T5jfh22m8WTLXw3vy8hdVq/entry-immigration-4j3UKxkATK3ZaRRwSN3hL6.webp',
    frontContent: '完成泰国旅行，留下美好回忆。',
    backContent: `旅程回顾：
• 记录美好时刻：拍照、日记、视频
• 分享体验：社交媒体、旅游博客
• 收集纪念品：门票、明信片、照片

旅行建议：
• 尊重当地文化：穿着得体，参观寺庙时注意礼仪
• 安全第一：避免危险区域，保管好贵重物品
• 环保旅游：不伤害动物，保护环境
• 学习基本泰语：感谢、你好、多少钱等

下次旅行计划：
• 记录未完成的景点
• 推荐给朋友和家人
• 计划下一次泰国之行
• 探索其他东南亚国家

泰国旅行小贴士：
• 泰国人民热情好客，微笑是通用语言
• 尊重泰国皇室，不要贬低皇家成员
• 学会讨价还价，这是文化的一部分
• 享受慢节奏的生活方式，放松身心

感谢您的泰国之旅！祝您旅途愉快！`,
    keyPoints: ['文化尊重', '安全提示', '环保旅游', '美好回忆'],
    completed: false,
  },
];

export const CATEGORIES = [
  { id: 'entry', name: '登机入境', color: '#1B3A6B', icon: '✈️' },
  { id: 'entertainment', name: '娱乐赌场', color: '#FF6B6B', icon: '🎰' },
  { id: 'accommodation', name: '住宿', color: '#D4AF37', icon: '🏨' },
  { id: 'attractions', name: '景点', color: '#FF8C42', icon: '🏛️' },
  { id: 'return', name: '回程', color: '#2C3E50', icon: '🛫' },
];
