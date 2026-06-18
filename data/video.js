// 每个分类的视频标题和UP主模板
const videoTemplates = {
	'世界杯': [
		{ title: '⚽ 世界杯经典进球TOP50｜每一球都是艺术', author: '足球迷' },
		{ title: ' 梅西世界杯封神之路 从青涩到球王', author: '足球解说' },
		{ title: 'C罗世界杯全进球合集 传奇永不落幕', author: '体育频道' },
		{ title: '世界杯最经典的10场比赛 看完泪目', author: '足球记忆' },
		{ title: '姆巴佩世界杯高光时刻 未来球王', author: '足球集锦' },
		{ title: '世界杯决赛点球大战 心跳加速的瞬间', author: '体育频道' },
		{ title: '世界杯最佳扑救TOP20 门将封神时刻', author: '门将世界' },
		{ title: '世界杯小组赛出线形势分析', author: '足球分析师' },
		{ title: '世界杯历史上的冷门 弱队逆袭经典', author: '足球故事' },
		{ title: '世界杯最佳阵容 谁是你心中的MVP', author: '足球评论' }
	],
	'热门': [
		{ title: '🔥 2024年最火短视频合集 全网刷屏', author: '热点追踪' },
		{ title: '全网都在看的10个视频 你看了几个', author: '热门榜单' },
		{ title: '年度爆款视频盘点 每一个都是现象级', author: '视频观察' },
		{ title: '热搜第一！这件事全网沸腾了', author: '热点快报' },
		{ title: '全网挑战 这个梗到底是怎么火起来的', author: '网络热梗' },
		{ title: 'B站年度排行榜TOP100 实至名归', author: '排行榜' },
		{ title: '全网都在模仿 这个动作太魔性了', author: '模仿达人' },
		{ title: '热搜合集 今天发生了什么大事', author: '每日热点' },
		{ title: '全网刷屏的10个名场面 笑不活了', author: '名场面' },
		{ title: '年度最火UP主 粉丝破千万', author: 'UP主观察' }
	],
	'追番': [
		{ title: '🎬 7月新番导视｜这10部动画绝对不能错过', author: '番剧情报局' },
		{ title: '2024年年度番剧排行 第一名实至名归', author: '番剧评测' },
		{ title: '霸权番剧预测｜下季度最值得期待的作品', author: '动漫先知' },
		{ title: 'B站评分9.9的神作番剧 你追过几部', author: '神番推荐' },
		{ title: '续作狂欢！这些经典番剧终于出续集了', author: '番剧速递' },
		{ title: '一月新番完结吐槽 哪部最让人失望', author: '动漫杂谈' },
		{ title: '治愈系番剧大盘点 适合假期补番', author: '补番助手' },
		{ title: '恋爱番剧推荐｜甜到牙疼的纯爱佳作', author: '恋爱番社' },
		{ title: '悬疑推理番剧TOP10 烧脑到最后一秒', author: '推理番迷' },
		{ title: '搞笑番剧合集 笑到肚子疼的10部作品', author: '搞笑番达人' }
	],
	'动画': [
		{ title: '✨ 「宫崎骏」动画电影混剪｜每一帧都是壁纸', author: '动漫剪辑室' },
		{ title: '年度催泪神作！看完哭了一整夜', author: '二次元放映室' },
		{ title: '这10部冷门神作你绝对没看过', author: '动漫推荐官' },
		{ title: '火影忍者×海贼王 史诗级联动混剪', author: '燃剪动漫君' },
		{ title: '看完这部番我才明白什么是真正的友情', author: '动漫解说家' },
		{ title: '你的名字｜每一帧都是壁纸级的画面', author: '动漫映画' },
		{ title: '鬼灭之刃 无限城篇 深度解析', author: '鬼灭情报站' },
		{ title: '治愈系动漫推荐｜适合深夜看的10部作品', author: '动漫治愈所' },
		{ title: '进击的巨人 最终季细节彩蛋全解析', author: '巨人研究所' },
		{ title: 'JOJO的奇妙冒险 历代主角战力排行', author: 'JOJO发烧友' },
		{ title: '国漫崛起！这5部国产动画你一定要看', author: '国漫之光' },
		{ title: '异世界番剧TOP10 每一部都是经典', author: '异世界旅人' }
	],
	'动漫': [
		{ title: '✨ 「宫崎骏」动画电影混剪｜每一帧都是壁纸', author: '动漫剪辑室' },
		{ title: '年度催泪神作！看完哭了一整夜', author: '二次元放映室' },
		{ title: '这10部冷门神作你绝对没看过', author: '动漫推荐官' },
		{ title: '火影忍者×海贼王 史诗级联动混剪', author: '燃剪动漫君' },
		{ title: '看完这部番我才明白什么是真正的友情', author: '动漫解说家' },
		{ title: '你的名字｜每一帧都是壁纸级的画面', author: '动漫映画' },
		{ title: '鬼灭之刃 无限城篇 深度解析', author: '鬼灭情报站' },
		{ title: '治愈系动漫推荐｜适合深夜看的10部作品', author: '动漫治愈所' },
		{ title: '进击的巨人 最终季细节彩蛋全解析', author: '巨人研究所' },
		{ title: 'JOJO的奇妙冒险 历代主角战力排行', author: 'JOJO发烧友' },
		{ title: '国漫崛起！这5部国产动画你一定要看', author: '国漫之光' },
		{ title: '异世界番剧TOP10 每一部都是经典', author: '异世界旅人' },
		{ title: '动漫中最催泪的20个瞬间 准备好纸巾', author: '泪目剪辑' }
	],
	'番剧': [
		{ title: '🔥 7月新番导视｜这10部动画绝对不能错过', author: '番剧情报局' },
		{ title: '2024年年度番剧排行 第一名实至名归', author: '番剧评测' },
		{ title: '霸权番剧预测｜下季度最值得期待的作品', author: '动漫先知' },
		{ title: 'B站评分9.9的神作番剧 你追过几部', author: '神番推荐' },
		{ title: '续作狂欢！这些经典番剧终于出续集了', author: '番剧速递' },
		{ title: '一月新番完结吐槽 哪部最让人失望', author: '动漫杂谈' },
		{ title: '治愈系番剧大盘点 适合假期补番', author: '补番助手' },
		{ title: '恋爱番剧推荐｜甜到牙疼的纯爱佳作', author: '恋爱番社' },
		{ title: '悬疑推理番剧TOP10 烧脑到最后一秒', author: '推理番迷' },
		{ title: '搞笑番剧合集 笑到肚子疼的10部作品', author: '搞笑番达人' }
	],
	'音乐': [
		{ title: '🎵 周杰伦《七里香》经典现场｜全场大合唱', author: '音乐收藏家' },
		{ title: '2024年度热门歌曲串烧 每一首都是回忆', author: '音乐排行榜' },
		{ title: '钢琴独奏《致爱丽丝》治愈心灵的旋律', author: '钢琴诗人' },
		{ title: '摇滚经典合集｜Beyond 光辉岁月', author: '摇滚殿堂' },
		{ title: '古风歌曲TOP10 唯美到窒息', author: '古风音乐' },
		{ title: 'EDM电音串烧 开车必备歌单', author: '电音实验室' },
		{ title: '周深绝美现场 天籁之音', author: '音乐现场' },
		{ title: '华语RAP崛起 这些说唱你一定要听', author: '说唱基地' },
		{ title: '纯音乐推荐｜适合学习工作的背景音乐', author: '轻音乐坊' },
		{ title: 'K-POP 2024 年度最佳舞台合集', author: '韩流前线' },
		{ title: '经典老歌翻唱 听完泪目', author: '翻唱达人' },
		{ title: 'B站音乐区年度神级合作', author: '音乐UP主联盟' }
	],
	'舞蹈': [
		{ title: '【舞蹈】极乐净土 完整版翻跳', author: '舞蹈达人小樱' },
		{ title: 'K-POP随机舞蹈挑战 全程高能', author: '舞动青春' },
		{ title: '中国古典舞《洛神水赋》绝美演绎', author: '古典舞者' },
		{ title: '街舞battle现场 炸翻全场', author: '街舞少年' },
		{ title: 'Jazz编舞 性感与力量的完美结合', author: '爵士舞者' },
		{ title: '宅舞合集 可爱度满分', author: '宅舞姬' },
		{ title: '拉丁舞教学 三步学会基本步', author: '拉丁舞教室' },
		{ title: '芭蕾舞剧《天鹅湖》精选片段', author: '芭蕾艺术' },
		{ title: '现代舞即兴 用身体讲故事', author: '现代舞者' },
		{ title: '韩国女团舞蹈翻跳 Twins版本', author: '翻跳小分队' }
	],
	'游戏': [
		{ title: '🎮 原神4.5版本全角色强度排行', author: '游戏攻略君' },
		{ title: '黑神话：悟空 全BOSS无伤打法', author: '游戏大神' },
		{ title: '王者荣耀S35赛季上分英雄推荐', author: '王者攻略' },
		{ title: '我的世界 红石科技 自动农场建造', author: 'MC建筑师' },
		{ title: '塞尔达传说 旷野之息 隐藏彩蛋合集', author: '任天堂粉丝' },
		{ title: 'LOL全球总决赛精彩操作TOP10', author: '联盟解说' },
		{ title: 'Steam夏促推荐 这10款游戏必入', author: '游戏推荐官' },
		{ title: '老头环DLC全收集攻略 不迷路', author: '魂系玩家' },
		{ title: '永劫无间 全武器连招教学', author: '武侠游戏' },
		{ title: '崩坏：星穹铁道 新版本角色测评', author: '星穹攻略' },
		{ title: 'GTA6 最新实机演示 画质炸裂', author: '游戏资讯' },
		{ title: '绝区零 新手入门全攻略', author: '绝区零玩家' }
	],
	'知识': [
		{ title: '2024年最全前端开发教程 从零到精通', author: '技术小站' },
		{ title: 'ChatGPT入门到精通 效率提升10倍', author: 'AI探索者' },
		{ title: '高考数学满分攻略 学霸笔记分享', author: '教育达人' },
		{ title: 'Python数据分析 10个实用技巧', author: '编程导师' },
		{ title: '人类简史 10分钟读完一本好书', author: '读书人' },
		{ title: '宇宙探索 黑洞里面到底是什么', author: '天文爱好者' },
		{ title: '英语口语 100句日常对话', author: '英语教室' },
		{ title: '经济学入门 搞懂通货膨胀', author: '财经知识' },
		{ title: 'Photoshop从入门到精通 基础篇', author: '设计教学' },
		{ title: '心理学效应 10个改变你认知的知识', author: '心理学科普' },
		{ title: '中医养生 简单实用的日常保健', author: '中医课堂' },
		{ title: '世界历史 一战二战全解析', author: '历史教师' },
		{ title: '物理学科普 量子力学其实很简单', author: '物理老师' },
		{ title: '考研经验分享 985学长亲授', author: '考研上岸' }
	],
	'科技': [
		{ title: '🤖 这个AI工具太强了！工作效率提升10倍', author: '科技探索者' },
		{ title: 'iPhone 16深度评测 值得买吗', author: '数码评测室' },
		{ title: '2024最佳笔记本电脑排行榜', author: '科技达人' },
		{ title: '特斯拉FSD自动驾驶实测', author: '智能出行' },
		{ title: 'RTX5090显卡首发评测 性能炸裂', author: '硬件玩家' },
		{ title: '小米SU7 深度体验报告', author: '数码UP主' },
		{ title: '华为Mate70系列 遥遥领先', author: '花粉俱乐部' },
		{ title: '智能家居方案 全屋智能不花冤枉钱', author: '智能家居' },
		{ title: 'Vision Pro 深度体验 未来已来', author: 'VR玩家' },
		{ title: 'AI绘画教程 零基础也能画出神作', author: 'AI创作' }
	],
	'运动': [
		{ title: '10分钟高强度燃脂跟练 居家健身', author: '健身教练阿杰' },
		{ title: '马拉松训练计划 从5KM到全马', author: '跑步达人' },
		{ title: '篮球过人技巧 一招鲜吃遍天', author: '篮球教室' },
		{ title: '游泳教学 零基础学自由泳', author: '游泳教练' },
		{ title: '瑜伽晨练 唤醒一天的活力', author: '瑜伽老师' },
		{ title: '世界杯精彩进球TOP50', author: '足球迷' },
		{ title: '拳击基础训练 提升反应速度', author: '拳击课堂' },
		{ title: '滑雪入门 新手必看的安全指南', author: '滑雪爱好者' },
		{ title: '骑行川藏线 2000公里的旅程', author: '骑行日记' },
		{ title: '攀岩入门 克服恐高的第一课', author: '攀岩爱好者' },
		{ title: '街头健身 单杠双力臂教学', author: '街头健身' },
		{ title: '羽毛球杀球技巧 力量与角度', author: '羽球玩家' }
	],
	'汽车': [
		{ title: '2024最值得购买的5款家用SUV实测', author: '汽车评测员' },
		{ title: '小米SU7 vs 特斯拉Model 3 全面对比', author: '车评人' },
		{ title: '30万预算买什么车 良心推荐', author: '买车顾问' },
		{ title: '手动挡驾驶技巧 老司机的经验', author: '驾驶教学' },
		{ title: '超跑合集 有钱人的快乐你想象不到', author: '超跑俱乐部' },
		{ title: '新能源汽车续航实测 谁最靠谱', author: '新能源观察' },
		{ title: '二手车选购指南 避坑大全', author: '二手车专家' },
		{ title: '改装车文化 从外观到性能', author: '改装玩家' },
		{ title: '越野车攀爬 硬派越野的魅力', author: '越野一族' },
		{ title: '摩托车骑行 风和自由的故事', author: '摩旅日记' }
	],
	'生活': [
		{ title: '当你有一个程序员男朋友是什么体验', author: '生活记录者' },
		{ title: '挑战用100元在上海过一天', author: '旅行小达人' },
		{ title: 'VLOG｜在上海租房的一天', author: '日常Vlog' },
		{ title: '断舍离 极简生活后的真实感受', author: '极简生活' },
		{ title: '租房改造 200元打造温馨小窝', author: '家居达人' },
		{ title: '30岁裸辞 我后悔了吗', author: '职场日记' },
		{ title: '养猫攻略 新手铲屎官必看', author: '猫奴日记' },
		{ title: '情侣日常 异国恋的甜蜜与心酸', author: '爱情日记' },
		{ title: '留学生活 一个人在国外的第365天', author: '留学日记' },
		{ title: '早起的奇迹 30天早起挑战', author: '自律人生' },
		{ title: '国内小众旅游地推荐 人少景美', author: '旅行玩家' },
		{ title: '手账教程 记录生活的美好瞬间', author: '手账达人' },
		{ title: '周末集市探店 发现宝藏好物', author: '探店达人' },
		{ title: '装修记录 毛坯房到温馨的家', author: '装修日记' },
		{ title: '露营Vlog 在大自然中过周末', author: '露营玩家' }
	],
	'美食': [
		{ title: '🍜 手把手教你做正宗日式拉面', author: '美食达人小厨' },
		{ title: '挑战一周不重样早餐 简单又营养', author: '早餐日记' },
		{ title: '街边小吃TOP10 每样都馋哭', author: '街头美食' },
		{ title: '烘焙入门 新手也能成功的蛋糕', author: '烘焙达人' },
		{ title: '各地特色美食 吃遍全中国', author: '美食旅行家' },
		{ title: '深夜食堂 治愈系美食推荐', author: '深夜厨房' },
		{ title: '减脂餐食谱 吃瘦不挨饿', author: '健康饮食' },
		{ title: '火锅测评 哪家才是真正的王者', author: '火锅爱好者' },
		{ title: '咖啡入门 手冲咖啡教学', author: '咖啡师' },
		{ title: '自制奶茶 比外面卖的还好喝', author: '饮品达人' }
	],
	'动物圈': [
		{ title: '哈士奇的拆家日常 笑到肚子疼', author: '二哈日记' },
		{ title: '猫咪的迷惑行为 铲屎官不懂', author: '喵星人' },
		{ title: '大熊猫基地实录 太可爱了', author: '熊猫爱好者' },
		{ title: '狗狗智商测试 你家狗子及格了吗', author: '汪星人' },
		{ title: '野生动物纪录片 大自然的奇迹', author: '自然记录' },
		{ title: '仓鼠的快乐生活 治愈系小宠物', author: '小宠乐园' },
		{ title: '鸟类摄影 捕捉飞翔的瞬间', author: '观鸟达人' },
		{ title: '水族世界 海水缸开缸全记录', author: '水族玩家' },
		{ title: '萌宠合集 看完心情都变好了', author: '萌宠日记' },
		{ title: '宠物医疗 常见病症自查指南', author: '宠物医生' }
	],
	'鬼畜': [
		{ title: '诸葛亮×王朗 鬼畜全明星大乱斗', author: '鬼畜UP主' },
		{ title: '【鬼畜】这个UP主疯了 全程高能', author: '调音师' },
		{ title: '全明星鬼畜运动会 笑到窒息', author: '鬼畜工厂' },
		{ title: '蔡徐坤×吴亦凡 鬼畜对决', author: '鬼畜剪辑' },
		{ title: '年度鬼畜素材盘点 全是名场面', author: '鬼畜素材库' },
		{ title: '鬼畜调音教学 你也能做鬼畜', author: '鬼畜课堂' },
		{ title: '【鬼畜】我已经循环了100遍', author: '洗脑神曲' },
		{ title: '面筋哥×波澜哥 世纪合唱', author: '鬼畜传说' }
	],
	'时尚': [
		{ title: '2024秋冬穿搭趋势 早看早美', author: '时尚博主' },
		{ title: '基础款穿搭 一衣多穿的秘诀', author: '穿搭日记' },
		{ title: '奢侈品开箱 年度最爱包包', author: '奢侈生活' },
		{ title: '化妆品红黑榜 这些千万别买', author: '美妆评测' },
		{ title: '发型改造 找到适合你的发型', author: '造型师' },
		{ title: '男生穿搭改造 路人变男神', author: '男士时尚' },
		{ title: '护肤干货 不同肤质怎么选产品', author: '护肤专家' },
		{ title: '香水测评 找到你的 signature scent', author: '香水达人' },
		{ title: '配饰搭配 小细节提升高级感', author: '配饰控' },
		{ title: '平价穿搭 200元穿出高级感', author: '省钱穿搭' }
	],
	'资讯': [
		{ title: '2024年7月新闻汇总 一周大事', author: '新闻速递' },
		{ title: '科技圈大事件 苹果发布会总结', author: '科技资讯' },
		{ title: '国际局势分析 当前热点解读', author: '时事观察' },
		{ title: '财经新闻 股市最新动态', author: '财经资讯' },
		{ title: '娱乐八卦 明星最新动态', author: '娱乐情报' },
		{ title: '体育新闻 欧冠最新战况', author: '体育资讯' },
		{ title: '游戏圈大事 你错过了什么', author: '游戏资讯' },
		{ title: '数码新品速递 第一时间上手', author: '数码资讯' },
		{ title: '社会热点 深度报道', author: '深度新闻' },
		{ title: '天气预警 最新气象信息', author: '气象资讯' }
	],
	'娱乐': [
		{ title: '全民挑战｜这个梗到底是怎么火起来的', author: '娱乐早班车' },
		{ title: '综艺名场面合集 笑到肚子疼', author: '综艺剪辑' },
		{ title: '明星采访翻车现场 太真实了', author: '娱乐八卦' },
		{ title: '脱口秀大会 年度最佳段子合集', author: '搞笑达人' },
		{ title: '电影幕后花絮 你不知道的秘密', author: '影视揭秘' },
		{ title: '偶像练习生 舞台直拍合集', author: '追星日记' },
		{ title: '搞笑短视频 每天笑一笑', author: '搞笑UP主' },
		{ title: '模仿秀 神还原各路明星', author: '模仿达人' },
		{ title: '猜歌挑战 你能答对几首', author: '娱乐互动' },
		{ title: '娱乐圈考古 十年前的顶流', author: '怀旧娱乐' }
	],
	'影视': [
		{ title: '2024年度电影TOP10 每一部都是神作', author: '影视解说员' },
		{ title: '【超燃混剪】这才是真正的视觉盛宴', author: '影视剪辑大师' },
		{ title: '豆瓣9分以上 这10部电影你必须看', author: '电影推荐' },
		{ title: '好莱坞大片特效解析 幕后花絮', author: '特效揭秘' },
		{ title: '国产剧年度十佳 你追了几部', author: '剧评人' },
		{ title: '经典电影重映 大银幕的震撼', author: '电影爱好者' },
		{ title: '烂片避雷 2024最失望电影', author: '影视吐槽' },
		{ title: '韩剧推荐 最近超火的5部剧', author: '韩剧迷' },
		{ title: '日剧盘点 治愈系日剧推荐', author: '日剧爱好者' },
		{ title: '纪录片推荐 打开新世界的大门', author: '纪录片人' },
		{ title: '悬疑片TOP10 全程无尿点', author: '悬疑电影' },
		{ title: '漫威系列观影顺序 全系列梳理', author: '漫威粉' },
		{ title: '奥斯卡获奖影片深度解读', author: '影评人' },
		{ title: '电视剧名场面 经典台词回顾', author: '经典影视' }
	],
	'直播': [
		{ title: '游戏直播 高光时刻合集', author: '直播剪辑' },
		{ title: '唱歌直播间 天籁之音现场', author: '直播歌手' },
		{ title: '户外直播 探索未知角落', author: '户外主播' },
		{ title: '才艺直播间 全能UP主', author: '才艺主播' },
		{ title: '带货直播 超值好物推荐', author: '带货主播' },
		{ title: '自习直播 陪伴式学习', author: '学习主播' },
		{ title: '吃播挑战 大胃王现场', author: '美食主播' },
		{ title: 'ASMR助眠 放松身心', author: '助眠主播' },
		{ title: '绘画直播 大佬在线作画', author: '画师直播' },
		{ title: '直播间整活合集 笑不活了', author: '整活主播' }
	],
	'课堂': [
		{ title: '高等数学 期末复习速成', author: '数学老师' },
		{ title: '大学英语四六级通关攻略', author: '英语讲师' },
		{ title: 'Python编程 零基础入门到实践', author: '编程老师' },
		{ title: '考研政治 肖秀荣考点精讲', author: '政治老师' },
		{ title: '日语学习 五十音图快速记忆', author: '日语老师' },
		{ title: 'PS修图 人像精修全流程', author: '设计讲师' },
		{ title: '摄影技巧 手机也能拍大片', author: '摄影老师' },
		{ title: '写作能力提升 从入门到发表', author: '写作导师' },
		{ title: '数据分析 SQL入门教程', author: '数据讲师' },
		{ title: '声乐教学 零基础学唱歌', author: '声乐老师' },
		{ title: '围棋入门 基本规则与战术', author: '围棋教练' },
		{ title: '书法教学 楷书入门到精通', author: '书法老师' }
	]
}

// 每个分类对应的渐变色（用作图片加载前的背景占位）
const tagGradients = {
	'世界杯': 'linear-gradient(135deg, #1a8a1a 0%, #0d5e0d 100%)',
	'热门': 'linear-gradient(135deg, #ff5858 0%, #f09819 100%)',
	'追番': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
	'动画': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
	'动漫': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
	'番剧': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
	'音乐': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
	'舞蹈': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
	'游戏': 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
	'知识': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
	'科技': 'linear-gradient(135deg, #13547a 0%, #80d0c7 100%)',
	'运动': 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
	'汽车': 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
	'生活': 'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)',
	'美食': 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
	'动物圈': 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
	'鬼畜': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
	'时尚': 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
	'资讯': 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
	'娱乐': 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
	'影视': 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
	'直播': 'linear-gradient(135deg, #ff5858 0%, #f09819 100%)',
	'课堂': 'linear-gradient(135deg, #96deda 0%, #50c9c3 100%)'
}

// 获取分类渐变背景
export function getTagGradient(tag) {
	return tagGradients[tag] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
}

// 辅助函数：随机数字格式化
function randomViews() {
	const num = Math.floor(Math.random() * 900 + 10) // 10~999
	const suffix = ['万', '万', '万', '万', '万', '亿'][Math.floor(Math.random() * 6)]
	if (suffix === '亿') {
		return (Math.random() * 5 + 0.5).toFixed(1) + '亿'
	}
	return num + suffix
}

function randomDanmaku() {
	return String(Math.floor(Math.random() * 30000 + 100))
}

function randomDuration() {
	const m = Math.floor(Math.random() * 60 + 1)
	const s = Math.floor(Math.random() * 60)
	return `${m}:${String(s).padStart(2, '0')}`
}

function shuffle(arr) {
	const a = [...arr]
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]]
	}
	return a
}

// 核心：为指定 tag 生成随机视频列表，每次调用结果不同
export function getVideos(tag, count = 12) {
	const templates = videoTemplates[tag]
	if (!templates) return []
	const picked = shuffle(templates).slice(0, count)
	return picked.map((t, i) => ({
		id: Date.now() + Math.random() * 10000 + i,
		title: t.title,
		cover: `https://picsum.photos/640/360?random=${Date.now() + i}`,
		author: t.author,
		authorAvatar: `https://picsum.photos/120/120?random=${Date.now() + i + 1000}`,
		gradient: tagGradients[tag] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
		views: randomViews(),
		danmaku: randomDanmaku(),
		duration: randomDuration(),
		tag,
		followed: Math.random() > 0.7
	}))
}

// 获取"推荐"：从所有分类中随机抽取
export function getRecommendedVideos(count = 30) {
	const allTags = Object.keys(videoTemplates)
	const pool = []
	for (const tag of allTags) {
		const templates = videoTemplates[tag]
		const shuffled = shuffle(templates)
		const picked = shuffled.slice(0, Math.min(3, shuffled.length))
		for (const t of picked) {
			pool.push({ ...t, tag })
		}
	}
	const shuffled = shuffle(pool).slice(0, count)
	return shuffled.map((t, i) => ({
		id: Date.now() + Math.random() * 10000 + i,
		title: t.title,
		cover: `https://picsum.photos/320/180?random=${Date.now() + i}`,
		author: t.author,
		authorAvatar: `https://picsum.photos/60/60?random=${Date.now() + i + 1000}`,
		gradient: tagGradients[t.tag] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
		views: randomViews(),
		danmaku: randomDanmaku(),
		duration: randomDuration(),
		tag: t.tag,
		followed: Math.random() > 0.7
	}))
}

// 搜索：在所有视频模板中按标题或UP主名匹配
export function searchVideos(keyword) {
	if (!keyword || !keyword.trim()) return []
	const kw = keyword.trim().toLowerCase()
	const results = []
	let id = 1
	for (const [tag, templates] of Object.entries(videoTemplates)) {
		for (const t of templates) {
			if (t.title.toLowerCase().includes(kw) || t.author.toLowerCase().includes(kw)) {
				results.push({
					id: Date.now() + id++,
					title: t.title,
					cover: `https://picsum.photos/320/180?random=${Date.now() + id}`,
					author: t.author,
					authorAvatar: `https://picsum.photos/60/60?random=${Date.now() + id + 1000}`,
					gradient: tagGradients[tag] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
					views: randomViews(),
					danmaku: randomDanmaku(),
					duration: randomDuration(),
					tag,
					followed: Math.random() > 0.7
				})
			}
		}
	}
	return results
}

export const categories = [
	{ id: 0, name: '推荐' },
	{ id: 1, name: '动画' },
	{ id: 2, name: '番剧' },
	{ id: 3, name: '音乐' },
	{ id: 4, name: '舞蹈' },
	{ id: 5, name: '游戏' },
	{ id: 6, name: '知识' },
	{ id: 7, name: '科技' },
	{ id: 8, name: '运动' },
	{ id: 9, name: '汽车' },
	{ id: 10, name: '生活' },
	{ id: 11, name: '美食' },
	{ id: 12, name: '动物圈' },
	{ id: 13, name: '鬼畜' },
	{ id: 14, name: '时尚' },
	{ id: 15, name: '资讯' },
	{ id: 16, name: '娱乐' },
	{ id: 17, name: '影视' },
	{ id: 18, name: '直播' },
	{ id: 19, name: '课堂' }
]