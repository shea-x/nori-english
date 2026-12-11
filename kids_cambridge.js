// 剑桥少儿启蒙体系（Cambridge Pre-A1 Starters 3-4岁低龄版）
// 8 大经典主题 · 60 核心绘本词 + 16 句 TPR 亲子互动口语 + 24 枚贴纸
window.KIDS_CAMBRIDGE = {
  units: [
    { id: 'all', name: '全部主题', emoji: '🌈' },
    { id: 'animals', name: '动物', emoji: '🐶' },
    { id: 'food', name: '食物', emoji: '🍎' },
    { id: 'colors', name: '颜色', emoji: '🎨' },
    { id: 'numbers', name: '数字', emoji: '🔢' },
    { id: 'body', name: '身体', emoji: '👀' },
    { id: 'family', name: '家人', emoji: '👨‍👩‍👧' },
    { id: 'toys', name: '玩具车', emoji: '🚗' },
    { id: 'nature', name: '自然', emoji: '☀️' }
  ],
  cards: [
    // Unit 1: 动物 (10)
    { id: 'kc1', unit: 'animals', emoji: '🐶', word: 'Dog', cn: '小狗', color: '#FFF6E0', chant: 'Woof woof! It is a dog!' },
    { id: 'kc2', unit: 'animals', emoji: '🐱', word: 'Cat', cn: '小猫', color: '#FFEBF0', chant: 'Meow! Hello little cat!' },
    { id: 'kc3', unit: 'animals', emoji: '🐼', word: 'Panda', cn: '熊猫', color: '#EEF5FF', chant: 'Look! A cute panda!' },
    { id: 'kc4', unit: 'animals', emoji: '🦆', word: 'Duck', cn: '小鸭', color: '#FFFBE0', chant: 'Quack quack! A yellow duck!' },
    { id: 'kc5', unit: 'animals', emoji: '🐘', word: 'Elephant', cn: '大象', color: '#F2EEFF', chant: 'A big, big elephant!' },
    { id: 'kc6', unit: 'animals', emoji: '🦁', word: 'Lion', cn: '狮子', color: '#FFF0E0', chant: 'Roar! It is a lion!' },
    { id: 'kc7', unit: 'animals', emoji: '🐰', word: 'Rabbit', cn: '小兔', color: '#FFF0F5', chant: 'Hop hop! Little rabbit!' },
    { id: 'kc8', unit: 'animals', emoji: '🐵', word: 'Monkey', cn: '猴子', color: '#FDF2E9', chant: 'A funny little monkey!' },
    { id: 'kc9', unit: 'animals', emoji: '🐟', word: 'Fish', cn: '小鱼', color: '#E8F7FF', chant: 'Swim swim! Little fish!' },
    { id: 'kc10', unit: 'animals', emoji: '🐦', word: 'Bird', cn: '小鸟', color: '#EBF8FF', chant: 'Fly fly! Little bird!' },

    // Unit 2: 食物与水果 (8)
    { id: 'kc11', unit: 'food', emoji: '🍎', word: 'Apple', cn: '苹果', color: '#FFEBEB', chant: 'A red apple! Yummy!' },
    { id: 'kc12', unit: 'food', emoji: '🍌', word: 'Banana', cn: '香蕉', color: '#FFFBE0', chant: 'A yellow banana!' },
    { id: 'kc13', unit: 'food', emoji: '🍓', word: 'Strawberry', cn: '草莓', color: '#FFE8F0', chant: 'Sweet red strawberry!' },
    { id: 'kc14', unit: 'food', emoji: '🍉', word: 'Watermelon', cn: '西瓜', color: '#E9FAED', chant: 'Big green watermelon!' },
    { id: 'kc15', unit: 'food', emoji: '🥛', word: 'Milk', cn: '牛奶', color: '#F1F5F9', chant: 'Drink your milk, please!' },
    { id: 'kc16', unit: 'food', emoji: '🎂', word: 'Cake', cn: '蛋糕', color: '#FFF0F6', chant: 'Happy birthday! Yummy cake!' },
    { id: 'kc17', unit: 'food', emoji: '🍞', word: 'Bread', cn: '面包', color: '#FDF3E7', chant: 'Soft warm bread!' },
    { id: 'kc18', unit: 'food', emoji: '🥚', word: 'Egg', cn: '鸡蛋', color: '#FFF9E6', chant: 'It is a little egg!' },

    // Unit 3: 彩虹颜色 (8)
    { id: 'kc19', unit: 'colors', emoji: '🔴', word: 'Red', cn: '红色', color: '#FFE5E5', chant: 'Red! Like a red apple!' },
    { id: 'kc20', unit: 'colors', emoji: '🔵', word: 'Blue', cn: '蓝色', color: '#E5F0FF', chant: 'Blue! Like the blue sky!' },
    { id: 'kc21', unit: 'colors', emoji: '🟡', word: 'Yellow', cn: '黄色', color: '#FFF9D6', chant: 'Yellow! Like the yellow sun!' },
    { id: 'kc22', unit: 'colors', emoji: '🟢', word: 'Green', cn: '绿色', color: '#E6F9EC', chant: 'Green! Like a green tree!' },
    { id: 'kc23', unit: 'colors', emoji: '🩷', word: 'Pink', cn: '粉色', color: '#FFE8F3', chant: 'Pink! Lovely pink!' },
    { id: 'kc24', unit: 'colors', emoji: '🟠', word: 'Orange', cn: '橙色', color: '#FFF0E0', chant: 'Orange! Like an orange!' },
    { id: 'kc25', unit: 'colors', emoji: '🟣', word: 'Purple', cn: '紫色', color: '#F3E8FF', chant: 'Purple! Pretty purple!' },
    { id: 'kc26', unit: 'colors', emoji: '⚪', word: 'White', cn: '白色', color: '#F8FAFC', chant: 'White! Like white snow!' },

    // Unit 4: 数字 1-10 (10)
    { id: 'kc27', unit: 'numbers', emoji: '1️⃣', word: 'One', cn: '一', color: '#EEF5FF', chant: 'One! One little finger!' },
    { id: 'kc28', unit: 'numbers', emoji: '2️⃣', word: 'Two', cn: '二', color: '#ECFDF5', chant: 'Two! Two little eyes!' },
    { id: 'kc29', unit: 'numbers', emoji: '3️⃣', word: 'Three', cn: '三', color: '#FFFBEB', chant: 'Three! One, two, three!' },
    { id: 'kc30', unit: 'numbers', emoji: '4️⃣', word: 'Four', cn: '四', color: '#FEF2F2', chant: 'Four! Four little ducks!' },
    { id: 'kc31', unit: 'numbers', emoji: '5️⃣', word: 'Five', cn: '五', color: '#F5F3FF', chant: 'Five! Give me five!' },
    { id: 'kc32', unit: 'numbers', emoji: '6️⃣', word: 'Six', cn: '六', color: '#ECFEFF', chant: 'Six! Count to six!' },
    { id: 'kc33', unit: 'numbers', emoji: '7️⃣', word: 'Seven', cn: '七', color: '#FFF7ED', chant: 'Seven! Seven colors in a rainbow!' },
    { id: 'kc34', unit: 'numbers', emoji: '8️⃣', word: 'Eight', cn: '八', color: '#FDF2F8', chant: 'Eight! Eight little stars!' },
    { id: 'kc35', unit: 'numbers', emoji: '9️⃣', word: 'Nine', cn: '九', color: '#F0FDF4', chant: 'Nine! Almost ten!' },
    { id: 'kc36', unit: 'numbers', emoji: '🔟', word: 'Ten', cn: '十', color: '#EFF6FF', chant: 'Ten! Ten little fingers!' },

    // Unit 5: 我的身体 (6)
    { id: 'kc37', unit: 'body', emoji: '👀', word: 'Eye', cn: '眼睛', color: '#EEF6FF', chant: 'Blink your eyes!' },
    { id: 'kc38', unit: 'body', emoji: '👂', word: 'Ear', cn: '耳朵', color: '#FFF5EB', chant: 'Listen with your ears!' },
    { id: 'kc39', unit: 'body', emoji: '👃', word: 'Nose', cn: '鼻子', color: '#FFF0F3', chant: 'Touch your nose!' },
    { id: 'kc40', unit: 'body', emoji: '👄', word: 'Mouth', cn: '嘴巴', color: '#FFEBEB', chant: 'Open your mouth! Ah!' },
    { id: 'kc41', unit: 'body', emoji: '✋', word: 'Hand', cn: '小手', color: '#FFFBE6', chant: 'Clap your hands!' },
    { id: 'kc42', unit: 'body', emoji: '🦶', word: 'Foot', cn: '小脚', color: '#EDF9F0', chant: 'Stomp your feet!' },

    // Unit 6: 幸福一家人 (6)
    { id: 'kc43', unit: 'family', emoji: '👩', word: 'Mom', cn: '妈妈', color: '#FFF0F5', chant: 'I love you, Mom!' },
    { id: 'kc44', unit: 'family', emoji: '👨', word: 'Dad', cn: '爸爸', color: '#EEF5FF', chant: 'I love you, Dad!' },
    { id: 'kc45', unit: 'family', emoji: '👶', word: 'Baby', cn: '宝宝', color: '#FFF9E6', chant: 'Hello, sweet baby!' },
    { id: 'kc46', unit: 'family', emoji: '👵', word: 'Grandma', cn: '奶奶/外婆', color: '#F5F0FF', chant: 'Hug Grandma!' },
    { id: 'kc47', unit: 'family', emoji: '👴', word: 'Grandpa', cn: '爷爷/外公', color: '#EDF7F2', chant: 'Hello, Grandpa!' },
    { id: 'kc48', unit: 'family', emoji: '👧', word: 'Friend', cn: '好朋友', color: '#FFF3E8', chant: 'You are my good friend!' },

    // Unit 7: 玩具与交通 (6)
    { id: 'kc49', unit: 'toys', emoji: '🚗', word: 'Car', cn: '小汽车', color: '#FFECEB', chant: 'Beep beep! Drive the car!' },
    { id: 'kc50', unit: 'toys', emoji: '🚌', word: 'Bus', cn: '大巴车', color: '#FFF7E0', chant: 'The wheels on the bus!' },
    { id: 'kc51', unit: 'toys', emoji: '🚂', word: 'Train', cn: '小火车', color: '#EEF6FF', chant: 'Choo choo! Here comes the train!' },
    { id: 'kc52', unit: 'toys', emoji: '✈️', word: 'Plane', cn: '飞机', color: '#ECFEFF', chant: 'Fly high, little plane!' },
    { id: 'kc53', unit: 'toys', emoji: '⚽', word: 'Ball', cn: '球', color: '#ECFDF5', chant: 'Kick the ball! Go!' },
    { id: 'kc54', unit: 'toys', emoji: '🧸', word: 'Teddy', cn: '泰迪熊', color: '#FDF2E9', chant: 'Hug your teddy bear!' },

    // Unit 8: 自然与天气 (6)
    { id: 'kc55', unit: 'nature', emoji: '☀️', word: 'Sun', cn: '太阳', color: '#FFF7DB', chant: 'Good morning, Mr. Sun!' },
    { id: 'kc56', unit: 'nature', emoji: '🌙', word: 'Moon', cn: '月亮', color: '#EEF2FF', chant: 'Good night, little moon!' },
    { id: 'kc57', unit: 'nature', emoji: '⭐', word: 'Star', cn: '星星', color: '#FFFBE6', chant: 'Twinkle twinkle little star!' },
    { id: 'kc58', unit: 'nature', emoji: '🌈', word: 'Rainbow', cn: '彩虹', color: '#F5EEFF', chant: 'Look! A pretty rainbow!' },
    { id: 'kc59', unit: 'nature', emoji: '🌳', word: 'Tree', cn: '大树', color: '#E8FAEE', chant: 'A tall green tree!' },
    { id: 'kc60', unit: 'nature', emoji: '🌸', word: 'Flower', cn: '花朵', color: '#FFF0F6', chant: 'Smell the pretty flower!' }
  ],
  phrases: [
    // 礼貌问候
    { id: 'kp1', group: '礼貌问候', emoji: '👋', en: 'Hello!', cn: '你好呀！', tip: '挥挥手打招呼' },
    { id: 'kp2', group: '礼貌问候', emoji: '🌅', en: 'Good morning!', cn: '早上好！', tip: '起床时和爸爸妈妈说' },
    { id: 'kp3', group: '礼貌问候', emoji: '🌙', en: 'Good night!', cn: '晚安！', tip: '睡前抱抱小熊说' },
    { id: 'kp4', group: '礼貌问候', emoji: '🙏', en: 'Thank you!', cn: '谢谢你！', tip: '收到东西大声说' },
    { id: 'kp5', group: '礼貌问候', emoji: '🤗', en: 'Bye bye!', cn: '拜拜！', tip: '出门时挥手说再见' },
    // 表达喜好
    { id: 'kp6', group: '表达想法', emoji: '❤️', en: 'I love you!', cn: '我爱你！', tip: '抱抱爸爸妈妈一起说' },
    { id: 'kp7', group: '表达想法', emoji: '😋', en: 'Yummy!', cn: '好好吃！', tip: '吃到喜欢的水果时说' },
    { id: 'kp8', group: '表达想法', emoji: '🙋', en: 'More, please!', cn: '还要一点！', tip: '想再吃一口或再玩一次' },
    { id: 'kp9', group: '表达想法', emoji: '🍎', en: 'I like apples.', cn: '我喜欢苹果。', tip: '可以把 apples 换成任何喜欢的词' },
    { id: 'kp10', group: '表达想法', emoji: '👀', en: 'Look! A dog!', cn: '看！一只小狗！', tip: '出门指着看到的动物说' },
    // 剑桥 TPR 动作互动（边说边做动作，3-4岁最爱！）
    { id: 'kp11', group: '做动作学英语', emoji: '👏', en: 'Clap your hands!', cn: '拍拍你的小手！', tip: '家长念一句，宝宝跟着拍手' },
    { id: 'kp12', group: '做动作学英语', emoji: '👃', en: 'Touch your nose!', cn: '摸摸你的鼻子！', tip: '边说边用手指点点鼻子' },
    { id: 'kp13', group: '做动作学英语', emoji: '🦘', en: 'Jump up!', cn: '向上跳一跳！', tip: '开心地原地蹦起来' },
    { id: 'kp14', group: '做动作学英语', emoji: '🪑', en: 'Sit down, please.', cn: '请坐下。', tip: '吃饭或看绘本前练习' },
    { id: 'kp15', group: '做动作学英语', emoji: '🧍', en: 'Stand up!', cn: '站起来！', tip: '和 Sit down 交替玩指令游戏' },
    { id: 'kp16', group: '做动作学英语', emoji: '🔄', en: 'Turn around!', cn: '转个圈！', tip: '拉着小手原地转一圈' }
  ],
  stickers: [
    '🦄', '🦖', '🚀', '🌈', '🍰', '🐶', '🦋', '🌟', '🎈', '👑', '🐼', '🍓',
    '🦁', '🐰', '🚂', '✈️', '⚽', '🧸', '🌸', '🍉', '🎂', '☀️', '🌙', '🐬'
  ],
  // 情绪价值拉满的温暖鼓励库（每次互动随机夸奖）
  praises: [
    { en: 'Wonderful job!', cn: '小海苔太棒啦！耳朵真灵！' },
    { en: 'You are amazing!', cn: '哇，又答对了，爸爸妈妈为你鼓掌！' },
    { en: 'Super star!', cn: '小海苔真是英语小天才，奖励一颗亮晶晶的小星星！' },
    { en: 'Way to go!', cn: '太厉害啦，进步得真快！' },
    { en: 'So proud of you!', cn: '真为你骄傲，我们继续玩吧！' }
  ],
  // 颜色大挑战题库（按颜色找身边常见物体）
  colorChallenges: [
    { colorEn: 'RED', colorCn: '红色', hex: '#EF4444', target: { emoji: '🍎', word: 'Apple', cn: '红苹果' }, others: [{ emoji: '🍌', word: 'Banana', cn: '黄香蕉' }, { emoji: '🌳', word: 'Tree', cn: '绿大树' }, { emoji: '🔵', word: 'Blue', cn: '蓝色' }] },
    { colorEn: 'YELLOW', colorCn: '黄色', hex: '#EAB308', target: { emoji: '🍌', word: 'Banana', cn: '黄香蕉' }, others: [{ emoji: '🍓', word: 'Strawberry', cn: '红草莓' }, { emoji: '🐟', word: 'Fish', cn: '蓝小鱼' }, { emoji: '🌳', word: 'Tree', cn: '绿大树' }] },
    { colorEn: 'GREEN', colorCn: '绿色', hex: '#22C55E', target: { emoji: '🍉', word: 'Watermelon', cn: '绿西瓜' }, others: [{ emoji: '☀️', word: 'Sun', cn: '黄太阳' }, { emoji: '🍎', word: 'Apple', cn: '红苹果' }, { emoji: '🌸', word: 'Flower', cn: '粉花朵' }] },
    { colorEn: 'PINK', colorCn: '粉色', hex: '#EC4899', target: { emoji: '🌸', word: 'Flower', cn: '粉花朵' }, others: [{ emoji: '🦆', word: 'Duck', cn: '黄小鸭' }, { emoji: '🌳', word: 'Tree', cn: '绿大树' }, { emoji: '🚗', word: 'Car', cn: '红汽车' }] },
    { colorEn: 'BLUE', colorCn: '蓝色', hex: '#3B82F6', target: { emoji: '🐟', word: 'Fish', cn: '蓝小鱼' }, others: [{ emoji: '🍌', word: 'Banana', cn: '黄香蕉' }, { emoji: '🍓', word: 'Strawberry', cn: '红草莓' }, { emoji: '🍉', word: 'Watermelon', cn: '绿西瓜' }] }
  ]
};
