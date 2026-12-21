// Ещё больше содержания «Мой английский»
(function(){const C=window.CONTENT;

C.grammar=C.grammar.concat([
 {id:"pres",t:"Present Simple или Continuous",lv:"A2",
  ex:[["Present Simple — привычки, факты, расписание (always, usually, every day).","I usually drink tea in the morning."],
      ["Present Continuous — то, что происходит сейчас или в этот период (now, at the moment, this week).","I'm drinking coffee now."],
      ["Глаголы состояния (like, know, want, need) обычно не бывают в Continuous.","I know the answer. (не I'm knowing)"]],
  q:[["Look! It ___.",["is snowing","snows","snow"],0,"Происходит прямо сейчас — Continuous."],
     ["She ___ to work by bus every day.",["goes","is going","go"],0,"Привычка (every day) — Simple."],
     ["I ___ what you mean.",["understand","am understanding","understanding"],0,"Understand — глагол состояния."],
     ["We ___ for an exam this week.",["are studying","study","studies"],0,"Временный период (this week) — Continuous."],
     ["Water ___ at 100 degrees.",["boils","is boiling","boil"],0,"Факт — Simple."]]},
 {id:"pastc",t:"Past Continuous",lv:"B1",
  ex:[["Past Continuous — процесс в прошлом: was / were + -ing.","At 8 pm I was watching a film."],
      ["Длинное действие прерывается коротким: Past Continuous + when + Past Simple.","I was cooking when the phone rang."],
      ["Два процесса одновременно: while.","She was reading while he was sleeping."]],
  q:[["I ___ a shower when you called.",["was having","had","have"],0,"Длинное действие, которое прервали."],
     ["What ___ you doing at 10 last night?",["were","did","was"],0,"You — were."],
     ["While I ___ home, it started to rain.",["was walking","walked","walking"],0,"While + процесс — Past Continuous."],
     ["The sun ___ when we woke up.",["was shining","shone","is shining"],0,"Процесс в момент другого действия."],
     ["They ___ football when it started to rain.",["were playing","was playing","played"],0,"They — were + -ing."]]},
 {id:"modal",t:"Must, have to, should, can",lv:"A2",
  ex:[["Can — умею, могу, можно.","I can swim. Can I open the window?"],
      ["Must — сильная необходимость, правило или моё убеждение.","You must wear a seatbelt."],
      ["Have to — необходимость из-за обстоятельств. Don't have to — не обязательно.","I have to get up early. You don't have to come."],
      ["Should — совет.","You should see a doctor."],
      ["Mustn't — нельзя!","You mustn't smoke here."]],
  q:[["You look tired. You ___ go to bed.",["should","must not","can't"],0,"Совет — should."],
     ["It's Sunday, so I ___ get up early.",["don't have to","mustn't","can't"],0,"Не обязательно — don't have to."],
     ["You ___ use your phone during the exam.",["mustn't","don't have to","shouldn't to"],0,"Запрет — mustn't."],
     ["___ you help me with this bag?",["Can","Must","Should to"],0,"Просьба — can."],
     ["I ___ work tomorrow, my boss asked me.",["have to","must to","should"],0,"Необходимость из-за обстоятельств — have to."]]},
 {id:"usedto",t:"Used to",lv:"B1",
  ex:[["Used to + глагол — привычка или состояние в прошлом, которых больше нет.","I used to live in a small town."],
      ["Вопрос и отрицание — с did и use to (без d).","Did you use to play the piano? I didn't use to like coffee."],
      ["Не путай: be used to + -ing — привыкнуть к чему-то.","I'm used to getting up early."]],
  q:[["When I was a child, I ___ play outside every day.",["used to","use to","was used to"],0,"Привычка в прошлом — used to."],
     ["Did you ___ have long hair?",["use to","used to","using to"],0,"После did — use to."],
     ["I didn't ___ like vegetables.",["use to","used to","uses to"],0,"После didn't — use to."],
     ["She ___ live in Paris, but now she lives in Rome.",["used to","uses to","is used to"],0,"Раньше, а теперь нет — used to."],
     ["I'm used to ___ in a big city now.",["living","live","lived"],0,"Be used to + -ing."]]},
 {id:"passive",t:"Страдательный залог (Passive)",lv:"B1",
  ex:[["Passive: be + 3-я форма глагола. Важно действие, а не кто его сделал.","The house was built in 1920."],
      ["Present: is / are + V3.","English is spoken all over the world."],
      ["Past: was / were + V3. By — кем сделано.","The film was directed by a young director."]],
  q:[["This bridge ___ in 1890.",["was built","built","is building"],0,"Past Passive: was + V3."],
     ["The rooms ___ every day.",["are cleaned","clean","are cleaning"],0,"Present Passive: are + V3."],
     ["The letter ___ yesterday.",["was sent","sent","is sent"],0,"Yesterday — was + V3."],
     ["Coffee ___ in Brazil.",["is grown","grows by","is growing"],0,"Факт в Passive: is + V3."],
     ["The windows ___ by the students.",["were painted","painted","was painted"],0,"Windows — множественное, were + V3."]]},
 {id:"relative",t:"Who, which, that, where",lv:"B1",
  ex:[["Who — о людях.","The woman who lives next door is a doctor."],
      ["Which — о предметах и животных.","The book which I bought is great."],
      ["That — о людях и предметах в разговорной речи.","The man that called you is here."],
      ["Where — о месте.","This is the café where we met."]],
  q:[["The girl ___ sits next to me is from Spain.",["who","which","where"],0,"Человек — who."],
     ["This is the house ___ I was born.",["where","which","who"],0,"Место — where."],
     ["I lost the bag ___ you gave me.",["which","who","where"],0,"Предмет — which."],
     ["He's the architect ___ designed this museum.",["who","which","where"],0,"Человек — who."],
     ["The phone ___ I bought last week is broken.",["that","who","where"],0,"Предмет — that или which."]]}
]);

C.dialogues=C.dialogues.concat([
 {id:"restaurant",t:"В ресторане",e:"🍝",steps:[
  {s:"Good evening! Do you have a reservation?",r:"Добрый вечер! У вас забронировано?",o:[["No, we don't. Do you have a table for two?","Нет. У вас есть столик на двоих?",1],["No, reservation is not.","Нет, бронь не есть.",0,"Правильно: No, we don't have a reservation."],["Yes, two.","Да, два.",0,"Неясно: два чего?"]]},
  {s:"Yes, follow me, please. Here's the menu.",r:"Да, проходите, пожалуйста. Вот меню.",o:[["Thank you. What do you recommend?","Спасибо. Что вы посоветуете?",1],["What is good food?","Что есть хорошая еда?",0,"Лучше: What do you recommend?"],["Give menu.","Дайте меню.",0,"Меню уже дали."]]},
  {s:"The fish of the day is excellent.",r:"Рыба дня — отличная.",o:[["Great, I'll have the fish, please.","Отлично, я возьму рыбу.",1],["I will be fish.","Я буду рыбой.",0,"Смешная ошибка. Правильно: I'll have the fish."],["Fish is day?","Рыба — это день?",0,"Бессмыслица."]]},
  {s:"Anything to drink?",r:"Что-нибудь выпить?",o:[["Just some sparkling water, please.","Только газированную воду, пожалуйста.",1],["Yes, anything.","Да, что угодно.",0,"Лучше назвать напиток."],["I drink.","Я пью.",0,"Правильно: I'd like some water."]]},
  {s:"Is everything OK with your meal?",r:"Всё в порядке с блюдом?",o:[["Yes, it's delicious, thank you! Could we have the bill, please?","Да, очень вкусно, спасибо! Можно счёт?",1],["Yes, it's very delicious taste.","Да, очень вкусный вкус.",0,"Просто: It's delicious."],["Bill me now.","Выставите мне счёт сейчас.",0,"Невежливо. Лучше: Could we have the bill, please?"]]}]},
 {id:"pharmacy",t:"В аптеке",e:"💊",steps:[
  {s:"Hello, how can I help you?",r:"Здравствуйте, чем могу помочь?",o:[["Hi, I have a sore throat. Do you have anything for it?","Здравствуйте, у меня болит горло. У вас есть что-нибудь от этого?",1],["My throat is pain.","Моё горло есть боль.",0,"Правильно: I have a sore throat."],["I want medicine all.","Хочу лекарство всё.",0,"Нужно объяснить, что болит."]]},
  {s:"Do you have a fever too?",r:"А температура тоже есть?",o:[["No, just a sore throat and a cough.","Нет, только горло болит и кашель.",1],["I have 38 years.","Мне 38 лет.",0,"Так говорят про возраст!"],["Fever is no.","Температура нет.",0,"Правильно: No, I don't have a fever."]]},
  {s:"Try these lozenges. Take one every three hours.",r:"Попробуйте эти пастилки. По одной каждые три часа.",o:[["Thank you. Can I take them with other medicine?","Спасибо. Их можно принимать с другими лекарствами?",1],["Every three hours I eat all?","Каждые три часа я ем все?",0,"Нет — по одной."],["Okay, I drink them.","Хорошо, я их выпью.",0,"Пастилки рассасывают, а лекарства take."]]},
  {s:"Yes, that's fine. That's six euros fifty.",r:"Да, можно. С вас шесть евро пятьдесят.",o:[["Here you are. Thanks for your help!","Вот, пожалуйста. Спасибо за помощь!",1],["Six euros is fifty?","Шесть евро — это пятьдесят?",0,"Это одна цена: 6,50 евро."],["Too much money, bye.","Слишком много денег, пока.",0,"Невежливо."]]}]},
 {id:"directions",t:"Как пройти?",e:"🗺️",steps:[
  {s:"Excuse me, can I help you? You look lost.",r:"Простите, вам помочь? Вы, кажется, заблудились.",o:[["Yes, please! How do I get to the museum?","Да, пожалуйста! Как пройти к музею?",1],["Yes, I am lost my way.","Да, я потерянная мой путь.",0,"Правильно: Yes, I'm lost."],["Where am I going?","Куда я иду?",0,"Странный вопрос. Спроси дорогу."]]},
  {s:"Go straight on and turn left at the traffic lights.",r:"Идите прямо и поверните налево на светофоре.",o:[["Left at the traffic lights. And then?","Налево на светофоре. А потом?",1],["Turn left lights?","Поворот налево свет?",0,"Лучше повторить полностью и спросить дальше."],["Okay, right.","Хорошо, направо.",0,"Тебе сказали налево!"]]},
  {s:"Then it's on your right, opposite the park.",r:"Потом он будет справа, напротив парка.",o:[["Great. Is it far from here?","Отлично. Это далеко отсюда?",1],["Opposite is what?","Напротив — это что?",0,"Opposite — напротив. Лучше уточнить расстояние."],["I go park.","Я иду парк.",0,"Тебе нужен музей, а не парк."]]},
  {s:"No, about five minutes on foot.",r:"Нет, минут пять пешком.",o:[["Thank you so much!","Большое спасибо!",1],["Five minutes is foot?","Пять минут — это нога?",0,"On foot — пешком."],["You're welcome.","Пожалуйста.",0,"Так отвечают на благодарность, а благодарить должна ты."]]}]},
 {id:"cinema",t:"Билеты в кино",e:"🎬",steps:[
  {s:"Hi! Which film would you like to see?",r:"Здравствуйте! Какой фильм хотите посмотреть?",o:[["Two tickets for the 7 o'clock show, please.","Два билета на сеанс в 7, пожалуйста.",1],["I want see film.","Я хотеть смотреть фильм.",0,"Нужно назвать фильм или сеанс."],["Which film is it?","Какой это фильм?",0,"Это тебя спрашивают."]]},
  {s:"Where would you like to sit?",r:"Где хотите сидеть?",o:[["Somewhere in the middle, please.","Где-нибудь в середине, пожалуйста.",1],["I sit chair.","Я сижу стул.",0,"Правильно: In the middle, please."],["On the screen.","На экране.",0,"Смешно, но нет."]]},
  {s:"Row F, seats 8 and 9. That's twenty-four euros.",r:"Ряд F, места 8 и 9. С вас двадцать четыре евро.",o:[["Can I pay by card?","Можно оплатить картой?",1],["Twenty-four is many.","Двадцать четыре — много (с ошибкой).",0,"Правильно: That's expensive. Но лучше просто оплатить."],["Row is F?","Ряд есть F?",0,"Ряд уже назвали."]]},
  {s:"Sure. Enjoy the film!",r:"Конечно. Приятного просмотра!",o:[["Thanks!","Спасибо!",1],["You too enjoy!","Вы тоже наслаждайтесь!",0,"Кассир не смотрит фильм."],["Film enjoy me.","Фильм наслаждаться мне.",0,"Бессмыслица."]]}]},
 {id:"gym",t:"Запись в спортзал",e:"🏋️",steps:[
  {s:"Hi there! Are you interested in a membership?",r:"Здравствуйте! Хотите оформить абонемент?",o:[["Yes, how much is a monthly membership?","Да, сколько стоит абонемент на месяц?",1],["Yes, I'm interesting.","Да, я интересная.",0,"Правильно: I'm interested."],["What is membership?","Что такое абонемент?",0,"Можно спросить, но лучше узнать цену."]]},
  {s:"It's forty euros a month, or thirty for students.",r:"Сорок евро в месяц или тридцать для студентов.",o:[["I'm a student. Here's my student card.","Я студентка. Вот мой студенческий.",1],["I am student price.","Я студенческая цена.",0,"Правильно: I'm a student."],["Thirty is more cheap.","Тридцать более дёшево.",0,"Правильно: cheaper."]]},
  {s:"Great. Would you like a free session with a trainer?",r:"Отлично. Хотите бесплатное занятие с тренером?",o:[["Yes, please! When is it possible?","Да, пожалуйста! Когда это возможно?",1],["Yes, free is good me.","Да, бесплатно хорошо мне.",0,"Звучит неграмотно."],["I'm trainer.","Я тренер.",0,"Наверное, нет."]]},
  {s:"How about Saturday at ten?",r:"Как насчёт субботы в десять?",o:[["Saturday at ten works for me.","Суббота в десять мне подходит.",1],["Saturday is ten?","Суббота — это десять?",0,"Подтверди время: Saturday at ten is fine."],["I work Saturday ten.","Я работаю суббота десять.",0,"Если неудобно, скажи: I'm busy on Saturday."]]}]},
 {id:"uni",t:"В деканате",e:"🎓",steps:[
  {s:"Good morning. How can I help you?",r:"Доброе утро. Чем могу помочь?",o:[["Hi, I need a certificate that I'm a student here.","Здравствуйте, мне нужна справка, что я здесь учусь.",1],["I need paper.","Мне нужна бумага.",0,"Слишком неясно. Объясни, какая справка."],["I am certificate.","Я справка.",0,"Правильно: I need a certificate."]]},
  {s:"Sure. What do you need it for?",r:"Конечно. Для чего она вам?",o:[["It's for my visa application.","Для подачи на визу.",1],["For me.","Для меня.",0,"Нужно объяснить цель."],["I need it for need.","Нужна для нужно.",0,"Бессмыслица."]]},
  {s:"OK. Can I see your student ID, please?",r:"Хорошо. Можно ваш студенческий?",o:[["Of course, here it is.","Конечно, вот он.",1],["Yes, see.","Да, смотрите.",0,"Лучше: Here it is."],["I don't remember ID.","Я не помню удостоверение.",0,"Если забыла, скажи: I forgot it at home."]]},
  {s:"It will be ready on Wednesday after two.",r:"Будет готова в среду после двух.",o:[["Perfect, I'll come on Wednesday. Thank you!","Отлично, приду в среду. Спасибо!",1],["Wednesday is two?","Среда — это два?",0,"После двух часов: after two."],["Why so long?","Почему так долго?",0,"Невежливо."]]}]}
]);

C.texts=C.texts.concat([
 {id:"market",t:"At the market",ru:"На рынке",lv:"A2",s:[
  ["Every Saturday I go to the local market.","Каждую субботу я хожу на местный рынок."],
  ["It's full of colours and smells: fresh fruit, vegetables, cheese and flowers.","Он полон красок и запахов: свежие фрукты, овощи, сыр и цветы."],
  ["I always buy apples from an old man who grows them himself.","Я всегда покупаю яблоки у пожилого мужчины, который сам их выращивает."],
  ["He gives me an extra one for free and asks about my studies.","Он даёт мне одно лишнее бесплатно и спрашивает про учёбу."],
  ["The prices are lower than in the supermarket, and the food tastes better.","Цены ниже, чем в супермаркете, а еда вкуснее."],
  ["I try to use my own bags, so I don't need plastic ones.","Я стараюсь брать свои сумки, чтобы не нужны были пластиковые."]]},
 {id:"birthday",t:"A surprise party",ru:"Вечеринка-сюрприз",lv:"A2",s:[
  ["Last Friday was my friend Kate's birthday.","В прошлую пятницу был день рождения моей подруги Кейт."],
  ["We decided to organise a surprise party for her.","Мы решили устроить ей вечеринку-сюрприз."],
  ["Her flatmate helped us get into the flat while Kate was at work.","Её соседка по квартире помогла нам попасть в квартиру, пока Кейт была на работе."],
  ["We put up balloons, made a cake and turned off the lights.","Мы развесили шарики, сделали торт и выключили свет."],
  ["When Kate opened the door, we all shouted \"Surprise!\"","Когда Кейт открыла дверь, мы все закричали «Сюрприз!»"],
  ["She was so shocked that she dropped her keys.","Она была так поражена, что уронила ключи."],
  ["Then she laughed and said it was the best birthday ever.","Потом она рассмеялась и сказала, что это лучший день рождения в её жизни."]]},
 {id:"exam",t:"How I prepare for exams",ru:"Как я готовлюсь к экзаменам",lv:"B1",s:[
  ["Before an exam, I make a plan for every day.","Перед экзаменом я составляю план на каждый день."],
  ["I divide the topics into small parts, so I don't feel overwhelmed.","Я делю темы на небольшие части, чтобы не чувствовать перегрузки."],
  ["I study for fifty minutes and then take a ten-minute break.","Я занимаюсь пятьдесят минут, а потом делаю перерыв на десять минут."],
  ["I also explain the topics out loud, as if I were teaching someone.","Ещё я объясняю темы вслух, как будто кого-то учу."],
  ["This helps me find the parts I don't really understand.","Это помогает найти то, чего я на самом деле не понимаю."],
  ["The night before the exam, I don't study late. I go to bed early instead.","Вечером перед экзаменом я не занимаюсь допоздна, а рано ложусь спать."],
  ["A rested brain works much better than a tired one.","Отдохнувший мозг работает гораздо лучше уставшего."]]},
 {id:"trainlost",t:"Lost on the train",ru:"Потерялась в поезде",lv:"B1",s:[
  ["Last summer I took a train to visit a friend in another country.","Прошлым летом я поехала на поезде к подруге в другую страну."],
  ["I fell asleep and missed my station.","Я уснула и проехала свою станцию."],
  ["When I woke up, the train was already in a different city.","Когда я проснулась, поезд был уже в другом городе."],
  ["I was worried, but a kind conductor explained what to do.","Я волновалась, но добрый проводник объяснил, что делать."],
  ["He wrote down the times of the trains back and even drew a little map.","Он записал время обратных поездов и даже нарисовал маленькую карту."],
  ["I arrived three hours late, but my friend was waiting for me with a hot pizza.","Я приехала на три часа позже, но подруга ждала меня с горячей пиццей."],
  ["Now I always set an alarm on long journeys!","Теперь в долгих поездках я всегда ставлю будильник!"]]},
 {id:"hobbydraw",t:"Why I love drawing",ru:"Почему я люблю рисовать",lv:"A2",s:[
  ["I have loved drawing since I was a child.","Я люблю рисовать с детства."],
  ["When I draw, I forget about everything else.","Когда я рисую, я забываю обо всём остальном."],
  ["I usually draw buildings, streets and people in cafés.","Обычно я рисую здания, улицы и людей в кафе."],
  ["I always carry a small sketchbook and a pencil in my bag.","Я всегда ношу в сумке маленький альбом и карандаш."],
  ["Drawing helps me notice details that other people don't see.","Рисование помогает замечать детали, которых не видят другие."],
  ["It's also the best way for me to relax after a long day.","А ещё это для меня лучший способ расслабиться после долгого дня."]]},
 {id:"winter",t:"Winter in the north",ru:"Зима на севере",lv:"B1",s:[
  ["In northern countries, winter days are very short.","В северных странах зимние дни очень короткие."],
  ["In December, the sun rises late and sets in the middle of the afternoon.","В декабре солнце встаёт поздно и садится посреди дня."],
  ["People try to make their homes warm and bright with candles and soft lights.","Люди стараются сделать дома тёплыми и светлыми — со свечами и мягким светом."],
  ["Many of them still go outside every day, even when it's freezing.","Многие из них всё равно каждый день выходят на улицу, даже в мороз."],
  ["They say there is no bad weather, only the wrong clothes.","Говорят, не бывает плохой погоды — бывает неправильная одежда."],
  ["When spring finally comes, the whole city seems to wake up.","Когда наконец приходит весна, кажется, что просыпается весь город."]]}
]);

C.news=C.news.concat([
 {id:"n7",t:"Free museums on Sundays",ru:"По воскресеньям музеи бесплатные",lv:"A2",s:[
  ["From next month, all city museums will be free on the first Sunday of every month.","Со следующего месяца все городские музеи будут бесплатными в первое воскресенье каждого месяца."],
  ["The city wants more families and students to visit them.","Город хочет, чтобы их чаще посещали семьи и студенты."],
  ["Visitors don't need to book tickets in advance.","Посетителям не нужно бронировать билеты заранее."],
  ["The museums will also have free tours in English.","В музеях также будут бесплатные экскурсии на английском."]]},
 {id:"n8",t:"Library lends tools, not just books",ru:"Библиотека выдаёт инструменты, а не только книги",lv:"B1",s:[
  ["A local library has started lending tools as well as books.","Местная библиотека начала выдавать не только книги, но и инструменты."],
  ["People can borrow drills, ladders and even sewing machines for a week.","Можно взять на неделю дрели, стремянки и даже швейные машинки."],
  ["\"Most people only use a drill a few times a year,\" said the librarian.","«Большинство пользуется дрелью всего несколько раз в год», — сказала библиотекарь."],
  ["The idea is to save money and reduce waste.","Идея в том, чтобы экономить деньги и меньше выбрасывать."]]},
 {id:"n9",t:"Old trees get name tags",ru:"Старым деревьям дали таблички с именами",lv:"A2",s:[
  ["The city park has put name tags on its oldest trees.","В городском парке повесили таблички с названиями на самые старые деревья."],
  ["Each tag shows the name of the tree and how old it is.","На каждой табличке написано название дерева и его возраст."],
  ["The oldest tree in the park is more than two hundred years old.","Самому старому дереву в парке больше двухсот лет."],
  ["Children can scan a code to hear a short story about each tree.","Дети могут отсканировать код и послушать короткую историю о каждом дереве."]]}
]);
})();
