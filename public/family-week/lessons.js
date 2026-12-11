// Each line is a dialogue turn, flashcard, exercise, or role-play cue.
const courses = [
{
 title:"爸爸的眼镜去哪了？", en:"Where are Dad’s glasses?", goal:"说出物品的位置", scenes:["故事还没开始","沙发底下的一圈金色","现在看清了"],
 lines:`爸爸|It’s story time! Oh, where are my glasses?|讲故事啦！咦，我的眼镜在哪儿？
妈妈|Are they on the table?|在桌上吗？
爸爸|No, they aren’t. That’s my cup.|不在。那是我的杯子。
宝宝|Look under the sofa, Dad!|爸爸，看看沙发底下！
妈妈|What can you see?|你看见什么了？
宝宝|Your glasses! They’re under the sofa!|你的眼镜！在沙发底下！
宝宝|Here you are, Dad.|爸爸，给你。
爸爸|Thank you! Now I can see.|谢谢！这下我看清了。
妈妈|Great! Let’s read together.|太好了！我们一起读吧。`,
 guess:["露出的一圈金色是什么？","爸爸的眼镜","爸爸的杯子","杯子还在桌上，看看沙发底下弯弯的镜框。"],
 words:`glasses|眼镜|These are Dad’s glasses.|这是爸爸的眼镜。
table|桌子|The cup is on the table.|杯子在桌上。
sofa|沙发|Look under the sofa.|看看沙发底下。
on|在……上面|My glasses are on the table.|我的眼镜在桌上。
under|在……下面|My glasses are under the table.|我的眼镜在桌下。`,
 quiz:`爸爸找眼镜：Where ___ my glasses?|is|are|am|1|glasses 用复数，搭配 are。
故事里眼镜在哪里？|under the sofa|on the sofa|in the cup|0|宝宝从沙发底下找到了眼镜。
把眼镜放到桌面上，怎样说？|It’s on the table.|They’re under the table.|They’re on the table.|2|用 they 指眼镜，on 表示接触桌面。`,
 order:["告诉爸爸眼镜的位置","They’re|under|the sofa","先说物品，再说位置。"],
 roles:`Can we read a story?|问家人眼镜在哪里|Where are my glasses?
Are they on the table?|否定并请家人找沙发底下|No, they aren’t. Look under the sofa.
Where are my glasses?|猜是不是在桌上|Are they on the table?
I found them!|问宝宝在哪里|Where are they?
Where are my glasses?|告诉爸爸位置|They’re under the sofa.
Can I have my glasses, please?|递给爸爸|Here you are, Dad.`,
 home:"藏一支铅笔，轮流问 Where is the pencil? 用 It’s on the table. 或 It’s under the table. 指路。"
},
{
 title:"今天谁摆早餐桌？",en:"Let’s set the table",goal:"听懂指令，摆好餐具",scenes:["空空的早餐桌","给杯子找位置","最后一把勺子"],
 lines:`爸爸|Breakfast is almost ready. Can you set the table?|早餐快好了。你能摆桌子吗？
宝宝|Yes! What do we need?|好呀！我们需要什么？
妈妈|A cup, a plate and a spoon.|一个杯子、一个盘子和一把勺子。
爸爸|Put the cup on the table, please.|请把杯子放在桌上。
宝宝|Like this?|像这样吗？
爸爸|Yes! Now put the plate next to the cup.|对！现在把盘子放到杯子旁。
妈妈|Here’s the spoon.|勺子在这儿。
宝宝|I’ll put it next to the plate.|我把它放在盘子旁。
妈妈|All set! Let’s eat.|摆好啦！我们吃饭吧。`,
 guess:["摆好杯子后，盘子要放哪儿？","杯子旁边","桌子下面","next to 表示在旁边。"],
 words:`cup|杯子|Put the cup on the table.|把杯子放到桌上。
plate|盘子|Here is your plate.|这是你的盘子。
spoon|勺子|I need a spoon.|我需要一把勺子。
put|放|Put it here, please.|请把它放在这里。
next to|在……旁边|The spoon is next to the plate.|勺子在盘子旁。`,
 quiz:`发出指令：___ the cup on the table.|Puts|Putting|Put|2|直接用动词原形开始指令。
勺子在盘子旁边，选位置词。|under|next to|in|1|next to 表示两个物品相邻。
听到 Put the cup on the table. 应当怎么做？|把杯子放桌面上|把杯子放盘子下|把盘子递给爸爸|0|先找 cup，再根据 on the table 放置。`,
 order:["请把勺子放在盘子旁。","Put|the spoon|next to|the plate","Put 后面先接要移动的物品。"],
 roles:`What shall I do?|请宝宝摆杯子|Put the cup on the table, please.
Like this?|肯定并请宝宝摆盘子|Yes! Put the plate next to the cup.
What do we need?|列出餐具|A cup, a plate and a spoon.
Where is the spoon?|递出勺子|Here’s the spoon.
Can you set the table?|答应并询问所需物品|Yes! What do we need?
Where will you put the spoon?|说出位置|Next to the plate.`,
 home:"拿不易碎的杯子和勺子。一个人说 Put the spoon next to the cup.，另一个人摆，再交换。"
},
{
 title:"宝宝想吃什么？",en:"Breakfast, please!",goal:"开口点餐并礼貌回应",scenes:["早餐有两种选择","宝宝自己点餐","早餐送到了"],
 lines:`妈妈|Pancakes or toast today?|今天吃煎饼还是吐司？
爸爸|You can order, little one.|小宝贝，你来点餐吧。
宝宝|Let me think.|让我想想。
妈妈|What would you like?|你想吃什么？
宝宝|A pancake, please.|请给我一张煎饼。
爸爸|And what would you like to drink?|那你想喝什么？
宝宝|Milk, please.|请给我牛奶。
爸爸|Here you are. A pancake and some milk.|给你，一张煎饼和一些牛奶。
宝宝|Thank you! It smells good.|谢谢！闻起来真香。`,
 guess:["宝宝先点了哪种食物？","一张煎饼","一片吐司","听听宝宝说的 pancake。"],
 words:`pancake|煎饼|I’d like a pancake.|我想要一张煎饼。
toast|烤面包片|I like toast.|我喜欢烤面包片。
milk|牛奶|Some milk, please.|请给我一些牛奶。
drink|喝|What would you like to drink?|你想喝什么？
please|请|A pancake, please.|请给我一张煎饼。`,
 quiz:`选礼貌的点餐回答。|Here you are.|A pancake, please.|Where is it?|1|用食物名称加 please 可以点餐。
I’d like ___ milk.|a|an|some|2|milk 通常按不可数名词使用。
递给别人早餐时说什么？|Here you are.|I’m hungry.|How many?|0|Here you are. 用于递东西。`,
 order:["告诉妈妈你想要一张煎饼。","I’d|like|a pancake|please","I’d like 表示我想要。"],
 roles:`I’d like a pancake.|问对方想喝什么|What would you like to drink?
Milk, please.|递上饮料|Here you are.
I’m hungry.|主动请宝宝点餐|What would you like?
A pancake, please.|确认还有什么需要|Anything else?
What would you like?|礼貌地点煎饼|A pancake, please.
What would you like to drink?|点牛奶并道谢|Milk, please. Thank you.`,
 home:"用两张纸画早餐菜单。轮流当客人和店员，用 What would you like? 和 I’d like …, please. 点一次早餐。"
},
{
 title:"野餐篮装好了吗？",en:"Pack the picnic basket",goal:"检查物品并数数量",scenes:["打开野餐篮","数一数苹果","最后检查一次"],
 lines:`妈妈|Let’s pack our picnic basket.|我们来装野餐篮吧。
爸爸|Do we have any apples?|我们有苹果吗？
宝宝|Yes! I can count them.|有！我来数。
宝宝|One, two, three apples!|一、二、三个苹果！
妈妈|Put them in the basket, please.|请把它们放进篮子里。
宝宝|In they go!|放进去啦！
爸爸|Do we have any water?|我们有水吗？
妈妈|Yes. Here’s a bottle of water.|有，这里有一瓶水。
宝宝|The basket is ready. Let’s go!|篮子装好了。出发吧！`,
 guess:["三个苹果要放在哪里？","篮子里","篮子下面","听 in the basket，就是放进篮子。"],
 words:`basket|篮子|The basket is ready.|篮子装好了。
apple|苹果|I have an apple.|我有一个苹果。
three|三|We have three apples.|我们有三个苹果。
water|水|Do we have any water?|我们有水吗？
bottle|瓶子|Here’s a bottle of water.|这里有一瓶水。`,
 quiz:`三个苹果用哪个说法？|three apple|three apples|a apples|1|数量超过一，apple 要用复数。
问有多少个苹果：___ apples do we have?|How many|How much|Where|0|数可数的苹果用 How many。
你看见篮子里有水。Do we have any water?|Yes, it is.|Yes, they are.|Yes, we do.|2|Do we …? 可以用 Yes, we do. 回答。`,
 order:["问问野餐还缺不缺苹果。","Do|we have|any|apples","一般疑问句把 do 放在开头。"],
 roles:`The basket is empty.|问有没有苹果|Do we have any apples?
We have three apples.|问有没有水|Do we have any water?
Where do the apples go?|请宝宝把苹果放进篮子|Put them in the basket, please.
Do we have any water?|回答并指出一瓶水|Yes. Here’s a bottle of water.
How many apples do we have?|大声数三个|One, two, three apples!
Is the basket ready?|邀请家人出发|Yes! Let’s go!`,
 home:"用三件小物品代替苹果，一个人装篮，一个人问 How many apples do we have?，把数量从一换到三。"
},
{
 title:"海苔宝宝的新雨衣",en:"Is it raining?",goal:"观察天气，选择衣物",scenes:["早晨的窗户","听，雨点来了","水坑里的小脚印"],
 lines:`宝宝|Can I wear my red raincoat today?|我今天可以穿红雨衣吗？
爸爸|Let’s look outside. Is it raining?|看看外面。下雨了吗？
妈妈|Not yet. It’s sunny.|还没呢。现在是晴天。
宝宝|Listen! Tap, tap, tap!|听！嗒、嗒、嗒！
爸爸|Look at the window. It’s raining now.|看窗户。现在下雨了。
妈妈|Put on your raincoat, little one.|宝宝，穿上雨衣吧。
宝宝|I’m ready. Can we go outside?|我准备好了。可以出门吗？
妈妈|Yes. Let’s find a little puddle.|可以。我们去找一个小水坑。
宝宝|Splash! My feet made a little wave!|啪嗒！我的脚踩出了小浪花！`,
 guess:["现在出门，宝宝该穿什么？","红雨衣","睡衣","雨点已经落在窗上了。"],
 words:`sunny|晴朗的|It’s sunny today.|今天是晴天。
raining|正在下雨|It’s raining now.|现在正在下雨。
raincoat|雨衣|My raincoat is red.|我的雨衣是红色的。
outside|外面|Let’s look outside.|我们看看外面。
puddle|水坑|I see a little puddle.|我看见一个小水坑。`,
 quiz:`窗上正落着雨点，怎么说？|It’s sunny.|It’s raining.|It’s snowing.|1|正在下雨用 It’s raining.
请宝宝穿上雨衣：Put ___ your raincoat.|in|under|on|2|put on 表示穿上。
看着晴天的窗外回答 Is it raining?|No, it isn’t.|No, they aren’t.|Yes, we do.|0|Is it …? 的否定简答是 No, it isn’t.`,
 order:["问爸爸外面是否在下雨。","Is|it|raining|outside","用 Is it …? 提问天气。"],
 roles:`Can I wear my raincoat?|先问是否下雨|Is it raining?
I hear raindrops!|描述窗外|It’s raining now.
What shall I wear?|建议穿雨衣|Put on your raincoat.
Can we go outside?|邀请宝宝找水坑|Yes. Let’s find a little puddle.
What color is your raincoat?|说出颜色|My raincoat is red.
Are you ready?|问能不能出门|Yes! Can we go outside?`,
 home:"每天从同一扇窗看天气。一个人问 Is it raining?，另一个人按眼前的真实天气回答，再选今天要带的衣物。"
},
{
 title:"雨停了，出门找一找",en:"Find something blue",goal:"听颜色、找物品、说位置",scenes:["花园里的寻宝邀请","长椅底下的蓝色","轮到宝宝出题"],
 lines:`爸爸|The rain has stopped. Let’s play outside!|雨停了，我们到外面玩吧！
妈妈|Let’s go on a color hunt.|我们来玩找颜色吧。
爸爸|Find something blue!|找一样蓝色的东西！
宝宝|Is it next to the bench?|在长椅旁边吗？
妈妈|Look under the bench.|看看长椅下面。
宝宝|I see a blue ball!|我看见一个蓝色的球！
宝宝|Here it is! Now it’s my turn.|在这儿！现在轮到我了。
宝宝|Find something yellow!|找一样黄色的东西！
爸爸|A yellow leaf! It’s on the bench.|一片黄叶！它在长椅上。`,
 guess:["宝宝要到长椅的哪里看？","长椅下面","长椅后面","under 是在……下面。"],
 words:`blue|蓝色的|I see a blue ball.|我看见一个蓝色的球。
yellow|黄色的|Find something yellow.|找一样黄色的东西。
bench|长椅|Look under the bench.|看看长椅下面。
ball|球|Here is the ball.|球在这儿。
leaf|叶子|The leaf is on the bench.|叶子在长椅上。`,
 quiz:`选择正确的指令。|Find blue something.|Find something blue.|Find a something blue.|1|形容词 blue 放在 something 后面。
一个球在长椅下。Where is the ball?|They are blue.|It’s on the bench.|It’s under the bench.|2|一个球用 it，长椅下用 under。
现在你想换自己出题，怎么说？|It’s my turn.|It’s sunny.|Here’s some milk.|0|It’s my turn. 表示轮到我了。`,
 order:["告诉家人你看见了一个蓝球。","I|see|a blue|ball","颜色放在普通名词 ball 前面。"],
 roles:`What shall we find?|发出蓝色寻宝指令|Find something blue!
Find something yellow!|说出发现的物品|I see a yellow leaf!
Where is the ball?|指引宝宝看长椅下面|Look under the bench.
What game shall we play?|邀请家人找颜色|Let’s go on a color hunt.
What can you see?|说出发现|I see a blue ball!
Whose turn is it?|换你来出一道题|It’s my turn. Find something yellow!`,
 home:"在室内玩颜色寻宝。出题人说 Find something blue.；找到的人必须再说一句物品的位置，然后交换。"
}
];
