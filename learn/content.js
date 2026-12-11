// Child rows: everyday prompt, model response, meaning, cue for the listening adult.
const kids = [
 ["打招呼","Good morning!",[
 ["Good morning!","Good morning, Mum!","早上好，妈妈！","听听宝宝有没有向具体的人问好。"],
 ["What’s your name?","I’m Nori.","我是海苔。","可以换成宝宝自己的名字。"],
 ["How are you?","I’m happy!","我很开心！","宝宝也可以说出今天真实的心情。"],
 ["It’s bedtime.","Good night, Dad.","晚安，爸爸。","留意宝宝是否会用告别语回应。"]]],
 ["早餐点餐","Breakfast, please!",[
 ["What would you like to drink?","Milk, please.","请给我牛奶。","先听 milk；加上 please 就完成了礼貌请求。"],
 ["What would you like to eat?","A pancake, please.","请给我一张煎饼。","只说 pancake 时也先肯定他点对了食物。"],
 ["Here you are.","Thank you!","谢谢！","把杯子递给宝宝，听他的回应。"],
 ["Would you like some more?","No, thank you.","不用了，谢谢。","听听他是否表达了自己的选择。"]]],
 ["找东西","Where is it?",[
 ["Where’s the ball?","It’s under the sofa.","球在沙发下面。","重点听 under；能指出位置也值得肯定。"],
 ["Where’s the cup?","On the table.","在桌子上。","摆好杯子，让宝宝边指边说。"],
 ["What can you see?","I see my hat.","我看到我的帽子。","hat 也可换成眼前的物品。"],
 ["Did you find it?","Here it is!","在这里！","找到后把东西拿起来说。"]]],
 ["玩具轮流玩","My turn!",[
 ["Who wants a turn?","My turn, please.","请让我玩一轮。","听听宝宝是否会开口提出轮流玩。"],
 ["Which toy do you want?","The car, please.","我想要那辆小汽车。","鼓励说出真正想要的玩具。"],
 ["Can I have the car?","Here you are.","给你。","把玩具递出去时再说一遍。"],
 ["Whose turn is it now?","It’s your turn.","现在轮到你啦。","让宝宝把下一轮交给家人。"]]],
 ["颜色寻宝","Find a colour",[
 ["What do you see?","I see something blue.","我看见一样蓝色的东西。","宝宝可以指着物品说 blue。"],
 ["What is it?","It’s my blue hat.","是我的蓝帽子。","听听有没有说出颜色或物品。"],
 ["What colour is the leaf?","It’s yellow.","它是黄色的。","可以换成家里真实的黄色物品。"],
 ["Give me a clue.","Find something red!","找一样红色的东西！","这次由宝宝出题，家人来找。"]]],
 ["穿衣出门","Ready to go?",[
 ["What do you need?","My coat, please.","请给我外套。","让宝宝挑选一件出门要穿的衣物。"],
 ["Is it raining?","Yes, it is.","是的，在下雨。","换成 No, it isn’t. 也可以，以真实天气为准。"],
 ["Where are your shoes?","Here they are!","它们在这里！","让宝宝同时指向两只鞋。"],
 ["Are you ready?","Let’s go outside!","我们出去吧！","听懂了并主动邀请家人，就是一次成功交流。"]]]
];
// Adult unit fields: bilingual vocabulary, reusable sentences, grammar focus,
// reading with comprehension, four grammar checks, two reversible conversations.
const adults=[
{
 title:"咖啡店改订单",en:"Fix a coffee order",goal:"说清原订单，礼貌请求更换",
 vocab:"receipt|小票;order|订单;iced|加冰的;hot|热的;oat milk|燕麦奶;regular milk|普通牛奶;extra|额外的;replace|更换",
 phrases:[
 ["I ordered a hot coffee.","我点的是热咖啡。","I ordered + 原来点的东西"],
 ["Could you change it, please?","可以帮我换一下吗？","Could you + 动词原形"],
 ["Does this have regular milk?","这里面有普通牛奶吗？","Does this have + 配料"],
 ["That’s exactly right. Thank you.","这正是我要的。谢谢。","That’s exactly + 评价"]],
 grammar:"用过去式 ordered 说明已发生的点单动作，用 Could you + 动词原形提出现在的请求。",
 reading:["柜台上的小票","Order 18: one hot coffee with oat milk. Pick up at 9:15. At the counter, Lin sees an iced coffee with regular milk. She shows the receipt and asks for a change. The barista makes a new drink.","18号订单：一杯加燕麦奶的热咖啡，9:15取。林在柜台看见的是加普通牛奶的冰咖啡。她出示小票，请店员更换。店员重新做了一杯。","Why does Lin show the receipt?","To show what she ordered.","To ask for a table.","小票上写着原来的温度和奶类。"],
 quiz:[
 ["I ___ a hot coffee ten minutes ago.","order","ordered","ordering",1,"ten minutes ago 指过去。"],
 ["Could you ___ it for me?","change","changed","changes",0,"Could you 后接动词原形。"],
 ["___ this have oat milk?","Do","Is","Does",2,"this 是单数，问配料用 Does this have …?"],
 ["两杯咖啡已经做好了。","The coffees is ready.","The coffees are ready.","The coffees be ready.",1,"两杯咖啡是复数，用 are。"]],
 talks:[
 ["更换饮品","店员","顾客","Is this your iced coffee?","Sorry, I ordered a hot coffee.","Would you like me to replace it?","Yes, please. Thank you."],
 ["核对配料","顾客","店员","Does this have regular milk?","Yes, it does.","Could you make it with oat milk instead?","Of course. I’ll make a new one."]]
},
{
 title:"预约与改期",en:"Move an appointment",goal:"核对日期，提出另一个可行时段",
 vocab:"appointment|预约;available|有空的;confirm|确认;cancel|取消;reschedule|改期;afternoon|下午;slot|可选时段;instead|代替",
 phrases:[
 ["I have an appointment on Friday.","我约了星期五。","on + 星期"],
 ["Can we move it to Monday?","能改到星期一吗？","move it to + 新时间"],
 ["Is there a later slot?","有晚一点的时段吗？","Is there + 可选时段"],
 ["Three thirty works for me.","三点半我可以。","时间 + works for me"]],
 grammar:"星期和日期前用 on；具体钟点前用 at；移动到另一个时间用 move … to …。",
 reading:["预约确认短信","Hello, Mei. Your appointment is on Friday at ten. You asked for a later time. We have a free slot on Monday at three thirty. Please reply before Thursday evening to confirm the change.","梅，你好。你约的是星期五十点。你希望换个晚一点的时间。我们下周一三点半有空，请在周四晚上之前回复确认。","When is the new slot?","Monday at three thirty.","Friday at ten.","星期五十点是原预约。"],
 quiz:[
 ["The appointment is ___ Friday.","at","on","in",1,"星期前用 on。"],
 ["Meet us ___ half past three.","on","in","at",2,"具体钟点前用 at。"],
 ["Can we ___ the appointment?","move","moves","moved",0,"can 后接动词原形。"],
 ["Which time ___ for you?","work","works","working",1,"which time 在这里作单数主语。"]],
 talks:[
 ["电话改期","前台","来电人","How can I help?","I’d like to reschedule my appointment.","Does Monday afternoon work?","Yes. Is three thirty available?"],
 ["确认新时间","来电人","前台","Can I confirm the new time?","Of course. It’s on Monday at three thirty.","Should I arrive early?","Please come ten minutes early."]]
},
{
 title:"接送孩子",en:"Arrange school pickup",goal:"读懂通知，安排接人时间和地点",
 vocab:"pickup|接人;gate|大门;entrance|入口;permission|许可;form|表格;early|提早;late|迟到;collect|接走",
 phrases:[
 ["Who’s picking Nori up today?","今天谁去接海苔？","Who’s picking + 人 + up?"],
 ["I’ll meet you at the side gate.","我在侧门见你。","meet you at + 地点"],
 ["The club finishes at four.","社团四点结束。","活动 + finishes at + 时间"],
 ["Please let me know if you’re late.","如果迟到了请告诉我。","let me know if + 情况"]],
 grammar:"用现在进行时问已经安排好的接送；用一般现在时介绍固定时间表。",
 reading:["学校活动通知","Art club finishes at four today. The main entrance is closed for painting. Please collect your child at the side gate. If another adult is coming, send the teacher their name before three.","今天美术社团四点结束。正门在刷漆，请到侧门接孩子。如果换其他成人来接，请在三点前把姓名发给老师。","Where should families wait?","At the side gate.","At the main entrance.","通知说正门暂停使用。"],
 quiz:[
 ["Who ___ picking Nori up?","are","is","do",1,"Who is picking …? 询问已安排的人员。"],
 ["Art club ___ at four.","finish","finishing","finishes",2,"单数活动使用 finishes。"],
 ["Please meet me ___ the gate.","at","on","of",0,"把大门视为会面地点，用 at。"],
 ["说“我会去接他”。","I’ll pick up he.","I’ll pick him up.","I’ll picking him up.",1,"代词 him 放在 pick 和 up 之间。"]],
 talks:[
 ["家人分工","家长甲","家长乙","Who’s picking Nori up today?","I am. What time does the club finish?","At four. Can you get there early?","Yes. I’ll wait at the side gate."],
 ["向老师确认","老师","家长","Are you here for art club pickup?","Yes. I’m here to collect Nori.","May I have your name?","Of course. My name is Lin."]]
},
{
 title:"超市退换货",en:"Exchange a purchase",goal:"说明购买时间和换货原因",
 vocab:"exchange|换货;refund|退款;size|尺码;label|标签;damaged|损坏的;larger|更大的;smaller|更小的;original|原来的",
 phrases:[
 ["I bought this yesterday.","我昨天买了这个。","I bought + 物品 + 时间"],
 ["It’s too small for me.","它对我来说太小了。","too + 形容词 + for me"],
 ["Could I exchange it for a larger one?","我能换个大一点的吗？","exchange it for + 替代品"],
 ["Do I need the original label?","我需要带原标签吗？","Do I need + 物品"]],
 grammar:"buy 的过去式是 bought。too small 表示小到不合适；a larger one 用 one 代替前文的单数物品。",
 reading:["服务台的小告示","You can exchange an unused shirt within seven days. Bring the receipt and the original label. Ana bought a blue shirt yesterday. It is too small, so she brings it back and asks for the next size up.","未使用的衬衫可在七天内换货，请带小票和原标签。安娜昨天买的蓝衬衫太小，于是拿回来要求换大一码。","What does Ana want?","A larger shirt.","A different colour.","next size up 表示大一码。"],
 quiz:[
 ["I ___ this shirt yesterday.","bought","buy","buying",0,"过去动作使用 bought。"],
 ["It’s ___ small for me to wear.","two","to","too",2,"too small 表示太小。"],
 ["Do you have a ___ one? 需要大一码。","smallest","larger","large than",1,"large 的比较级是 larger。"],
 ["___ I exchange it?","Could","Am","Does",0,"Could I …? 是礼貌请求。"]],
 talks:[
 ["说明原因","店员","顾客","What seems to be the problem?","I bought this shirt yesterday. It’s too small.","Would you like a refund?","I’d like to exchange it, please."],
 ["办理换货","顾客","店员","Do you have a larger one?","Yes. Do you have the receipt?","Here it is. Is the label okay?","Yes. I can exchange it for you."]]
},
{
 title:"周末出行",en:"Plan the weekend",goal:"比较方案，约定集合地点",
 vocab:"forecast|天气预报;picnic|野餐;museum|博物馆;indoors|在室内;crowded|拥挤的;quieter|更安静的;ticket|门票;station|车站",
 phrases:[
 ["What are we going to do on Saturday?","我们周六打算做什么？","be going to + 动词"],
 ["The park is quieter in the morning.","公园上午更安静。","地点 + is quieter + 时间"],
 ["Let’s meet outside the station.","我们在车站外见。","Let’s meet + 地点"],
 ["If it rains, we can go indoors.","如果下雨，我们可以去室内。","If it rains, we can + 活动"]],
 grammar:"be going to 表示已有计划；quieter 和 more crowded 用于比较两个方案。",
 reading:["家庭群里的周末安排","The forecast says Saturday morning will be dry. The family is going to have a picnic by the lake. They will meet outside the station at nine. If it rains later, they can visit the museum across the road.","预报说周六上午不会下雨。家人准备到湖边野餐，九点在车站外集合。如果之后下雨，可以去马路对面的博物馆。","What is the rainy-day plan?","Visit the museum.","Meet at the lake at nine.","博物馆是下雨时的备选。"],
 quiz:[
 ["We ___ going to visit the lake.","am","is","are",2,"we 搭配 are。"],
 ["This park is ___ than the market.","quietest","quieter","quietly",1,"than 前用比较级。"],
 ["Let’s ___ at nine.","meet","meeting","met",0,"Let’s 后用动词原形。"],
 ["If it ___, we can go indoors.","rain","rains","raining",1,"if 从句的主语 it 用 rains。"]],
 talks:[
 ["比较方案","家人甲","家人乙","Would you prefer the lake or the market?","The lake. It’s quieter there.","Shall we take a picnic?","Good idea. I’ll bring some fruit."],
 ["敲定时间","家人乙","家人甲","Where shall we meet?","Outside the station at nine.","What if it rains?","We can visit the museum instead."]]
},
{
 title:"酒店入住",en:"Check in at a hotel",goal:"确认预订、早餐和退房时间",
 vocab:"reservation|预订;passport|护照;breakfast|早餐;included|包含在内的;checkout|退房;key card|房卡;twin room|双床房;upstairs|在楼上",
 phrases:[
 ["I have a reservation under Lin.","我用林这个姓订了房。","a reservation under + 姓"],
 ["Is breakfast included?","包含早餐吗？","Is + 服务 + included?"],
 ["What time is checkout?","几点退房？","What time is + 安排"],
 ["Could I have another key card?","能再给我一张房卡吗？","Could I have another + 单数名词"]],
 grammar:"用 Is … included? 确认费用是否包含服务；用 What time …? 问具体时间。",
 reading:["酒店确认邮件","Your twin room is ready after two in the afternoon. Breakfast is included and is served upstairs from seven to ten. Checkout is at eleven. Please return both key cards to the front desk before you leave.","双床房下午两点后可入住。房费含早餐，七点至十点在楼上供应。十一点退房，离开前请把两张房卡交回前台。","What happens at eleven?","Checkout.","Breakfast starts.","十一点是退房时间。"],
 quiz:[
 ["___ breakfast included?","Are","Is","Does",1,"breakfast 在这里作单数概念。"],
 ["I have a reservation ___ Lin.","under","at","of",0,"under a name 表示登记在该名字下。"],
 ["Could I have ___ key card?","many","others","another",2,"another 接单数可数名词。"],
 ["Breakfast is served ___ seven to ten.","from","on","into",0,"from … to … 表示时间范围。"]],
 talks:[
 ["前台登记","前台","住客","Welcome. Do you have a reservation?","Yes. I have a reservation under Lin.","A twin room for two nights?","That’s right. Is breakfast included?"],
 ["询问设施","住客","前台","Where is breakfast served?","Upstairs, from seven to ten.","And what time is checkout?","At eleven. Please return your key cards."]]
},
{
 title:"开会没听清",en:"Check what you heard",goal:"礼貌打断、请求复述并核对关键信息",
 vocab:"deadline|截止时间;repeat|复述;report|报告;Friday|星期五;Thursday|星期四;draft|草稿;detail|细节;clarify|澄清",
 phrases:[
 ["Sorry, I missed the last part.","抱歉，最后一部分我没听清。","I missed + 部分"],
 ["Could you say that again?","能再说一遍吗？","Could you + 动词原形"],
 ["Do you mean Thursday or Friday?","你是说周四还是周五？","Do you mean A or B?"],
 ["Let me check I’ve got that right.","我确认一下有没有理解对。","Let me check + 要核对的信息"]],
 grammar:"用 Could you …? 请求复述，用 Do you mean A or B? 提出两个具体选项核对。",
 reading:["会议后的三行纪要","The team needs a draft on Thursday morning. The final report is due on Friday at noon. During the call, Sam hears only the word Friday. He asks his colleague to repeat the draft deadline before he writes it down.","团队周四上午需要草稿，最终报告周五中午截止。通话中萨姆只听见了 Friday，于是请同事重复草稿截止时间，再记下来。","When is the draft needed?","Thursday morning.","Friday at noon.","草稿和最终报告是两个时间点。"],
 quiz:[
 ["Could you ___ the date?","repeats","repeat","repeated",1,"情态动词后接原形。"],
 ["Do you ___ the draft or the final report?","mean","means","meaning",0,"助动词 do 后用原形。"],
 ["The report is due ___ noon.","in","on","at",2,"at noon 指正午。"],
 ["Let me ___ the time.","checking","check","checked",1,"let me 后面接动词原形。"]],
 talks:[
 ["请求重复","同事甲","同事乙","We need the draft on Thursday morning.","Sorry, I missed the last part. Could you say that again?","Thursday morning.","Thanks. I’ll write that down."],
 ["确认期限","同事乙","同事甲","Do you mean Thursday or Friday?","Thursday for the draft, Friday for the final report.","Is the final report due at noon?","Yes, that’s right."]]
},
{
 title:"汇报进度",en:"Give a progress update",goal:"说清昨天的成果、今天的计划与需要的帮助",
 vocab:"update|进展汇报;finish|完成;review|审阅;send|发送;check|核对;task|任务;issue|问题;feedback|反馈",
 phrases:[
 ["I finished the first draft yesterday.","我昨天完成了初稿。","I finished + 内容 + yesterday"],
 ["I’m going to check the numbers today.","我今天打算核对数字。","I’m going to + 动作"],
 ["I need some feedback on the last page.","最后一页我需要一些反馈。","feedback on + 内容"],
 ["I’ll send an update after lunch.","午饭后我会发进度。","I’ll send + 内容 + 时间"]],
 grammar:"用一般过去时报告昨天的结果，用 be going to 说明今天已安排的动作。",
 reading:["午饭前的团队消息","Hi team, I finished the first draft yesterday. This morning I found an issue with two numbers on the last page. I’m going to check them with Kim. After lunch I’ll send the new version and ask for feedback.","各位好，我昨天完成了初稿。今天早上发现最后一页有两个数字存在问题。我准备和金核对，午饭后发新版，请大家反馈。","What will happen before the new version is sent?","Two numbers will be checked.","The team will print the report.","先与 Kim 核对数字，再发新版。"],
 quiz:[
 ["Yesterday I ___ the draft.","finish","finished","finishes",1,"yesterday 对应过去式。"],
 ["I’m going to ___ the numbers.","check","checked","checking",0,"going to 后接动词原形。"],
 ["I need ___ feedback.","a","an","some",2,"feedback 通常当作不可数名词。"],
 ["I’ll ___ an update after lunch.","sent","send","sends",1,"will 后接动词原形。"]],
 talks:[
 ["晨会汇报","负责人","组员","What did you finish yesterday?","I finished the first draft.","What are you going to do today?","I’m going to check the numbers."],
 ["请求支持","组员","同事","Could you review the last page?","Sure. When do you need feedback?","After lunch would be great.","Okay. I’ll send you my notes then."]]
}
];
