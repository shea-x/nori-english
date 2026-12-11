// 小白专属漫画英语学习站 - 核心学习数据
// 包含：高频单词、万能句子模具、漫画语法课、语法检测题、趣味双语短文、开口陪练场景

window.ENGLISH_DATA = {
  // 1. 高频生活/职场核心词（24个起步，易扩展）
  words: [
    { id: 'w1', word: 'coffee', phonetic: '/ˈkɒfi/', meaning: '咖啡', pos: 'n.', example: 'I drink hot coffee every morning.', cn: '我每天早上喝热咖啡。', tip: '常搭配 hot / iced / cup of' },
    { id: 'w2', word: 'hungry', phonetic: '/ˈhʌŋɡri/', meaning: '饥饿的', pos: 'adj.', example: 'I am really hungry now.', cn: '我现在真的很饿。', tip: '形容词，放 be 动词后面：be hungry' },
    { id: 'w3', word: 'tired', phonetic: '/ˈtaɪəd/', meaning: '疲惫的；累的', pos: 'adj.', example: 'The tired programmer needs a break.', cn: '疲惫的程序员需要休息一下。', tip: '形容“人感到累”用 tired' },
    { id: 'w4', word: 'quietly', phonetic: '/ˈkwaɪətli/', meaning: '安静地', pos: 'adv.', example: 'My cat sleeps quietly on the sofa.', cn: '我的猫在沙发上安静地睡觉。', tip: '副词，修饰动作 sleeps' },
    { id: 'w5', word: 'enough', phonetic: '/ɪˈnʌf/', meaning: '足够（地）', pos: 'adv./adj.', example: 'He runs fast enough, and we have enough time.', cn: '他跑得足够快，而且我们有足够的时间。', tip: '两种位置：修饰形容词/副词放后面（fast enough），修饰名词放前面（enough time）' },
    { id: 'w6', word: 'something', phonetic: '/ˈsʌmθɪŋ/', meaning: '某事；某物', pos: 'pron.', example: 'I want to buy something cheap.', cn: '我想买点便宜的东西。', tip: '必考坑：形容词修饰它要放后面！' },
    { id: 'w7', word: 'expensive', phonetic: '/ɪkˈspensɪv/', meaning: '昂贵的', pos: 'adj.', example: 'This phone is more expensive than yours.', cn: '这部手机比你的贵。', tip: '长词变比较级加 more：more expensive' },
    { id: 'w8', word: 'cheap', phonetic: '/tʃiːp/', meaning: '便宜的', pos: 'adj.', example: 'Let us find a cheap restaurant.', cn: '我们找一家便宜的餐厅吧。', tip: '反义词是 expensive' },
    { id: 'w9', word: 'well', phonetic: '/wel/', meaning: '好地；出色地', pos: 'adv.', example: 'She speaks English well.', cn: '她英语说得很好。', tip: 'good 的副词形态，修饰动作！' },
    { id: 'w10', word: 'bonus', phonetic: '/ˈbəʊnəs/', meaning: '奖金；额外好处', pos: 'n.', example: 'My boss gave me a big bonus.', cn: '老板给了我一大笔奖金。', tip: '职场高频词，give sb a bonus' },
    { id: 'w11', word: 'meeting', phonetic: '/ˈmiːtɪŋ/', meaning: '会议', pos: 'n.', example: 'I have a short meeting at ten.', cn: '我十点有个简短的会。', tip: 'have a meeting = 开会' },
    { id: 'w12', word: 'plan', phonetic: '/plæn/', meaning: '计划；打算', pos: 'n./v.', example: 'What is your plan for the weekend?', cn: '你周末有什么计划？', tip: '可作名词也可作动词' },
    { id: 'w13', word: 'simple', phonetic: '/ˈsɪmpl/', meaning: '简单的', pos: 'adj.', example: 'Keep the sentence short and simple.', cn: '让句子保持简短易懂。', tip: '副词是 simply' },
    { id: 'w14', word: 'practice', phonetic: '/ˈpræktɪs/', meaning: '练习', pos: 'v./n.', example: 'I practice English for ten minutes every day.', cn: '我每天练习十分钟英语。', tip: 'practice doing sth 练习做某事' },
    { id: 'w15', word: 'slowly', phonetic: '/ˈsləʊli/', meaning: '慢慢地', pos: 'adv.', example: 'Could you speak more slowly, please?', cn: '请问你能说慢一点吗？', tip: '开口保命高频词！' },
    { id: 'w16', word: 'understand', phonetic: '/ˌʌndəˈstænd/', meaning: '理解；听懂', pos: 'v.', example: 'Now I understand this grammar rule.', cn: '现在我懂这条语法规则了。', tip: '过去式是 understood' },
    { id: 'w17', word: 'delicious', phonetic: '/dɪˈlɪʃəs/', meaning: '美味的；好吃的', pos: 'adj.', example: 'The noodles taste really delicious.', cn: '这碗面尝起来真好吃。', tip: '夸饭好吃万能词' },
    { id: 'w18', word: 'weekend', phonetic: '/ˌwiːkˈend/', meaning: '周末', pos: 'n.', example: 'Have a great weekend!', cn: '周末愉快！', tip: 'on the weekend / at the weekend' },
    { id: 'w19', word: 'repeat', phonetic: '/rɪˈpiːt/', meaning: '重复', pos: 'v.', example: 'Could you repeat that sentence?', cn: '你能把那句话重复一遍吗？', tip: '听不清时最礼貌的救命词' },
    { id: 'w20', word: 'sure', phonetic: '/ʃʊə/', meaning: '确定的；当然', pos: 'adj.', example: 'I am not sure about this answer.', cn: '这个答案我不太确定。', tip: '口语里单独说 Sure! = 当然可以！' }
  ],

  // 2. 日常高频万能句子模具
  sentences: [
    { id: 's1', en: 'Could you speak more slowly?', cn: '你能说慢一点吗？', pattern: 'Could you + [动词原形]?', scene: '听不懂救命', note: '礼貌请求万能开头' },
    { id: 's2', en: 'Could you repeat that, please?', cn: '请问你能重复一遍吗？', pattern: 'Could you repeat + [内容]?', scene: '听不懂救命', note: '跟老外或 AI 聊天必备' },
    { id: 's3', en: 'I want to buy something cheap.', cn: '我想买点便宜的东西。', pattern: 'I want to + [动作] + [对象]', scene: '购物点餐', note: 'something + 形容词后置' },
    { id: 's4', en: 'I am not sure about that.', cn: '关于那件事我不太确定。', pattern: 'I am not sure about + [事物]', scene: '工作沟通', note: '不确定时别只说 I don\'t know' },
    { id: 's5', en: 'What is your plan for today?', cn: '你今天有什么计划？', pattern: 'What is your plan for + [时间]?', scene: '日常闲聊', note: '开启聊天的万能问题' },
    { id: 's6', en: 'She speaks English really well.', cn: '她英语说得真好。', pattern: '[人] + speaks + [语言] + well', scene: '夸奖别人', note: '修饰动作 speaks 用副词 well' },
    { id: 's7', en: 'My phone is more expensive than yours.', cn: '我的手机比你的贵。', pattern: 'A is more [长形容词] than B', scene: '对比讨论', note: '同类比同类：my phone vs yours' },
    { id: 's8', en: 'Meet me at the coffee shop.', cn: '在咖啡店见我吧。', pattern: 'Meet me at + [地点坐标]', scene: '约人见面', note: '把地点当坐标点用 at' },
    { id: 's9', en: 'The keys are in my bag.', cn: '钥匙在我的包里。', pattern: '[物品] is/are in + [容器]', scene: '日常居家', note: '包在空间内部用 in' },
    { id: 's10', en: 'This idea is good enough for now.', cn: '这个主意目前已经够好了。', pattern: '[事物] is + [形容词] + enough', scene: '工作沟通', note: 'enough 放形容词后面' }
  ],

  // 3. 漫画语法小课堂（承接用户刚通关的4关 + 新增第5关时态预告）
  grammarLessons: [
    {
      id: 'g1',
      badge: '第 1 关',
      title: '扒外壳找骨架',
      tagline: '动词是导演，决定句子有几个演员！',
      color: '#FFD93D',
      comicSpeech: '别怕长句子！先找动词，删掉修饰品，剩下的就是骨架！',
      points: [
        { label: '自己就能干完', example: 'My cat sleeps. (猫睡觉)' },
        { label: '得有个对象', example: 'I drink coffee. (我喝咖啡)' },
        { label: '没动作只说状态', example: 'I am happy. (我很开心)' },
        { label: '给某人某物', example: 'Boss gave me a bonus. (老板给了我奖金)' },
        { label: '让某人怎么样', example: 'He made me angry. (他把我惹生气了)' }
      ],
      ruleTip: '判断是不是骨架，只问一句：删掉它，话还说得完整吗？'
    },
    {
      id: 'g2',
      badge: '第 2 关',
      title: '贴标签的规矩（形 vs 副）',
      tagline: '形容词爱名词，副词爱动作！',
      color: '#6BCB77',
      comicSpeech: '记住两个高频位置：something 形容词放后，enough 修饰形/副放后（fast enough）、修饰名词放前（enough time）！',
      points: [
        { label: '夸东西 → 形容词', example: 'Her English is good. (她的英语好)' },
        { label: '夸动作 → 副词', example: 'She speaks English well. (她说得好)' },
        { label: 'something 放前面', example: 'something cheap（不是 cheap something）' },
        { label: 'enough 两种位置', example: 'fast enough（修饰形/副放后）· enough time（修饰名词放前）' },
        { label: '多形容词排序', example: '美小圆旧黄，中国木书房（越本质越近名词）' }
      ],
      ruleTip: '三步选词法：找被修饰词 → 是名词用形容词 → 是动词/形容词用副词。'
    },
    {
      id: 'g3',
      badge: '第 3 关',
      title: '位置三兄弟 in / on / at',
      tagline: '不用死背，看脑子里的画面！',
      color: '#4D96FF',
      comicSpeech: '包在里面用 in，贴在平面用 on，当个坐标点就用 at！',
      points: [
        { label: 'in = 装在里面', example: 'in the box / in the room / in the photo' },
        { label: 'on = 贴在表面', example: 'on the table / on the second floor / on the road' },
        { label: 'at = 地图坐标点', example: 'at the door / at the bus stop / at the coffee shop' }
      ],
      ruleTip: '想象自己是个小人：钻进盒子里是 in，踩在地板上是 on，在地图上插大头针是 at。'
    },
    {
      id: 'g4',
      badge: '第 4 关',
      title: '比较级避坑指南',
      tagline: '同类才能比，封顶词不能比！',
      color: '#FF6B6B',
      comicSpeech: '短词加 -er，长词加 more，千万别拿你的手机跟人比！',
      points: [
        { label: '万能公式', example: 'A + 比较级 + than + B (taller / more expensive)' },
        { label: '坑1：同类比同类', example: 'My phone is better than yours. ✅ (不是 than you ❌)' },
        { label: '坑2：别省出歧义', example: 'He loves you more than he loves me.' },
        { label: '坑3：封顶词不能比', example: 'perfect / excellent 不能加 more ❌' }
      ],
      ruleTip: '写完比较级检查一眼：than 前后是不是同一种东西？'
    },
    {
      id: 'g5',
      badge: '进阶第 5 关',
      title: '3 个开口必用时态',
      tagline: '过去、现在、将来，日常聊天 80% 靠它们！',
      color: '#C77DFF',
      comicSpeech: '不用背16种时态！先搞定这3个，今天就敢跟老外聊过去和未来！',
      points: [
        { label: '现在（习惯/事实）', example: 'I drink coffee every day. (动词原形 / 三单加s)' },
        { label: '过去（发生过了）', example: 'I drank coffee yesterday. (动词变过去式)' },
        { label: '将来（打算要做）', example: 'I will drink coffee tomorrow. (will + 动词原形)' },
        { label: '正在（此刻在干嘛）', example: 'I am drinking coffee now. (am/is/are + 动词ing)' }
      ],
      ruleTip: '小技巧：先看时间词（yesterday / now / tomorrow），再决定动词穿哪件衣服！'
    }
  ],

  // 4. 语法互动检测题库
  grammarQuizzes: [
    {
      id: 'q1',
      question: '想表达“我想要点喝的 / 新鲜事”，下面哪个是对的？',
      options: ['I want new something.', 'I want something new.', 'I want newly something.'],
      answer: 1,
      explain: '修饰 something / anything / nothing 时，形容词必须放在后面 → something new！'
    },
    {
      id: 'q2',
      question: '“她英语说得非常好”应该怎么填？ She speaks English ____.',
      options: ['good', 'well', 'goodly'],
      answer: 1,
      explain: '这里夸的是动作 speaks，必须用副词；good 是特例，它的副词叫 well！'
    },
    {
      id: 'q3',
      question: '“他跑得足够快，且我们有足够的时间”，哪组搭配都对？',
      options: ['enough fast / time enough', 'fast enough / enough time', 'fast enough / time enough'],
      answer: 1,
      explain: 'enough 修饰形容词/副词放后面（fast enough），修饰名词放前面（enough time）。'
    },
    {
      id: 'q4',
      question: '“手机在桌面上”应该用哪个介词？ The phone is ____ the table.',
      options: ['in', 'on', 'at'],
      answer: 1,
      explain: '贴在平面/表面上，画面感是接触表面 → 用 on！'
    },
    {
      id: 'q5',
      question: '“我的代码比你的代码更简洁”，哪个说法没毛病？',
      options: ['My code is cleaner than you.', 'My code is cleaner than yours.', 'My code is more cleaner than yours.'],
      answer: 1,
      explain: '同类比同类！yours = your code，不能拿代码和“你这个人(you)”比。'
    },
    {
      id: 'q6',
      question: '下面哪一句有语法错误？',
      options: ['This plan is better than that one.', 'This plan is more perfect than that one.', 'This plan is good enough.'],
      answer: 1,
      explain: 'perfect（完美的）本身已经到顶了，不能再加 more！'
    },
    {
      id: 'q7',
      question: '“我们明天去喝咖啡”应该用哪个结构？',
      options: ['We drink coffee yesterday.', 'We will drink coffee tomorrow.', 'We drinking coffee tomorrow.'],
      answer: 1,
      explain: '表达将来打算做某事，用 will + 动词原形！'
    }
  ],

  // 5. 新概念式现代幽默微故事（6篇，自带骨架拆解与复述关键词）
  articles: [
    {
      id: 'a1',
      title: 'A Private Conversation in the Cinema',
      cnTitle: '电影院里的“悄悄话”',
      level: '故事 1 · 过去时+过去进行时',
      emoji: '🎬',
      retellHints: ['went to the cinema / sat behind me', 'were talking loudly / could not hear', 'turned around / none of your business'],
      paragraphs: [
        {
          en: 'Last weekend, I went to the cinema and got a very good seat.',
          cn: '上周末，我去看电影，买到了一个很好的座位。',
          skeleton: '过去式：went / got（动作已发生）'
        },
        {
          en: 'The movie was interesting, but a young man and a woman who sat behind me were talking loudly.',
          cn: '电影很有趣，但坐在我后面的一对男女当时一直在很大声地聊天。',
          skeleton: '定语钩子 who sat behind me + 过去进行时 were talking'
        },
        {
          en: 'I got angry because I could not hear the actors. I turned around and said, "I cannot hear a word!"',
          cn: '我生气了，因为我听不清演员说话。我转过身说：“我一个字都听不见！”',
          skeleton: '因果胶水 because + 情态动词 could not + 原形 hear'
        },
        {
          en: 'The man smiled and replied politely, "It is none of your business. This is a private conversation!"',
          cn: '那个男人笑了笑，礼貌地回答：“不关你的事，我们在聊私人话题呢！”',
          skeleton: '地道口语：none of your business（不关你的事）'
        }
      ]
    },
    {
      id: 'a2',
      title: 'The Missing Coffee',
      cnTitle: '失踪的冰美式',
      level: '故事 2 · 被动语态+现在完成时',
      emoji: '☕',
      retellHints: ['bought an iced coffee / put it on the desk', 'was fixed / came back', 'was drunk by / If I were you'],
      paragraphs: [
        {
          en: 'Tom is a tired programmer. This morning, he bought an iced coffee and put it on his desk.',
          cn: '汤姆是个疲惫的程序员。今天早上，他买了杯冰咖啡放在了桌上。',
          skeleton: '过去式 bought / put + 位置介词 on his desk（表面）'
        },
        {
          en: 'He went to a short meeting. When he came back, his coffee was gone!',
          cn: '他去开了个短会。等他回来时，咖啡不见了！',
          skeleton: '过去式 went / came back + was gone（不见了）'
        },
        {
          en: 'His friend laughed and said, "I have seen your cat on your desk. Your coffee was drunk by your boss... no, just kidding, I drank it!"',
          cn: '他朋友笑着说：“我刚看到你的猫在桌上。你的咖啡被老板喝了……哈哈开玩笑的，是我喝的！”',
          skeleton: '现在完成时 have seen + 过去被动 was drunk by'
        },
        {
          en: 'Tom said, "If I were you, I would buy me two cups right now!"',
          cn: '汤姆说：“如果我是你，我现在就会给我买两杯！”',
          skeleton: '虚拟假设神句：If I were you, I would + 原形 buy'
        }
      ]
    },
    {
      id: 'a3',
      title: 'A Very Cheap Phone',
      cnTitle: '一部超便宜的手机',
      level: '故事 3 · 比较级+定语从句',
      emoji: '📱',
      retellHints: ['wanted to buy something cheap', 'cheaper than yours / made in China', 'stopped working / too cheap'],
      paragraphs: [
        {
          en: 'Yesterday, Mike wanted to buy something cheap online because his old phone was broken.',
          cn: '昨天，迈克想在网上买点便宜的东西，因为他的旧手机坏了。',
          skeleton: 'want to buy + something cheap（后置）+ because'
        },
        {
          en: 'He found a phone that looked really cool. It was much cheaper than yours.',
          cn: '他找到一部看起来超酷的手机。它比你的便宜多了。',
          skeleton: '定语钩子 that looked cool + 同类比较 than yours'
        },
        {
          en: 'He bought it happily, and the package was delivered to his home this morning.',
          cn: '他开心地买了下来，今天早上包裹被送到了他家。',
          skeleton: '过去被动：was delivered（被送达）'
        },
        {
          en: 'When he opened the box, he found it was a toy phone for a three-year-old kid!',
          cn: '当他打开盒子时，发现那竟然是给三岁小孩玩的玩具手机！',
          skeleton: '时间从句 When he opened + 想法/发现 found'
        }
      ]
    },
    {
      id: 'a4',
      title: 'The Lazy Cat on the Sofa',
      cnTitle: '沙发上的懒猫',
      level: '故事 4 · 形容词副词+位置介词',
      emoji: '🐱',
      retellHints: ['sleeps quietly on the sofa', 'hides in a big box', 'lazier than / makes me happy'],
      paragraphs: [
        {
          en: 'My cute cat sleeps quietly on the sofa every afternoon.',
          cn: '我可爱的猫每天下午都在沙发上安静地睡觉。',
          skeleton: '习惯现在时 sleeps + 副词 quietly + 表面 on the sofa'
        },
        {
          en: 'Sometimes, it hides in a big box and looks very happy.',
          cn: '有时候，它躲在一个大箱子里，看起来非常开心。',
          skeleton: '内部 in a big box + 主系表 looks happy'
        },
        {
          en: 'When I am working at my desk, it jumps onto my keyboard and types strange code.',
          cn: '当我正在书桌前工作时，它会跳到键盘上敲出一堆奇怪的代码。',
          skeleton: '现在进行时 am working + 坐标点 at my desk'
        },
        {
          en: 'My cat is lazier than yours, but it makes me happy every day.',
          cn: '我的猫比你的懒，但它每天都让我很开心。',
          skeleton: '同类比较 than yours + 宾补 makes me happy'
        }
      ]
    },
    {
      id: 'a5',
      title: 'Ordering Noodles in English',
      cnTitle: '用英语点一碗面',
      level: '故事 5 · 点餐保命句+情态动词',
      emoji: '🍜',
      retellHints: ['hungry / went to a noodle shop', 'Could you speak more slowly', 'delicious / will come again'],
      paragraphs: [
        {
          en: 'I was very hungry after work, so I went to a small noodle shop near the station.',
          cn: '下班后我非常饿，所以我去了车站附近的一家小面馆。',
          skeleton: '胶水 so（不与 because 连用）+ 过去式 went'
        },
        {
          en: 'The waiter spoke very fast, so I said politely, "Could you speak more slowly, please?"',
          cn: '服务员说得很快，所以我礼貌地说：“请问您能说慢一点吗？”',
          skeleton: '礼貌请求 Could you + 原形 speak + 比较级 more slowly'
        },
        {
          en: 'He smiled and gave me a menu with pictures. I pointed and said, "I will have this one!"',
          cn: '他笑了笑，给了我一份带图片的菜单。我指着说：“我要这个！”',
          skeleton: '双宾语 gave me a menu + 点餐神句 I will have...'
        },
        {
          en: 'The noodles tasted really delicious. I think I will come here again next week!',
          cn: '这碗面尝起来真美味。我觉得我下周还会再来！',
          skeleton: '想法胶水 I think + 将来时 will come'
        }
      ]
    },
    {
      id: 'a6',
      title: 'Ten Minutes Every Day',
      cnTitle: '每天十分钟的奇迹',
      level: '故事 6 · 非谓语+It is...to do',
      emoji: '🚀',
      retellHints: ['It is not hard to learn', 'practice speaking / ten minutes', 'One month later / better than before'],
      paragraphs: [
        {
          en: 'Many people think learning English is too hard, because they try to memorize boring word lists.',
          cn: '很多人觉得学英语太难了，因为他们总想死背无聊的单词表。',
          skeleton: 'doing 做主语 learning English + try to do'
        },
        {
          en: 'Actually, it is simple to get started if you keep practicing for ten minutes every day.',
          cn: '其实，只要你坚持每天练十分钟，入门非常简单。',
          skeleton: 'It is simple to get started + keep doing（坚持做）'
        },
        {
          en: 'Speak slowly, enjoy making mistakes, and use what you have learned in real life.',
          cn: '慢慢说，享受犯错的过程，并在真实生活中用掉你已经学过的东西。',
          skeleton: 'enjoy doing + 现在完成时 have learned'
        },
        {
          en: 'One month later, you will speak much better than before!',
          cn: '一个月后，你会说得比以前好得多！',
          skeleton: '将来时 will speak + 比较级 better than before'
        }
      ]
    }
  ],

  // 6. 开口陪练场景（本地内置 + 支持自定义对话）
  roleplayScenarios: [
    {
      id: 'r1',
      title: '☕ 咖啡店点单',
      botFirst: 'Hi! Welcome to our coffee shop. What would you like to drink today?',
      botFirstCn: '嗨！欢迎来到我们咖啡店。今天想喝点什么？',
      hints: ['I want a hot coffee, please.', 'I would like an iced coffee.', 'Could you speak more slowly?'],
      replies: [
        { match: ['coffee', 'tea', 'latte', 'water', 'drink'], en: 'Great choice! Would you like something to eat, like a cake?', cn: '好选择！想来点吃的吗，比如蛋糕？' },
        { match: ['slow', 'repeat', 'what'], en: 'Sure! No problem. What drink do you want? Coffee or tea?', cn: '当然没问题！你想要什么饮料？咖啡还是茶？' },
        { match: ['cake', 'bread', 'yes', 'eat', 'hungry'], en: 'Awesome! Here is your coffee and cake. Have a nice day!', cn: '太棒了！这是你的咖啡和蛋糕。祝你今天愉快！' },
        { match: ['no', 'thanks', 'enough', 'bye'], en: 'Got it! Just the coffee. That is 20 yuan. See you next time!', cn: '明白！只要咖啡，一共20元。下次见！' }
      ]
    },
    {
      id: 'r2',
      title: '💼 职场日常寒暄',
      botFirst: 'Morning! How is your work going today? Are you busy?',
      botFirstCn: '早安！今天工作怎么样？忙吗？',
      hints: ['I am a little busy today.', 'I have a short meeting at ten.', 'Not too busy, pretty good!'],
      replies: [
        { match: ['busy', 'tired', 'meeting', 'work'], en: 'Take it easy! Remember to drink some water and take a short break.', cn: '别太拼啦！记得喝点水，稍微休息一下。' },
        { match: ['good', 'fine', 'great', 'happy', 'not'], en: 'Nice! What is your plan for the weekend?', cn: '太好了！你周末有什么计划？' },
        { match: ['weekend', 'sleep', 'eat', 'english', 'play', 'movie'], en: 'Sounds fun! You speak English really well!', cn: '听起来很有趣！你英语说得真不错！' }
      ]
    },
    {
      id: 'r3',
      title: '🤝 认识新朋友',
      botFirst: 'Hello! Nice to meet you. What do you do in your free time?',
      botFirstCn: '你好！很高兴认识你。你空闲时间都喜欢做什么？',
      hints: ['I like listening to music.', 'I practice English every day.', 'I play games and watch movies.'],
      replies: [
        { match: ['music', 'song', 'movie', 'game', 'sport'], en: 'Cool! I like that too. Do you do it on the weekend?', cn: '酷！我也喜欢。你周末会做这个吗？' },
        { match: ['english', 'learn', 'study', 'read'], en: 'Wow, you are so hardworking! Keep practicing for ten minutes every day!', cn: '哇，你太努力了！继续每天练十分钟！' },
        { match: ['yes', 'weekend', 'sure', 'sometimes'], en: 'Awesome! Let us meet at the coffee shop next weekend!', cn: '太棒了！下周末咱们在咖啡店碰面吧！' }
      ]
    }
  ],

  // 7. 30天开口冲刺 4 周路线图
  thirtyDayPlan: [
    { week: '第 1 周（Day 1-7）', title: '打破静音 · 生存反射句', desc: '告别脑内翻译，听到打招呼/听不懂能 3 秒内蹦出反应。', targetDays: 7 },
    { week: '第 2 周（Day 8-14）', title: '吃喝出行 · 场景语块', desc: '点餐、购物、问路、约时间，整块记句子不拆词。', targetDays: 14 },
    { week: '第 3 周（Day 15-21）', title: '情绪与职场 · 聊起来', desc: '能聊工作忙不忙、喜欢什么、同意或委婉拒绝。', targetDays: 21 },
    { week: '第 4 周（Day 22-30）', title: '连贯输出 · 自由对话', desc: '用过去/现在/将来 3 个时态，连续跟老外或 AI 聊满 10 分钟！', targetDays: 30 }
  ],

  // 8. 5秒母语反射挑战（打破中式逐词翻译思维！）
  reflexDrills: [
    {
      id: 'rf1',
      sceneEmoji: '👋☕',
      sceneTag: '街头偶遇老外打招呼',
      promptEn: "Hey! How's it going?",
      promptCn: '嗨！最近怎么样？',
      options: [
        { text: 'It is going very fast.', isNative: false, why: '中式直译坑！老外不是问“它走得快不快”，就是随口打招呼。' },
        { text: 'Pretty good! How about you?', isNative: true, why: '母语直觉！直接条件反射回 Pretty good + 反问对方。' },
        { text: 'I go to the company.', isNative: false, why: '把 going 误听成“要去哪儿”啦，这是最常见的打招呼语块。' }
      ]
    },
    {
      id: 'rf2',
      sceneEmoji: '😵🗣️',
      sceneTag: '老外语速太快没听清',
      promptEn: 'Blah blah... did you catch that?',
      promptCn: '（噼里啪啦说一堆）……你听清了吗？',
      options: [
        { text: 'I cannot catch your hand.', isNative: false, why: '中式直译坑！catch that 在口语里意思是“听清/跟上”。' },
        { text: 'Sorry, could you say that again slowly?', isNative: true, why: '母语保命句！礼貌自然，老外立马放慢语速重说。' },
        { text: 'Your English is too quick.', isNative: false, why: '听起来像在指责对方，且语速快习惯用 fast 不是 quick。' }
      ]
    },
    {
      id: 'rf3',
      sceneEmoji: '🍔🥤',
      sceneTag: '餐厅点餐被问要啥',
      promptEn: 'What can I get for you today?',
      promptCn: '今天想点点什么？',
      options: [
        { text: 'Give me a burger.', isNative: false, why: '直接说 Give me 偏生硬，像在命令服务员。' },
        { text: "I'll have a burger and a coffee, please.", isNative: true, why: '老外点餐第一高频语块：I\'ll have...（我要……），自然又礼貌！' },
        { text: 'You can get a burger for me.', isNative: false, why: '逐词照搬问句太啰嗦，母语者直接用 I\'ll have...。' }
      ]
    },
    {
      id: 'rf4',
      sceneEmoji: '🙏😊',
      sceneTag: '别人真心感谢你帮忙',
      promptEn: 'Thanks a lot for your help!',
      promptCn: '太感谢你的帮忙了！',
      options: [
        { text: 'No thanks.', isNative: false, why: '中式直译“不用谢”的大坑！No thanks 在英语里是“不用了/拒绝”的意思！' },
        { text: 'No problem! Anytime.', isNative: true, why: '地道母语反射！比课本里的 You\'re welcome 更轻松自然。' },
        { text: 'It is my duty.', isNative: false, why: '太像正式宣誓啦，日常聊天太严肃。' }
      ]
    },
    {
      id: 'rf5',
      sceneEmoji: '🤔💡',
      sceneTag: '开会对方提出一个好主意',
      promptEn: 'How about we try the simple plan first?',
      promptCn: '要不我们先试试这个简单方案？',
      options: [
        { text: 'Sounds good to me!', isNative: true, why: '母语高频赞同语块：Sounds good!（听起来不错！）直接脱口而出。' },
        { text: 'It hears very good.', isNative: false, why: '中式翻译坑！“听起来”用 sound，不是 hear。' },
        { text: 'I very agree with you.', isNative: false, why: '英文不能说 very agree（agree是动词，要说 totally agree）。' }
      ]
    },
    {
      id: 'rf6',
      sceneEmoji: '🏃‍♂️💨',
      sceneTag: '聊完准备先撤了',
      promptEn: 'Alright, I gotta run. Catch you later!',
      promptCn: '好啦，我得先走了，回头见！',
      options: [
        { text: 'Why are you running?', isNative: false, why: 'gotta run = 得先走了，不是真的在跑步！' },
        { text: 'See you later! Take care!', isNative: true, why: '地道告别反射！轻松自然，一秒接住老外的话。' },
        { text: 'I will catch you tomorrow.', isNative: false, why: 'Catch you later 只是“回头见”，字面直译反而怪怪的。' }
      ]
    }
  ],

  // 9. 🤣 搞笑剧情选词填空（笑完就记住单词！）
  storyFillDrills: [
    {
      id: 'sf1',
      emoji: '💰📱',
      sentence: 'My boss gave me a big ______, so I bought a new phone!',
      cn: '老板给了我一大笔____，所以我买了部新手机！',
      answer: 'bonus',
      options: [
        { word: 'bonus', ok: true, joke: '🎉 正确！bonus = 奖金！拿了大奖金买新手机，爽！' },
        { word: 'meeting', ok: false, joke: '🤣 老板给了你一个大“会议(meeting)”，你还开心得去买新手机？' },
        { word: 'hungry', ok: false, joke: '🤣 老板给了你一个大“饥饿(hungry)”？这是扣你午饭钱啦！' }
      ]
    },
    {
      id: 'sf2',
      emoji: '🍜😋',
      sentence: 'I am really ______. Let us go eat some delicious noodles!',
      cn: '我真的很____。咱们去吃点美味的面条吧！',
      answer: 'hungry',
      options: [
        { word: 'expensive', ok: false, joke: '🤣 “我真的很昂贵(expensive)，咱们去吃面吧”——身价不菲啊！' },
        { word: 'hungry', ok: true, joke: '🎉 正确！hungry = 饥饿的！饿了就去干饭！' },
        { word: 'weekend', ok: false, joke: '🤣 “我真的很周末(weekend)”？你已经进化成双休日了吗！' }
      ]
    },
    {
      id: 'sf3',
      emoji: '🐱😴',
      sentence: 'Be quiet! My cute cat is sleeping ______ on the sofa.',
      cn: '嘘！我可爱的猫正在沙发上____睡觉。',
      answer: 'quietly',
      options: [
        { word: 'quietly', ok: true, joke: '🎉 正确！quietly = 安静地（副词修饰睡觉）！' },
        { word: 'cheap', ok: false, joke: '🤣 “我的猫正在沙发上便宜地(cheap)睡觉”——睡一觉还打折？' },
        { word: 'coffee', ok: false, joke: '🤣 “猫正在咖啡地(coffee)睡觉”——猫喝美式睡不着啊！' }
      ]
    },
    {
      id: 'sf4',
      emoji: '🗣️🐢',
      sentence: 'Sorry, I did not catch that. Could you speak more ______?',
      cn: '抱歉我没听清，你能说得更____一点吗？',
      answer: 'slowly',
      options: [
        { word: 'delicious', ok: false, joke: '🤣 “请问你能说得更美味(delicious)一点吗？”——听起来怪馋的！' },
        { word: 'slowly', ok: true, joke: '🎉 正确！slowly = 慢慢地！跟老外聊天第一保命词！' },
        { word: 'tired', ok: false, joke: '🤣 “请问你能说得更累(tired)一点吗？”——老外听完直接叹气！' }
      ]
    },
    {
      id: 'sf5',
      emoji: '💸📱',
      sentence: 'I want to buy this phone, but it is too ______ for me.',
      cn: '我想买这部手机，但它对我来说太____了。',
      answer: 'expensive',
      options: [
        { word: 'expensive', ok: true, joke: '🎉 正确！expensive = 昂贵的！钱包顶不住！' },
        { word: 'simple', ok: false, joke: '🤣 太“简单(simple)”了所以不买？你这是专门挑难用的买呀！' },
        { word: 'repeat', ok: false, joke: '🤣 它对我来说太“重复(repeat)”了？手机卡成复读机啦！' }
      ]
    },
    {
      id: 'sf6',
      emoji: '🚀🔥',
      sentence: 'If I ______ English for ten minutes every day, I will speak well!',
      cn: '如果我每天____十分钟英语，我就能说得很好！',
      answer: 'practice',
      options: [
        { word: 'practice', ok: true, joke: '🎉 正确！practice = 练习！每天十分钟，30天见效！' },
        { word: 'sure', ok: false, joke: '🤣 “如果我每天确定(sure)十分钟英语”——光确定不练可不行哟！' },
        { word: 'plan', ok: false, joke: '🤣 光“计划(plan)”十分钟不张嘴，那叫精神学习法！' }
      ]
    }
  ]
};

// 3-4 岁幼儿启蒙专属数据库（大图标、纯听音、零文字压力）
window.KIDS_DATA = {
  cards: [
    // 动物
    { id: 'k1', cat: '动物', emoji: '🐶', word: 'Dog', cn: '小狗', color: '#FFF0C2', chant: 'Woof woof! It is a cute dog!' },
    { id: 'k2', cat: '动物', emoji: '🐱', word: 'Cat', cn: '小猫', color: '#FFE4EC', chant: 'Meow! Hello little cat!' },
    { id: 'k3', cat: '动物', emoji: '🐼', word: 'Panda', cn: '熊猫', color: '#E8F4FF', chant: 'Look! A big cute panda!' },
    { id: 'k4', cat: '动物', emoji: '🦆', word: 'Duck', cn: '鸭子', color: '#FFF8B8', chant: 'Quack quack! Yellow duck!' },
    { id: 'k5', cat: '动物', emoji: '🐘', word: 'Elephant', cn: '大象', color: '#EDE7FF', chant: 'Big nose! Big elephant!' },
    { id: 'k6', cat: '动物', emoji: '🦁', word: 'Lion', cn: '狮子', color: '#FFE8CC', chant: 'Roar! A brave lion!' },
    // 水果食物
    { id: 'k7', cat: '水果', emoji: '🍎', word: 'Apple', cn: '苹果', color: '#FFE0E0', chant: 'Red apple, yummy yummy!' },
    { id: 'k8', cat: '水果', emoji: '🍌', word: 'Banana', cn: '香蕉', color: '#FFF6B3', chant: 'Yellow banana, sweet!' },
    { id: 'k9', cat: '水果', emoji: '🍓', word: 'Strawberry', cn: '草莓', color: '#FFD9E6', chant: 'Sweet red strawberry!' },
    { id: 'k10', cat: '水果', emoji: '🍉', word: 'Watermelon', cn: '西瓜', color: '#DFFAE2', chant: 'Big green watermelon!' },
    // 颜色与自然
    { id: 'k11', cat: '自然', emoji: '☀️', word: 'Sun', cn: '太阳', color: '#FFF0B8', chant: 'Good morning, Mr. Sun!' },
    { id: 'k12', cat: '自然', emoji: '⭐', word: 'Star', cn: '星星', color: '#E8F0FF', chant: 'Twinkle twinkle little star!' },
    { id: 'k13', cat: '自然', emoji: '🌈', word: 'Rainbow', cn: '彩虹', color: '#F3E8FF', chant: 'Wow! A colorful rainbow!' },
    // 交通与日常
    { id: 'k14', cat: '玩具', emoji: '🚗', word: 'Car', cn: '小汽车', color: '#FFE6E0', chant: 'Beep beep! Drive the car!' },
    { id: 'k15', cat: '玩具', emoji: '🚌', word: 'Bus', cn: '大巴车', color: '#FFF3CC', chant: 'The wheels on the bus!' },
    { id: 'k16', cat: '玩具', emoji: '⚽', word: 'Ball', cn: '球', color: '#E0F7FA', chant: 'Kick the ball! Go go go!' }
  ],
  phrases: [
    { id: 'kp1', emoji: '👋', en: 'Hello!', cn: '你好呀！', tip: '见到小朋友和家人挥挥手说！' },
    { id: 'kp2', emoji: '🙏', en: 'Thank you!', cn: '谢谢你！', tip: '拿到零食或玩具时大声说！' },
    { id: 'kp3', emoji: '❤️', en: 'I love you!', cn: '我爱你！', tip: '抱抱爸爸妈妈一起说！' },
    { id: 'kp4', emoji: '😋', en: 'Yummy!', cn: '好好吃！', tip: '吃到喜欢的水果或饭菜时说！' },
    { id: 'kp5', emoji: '🌙', en: 'Good night!', cn: '晚安！', tip: '晚上睡觉前跟小熊说晚安！' },
    { id: 'kp6', emoji: '🙋', en: 'More, please!', cn: '还要一点！', tip: '还想再玩一次或再吃一口时说！' },
    { id: 'kp7', emoji: '👀', en: 'Look! A cat!', cn: '看！一只小猫！', tip: '出门指着小动物一起玩！' },
    { id: 'kp8', emoji: '🤗', en: 'Bye bye!', cn: '拜拜！', tip: '出门或说再见时挥手说！' }
  ],
  stickers: ['🦄', '🦖', '🚀', '🌈', '🍰', '🐶', '🦋', '🌟', '🎈', '👑', '🐼', '🍓']
};
