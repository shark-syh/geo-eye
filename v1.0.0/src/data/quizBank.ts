import type { QuizQuestion, KnowledgeCategory } from '@/types'

const categoryImageIds: Record<KnowledgeCategory, number> = {
  atmosphere: 164,
  hydrology: 10,
  geomorphology: 29,
  biology: 15,
  urban: 1067,
  agriculture: 140,
}

const getCategoryImageUrl = (category: KnowledgeCategory) => {
  return `https://picsum.photos/id/${categoryImageIds[category]}/800/400`
}

export const quizBank: QuizQuestion[] = [
  {
    id: 'q-atm-001',
    question: '对流层气温随高度升高而降低的主要原因是？',
    options: ['直接吸收的太阳辐射少，热量主要来自地面长波辐射', '云层反射太阳辐射', '大气逆辐射弱', '高空风力大，热量散失快'],
    correctIndex: 0,
    explanation: '对流层大气的主要直接热源是地面长波辐射，而不是太阳辐射。海拔越高，获得的地面辐射越少，气温越低。',
    relatedKnowledgeId: 'atm-kp-001',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-002',
    question: '大气对地面的保温作用主要通过什么实现？',
    options: ['大气对太阳辐射的吸收作用', '大气逆辐射', '大气对地面辐射的反射作用', '大气对太阳辐射的散射作用'],
    correctIndex: 1,
    explanation: '大气逆辐射将大气吸收的地面长波辐射以辐射的形式还给地面，对地面起到保温作用，这就是"温室效应"的原理。',
    relatedKnowledgeId: 'atm-kp-002',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-003',
    question: '形成热力环流的根本原因是？',
    options: ['水平气压梯度力', '地面冷热不均', '地转偏向力', '摩擦力'],
    correctIndex: 1,
    explanation: '热力环流是由于地面冷热不均而形成的空气环流，它是大气运动最简单的形式。冷热不均→空气垂直运动→同一水平面气压差→水平运动。',
    relatedKnowledgeId: 'atm-kp-003',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-004',
    question: '副热带高气压带形成的主要原因是？',
    options: ['空气受热上升', '空气冷却下沉', '高空气流堆积下沉', '地面气流辐合上升'],
    correctIndex: 2,
    explanation: '副热带高气压带是动力原因形成的。来自赤道上空的气流在副热带地区堆积下沉，在近地面形成高压带，属于动力型高压。',
    relatedKnowledgeId: 'atm-kp-004',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-005',
    question: '东亚季风形成的主要原因是？',
    options: ['气压带风带的季节移动', '海陆热力性质差异', '地形因素', '洋流影响'],
    correctIndex: 1,
    explanation: '东亚季风的形成原因是海陆热力性质差异。冬季大陆降温快形成高压，海洋形成低压，风从大陆吹向海洋；夏季相反。',
    relatedKnowledgeId: 'atm-kp-005',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-006',
    question: '冷锋过境后，天气变化的特点是？',
    options: ['气温升高、气压降低、天气转晴', '气温降低、气压升高、天气转晴', '气温升高、气压升高、阴雨连绵', '气温降低、气压降低、阴雨连绵'],
    correctIndex: 1,
    explanation: '冷锋过境后，冷气团取代暖气团控制当地，气温降低、气压升高，天气转晴。过境时常出现大风、降温、雨雪天气。',
    relatedKnowledgeId: 'atm-kp-006',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-hydro-001',
    question: '下列水循环环节中，人类活动影响最大的是？',
    options: ['水汽输送', '地表径流', '下渗', '地下径流'],
    correctIndex: 1,
    explanation: '人类活动（如修建水库、跨流域调水、城市建设等）对地表径流的影响最大，改变了水资源的时空分布。',
    relatedKnowledgeId: 'hydro-kp-001',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-002',
    question: '我国东北地区河流春汛的主要补给类型是？',
    options: ['雨水补给', '冰川融水补给', '季节性积雪融水补给', '地下水补给'],
    correctIndex: 2,
    explanation: '东北地区冬季气温低，积雪多。春季气温回升，季节性积雪融化，形成春汛。这是东北河流区别于其他地区的典型特征。',
    relatedKnowledgeId: 'hydro-kp-002',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-003',
    question: '河流入海口形成三角洲地貌的主要作用是？',
    options: ['流水侵蚀作用', '流水搬运作用', '流水堆积作用', '海浪侵蚀作用'],
    correctIndex: 2,
    explanation: '河流携带的泥沙在入海口处，由于流速减慢、加上海水的顶托作用，泥沙沉积下来，形成三角洲。这是典型的流水堆积地貌。',
    relatedKnowledgeId: 'hydro-kp-003',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-004',
    question: '北印度洋海区洋流的特点是？',
    options: ['全年顺时针流动', '全年逆时针流动', '夏季顺时针，冬季逆时针', '夏季逆时针，冬季顺时针'],
    correctIndex: 2,
    explanation: '北印度洋海区受季风环流影响，形成季风洋流。夏季盛行西南风，洋流顺时针流动；冬季盛行东北风，洋流逆时针流动。',
    relatedKnowledgeId: 'hydro-kp-004',
    category: 'hydrology',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-005',
    question: '对西欧温带海洋性气候形成有重要影响的洋流是？',
    options: ['日本暖流', '北大西洋暖流', '秘鲁寒流', '西风漂流'],
    correctIndex: 1,
    explanation: '北大西洋暖流增温增湿作用显著，使西欧地区冬季温度比同纬度其他地区高，降水丰富，形成了典型的温带海洋性气候。',
    relatedKnowledgeId: 'hydro-kp-005',
    category: 'hydrology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-006',
    question: '秘鲁渔场形成的主要原因是？',
    options: ['寒暖流交汇', '上升流（补偿流）带来营养物质', '大陆架宽广', '河流带来丰富营养'],
    correctIndex: 1,
    explanation: '秘鲁渔场是由秘鲁沿岸的上升补偿流形成的。离岸风将表层海水吹走，深层冷海水上泛，将海底营养物质带到表层，吸引大量鱼群。',
    relatedKnowledgeId: 'hydro-kp-005',
    category: 'hydrology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-geo-001',
    question: '下列地质作用中，属于内力作用的是？',
    options: ['风化作用', '侵蚀作用', '地壳运动', '堆积作用'],
    correctIndex: 2,
    explanation: '内力作用的能量来自地球内部，主要表现为地壳运动、岩浆活动和变质作用。风化、侵蚀、堆积都属于外力作用。',
    relatedKnowledgeId: 'geo-kp-001',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-002',
    question: '根据板块构造学说，喜马拉雅山脉的形成原因是？',
    options: ['亚欧板块与印度洋板块张裂', '亚欧板块与印度洋板块碰撞挤压', '亚欧板块与太平洋板块碰撞挤压', '非洲板块与印度洋板块张裂'],
    correctIndex: 1,
    explanation: '喜马拉雅山脉是由亚欧板块与印度洋板块碰撞挤压形成的。印度洋板块俯冲到亚欧板块之下，地壳隆起抬升，形成了世界最高大的山脉。',
    relatedKnowledgeId: 'geo-kp-002',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-003',
    question: '关于背斜和向斜的说法，正确的是？',
    options: ['背斜岩层中心新、两翼老，常形成山岭', '向斜岩层中心老、两翼新，常形成谷地', '背斜顶部受张力，易被侵蚀成谷地', '向斜槽部受张力，易被侵蚀成山岭'],
    correctIndex: 2,
    explanation: '背斜岩层向上拱起，中心老两翼新，顶部受张力岩石破碎，容易被侵蚀成谷地；向斜岩层向下弯曲，中心新两翼老，槽部受挤压岩性坚硬，不易被侵蚀反而成山。',
    relatedKnowledgeId: 'geo-kp-003',
    category: 'geomorphology',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-004',
    question: '喀斯特地貌形成的基本条件不包括？',
    options: ['可溶性岩石（如石灰岩）', '温暖湿润的气候', '水的流动性', '平坦的地形'],
    correctIndex: 3,
    explanation: '喀斯特地貌的形成需要可溶性岩石、水中含有二氧化碳（溶蚀能力）、水的流动性、温暖湿润的气候等条件。平坦地形不是必要条件。',
    relatedKnowledgeId: 'geo-kp-005',
    category: 'geomorphology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-005',
    question: '下列地貌中，主要由风力堆积作用形成的是？',
    options: ['风蚀蘑菇', '雅丹地貌', '沙丘', '峡谷'],
    correctIndex: 2,
    explanation: '沙丘是风力堆积作用形成的典型地貌。风蚀蘑菇和雅丹地貌是风蚀地貌，峡谷是流水侵蚀地貌。',
    relatedKnowledgeId: 'geo-kp-006',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-006',
    question: '华山、庐山、泰山等断块山是由什么地质构造形成的？',
    options: ['背斜', '向斜', '地垒', '地堑'],
    correctIndex: 2,
    explanation: '地垒是断层中相对上升的岩体，常形成块状山地（断块山），如华山、庐山、泰山。地堑是相对下降的岩体，常形成谷地或低地，如渭河平原、汾河谷地。',
    relatedKnowledgeId: 'geo-kp-003',
    category: 'geomorphology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-bio-001',
    question: '自然地理环境整体性的表现不包括？',
    options: ['各要素相互联系、相互制约', '某一要素变化会导致其他要素变化', '牵一发而动全身', '各要素独立存在、互不影响'],
    correctIndex: 3,
    explanation: '自然地理环境是由大气、水、岩石、生物、土壤、地形等要素组成的整体，各要素相互作用、相互影响，具有整体性，而非独立存在。',
    relatedKnowledgeId: 'bio-kp-001',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-002',
    question: '从赤道向两极的地域分异规律是以什么为基础的？',
    options: ['水分', '热量', '地形', '土壤'],
    correctIndex: 1,
    explanation: '从赤道到两极的地域分异规律（纬度地带性）是以热量为基础的，由于太阳辐射从赤道向两极递减，导致自然带沿纬度方向更替。',
    relatedKnowledgeId: 'bio-kp-002',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-003',
    question: '从沿海到内陆的地域分异在哪个地区表现最为明显？',
    options: ['低纬度地区', '中纬度地区', '高纬度地区', '赤道地区'],
    correctIndex: 1,
    explanation: '从沿海到内陆的地域分异（经度地带性）在中纬度地区表现最为明显，因为中纬度地区大陆广阔，沿海到内陆的水分差异大。',
    relatedKnowledgeId: 'bio-kp-003',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-004',
    question: '山地垂直自然带谱最复杂的山地应该是？',
    options: ['纬度低、海拔高的山地', '纬度高、海拔低的山地', '纬度低、海拔低的山地', '纬度高、海拔高的山地'],
    correctIndex: 0,
    explanation: '山地垂直带谱的复杂程度取决于纬度和海拔。纬度越低、海拔越高，垂直带谱越复杂。因为基带是热带植被，向上依次更替，带数多。',
    relatedKnowledgeId: 'bio-kp-004',
    category: 'biology',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-005',
    question: '关于雪线的说法，正确的是？',
    options: ['迎风坡雪线高', '向阳坡雪线高', '降水多的山坡雪线高', '气温低的山坡雪线高'],
    correctIndex: 1,
    explanation: '雪线是常年积雪的下限。向阳坡气温高，雪线高；迎风坡降水多（降雪多），雪线低。降水量的影响往往超过气温的影响。',
    relatedKnowledgeId: 'bio-kp-004',
    category: 'biology',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-urb-001',
    question: '城市中最广泛的土地利用方式是？',
    options: ['商业区', '工业区', '住宅区', '文教区'],
    correctIndex: 2,
    explanation: '住宅区是城市最基本的功能区，也是城市中最广泛的土地利用方式，一般占城市用地的40%-60%。',
    relatedKnowledgeId: 'urb-kp-001',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-002',
    question: '商业区多位于市中心或交通干线两侧的主要原因是？',
    options: ['地租便宜', '接近最大消费人群，交通便利', '环境优美', '劳动力丰富'],
    correctIndex: 1,
    explanation: '商业区布局遵循市场最优和交通最优原则，需要接近最大消费人群和便利的交通，因此多位于市中心、街角路口或交通干线两侧。',
    relatedKnowledgeId: 'urb-kp-001',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-003',
    question: '衡量城市化水平的最重要标志是？',
    options: ['城市人口数量', '城市用地规模', '城市人口占总人口的比重', '城市GDP总量'],
    correctIndex: 2,
    explanation: '城市化有三个标志：城市人口增加、城市人口比重上升、城市用地规模扩大。其中城市人口占总人口的比重是衡量城市化水平的最重要指标。',
    relatedKnowledgeId: 'urb-kp-002',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-004',
    question: '发达国家出现逆城市化现象的原因不包括？',
    options: ['城市环境质量下降', '乡村和小城镇基础设施逐步完善', '城市中心区房价高、交通拥挤', '大城市经济发展停滞'],
    correctIndex: 3,
    explanation: '逆城市化不是大城市经济发展停滞，而是城市人口向乡村和小城镇回流。原因包括城市环境质量下降、乡村基础设施完善、交通通信发展等。',
    relatedKnowledgeId: 'urb-kp-002',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-005',
    question: '河流对城市区位的主要影响有？',
    options: ['只提供水源', '只提供运输功能', '提供水源和运输功能', '只提供防卫功能'],
    correctIndex: 2,
    explanation: '河流对城市区位的影响主要体现在两个方面：一是供水功能，为城市提供生产生活用水；二是运输功能，提供便利的水运条件。',
    relatedKnowledgeId: 'urb-kp-003',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-006',
    question: '关于中心地理论，说法正确的是？',
    options: ['等级越高的中心地数量越多', '等级越高的中心地服务范围越小', '等级越低的中心地相距越近', '等级越低的中心地服务种类越多'],
    correctIndex: 2,
    explanation: '中心地理论中，等级越高，数量越少、服务范围越大、相距越远、服务种类越多；等级越低，数量越多、服务范围越小、相距越近、服务种类越少。',
    relatedKnowledgeId: 'urb-kp-005',
    category: 'urban',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-agr-001',
    question: '决定农业生产类型和规模的最主要因素是？',
    options: ['气候', '地形', '市场需求', '政策'],
    correctIndex: 2,
    explanation: '市场需求最终决定了农业生产的类型和规模。市场价格的变化会引导农民调整种植结构和生产规模。',
    relatedKnowledgeId: 'agr-kp-001',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-002',
    question: '季风水田农业主要分布在？',
    options: ['亚洲季风区', '非洲热带草原区', '南美洲热带雨林区', '欧洲温带海洋气候区'],
    correctIndex: 0,
    explanation: '季风水田农业主要分布在东亚、东南亚、南亚的季风气候区，这些地区夏季高温多雨，雨热同期，适合水稻生长，劳动力丰富。',
    relatedKnowledgeId: 'agr-kp-002',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-003',
    question: '下列关于季风水田农业的特点，错误的是？',
    options: ['小农经营', '单产高、商品率高', '机械化和科技水平低', '水利工程量大'],
    correctIndex: 1,
    explanation: '季风水田农业的特点是：小农经营、单位面积产量高但商品率低（自给为主）、机械化和科技水平低、水利工程量大。',
    relatedKnowledgeId: 'agr-kp-002',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-004',
    question: '商品谷物农业的基本特征是？',
    options: ['生产规模小、商品率高', '生产规模大、机械化水平高、商品率高', '生产规模大、商品率低', '精耕细作、单产高'],
    correctIndex: 1,
    explanation: '商品谷物农业是面向市场的农业地域类型，基本特征是生产规模大、机械化程度高、商品率高。典型代表是美国中部平原的小麦和玉米带。',
    relatedKnowledgeId: 'agr-kp-003',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-005',
    question: '澳大利亚混合农业的优点不包括？',
    options: ['农场是良性的农业生态系统', '农民可有效利用时间安排农事活动', '农业生产具有很大的灵活性和对市场的适应性', '投入劳动力多、精耕细作'],
    correctIndex: 3,
    explanation: '澳大利亚混合农业（小麦-牧羊带）的优点包括：良性农业生态系统、有效安排农事、灵活应对市场。混合农业规模大、机械化水平高，不是精耕细作。',
    relatedKnowledgeId: 'agr-kp-005',
    category: 'agriculture',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-006',
    question: '大牧场放牧业最主要的自然区位条件是？',
    options: ['高度发达的工业', '干旱半干旱气候、草场广阔', '地广人稀', '便利的交通'],
    correctIndex: 1,
    explanation: '大牧场放牧业分布在干旱半干旱气候区，这些地区植被稀疏，不适宜经营种植业，只能用于放牧牲畜。地广人稀和交通便利是社会经济条件。',
    relatedKnowledgeId: 'agr-kp-004',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-atm-007',
    question: '太阳活动对地球的影响不包括？',
    options: ['影响无线电短波通信', '产生磁暴现象', '导致全球气候变暖', '产生极光现象'],
    correctIndex: 2,
    explanation: '太阳活动（耀斑、日珥等）会影响无线电通信、产生磁暴、极光等。全球气候变暖主要是人类活动和温室气体排放导致的，与太阳活动关系不大。',
    relatedKnowledgeId: 'atm-kp-001',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-008',
    question: '一天中气温最高值出现在？',
    options: ['太阳高度最高的正午', '午后2时左右', '日落时分', '午后1时左右'],
    correctIndex: 1,
    explanation: '大气的主要热源是地面辐射，而非太阳辐射。午后地面把热量传给大气需要一个过程，约在午后2时左右，气温达到一天中的最高值。',
    relatedKnowledgeId: 'atm-kp-001',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-009',
    question: '关于大气层受热过程的正确顺序是？',
    options: ['太阳短波辐射→地面吸收→地面长波辐射→大气吸收→大气逆辐射', '太阳短波辐射→大气吸收→地面吸收→地面长波辐射→大气逆辐射', '太阳短波辐射→大气散射→地面吸收→地面长波辐射→大气逆辐射', '太阳短波辐射→大气反射→地面吸收→地面长波辐射→大气吸收'],
    correctIndex: 0,
    explanation: '大气受热过程的正确顺序：太阳短波辐射穿过大气层，大部分被地面吸收；地面升温后以长波辐射形式向外放热；大气吸收地面长波辐射；大气以大气逆辐射形式将热量返还地面。',
    relatedKnowledgeId: 'atm-kp-002',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-010',
    question: '引起大气运动的根本原因是？',
    options: ['海陆分布不均', '太阳辐射在地球表面分布不均', '气压带分布不均', '季风环流'],
    correctIndex: 1,
    explanation: '太阳辐射在地球表面分布不均（低纬度多、高纬度少）是大气运动的根本原因，导致了高低纬度间的热量差异，进而形成大气环流和各种风系。',
    relatedKnowledgeId: 'atm-kp-003',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-011',
    question: '关于热力环流的说法，正确的是？',
    options: ['气温高的地方气压一定高', '热力环流中，近地面气温低的地方盛行上升气流', '热力环流中，高空与近地面的气压状况相反', '等压面凸起的地方一定是低压区'],
    correctIndex: 2,
    explanation: '热力环流中，近地面受热空气膨胀上升形成低压，对应高空空气堆积形成高压；近地面冷却空气收缩下沉形成高压，对应高空空气下沉形成低压。因此高空与近地面的气压状况相反。',
    relatedKnowledgeId: 'atm-kp-003',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-012',
    question: '关于三圈环流的说法，正确的是？',
    options: ['低纬环流圈的信风是东南风', '中纬环流圈又称费雷尔环流圈', '高纬环流圈是极地东风与中纬西风相遇形成极锋', '副热带高气压带是动力原因形成的下沉气流'],
    correctIndex: 3,
    explanation: '副热带高气压带是由来自赤道上空的气流在副热带地区堆积下沉形成的，属于动力型高压。信风在北半球是东北风，在南半球是东南风。',
    relatedKnowledgeId: 'atm-kp-004',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-013',
    question: '南亚季风形成的主要因素是？',
    options: ['海陆热力性质差异和气压带风带的季节移动', '只有海陆热力性质差异', '只有气压带风带的季节移动', '地形起伏的影响'],
    correctIndex: 0,
    explanation: '南亚季风由两个因素共同作用：海陆热力性质差异（冬季大陆降温快形成高压，夏季海洋升温慢形成低压）和气压带风带的季节移动（夏季赤道低压北移，加强了西南季风）。',
    relatedKnowledgeId: 'atm-kp-005',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-014',
    question: '暖锋过境时，常出现的天气现象是？',
    options: ['气温急剧下降，气压急剧上升', '出现连续性降水或雾', '天气晴朗，风力加大', '狂风暴雨，电闪雷鸣'],
    correctIndex: 1,
    explanation: '暖锋是暖气团主动向冷气团移动，暖气团爬升到冷气团之上，水汽冷却凝结，形成连续性降水或雾。冷锋过境才会出现急剧的天气变化。',
    relatedKnowledgeId: 'atm-kp-006',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-015',
    question: '关于气旋与反气旋的说法，正确的是？',
    options: ['气旋控制下天气晴朗', '反气旋控制下天气阴雨', '北半球气旋呈逆时针方向旋转', '南半球反气旋呈逆时针方向旋转'],
    correctIndex: 2,
    explanation: '气旋（低压）盛行上升气流，多阴雨天气；反气旋（高压）盛行下沉气流，天气晴朗。北半球气旋、反气旋分别呈逆时针、顺时针方向旋转；南半球相反。',
    relatedKnowledgeId: 'atm-kp-006',
    category: 'atmosphere',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-atm-016',
    question: '造成"忽冷忽热"天气的是哪种天气系统？',
    options: ['暖锋', '冷锋', '准静止锋', '气旋'],
    correctIndex: 1,
    explanation: '冷锋过境时，冷气团快速替代暖气团，导致气温急剧下降、风力骤然增大，常出现雷雨、大风等剧烈天气。"忽冷忽热"正是冷锋过境前后温度变化的体现。',
    relatedKnowledgeId: 'atm-kp-006',
    category: 'atmosphere',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('atmosphere')
  },
  {
    id: 'q-hydro-007',
    question: '自然界最活跃的水体是？',
    options: ['海洋水', '冰川水', '大气水', '河流水'],
    correctIndex: 2,
    explanation: '大气水虽然数量最少，但循环速度快、更新快，是自然界最活跃的水体。大气水是联系陆地水、海洋水的纽带，在水循环中起着重要作用。',
    relatedKnowledgeId: 'hydro-kp-001',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-008',
    question: '下列关于水循环的说法，正确的是？',
    options: ['水循环只发生在海洋和陆地之间', '跨流域调水是人类影响水循环的唯一方式', '水汽输送是连接陆地水与海洋水的桥梁', '植被破坏会减少蒸发量，减缓水循环'],
    correctIndex: 2,
    explanation: '水汽输送把海洋上空的水汽输送到陆地上空，是连接海洋水与陆地水的重要环节。跨流域调水只是人类影响水循环的一种方式，植被破坏会减少蒸散发，但也会影响降水和下渗。',
    relatedKnowledgeId: 'hydro-kp-001',
    category: 'hydrology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-009',
    question: '我国东部河流的补给主要来源于？',
    options: ['冰川融水', '大气降水', '地下水', '季节性积雪融水'],
    correctIndex: 1,
    explanation: '我国东部属于季风气候区，受夏季风影响，大气降水是河流的主要补给来源。雨季集中在夏秋季节，与河流汛期一致。',
    relatedKnowledgeId: 'hydro-kp-002',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-010',
    question: '河流的汛期是指？',
    options: ['河流流量最大的时期', '河水水位上涨的时期', '河流结冰的时期', '河流含沙量最大的时期'],
    correctIndex: 1,
    explanation: '汛期是指江河季节性涨水的时期，主要与补给水源的季节变化有关。我国东部河流的汛期在夏秋季节（雨水补给为主），东北河流有春汛（积雪融水）和夏汛（雨水）。',
    relatedKnowledgeId: 'hydro-kp-002',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-011',
    question: '决定河流流量大小的主要因素是？',
    options: ['地形起伏', '流域面积和补给量', '河道弯曲程度', '含沙量大小'],
    correctIndex: 1,
    explanation: '河流流量取决于补给量（降水、融水等）和流域面积（汇水范围）。流域面积越大，补给来源越多，流量越大。',
    relatedKnowledgeId: 'hydro-kp-002',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-012',
    question: '河流中沙洲、三角洲形成的主要外力作用是？',
    options: ['流水侵蚀', '流水搬运', '流水堆积', '风力堆积'],
    correctIndex: 2,
    explanation: '河流携带的泥沙在流速减缓时堆积下来，形成沙洲和三角洲。三角洲是河流在入海口或河口处堆积形成的典型地貌。',
    relatedKnowledgeId: 'hydro-kp-003',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-013',
    question: '世界洋流的主要动力是？',
    options: ['地转偏向力', '盛行风', '密度差异', '潮汐作用'],
    correctIndex: 1,
    explanation: '盛行风是驱动洋流运动的主要动力。信风、西风等定向风吹拂海面，形成风海流。北大西洋暖流、北太平洋暖流等都是西风吹拂形成的。',
    relatedKnowledgeId: 'hydro-kp-004',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-014',
    question: '寒流对沿岸气候的影响是？',
    options: ['增温增湿', '降温减湿', '降温增湿', '增温减湿'],
    correctIndex: 1,
    explanation: '寒流流经沿岸地区时，会使沿岸气温降低，空气变得干燥。寒流就像陆地上的"冷风机"，降温减湿作用明显。典型如秘鲁寒流使南美西海岸形成热带沙漠气候。',
    relatedKnowledgeId: 'hydro-kp-005',
    category: 'hydrology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-015',
    question: '纽芬兰渔场、日本渔场、北海渔场形成的共同原因是？',
    options: ['上升流带来丰富营养物质', '寒暖流交汇', '陆地径流带来营养物质', '大陆架海区'],
    correctIndex: 1,
    explanation: '纽芬兰渔场（拉布拉多寒流与墨西哥湾暖流交汇）、日本渔场（日本暖流与千岛寒流交汇）、北海渔场（北大西洋暖流与北冰洋南下冷水交汇）的形成都是寒暖流交汇的结果。',
    relatedKnowledgeId: 'hydro-kp-005',
    category: 'hydrology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-hydro-016',
    question: '关于水循环地理意义的说法，错误的是？',
    options: ['水循环使陆地淡水资源不断更新', '水循环促进能量交换和物质迁移', '水循环塑造地表形态', '水循环会导致海平面持续上升'],
    correctIndex: 3,
    explanation: '水循环使陆地淡水资源不断更新，促进地球各圈层之间的能量交换和物质迁移，并通过侵蚀、堆积等作用塑造地表形态。海平面上升主要是全球变暖导致冰川融化和海水热膨胀的结果。',
    relatedKnowledgeId: 'hydro-kp-001',
    category: 'hydrology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('hydrology')
  },
  {
    id: 'q-geo-007',
    question: '内力作用的表现形式主要包括？',
    options: ['风化、侵蚀、搬运、堆积', '岩浆活动、地壳运动、变质作用', '地震、火山、崩塌、滑坡', '流水、风力、冰川、海浪作用'],
    correctIndex: 1,
    explanation: '内力作用的能量来自地球内部，主要表现形式有地壳运动（构造运动）、岩浆活动、变质作用。外力作用包括风化、侵蚀、搬运、堆积等。',
    relatedKnowledgeId: 'geo-kp-001',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-008',
    question: '板块构造学说认为，地球岩石圈分为？',
    options: ['七大洲和四大洋', '六大板块', '若干小板块', '大陆板块和海洋板块'],
    correctIndex: 1,
    explanation: '地球岩石圈被构造带（海岭、岛弧、海沟等）分割成六大板块：太平洋板块、亚欧板块、非洲板块、美洲板块、印度洋板块、南极洲板块。',
    relatedKnowledgeId: 'geo-kp-002',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-009',
    question: '红海和东非大裂谷的形成原因是？',
    options: ['板块碰撞挤压', '板块张裂拉伸', '地震活动', '火山喷发'],
    correctIndex: 1,
    explanation: '红海是非洲板块与印度洋板块张裂形成的，代表了板块生长的过程。东非大裂谷是大陆张裂的典型代表，未来的发展趋势是形成新的海洋。',
    relatedKnowledgeId: 'geo-kp-002',
    category: 'geomorphology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-010',
    question: '下列地貌中，由断层构造形成的是？',
    options: ['背斜山、向斜谷', '地垒山、地堑谷', '褶皱山、断块山', '火山、熔岩高原'],
    correctIndex: 1,
    explanation: '地垒是两个断层之间的岩块相对上升形成的，常形成块状山地（断块山）；地堑是两个断层之间的岩块相对下降形成的，常形成谷地或低地。',
    relatedKnowledgeId: 'geo-kp-003',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-011',
    question: '下列地质作用中，属于外力作用的是？',
    options: ['地震作用', '岩浆入侵', '风化作用', '变质作用'],
    correctIndex: 2,
    explanation: '外力作用是指地球外部的力量对地表形态的改变，主要包括风化、侵蚀、搬运、堆积等。风化是岩石在地表或接近地表处因温度变化、水、大气等因素的作用而破碎。',
    relatedKnowledgeId: 'geo-kp-001',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-012',
    question: '下列地貌中，属于流水侵蚀地貌的是？',
    options: ['冲积扇、三角洲', '河谷峡谷、V型谷', '沙丘、风蚀蘑菇', '冰斗、U型谷'],
    correctIndex: 1,
    explanation: '流水侵蚀地貌包括V型谷、河谷峡谷、瀑布等。冲积扇和三角洲是流水堆积地貌；沙丘和风蚀蘑菇是风力侵蚀地貌；冰斗和U型谷是冰川侵蚀地貌。',
    relatedKnowledgeId: 'geo-kp-003',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-013',
    question: '喀斯特地貌形成的岩石条件是？',
    options: ['花岗岩', '玄武岩', '石灰岩', '砂岩'],
    correctIndex: 2,
    explanation: '喀斯特地貌主要发育在可溶性岩石（石灰岩、白云岩等）地区。石灰岩的主要成分是碳酸钙，能被含有二氧化碳的水溶蚀，形成溶洞、峰林等喀斯特地貌。',
    relatedKnowledgeId: 'geo-kp-005',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-014',
    question: '下列地貌中，属于风力堆积地貌的是？',
    options: ['风蚀洼地、风蚀城堡', '沙丘、新月形沙丘', '戈壁、荒漠', '雅丹地貌'],
    correctIndex: 1,
    explanation: '沙丘是风力堆积作用形成的典型地貌，新月形沙丘是最常见的形态。风蚀洼地、风蚀城堡、雅丹地貌都是风力侵蚀地貌。',
    relatedKnowledgeId: 'geo-kp-006',
    category: 'geomorphology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-015',
    question: '关于河流地貌的说法，正确的是？',
    options: ['河流上游以堆积作用为主', '河流中游以侵蚀作用为主', '河流出山口形成冲积扇', '入海口只形成三角洲'],
    correctIndex: 2,
    explanation: '河流上游流速快，以下蚀为主，形成V型谷；中游侧蚀为主，河道变宽；出山口流速骤减，泥沙堆积形成冲积扇；入海口形成三角洲。',
    relatedKnowledgeId: 'geo-kp-003',
    category: 'geomorphology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-geo-016',
    question: '下列地形中，外力作用占主导的是？',
    options: ['黄土高原千沟万壑', '青藏高原', '喜马拉雅山脉', '华北平原'],
    correctIndex: 0,
    explanation: '黄土高原千沟万壑的地貌是流水侵蚀（外力作用）造成的。黄土土质疏松、植被破坏、夏季降水集中等因素加剧了侵蚀。青藏高原和喜马拉雅山是内力作用（地壳运动）形成的，华北平原是内力与外力共同作用的结果。',
    relatedKnowledgeId: 'geo-kp-001',
    category: 'geomorphology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('geomorphology')
  },
  {
    id: 'q-bio-006',
    question: '自然地理环境的两个最基本的特征是？',
    options: ['差异性和整体性', '复杂性和多样性', '稳定性和变化性', '区域性和关联性'],
    correctIndex: 0,
    explanation: '自然地理环境的两个最基本的特征是整体性和差异性。整体性是指各自然要素相互联系、相互影响；差异性是指不同地区自然环境存在差异。',
    relatedKnowledgeId: 'bio-kp-001',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-007',
    question: '从赤道向两极的自然带更替主要体现了自然环境的？',
    options: ['整体性', '纬度地带性', '经度地带性', '垂直地带性'],
    correctIndex: 1,
    explanation: '从赤道向两极，随着太阳辐射热量减少，自然环境呈带状分布，这体现了纬度地带性规律。',
    relatedKnowledgeId: 'bio-kp-002',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-008',
    question: '从沿海向内陆的自然带变化主要受什么因素影响？',
    options: ['热量', '水分', '地形', '土壤'],
    correctIndex: 1,
    explanation: '从沿海向内陆，随着距海远近不同，水分条件发生显著变化，导致自然带从沿海的森林向内陆的草原、荒漠更替，这体现了经度地带性（干湿度地带性）规律。',
    relatedKnowledgeId: 'bio-kp-003',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-009',
    question: '山地垂直自然带谱的基带取决于？',
    options: ['山体海拔', '山体坡度', '山体所在的纬度位置', '山体走向'],
    correctIndex: 2,
    explanation: '山地垂直自然带谱的基带（最下面的自然带）取决于山体所在的纬度位置，反映了当地的水平自然带。基带以上各自然带取决于海拔和相对高度。',
    relatedKnowledgeId: 'bio-kp-004',
    category: 'biology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-010',
    question: '乞力马扎罗山从山麓到山顶的自然带依次是？',
    options: ['热带雨林带→温带落叶阔叶林带→亚寒带针叶林带→冰雪带', '热带雨林带→热带草原带→高山草甸带→冰雪带', '热带草原带→热带荒漠带→高山草甸带→冰雪带', '亚热带常绿硬叶林带→温带草原带→高山灌丛带→冰雪带'],
    correctIndex: 1,
    explanation: '乞力马扎罗山位于赤道附近，山麓是热带草原带，随着海拔升高，依次出现亚热带常绿阔叶林、高山草甸、高山荒漠、冰雪带等。',
    relatedKnowledgeId: 'bio-kp-004',
    category: 'biology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-011',
    question: '下列自然带中，热量条件最优越的是？',
    options: ['亚寒带针叶林带', '温带落叶阔叶林带', '亚热带常绿阔叶林带', '热带雨林带'],
    correctIndex: 3,
    explanation: '热带雨林带位于赤道附近，终年高温多雨，是热量和水分条件最优越的地区，生物种类繁多，生产力最高。',
    relatedKnowledgeId: 'bio-kp-002',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-012',
    question: '自然带明显呈南北对称分布的大洲是？',
    options: ['亚洲', '非洲', '北美洲', '南美洲'],
    correctIndex: 1,
    explanation: '非洲大陆赤道穿过中部，南北对称分布着热带雨林带、热带草原带、热带沙漠带、亚热带常绿硬叶林带等，纬度地带性规律体现最为典型。',
    relatedKnowledgeId: 'bio-kp-002',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-013',
    question: '关于地带性规律的说法，正确的是？',
    options: ['纬度地带性在低纬和高纬地区表现最明显', '经度地带性在亚欧大陆东西两岸表现最明显', '垂直地带性在低纬度高山地区表现最典型', '所有山地都有完整的垂直自然带谱'],
    correctIndex: 2,
    explanation: '垂直地带性在低纬度高山地区表现最典型，因为相对高度大，水热条件变化显著。纬度地带性在中纬度表现最明显；经度地带性在中纬度大陆内部表现最明显；不是所有山地都有完整的垂直带谱。',
    relatedKnowledgeId: 'bio-kp-004',
    category: 'biology',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-014',
    question: '自然地理环境整体性原理的体现不包括？',
    options: ['亚马逊热带雨林破坏影响全球气候', '西北内陆荒漠化加剧', '黄土高原水土流失影响黄河含沙量', '厄尔尼诺现象导致全球气候异常'],
    correctIndex: 3,
    explanation: '整体性原理强调各自然要素之间的相互联系、相互影响。亚马逊雨林破坏、荒漠化、水土流失都是陆地自然环境内部要素变化的影响。厄尔尼诺是海洋-大气相互作用现象，属于气候异常，不直接体现陆地自然环境的整体性。',
    relatedKnowledgeId: 'bio-kp-001',
    category: 'biology',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-015',
    question: '关于非地带性现象的说法，正确的是？',
    options: ['赤道穿过的东非高原是热带雨林带', '南美安第斯山脉南端东侧是温带森林', '马达加斯加岛东侧是热带雨林', '澳大利亚大陆东北部是热带草原'],
    correctIndex: 2,
    explanation: '马达加斯加岛东侧受暖流和东南信风迎风坡影响，形成热带雨林（属于非地带性）。赤道穿过的东非高原是热带草原带（因海拔高气温低）；安第斯山脉南端西侧是温带森林；澳大利亚东北部是热带雨林。',
    relatedKnowledgeId: 'bio-kp-001',
    category: 'biology',
    difficulty: '拔高',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-bio-016',
    question: '热带雨林带的典型特征是？',
    options: ['终年高温，分干湿两季', '植物种类丰富，垂直结构复杂', '以草原为主，散布着稀树', '植物叶片宽阔，有季相变化'],
    correctIndex: 1,
    explanation: '热带雨林终年高温多雨，没有明显的季节变化。植物种类极其丰富，植被高大茂密，垂直分层现象明显。热带草原才是终年高温、分干湿两季，以草本植物为主，散布着稀树。',
    relatedKnowledgeId: 'bio-kp-002',
    category: 'biology',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('biology')
  },
  {
    id: 'q-urb-007',
    question: '城市内部空间结构的主要影响因素不包括？',
    options: ['经济因素', '历史因素', '社会因素', '地形因素'],
    correctIndex: 3,
    explanation: '城市内部空间结构主要受经济因素（地租高低）、历史因素（早期建设）、社会因素（收入、知名度等）影响。地形因素一般对城市选址影响较大，对城市内部结构影响相对较小。',
    relatedKnowledgeId: 'urb-kp-001',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-008',
    question: '地租水平最高的地区通常位于？',
    options: ['城市中心', '交通干线交汇处', '城市边缘', '工业区'],
    correctIndex: 0,
    explanation: '城市中心交通便利、人流量大、市场广阔，地租水平最高。随着距城市中心距离增加，地租逐渐下降。商业区支付地租能力最强，多位于市中心。',
    relatedKnowledgeId: 'urb-kp-001',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-009',
    question: '发达国家城市化进程的特点是？',
    options: ['城市化速度快', '城市化水平高，出现逆城市化', '大量农村人口涌入城市', '城市环境质量下降'],
    correctIndex: 1,
    explanation: '发达国家城市化起步早，目前城市化水平高（通常超过70%），发展速度放缓，甚至出现逆城市化现象（人口向郊区和农村回流）。发展中国家城市化速度快，但城市化水平相对较低。',
    relatedKnowledgeId: 'urb-kp-002',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-010',
    question: '发展中国家城市化过程中存在的问题是？',
    options: ['逆城市化现象', '城市环境质量改善', '就业困难、住房紧张、社会秩序混乱', '城市人口老龄化'],
    correctIndex: 2,
    explanation: '发展中国家城市化过程中存在"虚假城市化"现象，城市化速度超过工业化和经济发展速度，导致就业困难、住房紧张、基础设施不足、社会秩序混乱等问题。',
    relatedKnowledgeId: 'urb-kp-002',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-011',
    question: '影响城市功能区形成的因素主要是？',
    options: ['政府的城市规划', '地租高低和历史因素', '居民的生活习惯', '城市绿化水平'],
    correctIndex: 1,
    explanation: '城市功能分区主要受地租高低（经济因素）和历史因素影响。付租能力强的功能区（如商业区）占据市中心，付租能力弱的功能区（如工业、住宅）位于城市外围。',
    relatedKnowledgeId: 'urb-kp-001',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-012',
    question: '关于城市等级与服务范围的叙述，正确的是？',
    options: ['城市等级越高，服务范围越小', '城市等级越低，服务种类越少', '高等级城市数量多，低等级城市数量少', '相邻高等级城市的服务范围一定不重叠'],
    correctIndex: 1,
    explanation: '城市等级越高，服务范围越大，服务种类越多，数量越少。相邻高等级城市的服务范围往往存在重叠，居民可以选择最近的高等级城市获得服务。',
    relatedKnowledgeId: 'urb-kp-005',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-013',
    question: '下列地区中，城市分布最密集的是？',
    options: ['青藏高原', '内蒙古高原', '长江中下游平原', '塔里木盆地'],
    correctIndex: 2,
    explanation: '长江中下游平原地形平坦、土壤肥沃、水源充足、交通便利，城市分布最密集。青藏高原、内蒙古高原、塔里木盆地自然条件较差，城市分布稀疏。',
    relatedKnowledgeId: 'urb-kp-003',
    category: 'urban',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-014',
    question: '影响城市形成和发展的主要区位因素是？',
    options: ['地形、气候、河流', '矿产、政治、军事', '地形、气候、河流、自然资源', '交通、宗教、军事'],
    correctIndex: 2,
    explanation: '影响城市形成和发展的区位因素包括自然因素（地形、气候、河流、自然资源等）和社会经济因素（交通、政治、军事、宗教等）。其中自然因素是基础，社会经济因素起主导作用。',
    relatedKnowledgeId: 'urb-kp-003',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-015',
    question: '关于城市化的说法，正确的是？',
    options: ['城市化就是城市人口比重上升', '城市化会必然导致城市环境恶化', '发达国家城市化速度仍然很快', '城市化水平与经济发展水平相互促进'],
    correctIndex: 3,
    explanation: '城市化是人口向城市集聚、产业向城市转移、城市用地规模扩大的过程。城市化水平与经济发展相互促进、协调发展。城市化不必然导致环境恶化，关键在于合理规划与管理。',
    relatedKnowledgeId: 'urb-kp-002',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-urb-016',
    question: '现代城市发展的新趋势是？',
    options: ['城市郊区化', '逆城市化', '都市圈和城市群', '单一功能城市'],
    correctIndex: 2,
    explanation: '现代城市发展的新趋势是都市圈和城市群的出现，即在一定区域内，若干个不同等级、不同类型的城市围绕一个或多个核心城市形成的集合体。城市郊区化和逆城市化是城市化后期出现的现象。',
    relatedKnowledgeId: 'urb-kp-002',
    category: 'urban',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('urban')
  },
  {
    id: 'q-agr-007',
    question: '乳畜业的主要分布地区是？',
    options: ['温带大陆性气候区', '城市郊区和乳畜业发达地区', '热带雨林气候区', '地中海气候区'],
    correctIndex: 1,
    explanation: '乳畜业主要分布在北美五大湖周围、西欧、中欧、澳大利亚、新西兰等城市郊区和乳畜业发达地区。这些地区气候温凉多雨，适合多汁牧草生长，同时靠近消费市场。',
    relatedKnowledgeId: 'agr-kp-004',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-008',
    question: '水稻种植业的特点不包括？',
    options: ['小农经营', '单产高、商品率高', '机械化水平低', '水利工程量大'],
    correctIndex: 1,
    explanation: '水稻种植业的特点：小农经营、单产高但商品率低（以自给为主）、机械化水平低、水利工程量大。水稻种植业是自给农业，不是商品农业。',
    relatedKnowledgeId: 'agr-kp-002',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-009',
    question: '影响农业生产的自然条件包括？',
    options: ['气候、地形、土壤、水源', '市场、交通、政策、科技', '劳动力、资金、机械', '以上都是'],
    correctIndex: 0,
    explanation: '影响农业生产的自然条件包括气候（热量、光照、水分）、地形、土壤、水源等。社会经济条件包括市场、交通、政策、科技、劳动力、资金等。',
    relatedKnowledgeId: 'agr-kp-001',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-010',
    question: '关于农业地域类型的叙述，正确的是？',
    options: ['热带种植园农业主要种植粮食作物', '商品谷物农业是自给农业', '大牧场放牧业主要分布在发达国家', '混合农业是种植业与畜牧业混合'],
    correctIndex: 3,
    explanation: '热带种植园农业以经济作物为主（如橡胶、咖啡、可可等）；商品谷物农业是面向市场的商品农业；大牧场放牧业主要分布在干旱半干旱地区的发展中国家；混合农业是种植业与畜牧业有机结合的农业地域类型。',
    relatedKnowledgeId: 'agr-kp-005',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-011',
    question: '季风水田农业主要分布在亚洲的原因是？',
    options: ['地形复杂多样', '季风气候高温多雨，雨热同期，水稻种植历史悠久', '人口稀少，土地广阔', '科技水平高'],
    correctIndex: 1,
    explanation: '亚洲季风水田农业分布的原因是：季风气候高温多雨、雨热同期的气候条件适合水稻生长；人口密集、劳动力丰富；水稻种植历史悠久、经验丰富；地形以平原为主、水稻种植基础好。',
    relatedKnowledgeId: 'agr-kp-002',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-012',
    question: '商品谷物农业的代表性地区是？',
    options: ['东亚、东南亚', '南亚', '美国中部平原、澳大利亚墨累-达令盆地', '阿根廷潘帕斯草原'],
    correctIndex: 2,
    explanation: '商品谷物农业以生产商品粮为主，主要分布在美国中部平原（小麦、玉米）、加拿大、阿根廷、澳大利亚、俄罗斯等地。东亚、东南亚是季风水田农业；阿根廷潘帕斯草原是大牧场放牧业。',
    relatedKnowledgeId: 'agr-kp-003',
    category: 'agriculture',
    difficulty: '基础',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-013',
    question: '关于农业区位选择的说法，正确的是？',
    options: ['城市郊区的乳畜业靠近消费市场', '丘陵地区发展种植业', '干旱地区发展水稻种植', '城市中心发展粮食种植'],
    correctIndex: 0,
    explanation: '城市郊区的乳畜业靠近消费市场，产品不便于长距离运输，应接近市场。丘陵地区适合发展林果业；干旱地区缺水，不适合水稻种植；城市中心地价高，适合商业，不适合粮食种植。',
    relatedKnowledgeId: 'agr-kp-001',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-014',
    question: '阿根廷潘帕斯草原大牧场放牧业的区位优势不包括？',
    options: ['气候温和，草类茂盛', '地广人稀，土地租金低', '距海港近，交通便利', '人口密集，劳动力丰富'],
    correctIndex: 3,
    explanation: '潘帕斯草原的区位优势：气候温和、草类茂盛（自然条件）；地广人稀、土地租金低（社会经济条件）；距海港近、交通便利、便于牛肉出口。人口密集、劳动力丰富不是其优势条件。',
    relatedKnowledgeId: 'agr-kp-004',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-015',
    question: '影响乳畜业分布的主要区位因素是？',
    options: ['热量', '光照', '市场和饲料', '地形'],
    correctIndex: 2,
    explanation: '乳畜业需要新鲜牛奶和乳制品，不宜长距离运输，因此应布局在城市近郊。同时需要充足的饲料供应，适宜的气候条件（温凉湿润）有利于多汁牧草生长。',
    relatedKnowledgeId: 'agr-kp-004',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  },
  {
    id: 'q-agr-016',
    question: '关于农业可持续发展的措施，正确的是？',
    options: ['大量使用农药化肥提高产量', '围湖造田，扩大种植面积', '发展生态农业，推广农业技术', '陡坡开垦，增加耕地面积'],
    correctIndex: 2,
    explanation: '农业可持续发展应：发展生态农业，减少农药化肥使用；退耕还林还草，保护生态环境；推广农业技术，提高生产效率。大量使用农药化肥、围湖造田、陡坡开垦都会破坏生态环境，不利于可持续发展。',
    relatedKnowledgeId: 'agr-kp-001',
    category: 'agriculture',
    difficulty: '中等',
    imageUrl: getCategoryImageUrl('agriculture')
  }
]

export function getQuizzesByCategory(category: KnowledgeCategory, count: number = 3): QuizQuestion[] {
  const categoryQuizzes = quizBank.filter(q => q.category === category)
  const shuffled = [...categoryQuizzes].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export function getQuizById(id: string): QuizQuestion | undefined {
  return quizBank.find(q => q.id === id)
}

export interface QuizFilter {
  categories?: KnowledgeCategory[]
  difficulties?: ('基础' | '中等' | '拔高')[]
}

export function getQuizzesByFilter(filter: QuizFilter, count: number): QuizQuestion[] {
  let filtered = [...quizBank]
  
  if (filter.categories && filter.categories.length > 0) {
    filtered = filtered.filter(q => filter.categories!.includes(q.category))
  }
  
  if (filter.difficulties && filter.difficulties.length > 0) {
    filtered = filtered.filter(q => filter.difficulties!.includes(q.difficulty))
  }
  
  const shuffled = filtered.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export function getQuizCountByFilter(filter: QuizFilter): number {
  let filtered = [...quizBank]
  
  if (filter.categories && filter.categories.length > 0) {
    filtered = filtered.filter(q => filter.categories!.includes(q.category))
  }
  
  if (filter.difficulties && filter.difficulties.length > 0) {
    filtered = filtered.filter(q => filter.difficulties!.includes(q.difficulty))
  }
  
  return filtered.length
}
