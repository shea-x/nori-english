// 美国自由行 8 大高频场景 · 深度多轮实战对话（每场景 5-6 轮真实问答 + 语法拆解 + 美国本土细节）
window.US_TRAVEL_SCENARIOS = [
  {
    id: 'us_customs',
    category: 'us_travel',
    title: '🛂 机场过海关',
    enTitle: 'Airport Immigration',
    tip: '美国海关官员语速快但问题固定，简短诚实回答 + 备好酒店预订单和返程机票即可。',
    turns: [
      {
        bot: 'Next please! Good afternoon. May I see your passport and customs form?',
        botCn: '下一位！下午好。请出示您的护照和海关申报表。',
        note: '语法/细节：May I see...? = 请出示……；递东西说 Here you go. 最地道。',
        options: [
          { en: 'Good afternoon! Here is my passport.', cn: '下午好！这是我的护照。' },
          { en: 'Hi! Here you go.', cn: '嗨！给您。' }
        ]
      },
      {
        bot: 'What is the purpose of your visit to the United States?',
        botCn: '您来美国的目的是什么？',
        note: '关键词：purpose（目的）· 旅游直接说 travel 或 vacation。',
        options: [
          { en: 'I am here for travel and vacation with my family.', cn: '我和家人来旅游度假。' },
          { en: 'Just for sightseeing and vacation.', cn: '就是来观光度假。' }
        ]
      },
      {
        bot: 'How long are you planning to stay, and where will you be staying?',
        botCn: '您打算待多久？住在哪里？',
        note: '语法：持续多久用 for ten days；小地点酒店用 at，大城市用 in。',
        options: [
          { en: 'I am staying for ten days at the Hilton Hotel in Los Angeles.', cn: '我待十天，住在洛杉矶的希尔顿酒店。' },
          { en: 'For two weeks. Here is my hotel booking and return ticket.', cn: '两周。这是我的酒店预订单和返程机票。' }
        ]
      },
      {
        bot: 'Do you have anything to declare? Any meat, fresh fruit, or over $10,000 in cash?',
        botCn: '有需要申报的物品吗？比如肉类、新鲜水果或超过一万美元现金？',
        note: '美国细节：肉干/泡面肉包/水果严禁入境；没有就答 No, nothing to declare.',
        options: [
          { en: 'No, nothing to declare. I only have clothes and personal items.', cn: '没有需要申报的，只有衣服和个人物品。' },
          { en: 'No, I do not have any food or cash over ten thousand dollars.', cn: '没有，我没有带食物或超额现金。' }
        ]
      },
      {
        bot: 'Alright. Please put your four right fingers on the scanner, and look at the camera.',
        botCn: '好的。请把右手四根手指放在扫描仪上，然后看摄像头。',
        note: '常用动词：put ... on（放在……上面）、look at（看……）。',
        options: [
          { en: 'Sure, like this?', cn: '好的，像这样吗？' },
          { en: 'Okay, no problem.', cn: '好的，没问题。' }
        ]
      },
      {
        bot: 'Everything looks good. Welcome to the United States! Enjoy your trip!',
        botCn: '一切没问题。欢迎来到美国！祝你旅途愉快！',
        note: '地道回应：收到祝福必回 Thank you so much! Have a nice day!',
        options: [
          { en: 'Thank you so much! Have a great day!', cn: '非常感谢！祝您今天愉快！' },
          { en: 'Thanks a lot! I am really excited to be here.', cn: '多谢！来到这儿我非常兴奋。' }
        ]
      }
    ]
  },
  {
    id: 'us_uber',
    category: 'us_travel',
    title: '🚕 打车与问路',
    enTitle: 'Uber & Directions',
    tip: '美国打 Uber 上车前先核对名字；指路常说 blocks（街区/路口）不说米。',
    turns: [
      {
        bot: 'Hey there! Are you Alex? Heading to the downtown Hilton?',
        botCn: '嗨！你是 Alex 吗？去市中心希尔顿酒店对吧？',
        note: '口语：Heading to ...? = 是要去……吗？',
        options: [
          { en: 'Yes, I am! Could I put my suitcase in the trunk?', cn: '是的！我能把行李箱放后备箱吗？' },
          { en: 'Yes, that is right. Thank you for picking me up.', cn: '对的，谢谢您来接我。' }
        ]
      },
      {
        bot: 'Sure thing! Hop in. How was your flight?',
        botCn: '没问题！快上车吧。航班还顺利吗？',
        note: '美式闲聊：Hop in = 上车；司机常顺口问航班怎么样。',
        options: [
          { en: 'It was a long flight, so I am a little tired now.', cn: '飞了很久，所以我现在有点累。' },
          { en: 'Pretty good, thanks! How long will it take to get to the hotel?', cn: '挺好的，谢谢！到酒店大概要多久？' }
        ]
      },
      {
        bot: 'Traffic is a bit heavy right now, so about thirty minutes. Is it your first time here?',
        botCn: '现在有点堵车，大概要三十分钟。这是你第一次来这儿吗？',
        note: '高频词：traffic is heavy = 堵车；take + 时间 = 花费多久。',
        options: [
          { en: 'Yes, it is our first time. Could you recommend a good local restaurant?', cn: '是的，第一次来。你能推荐一家好吃的当地餐厅吗？' },
          { en: 'Yes! We are planning to visit the beach and museums tomorrow.', cn: '是的！我们打算明天去海滩和博物馆。' }
        ]
      },
      {
        bot: 'Sure! There is a great burger place two blocks from your hotel, right on Main Street.',
        botCn: '当然！离你酒店两个街区有一家超棒的汉堡店，就在主街上。',
        note: '语法：There is（有……）；two blocks from（距离两个街区）；on Main Street（在某条街上用 on）。',
        options: [
          { en: 'That sounds delicious! We will definitely try it tonight.', cn: '听起来真好吃！我们今晚一定去尝尝。' },
          { en: 'Awesome, thank you for the tip!', cn: '太棒了，谢谢你的建议！' }
        ]
      },
      {
        bot: 'We are almost there. Where would you like me to drop you off?',
        botCn: '我们快到了。你想让我在哪儿放你下车？',
        note: '神短语：drop sb off = 放某人下车。',
        options: [
          { en: 'You can drop me off right in front of the main entrance. Thank you!', cn: '就在正门前面放我下车就行，谢谢！' },
          { en: 'Right here is fine. Have a safe drive!', cn: '就在这儿就行，祝您一路平安！' }
        ]
      }
    ]
  },
  {
    id: 'us_hotel',
    category: 'us_travel',
    title: '🏨 酒店办理入住',
    enTitle: 'Hotel Check-in',
    tip: '入住必问三件事：早餐含不含（included）、Wi-Fi 密码、押金（deposit）和退房时间。',
    turns: [
      {
        bot: 'Welcome to the Hilton! How can I help you today?',
        botCn: '欢迎来到希尔顿！今天有什么可以帮您？',
        note: '固定搭配：under the name of ... = 在……名下预订。',
        options: [
          { en: 'Hi, I have a reservation under the name of Li. I would like to check in.', cn: '你好，我用李的名义订了房，我想办入住。' },
          { en: 'Hello, I booked a room online for three nights.', cn: '你好，我在网上订了一间房，住三晚。' }
        ]
      },
      {
        bot: 'I found your booking! May I see your passport and a credit card for the $100 deposit?',
        botCn: '找到您的订单了！能看一下护照和刷 100 美元押金的信用卡吗？',
        note: '美国细节：酒店通常会刷一笔可退押金（deposit），退房后原路返还。',
        options: [
          { en: 'Sure, here you go. Will the deposit be refunded after check-out?', cn: '好的给您。押金退房后会退还吗？' },
          { en: 'Here is my passport and card. Is breakfast included?', cn: '这是护照和卡。请问包含早餐吗？' }
        ]
      },
      {
        bot: 'Yes, the deposit goes back to your card, and breakfast is served from 7 to 10 a.m. on the second floor.',
        botCn: '是的，押金会退回卡里，早餐早上 7 点到 10 点在二楼供应。',
        note: '语法：is served 被动语态（被供应）；on the second floor（在几楼用 on）。',
        options: [
          { en: 'Great! What is the Wi-Fi password, and where is the elevator?', cn: '太好了！Wi-Fi 密码是多少？电梯在哪？' },
          { en: 'Thanks! Could we have a quiet room on a higher floor?', cn: '谢谢！能给我们一间高楼层安静点的房间吗？' }
        ]
      },
      {
        bot: 'You are in Room 806. The elevator is on your left, and the Wi-Fi password is on the key sleeve.',
        botCn: '您在 806 房。电梯在您左手边，Wi-Fi 密码写在房卡套上。',
        note: '高频词：key sleeve 房卡套；on your left 在你左手边。',
        options: [
          { en: 'Got it! Could I also get two extra bottles of water and a pillow?', cn: '明白了！能再多给我两瓶水和一只枕头吗？' },
          { en: 'Thank you! What time is check-out tomorrow?', cn: '谢谢！明天几点退房？' }
        ]
      },
      {
        bot: 'Standard check-out is at 11 a.m. We will send the water and pillow up to your room right away.',
        botCn: '标准退房时间是上午 11 点。我们马上把水和枕头送到您房间。',
        note: '口语：right away = 立刻、马上。',
        options: [
          { en: 'Is it possible to keep our luggage here after check-out?', cn: '退房后可以把行李寄存在这儿吗？' },
          { en: 'Thank you so much for your help!', cn: '非常感谢您的帮忙！' }
        ]
      }
    ]
  },
  {
    id: 'us_dining',
    category: 'us_travel',
    title: '☕ 美式餐厅与点餐',
    enTitle: 'Restaurant & Coffee',
    tip: '餐厅必听：For here or to go?（堂食还是带走）；正餐记得留 15%–20% 小费（Tip）。',
    turns: [
      {
        bot: 'Hi! Welcome in! How many in your party today?',
        botCn: '嗨！欢迎光临！今天一共几位？',
        note: '地道回答：A table for two / three, please.（两位/三位，谢谢。）',
        options: [
          { en: 'A table for two, please. Could we sit by the window?', cn: '两位，谢谢。我们可以坐窗边吗？' },
          { en: 'Three of us, two adults and one child.', cn: '我们三位，两位大人一个孩子。' }
        ]
      },
      {
        bot: 'Right this way! Here are your menus. Can I start you off with something to drink?',
        botCn: '这边请！这是菜单。先来点什么喝的吗？',
        note: '语法：something to drink（喝的东西）；去冰用 no ice，温水用 warm water。',
        options: [
          { en: 'Could I have an iced coffee with less sugar, and a glass of warm water?', cn: '我要一杯少糖冰咖啡，和一杯温水可以吗？' },
          { en: 'Just two glasses of water with no ice, please.', cn: '只要两杯不加冰的水就行，谢谢。' }
        ]
      },
      {
        bot: 'No problem! Are you ready to order, or do you need a few more minutes?',
        botCn: '没问题！准备好点菜了吗，还是再看几分钟？',
        note: '语法：something not too spicy（形容词放 something 后面！）。',
        options: [
          { en: 'What do you recommend? I want to try something not too spicy.', cn: '你推荐什么？我想尝点不太辣的。' },
          { en: 'Yes, we are ready. I would like the grilled chicken salad and a steak.', cn: '准备好了。我要一份烤鸡沙拉和一份牛排。' }
        ]
      },
      {
        bot: 'Our salmon and steak are super popular! How would you like your steak cooked?',
        botCn: '我们的三文鱼和牛排超受欢迎！牛排您要几分熟？',
        note: '牛排熟度：medium rare（三四分熟）、medium（五分熟）、medium well（七分熟）、well done（全熟）。',
        options: [
          { en: 'Medium well, please. And I am allergic to peanuts.', cn: '七分熟，谢谢。另外我对花生过敏。' },
          { en: 'Medium, please. Everything sounds delicious!', cn: '五分熟，谢谢。听起来都很好吃！' }
        ]
      },
      {
        bot: 'How is everything tasting so far? Need any refills or a to-go box?',
        botCn: '目前吃着怎么样？需要续杯或者打包盒吗？',
        note: '美国细节：服务员中途会来问 How is everything?，回答 It is delicious! 即可；to-go box = 打包盒。',
        options: [
          { en: 'Everything is really delicious! Could we get a to-go box and the check, please?', cn: '都非常好吃！能给我们一个打包盒并买单吗？' },
          { en: 'It is great! Check, please. Can we pay by card?', cn: '太棒了！请买单，可以刷卡吗？' }
        ]
      }
    ]
  },
  {
    id: 'us_shopping',
    category: 'us_travel',
    title: '🛍️ 奥特莱斯购物',
    enTitle: 'Shopping & Outlets',
    tip: '美国标签价不含消费税（Sales Tax）；只想自己逛微笑说 I am just looking around.。',
    turns: [
      {
        bot: 'Hi! Welcome to our store! Are you looking for anything special today?',
        botCn: '嗨！欢迎光临！今天在找什么特别的东西吗？',
        note: '语法：anything special（形容词放 anything 后面！）。',
        options: [
          { en: 'Hi, thanks! I am just looking around right now.', cn: '嗨谢谢！我现在先随便看看。' },
          { en: 'Yes, I am looking for a light jacket for my wife.', cn: '是的，我在帮我太太找一件轻薄夹克。' }
        ]
      },
      {
        bot: 'Take your time! Let me know if you need another size or color.',
        botCn: '慢慢看！如果需要其他尺码或颜色随时叫我。',
        note: '高频句：Do you have this in ...? = 这件有没有……（尺码/颜色）？',
        options: [
          { en: 'Excuse me, do you have this shirt in a medium size or in blue?', cn: '请问这件衬衫有中码或者蓝色的吗？' },
          { en: 'This one looks nice. Can I try it on? Where is the fitting room?', cn: '这件很好看。能试穿吗？试衣间在哪？' }
        ]
      },
      {
        bot: 'Yes, we have medium right here! The fitting room is in the back on your right.',
        botCn: '有的，中码就在这儿！试衣间在后面右手边。',
        note: '细节：试穿完觉得合身说 It fits well!；太紧 too tight；太松 too loose。',
        options: [
          { en: 'It fits really well! Is this item on sale today?', cn: '非常合身！这件今天有打折吗？' },
          { en: 'It is a little too tight. Do you have a larger size?', cn: '有点太紧了，有大一码的吗？' }
        ]
      },
      {
        bot: 'Yes! It is 30% off today, and if you buy two, you get an extra 10% off.',
        botCn: '有的！今天打七折（减 30%），买两件还能再额外打九折。',
        note: '数学避坑：30% off = 减掉 30% = 中文“七折”！千万别算反了！',
        options: [
          { en: 'That is a great deal! How much is it in total with tax?', cn: '太划算了！含税一共多少钱？' },
          { en: 'Awesome, I will take this one. Can I pay with Apple Pay?', cn: '太棒了，我要这件。能用 Apple Pay 吗？' }
        ]
      },
      {
        bot: 'With tax, your total is $54.20. Would you like a bag and a gift receipt?',
        botCn: '含税一共 54.20 美元。需要袋子和礼品小票吗？',
        note: '美国细节：gift receipt（礼品小票）不显示价格，送人方便对方退换。',
        options: [
          { en: 'Yes, a bag and a normal receipt, please. Thank you!', cn: '好的，要袋子和普通小票，谢谢！' },
          { en: 'No bag needed, thanks! Have a good one!', cn: '不用袋子，谢谢！祝你愉快！' }
        ]
      }
    ]
  },
  {
    id: 'us_sightseeing',
    category: 'us_travel',
    title: '🗽 景点买票与拍照',
    enTitle: 'Sightseeing & Photos',
    tip: '公共场合问洗手间一律说 restroom（绝不说 WC）；请路人拍照先问 Could you take a picture for us?。',
    turns: [
      {
        bot: 'Good morning! Welcome to the museum. How many tickets would you like?',
        botCn: '早上好！欢迎来到博物馆。请问您要几张票？',
        note: '高频词：adult ticket 成人票 / child ticket 儿童票 / audio guide 语音导览。',
        options: [
          { en: 'Two adult tickets and one child ticket, please.', cn: '两张成人票和一张儿童票，谢谢。' },
          { en: 'Two tickets, please. Do you have a Chinese audio guide?', cn: '两张票，谢谢。请问有中文语音导览吗？' }
        ]
      },
      {
        bot: 'Yes, we have Chinese audio guides right at the desk. We close at 6 p.m. today.',
        botCn: '有的，服务台就有中文语音导览。我们今天下午 6 点闭馆。',
        note: '礼貌询问：Where is the nearest restroom?（最近的洗手间在哪？）',
        options: [
          { en: 'Thank you! Excuse me, where is the nearest restroom?', cn: '谢谢！请问最近的洗手间在哪里？' },
          { en: 'Got it. Can we take photos inside the museum?', cn: '明白。博物馆里面可以拍照吗？' }
        ]
      },
      {
        bot: 'Photos without flash are welcome! And the restroom is straight down this hall.',
        botCn: '不开闪光灯都可以拍照！洗手间顺着这条走廊直走就是。',
        note: '高频词：without flash 不开闪光灯。',
        options: [
          { en: 'Great, thank you so much!', cn: '太好了，非常感谢！' },
          { en: 'Thanks! We will make sure to turn off the flash.', cn: '谢谢！我们一定关掉闪光灯。' }
        ]
      },
      {
        bot: '（景点门口热心路人）Hi! Would you like me to take a family photo for you guys?',
        botCn: '嗨！需要我帮你们拍张全家福吗？',
        note: '美式口语：you guys = 你们大家（男女老少都能用，超常见！）。',
        options: [
          { en: 'Oh, that would be wonderful! Just press this white button.', cn: '哇那太好了！按这个白色按钮就行。' },
          { en: 'Yes, please! Could you take two or three shots?', cn: '太感谢了！能帮我们多拍两三张吗？' }
        ]
      },
      {
        bot: 'One, two, three, cheese! Here you go, take a look!',
        botCn: '一二三，茄子！给你，看看怎么样！',
        note: '夸奖反馈：It looks amazing! = 拍得太棒了！',
        options: [
          { en: 'Wow, it looks amazing! Thank you so much!', cn: '哇，拍得太棒了！非常感谢！' },
          { en: 'You are a great photographer! Have a wonderful day!', cn: '你拍得太好了！祝你今天愉快！' }
        ]
      }
    ]
  },
  {
    id: 'us_pharmacy',
    category: 'us_travel',
    title: '💊 药店买药与求助',
    enTitle: 'Pharmacy & Help',
    tip: '美国常见药店 CVS / Walgreens 可直接买非处方药（OTC），描述症状用 I have a ...。',
    turns: [
      {
        bot: 'Hi there, welcome to CVS Pharmacy. How can I help you today?',
        botCn: '嗨，欢迎来到 CVS 药房。今天有什么可以帮您？',
        note: '常见症状：headache 头痛 / fever 发烧 / sore throat 喉咙痛 / stomachache 胃痛。',
        options: [
          { en: 'Excuse me, I have a headache and a mild fever. Could you recommend some medicine?', cn: '请问我有点头痛和低烧，能推荐点药吗？' },
          { en: 'My child has a runny nose and a cough. Do you have medicine for kids?', cn: '我孩子流鼻涕咳嗽，有儿童感冒药吗？' }
        ]
      },
      {
        bot: 'I am sorry to hear that. Do you have any drug allergies, or are you taking other medicine?',
        botCn: '真抱歉听到这个。您有药物过敏史，或者正在吃其他药吗？',
        note: '关键词：allergy 过敏；be allergic to 对……过敏。',
        options: [
          { en: 'No allergies, and I am not taking any other medicine right now.', cn: '没有过敏，目前也没吃其他药。' },
          { en: 'I am not sure, could you write the name down so I can check?', cn: '我不太确定，能写下来让我查一下吗？' }
        ]
      },
      {
        bot: 'This one works great for fever and pain. Take two tablets every six hours with water.',
        botCn: '这款退烧止痛效果很好。每六小时配水吃两片。',
        note: '必问细节：Before or after meals?（饭前吃还是饭后吃？）',
        options: [
          { en: 'Should I take it before or after meals? Will it make me sleepy?', cn: '应该饭前还是饭后吃？吃了会犯困吗？' },
          { en: 'Got it. Could you speak a little more slowly and repeat that?', cn: '明白。能说慢一点再重复一遍吗？' }
        ]
      },
      {
        bot: 'It is better to take it after meals, and this is the non-drowsy kind so it will not make you sleepy.',
        botCn: '饭后吃更好，而且这是不嗜睡款，不会让你犯困。',
        note: '实用词：non-drowsy 不犯困的（买白天感冒药认准这个词！）。',
        options: [
          { en: 'That is very helpful! I will take one box, please.', cn: '太有帮助了！我要一盒，谢谢。' },
          { en: 'Thank you! Also, my phone is almost dead. Is there a place to buy a charger?', cn: '谢谢！另外我手机快没电了，这里有卖充电器的吗？' }
        ]
      },
      {
        bot: 'Chargers are right in Aisle 4! Hope you feel better soon!',
        botCn: '充电器就在 4 号货架通道！祝你早日康复！',
        note: '美式暖心告别：Feel better soon! = 早日康复！',
        options: [
          { en: 'Thank you so much for your help! Have a nice day!', cn: '非常感谢你的帮忙！祝你愉快！' },
          { en: 'I really appreciate it. Thanks!', cn: '真的很感激，谢谢！' }
        ]
      }
    ]
  },
  {
    id: 'us_smalltalk',
    category: 'us_travel',
    title: '💬 美式街头闲聊',
    enTitle: 'Friendly Small Talk',
    tip: '美国人最爱问 How is it going?，千万别死背 I am fine, thank you, and you?，回 Pretty good, how about you? 最自然！',
    turns: [
      {
        bot: 'Hey! How is it going? Nice weather today, right?',
        botCn: '嘿！最近怎么样？今天天气真不错，对吧？',
        note: '万能秒回：Pretty good, thanks! How about you?',
        options: [
          { en: 'Pretty good, thanks! How about you? Yes, the sunshine feels great!', cn: '挺好的，谢谢！你呢？是啊，阳光真舒服！' },
          { en: 'Doing great! I love the weather here.', cn: '超棒！我太喜欢这儿的天气了。' }
        ]
      },
      {
        bot: 'I am doing well, thanks! Where are you guys visiting from?',
        botCn: '我也挺好的，谢谢！你们从哪儿来玩的？',
        note: '自然延展：答完来自哪儿，顺便夸一句这座城市，聊天立刻热络！',
        options: [
          { en: 'We are from China. It is our first time in the US, and everyone is so friendly!', cn: '我们从中国来，第一次来美国，大家都超级友好！' },
          { en: 'We came from Suzhou, China. We have been traveling here for five days.', cn: '我们从中国苏州来，已经在这儿玩了五天了。' }
        ]
      },
      {
        bot: 'Oh, welcome! What has been your favorite place so far?',
        botCn: '哇，欢迎！到目前为止你们最喜欢哪个地方？',
        note: '语法：so far = 到目前为止；favorite = 最喜欢的。',
        options: [
          { en: 'We really loved the beach and the science museum. My kid was so excited!', cn: '我们超爱海滩和科技馆，我家宝宝兴奋坏了！' },
          { en: 'The food and the parks are amazing. Do you live around here?', cn: '美食和公园都太棒了。你就住这附近吗？' }
        ]
      },
      {
        bot: 'Yeah, I have been living here for ten years! If you have time, you should definitely check out the pier at sunset.',
        botCn: '对，我在这儿住了十年了！如果你们有时间，日落时一定要去码头看看。',
        note: '语法复现：have been living（现在完成进行时）；check out（去看看/体验）。',
        options: [
          { en: 'That sounds awesome! We will definitely go there this evening.', cn: '听起来太棒了！我们今晚一定去。' },
          { en: 'Thank you for the recommendation! We have enough time to visit tomorrow.', cn: '谢谢推荐！我们明天有足够的时间去逛逛。' }
        ]
      },
      {
        bot: 'Nice chatting with you! Enjoy the rest of your trip!',
        botCn: '跟你聊天很开心！祝你们接下来的旅程愉快！',
        note: '地道告别：Nice talking to you! You too!',
        options: [
          { en: 'Nice talking to you too! Have a wonderful week!', cn: '跟你聊得也很开心！祝你这周愉快！' },
          { en: 'Thank you so much! Take care!', cn: '非常感谢！保重！' }
        ]
      }
    ]
  }
];
