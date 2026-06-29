import type { KnowledgeCategory, KnowledgeCard, KnowledgePoint } from '@/types'

export const knowledgeBank: Record<KnowledgeCategory, KnowledgePoint[]> = {
  atmosphere: [
    {
      id: 'atm-kp-001',
      title: '大气的组成与垂直分层',
      category: 'atmosphere',
      summary: '大气由干洁空气、水汽和固体杂质组成，按温度变化可分为对流层、平流层、高层大气五层。',
      keyPoints: [
        '对流层：气温随高度升高而降低，对流运动显著，天气现象复杂多变',
        '平流层：气温随高度升高而升高，以平流运动为主，适合飞机飞行',
        '高层大气：存在电离层，能反射无线电短波',
        '臭氧主要分布在平流层，吸收紫外线保护地球生命'
      ],
      textbookChapter: '必修一 · 第二章 第一节',
      difficulty: '基础'
    },
    {
      id: 'atm-kp-002',
      title: '大气受热过程与保温作用',
      category: 'atmosphere',
      summary: '太阳暖大地、大地暖大气、大气还大地，三个环节构成了完整的大气受热过程。',
      keyPoints: [
        '太阳辐射是短波辐射，大部分能透过大气到达地面',
        '地面吸收太阳辐射后增温，以长波辐射形式向外释放能量',
        '大气中的CO₂和水汽强烈吸收地面长波辐射，使大气增温',
        '大气逆辐射将热量还给地面，对地面起到保温作用'
      ],
      textbookChapter: '必修一 · 第二章 第二节',
      difficulty: '基础'
    },
    {
      id: 'atm-kp-003',
      title: '热力环流与风的形成',
      category: 'atmosphere',
      summary: '由于地面冷热不均形成的空气环流称为热力环流，是大气运动最简单的形式。',
      keyPoints: [
        '受热地区空气上升，近地面形成低压，高空形成高压',
        '冷却地区空气下沉，近地面形成高压，高空形成低压',
        '水平方向上气流由高压流向低压，形成环流',
        '常见形式：海陆风、山谷风、城市热岛环流'
      ],
      textbookChapter: '必修一 · 第二章 第三节',
      difficulty: '中等'
    },
    {
      id: 'atm-kp-004',
      title: '气压带与风带',
      category: 'atmosphere',
      summary: '全球共形成七个气压带和六个风带，随太阳直射点的季节移动而移动。',
      keyPoints: [
        '赤道低气压带：上升气流，多雨',
        '副热带高气压带：下沉气流，少雨',
        '副极地低气压带：上升气流，多雨',
        '极地高气压带：下沉气流，少雨',
        '北半球夏季北移，冬季南移'
      ],
      textbookChapter: '必修一 · 第二章 第四节',
      difficulty: '中等'
    },
    {
      id: 'atm-kp-005',
      title: '季风环流',
      category: 'atmosphere',
      summary: '季风是大范围地区盛行风随季节有显著改变的现象，东亚季风最为典型。',
      keyPoints: [
        '东亚季风：冬季西北季风，夏季东南季风，成因是海陆热力性质差异',
        '南亚季风：冬季东北季风，夏季西南季风，成因是气压带风带的季节移动',
        '我国东部地区受季风影响显著，雨热同期',
        '夏季风的进退影响我国东部雨带的推移'
      ],
      textbookChapter: '必修一 · 第二章 第四节',
      difficulty: '拔高'
    },
    {
      id: 'atm-kp-006',
      title: '常见天气系统',
      category: 'atmosphere',
      summary: '锋面系统和气压系统是影响天气变化的主要天气系统。',
      keyPoints: [
        '冷锋：冷气团主动向暖气团移动，过境时大风、降温、雨雪',
        '暖锋：暖气团主动向冷气团移动，过境时连续性降水',
        '气旋（低压）：中心上升气流，多阴雨天气，如台风',
        '反气旋（高压）：中心下沉气流，多晴朗天气，如伏旱'
      ],
      textbookChapter: '必修一 · 第二章 第五节',
      difficulty: '中等'
    },
    {
      id: 'atm-kp-007',
      title: '全球气候变化',
      category: 'atmosphere',
      summary: '全球气候处于不断变化之中，近代全球气候呈变暖趋势。',
      keyPoints: [
        '全球气候变暖的主要原因：CO₂等温室气体浓度增加',
        '影响：海平面上升、改变降水格局、影响农业生产',
        '应对措施：减少温室气体排放、提高能源利用效率、植树造林',
        '气候变化既有自然原因，也有人为原因'
      ],
      textbookChapter: '必修一 · 第二章 第六节',
      difficulty: '基础'
    }
  ],
  hydrology: [
    {
      id: 'hydro-kp-001',
      title: '水循环的过程与意义',
      category: 'hydrology',
      summary: '水循环是指自然界的水在水圈、大气圈、岩石圈、生物圈中通过各环节连续运动的过程。',
      keyPoints: [
        '海陆间循环：蒸发→水汽输送→降水→地表径流→下渗→地下径流',
        '陆地内循环：蒸发、蒸腾→降水',
        '海上内循环：蒸发→降水',
        '意义：维持全球水的动态平衡、更新陆地淡水、调节热量平衡、塑造地表形态'
      ],
      textbookChapter: '必修一 · 第三章 第一节',
      difficulty: '基础'
    },
    {
      id: 'hydro-kp-002',
      title: '河流的补给类型',
      category: 'hydrology',
      summary: '河流的补给类型主要有雨水补给、冰雪融水补给、地下水补给、湖泊水补给等。',
      keyPoints: [
        '雨水补给：流量随降雨量变化，汛期在雨季，我国东部季风区最典型',
        '季节性积雪融水补给：春季气温回升，形成春汛，东北地区最典型',
        '冰川融水补给：流量随气温变化，夏季流量最大，西北地区最典型',
        '地下水补给：最稳定的补给方式，与河流有互补关系'
      ],
      textbookChapter: '必修一 · 第三章 第一节',
      difficulty: '中等'
    },
    {
      id: 'hydro-kp-003',
      title: '流水侵蚀与堆积地貌',
      category: 'hydrology',
      summary: '流水作用是塑造地表形态最普遍的外力作用之一，包括侵蚀、搬运和堆积。',
      keyPoints: [
        '侵蚀地貌：V型谷、瀑布、峡谷、黄土高原千沟万壑',
        '堆积地貌：冲积扇（出山口）、冲积平原（中下游）、三角洲（入海口）',
        '凹岸侵蚀，凸岸堆积',
        '河流上游以侵蚀作用为主，下游以堆积作用为主'
      ],
      textbookChapter: '必修一 · 第四章 第三节',
      difficulty: '中等'
    },
    {
      id: 'hydro-kp-004',
      title: '洋流的分布规律',
      category: 'hydrology',
      summary: '海洋中的海水常年比较稳定地沿着一定方向做大规模的流动，叫做洋流。',
      keyPoints: [
        '中低纬度海区：以副热带为中心的大洋环流，北半球顺时针，南半球逆时针',
        '北半球中高纬度海区：逆时针方向的大洋环流',
        '南半球中高纬度：西风漂流（寒流）环绕全球',
        '北印度洋海区：季风洋流，夏季顺时针，冬季逆时针'
      ],
      textbookChapter: '必修一 · 第三章 第二节',
      difficulty: '拔高'
    },
    {
      id: 'hydro-kp-005',
      title: '洋流对地理环境的影响',
      category: 'hydrology',
      summary: '洋流对全球气候、海洋生物、海洋航行和海洋污染都有重要影响。',
      keyPoints: [
        '气候：暖流增温增湿，寒流降温减湿',
        '渔场：寒暖流交汇（北海道、纽芬兰、北海渔场），上升流（秘鲁渔场）',
        '航行：顺流节省燃料、加快速度，寒暖流交汇多海雾',
        '污染：加快净化速度，但扩大污染范围'
      ],
      textbookChapter: '必修一 · 第三章 第二节',
      difficulty: '中等'
    },
    {
      id: 'hydro-kp-006',
      title: '水资源的合理利用',
      category: 'hydrology',
      summary: '水资源是指陆地上的淡水资源，人类可利用的主要是河流水、淡水湖泊水和浅层地下水。',
      keyPoints: [
        '衡量指标：多年平均径流总量',
        '分布特点：从总量看，亚洲最多，大洋洲最少；从人均看，大洋洲最多',
        '我国特点：南多北少、东多西少、夏秋多冬春少',
        '合理利用：开源（修建水库、跨流域调水、海水淡化）、节流（提高利用率、节约用水）'
      ],
      textbookChapter: '必修一 · 第三章 第三节',
      difficulty: '基础'
    }
  ],
  geomorphology: [
    {
      id: 'geo-kp-001',
      title: '内力作用与地表形态',
      category: 'geomorphology',
      summary: '内力作用的能量来自地球内部，主要表现为地壳运动、岩浆活动和变质作用。',
      keyPoints: [
        '地壳运动是塑造地表形态的主要内力作用方式',
        '水平运动：形成褶皱山脉、裂谷和海洋',
        '垂直运动：引起地势起伏和海陆变迁',
        '内力作用使地表变得高低不平'
      ],
      textbookChapter: '必修一 · 第四章 第一节',
      difficulty: '基础'
    },
    {
      id: 'geo-kp-002',
      title: '板块构造学说',
      category: 'geomorphology',
      summary: '岩石圈被断裂带分割成六大板块，板块处于不断运动之中。',
      keyPoints: [
        '六大板块：亚欧板块、非洲板块、印度洋板块、太平洋板块、美洲板块、南极洲板块',
        '板块内部地壳比较稳定，板块交界处地壳比较活跃',
        '生长边界（张裂）：裂谷、海洋、海岭',
        '消亡边界（碰撞）：山脉、海沟、岛弧'
      ],
      textbookChapter: '必修一 · 第四章 第一节',
      difficulty: '中等'
    },
    {
      id: 'geo-kp-003',
      title: '褶皱与断层',
      category: 'geomorphology',
      summary: '岩层在地壳运动产生的强大作用力下发生变形变位，形成褶皱和断层。',
      keyPoints: [
        '褶皱：岩层受挤压发生弯曲变形，包括背斜（向上拱起）和向斜（向下弯曲）',
        '背斜：中心老两翼新，常成山岭，顶部受张力易被侵蚀成谷地',
        '向斜：中心新两翼老，常成谷地，槽部受挤压不易被侵蚀反而成山',
        '断层：岩体断裂并沿断裂面有明显位移，包括地垒（块状山）和地堑（谷地）'
      ],
      textbookChapter: '必修一 · 第四章 第二节',
      difficulty: '拔高'
    },
    {
      id: 'geo-kp-004',
      title: '外力作用与地貌',
      category: 'geomorphology',
      summary: '外力作用的能量来自地球外部（主要是太阳辐射能），表现为风化、侵蚀、搬运、堆积。',
      keyPoints: [
        '风化作用：使岩石崩解破碎，为侵蚀作用提供条件',
        '侵蚀作用：风蚀蘑菇、峡谷、喀斯特地貌、冰斗角峰',
        '搬运作用：风、流水、冰川的搬运能力与流速/风力正相关',
        '堆积作用：冲积扇、沙丘、冰碛地貌'
      ],
      textbookChapter: '必修一 · 第四章 第三节',
      difficulty: '中等'
    },
    {
      id: 'geo-kp-005',
      title: '喀斯特地貌',
      category: 'geomorphology',
      summary: '喀斯特地貌是可溶性岩石（以石灰岩为主）在水的溶蚀作用下形成的地貌。',
      keyPoints: [
        '形成条件：可溶性岩石、温暖湿润的气候、水的流动性',
        '地表喀斯特：峰林、峰丛、孤峰、溶蚀洼地、落水洞',
        '地下喀斯特：溶洞、地下河、石钟乳、石笋、石柱',
        '我国分布：云贵高原最为典型，桂林山水、云南石林'
      ],
      textbookChapter: '必修一 · 第四章 第三节',
      difficulty: '中等'
    },
    {
      id: 'geo-kp-006',
      title: '风力与冰川地貌',
      category: 'geomorphology',
      summary: '干旱地区以风力作用为主，高寒地区以冰川作用为主。',
      keyPoints: [
        '风蚀地貌：风蚀蘑菇、风蚀柱、风蚀洼地、雅丹地貌',
        '风积地貌：沙丘、沙垄、黄土高原',
        '冰蚀地貌：冰斗、角峰、U型谷、峡湾',
        '冰碛地貌：冰碛丘陵、终碛堤'
      ],
      textbookChapter: '必修一 · 第四章 第三节',
      difficulty: '基础'
    },
    {
      id: 'geo-kp-007',
      title: '山地的形成与对交通的影响',
      category: 'geomorphology',
      summary: '山地的形成与发展都与内力作用有关，山地对交通运输有显著影响。',
      keyPoints: [
        '褶皱山：由褶皱发育形成的山脉，如喜马拉雅山、阿尔卑斯山',
        '断块山：由断层发育形成的块状山，如华山、庐山、泰山',
        '火山：由火山喷发物堆积形成，如长白山天池',
        '交通选线：优先选公路，其次铁路；沿等高线修建，避开陡坡'
      ],
      textbookChapter: '必修一 · 第四章 第二节',
      difficulty: '中等'
    }
  ],
  biology: [
    {
      id: 'bio-kp-001',
      title: '自然地理环境的整体性',
      category: 'biology',
      summary: '自然地理环境由大气、水、岩石、生物、土壤、地形等要素组成，各要素相互作用、相互影响。',
      keyPoints: [
        '生产功能：自然环境具有合成有机物的能力，主要依赖光合作用',
        '平衡功能：各自然地理要素通过物质和能量交换，保持稳定',
        '牵一发而动全身：某一要素变化会导致其他要素甚至整体的改变',
        '案例：黄土高原水土流失的连锁反应'
      ],
      textbookChapter: '必修一 · 第五章 第一节',
      difficulty: '基础'
    },
    {
      id: 'bio-kp-002',
      title: '由赤道到两极的地域分异',
      category: 'biology',
      summary: '受太阳辐射从赤道向两极递减的影响，自然带沿着纬度变化方向有规律更替。',
      keyPoints: [
        '分异基础：热量',
        '横穿整个大陆的自然带：苔原带、针叶林带、热带雨林带',
        '中纬度地区：大陆东岸（亚热带常绿阔叶林、温带落叶阔叶林）',
        '中纬度地区：大陆西岸（亚热带常绿硬叶林、温带落叶阔叶林）'
      ],
      textbookChapter: '必修一 · 第五章 第二节',
      difficulty: '基础'
    },
    {
      id: 'bio-kp-003',
      title: '从沿海到内陆的地域分异',
      category: 'biology',
      summary: '受海陆分布影响，自然景观从沿海向内陆有规律更替，中纬度地区最为明显。',
      keyPoints: [
        '分异基础：水分',
        '分异规律：从沿海到内陆依次是森林→草原→荒漠',
        '我国表现最为典型：东部沿海到西北内陆的景观变化',
        '植被变化的同时，土壤类型也随之变化'
      ],
      textbookChapter: '必修一 · 第五章 第二节',
      difficulty: '基础'
    },
    {
      id: 'bio-kp-004',
      title: '山地的垂直地域分异',
      category: 'biology',
      summary: '随着海拔的升高，水热状况发生变化，自然带从山麓到山顶有规律更替。',
      keyPoints: [
        '分异基础：水热组合（热量为主）',
        '山麓自然带（基带）与当地水平自然带一致',
        '纬度越低、海拔越高，垂直带谱越复杂',
        '雪线：常年积雪的下限，迎风坡雪线低，向阳坡雪线高'
      ],
      textbookChapter: '必修一 · 第五章 第二节',
      difficulty: '拔高'
    },
    {
      id: 'bio-kp-005',
      title: '生物多样性与生态保护',
      category: 'biology',
      summary: '生物多样性是衡量生态环境质量的重要指标，保护生物多样性是可持续发展的重要内容。',
      keyPoints: [
        '生物多样性包括：物种多样性、基因多样性、生态系统多样性',
        '减少原因：生存环境破坏、人类过度捕猎、外来物种入侵',
        '保护措施：建立自然保护区、迁地保护、加强立法执法',
        '生态保护的意义：维护生态平衡、提供生态服务、保护文化遗产'
      ],
      textbookChapter: '必修三 · 第二章',
      difficulty: '基础'
    },
    {
      id: 'bio-kp-006',
      title: '主要植被类型与分布',
      category: 'biology',
      summary: '不同气候条件下发育不同的植被类型，植被是自然环境的一面镜子。',
      keyPoints: [
        '热带雨林：全年高温多雨，植物种类丰富、垂直结构复杂',
        '常绿阔叶林：亚热带季风气候，终年常绿、阔叶树种',
        '落叶阔叶林：温带季风气候，夏季葱绿冬季落叶',
        '针叶林：寒温带，以松、杉等针叶树为主'
      ],
      textbookChapter: '必修一 · 第五章',
      difficulty: '基础'
    }
  ],
  urban: [
    {
      id: 'urb-kp-001',
      title: '城市的空间结构',
      category: 'urban',
      summary: '城市内部不同功能区的分布和组合构成了城市的空间结构。',
      keyPoints: [
        '住宅区：最基本的功能区，城市中最广泛的土地利用方式',
        '商业区：位于市中心、交通干线两侧，呈点状或条状分布',
        '工业区：趋向城市外缘，沿交通干线分布',
        '影响因素：经济因素（地租水平）、历史因素、社会因素、行政因素'
      ],
      textbookChapter: '必修二 · 第二章 第一节',
      difficulty: '中等'
    },
    {
      id: 'urb-kp-002',
      title: '城市化及其进程',
      category: 'urban',
      summary: '城市化是指人口向城镇集聚和城市范围不断扩大、乡村变为城镇的过程。',
      keyPoints: [
        '三个标志：城市人口增加、城市人口比重上升、城市用地规模扩大',
        '衡量指标：城市人口占总人口的比重',
        '发展阶段：初期阶段、加速阶段（郊区城市化）、后期阶段（逆城市化）',
        '发达国家起步早、水平高，发展中国家起步晚、发展快、水平低'
      ],
      textbookChapter: '必修二 · 第二章 第三节',
      difficulty: '中等'
    },
    {
      id: 'urb-kp-003',
      title: '城市区位因素',
      category: 'urban',
      summary: '影响城市形成和发展的区位因素包括自然因素和社会经济因素。',
      keyPoints: [
        '自然因素：地形（平原）、气候（中低纬度沿海）、河流（供水、运输、防卫）',
        '社会经济因素：资源、交通、政治、军事、宗教、科技、旅游',
        '城市区位因素是变化的：军事宗教影响减弱，科技旅游影响增强',
        '河流交汇处易形成城市：如宜宾、重庆、武汉'
      ],
      textbookChapter: '必修二 · 第一章 第三节',
      difficulty: '基础'
    },
    {
      id: 'urb-kp-004',
      title: '城市化对地理环境的影响',
      category: 'urban',
      summary: '城市化对地理环境既有有利影响，也有不利影响。',
      keyPoints: [
        '有利影响：改善居住环境、完善基础设施、提高生活质量',
        '不利影响：大气污染、水污染、噪声污染、垃圾污染（四废污染）',
        '城市热岛效应：城市气温高于郊区，形成城市热岛',
        '建设和发展生态城市是城市化的正确方向'
      ],
      textbookChapter: '必修二 · 第二章 第三节',
      difficulty: '基础'
    },
    {
      id: 'urb-kp-005',
      title: '中心地理论',
      category: 'urban',
      summary: '中心地理论是研究城市空间组织和功能布局的一种城市区位理论。',
      keyPoints: [
        '中心地：向周围地区提供各种货物和服务的地方',
        '服务范围：中心地提供货物和服务的范围，呈正六边形',
        '等级越高：数量越少、服务范围越大、相距越远、功能越多',
        '等级越低：数量越多、服务范围越小、相距越近、功能越少'
      ],
      textbookChapter: '必修二 · 第二章 第二节',
      difficulty: '拔高'
    },
    {
      id: 'urb-kp-006',
      title: '地域文化与城乡景观',
      category: 'urban',
      summary: '不同地域的文化对城乡景观的形成和发展有深远影响。',
      keyPoints: [
        '地域文化：在特定地域范围内，人们长期生产生活中形成的文化传统',
        '影响建筑景观：北方民居墙体厚、屋顶平；南方民居墙体薄、屋顶尖',
        '影响城市格局：北京的中轴线对称布局、江南水乡的小桥流水',
        '地域文化具有相对稳定性，随社会发展而变化'
      ],
      textbookChapter: '必修二 · 第二章 第四节',
      difficulty: '基础'
    }
  ],
  agriculture: [
    {
      id: 'agr-kp-001',
      title: '农业区位因素',
      category: 'agriculture',
      summary: '农业区位的选择受自然因素和社会经济因素的共同影响。',
      keyPoints: [
        '自然因素：气候（光照、热量、降水）、地形、土壤、水源',
        '社会经济因素：市场、交通运输、政策、劳动力、科技',
        '自然因素相对稳定，社会经济因素变化较快',
        '市场需求最终决定了农业生产的类型和规模'
      ],
      textbookChapter: '必修二 · 第三章 第一节',
      difficulty: '基础'
    },
    {
      id: 'agr-kp-002',
      title: '季风水田农业',
      category: 'agriculture',
      summary: '季风水田农业主要分布在亚洲季风区，是一种精耕细作的农业地域类型。',
      keyPoints: [
        '分布：东亚、东南亚、南亚季风区，河流中下游平原和三角洲',
        '区位条件：高温多雨的气候、平坦的地形、充足的劳动力、悠久的种植历史',
        '特点：小农经营、单产高、商品率低、机械化和科技水平低、水利工程量大',
        '发展方向：扩大经营规模、提高机械化水平、提高科技水平'
      ],
      textbookChapter: '必修二 · 第三章 第二节',
      difficulty: '中等'
    },
    {
      id: 'agr-kp-003',
      title: '商品谷物农业',
      category: 'agriculture',
      summary: '商品谷物农业是一种面向市场的农业地域类型，种植作物以小麦和玉米为主。',
      keyPoints: [
        '分布：美国、加拿大、阿根廷、澳大利亚、乌克兰等国；我国东北、西北',
        '区位条件：自然条件优越（地势平坦、土壤肥沃、气候温和）',
        '区位条件：交通便利、市场广阔、地广人稀、机械化水平高、科技先进',
        '特点：生产规模大、商品率高、机械化和科技水平高'
      ],
      textbookChapter: '必修二 · 第三章 第二节',
      difficulty: '中等'
    },
    {
      id: 'agr-kp-004',
      title: '大牧场放牧业',
      category: 'agriculture',
      summary: '大牧场放牧业是一种面向市场的农业地域类型，以牧牛或牧羊为主。',
      keyPoints: [
        '分布：美国、阿根廷（牧牛）；澳大利亚、南非（牧羊）',
        '区位条件：干旱半干旱气候、草场广阔、地广人稀、交通便利',
        '阿根廷潘帕斯草原的发展措施：围栏放牧、划区轮牧、种植饲料、打机井',
        '特点：生产规模大、专业化程度高、商品率高'
      ],
      textbookChapter: '必修二 · 第三章 第二节',
      difficulty: '中等'
    },
    {
      id: 'agr-kp-005',
      title: '混合农业',
      category: 'agriculture',
      summary: '混合农业是将耕作业和畜牧业有机结合的农业地域类型。',
      keyPoints: [
        '分布：澳大利亚墨累-达令盆地、珠江三角洲基塘农业',
        '澳大利亚模式：小麦种植和牧羊相结合',
        '优点：良性的农业生态系统、有效利用时间安排农事、灵活应对市场变化',
        '限制因素：水源不足（大分水岭雨影区），需东水西调'
      ],
      textbookChapter: '必修二 · 第三章 第二节',
      difficulty: '拔高'
    },
    {
      id: 'agr-kp-006',
      title: '农业生产对地理环境的影响',
      category: 'agriculture',
      summary: '农业生产在改变人类食物来源和结构的同时，也强烈地改变了地理环境。',
      keyPoints: [
        '有利影响：合理的农业生产可以促进土地等资源的可持续利用',
        '不利影响：过度开垦导致水土流失、土地荒漠化、土壤盐碱化',
        '农药化肥的大量使用造成土壤污染和水源污染',
        '农业可持续发展方向：生态农业、有机农业、节水农业'
      ],
      textbookChapter: '必修二 · 第三章 第三节',
      difficulty: '基础'
    }
  ]
}

export function getRelatedKnowledgePoints(category: KnowledgeCategory, currentId: string): KnowledgePoint[] {
  const categoryPoints = knowledgeBank[category] || []
  return categoryPoints.filter(p => p.id !== currentId).slice(0, 5)
}

export function getAllKnowledgePoints(): KnowledgePoint[] {
  return Object.values(knowledgeBank).flat()
}

export function getKnowledgeById(id: string): KnowledgePoint | undefined {
  return getAllKnowledgePoints().find(p => p.id === id)
}

export function knowledgeToCard(point: KnowledgePoint): KnowledgeCard {
  return {
    id: point.id,
    title: point.title,
    category: point.category,
    phenomenon: point.summary,
    principle: point.keyPoints.join(' '),
    examPoint: `核心考点：${point.keyPoints.slice(0, 3).join('；')}`,
    thinking: `思考：如何将${point.title}的知识应用到实际生活中？试举例说明。`,
    textbookChapter: point.textbookChapter,
  }
}
