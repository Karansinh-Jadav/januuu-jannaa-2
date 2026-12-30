const Q = window.Q = {};

Q.truth = `What did you first like about me?|What is your best memory of us?|When did you miss me the most?|What do I do that makes you smile?|What is one dream you have for us?|What was your first thought about me?|Which song makes you think of me?|What is your favourite thing about my voice?|When did you know you liked me?|What is one thing you want to do with me?|What makes you feel loved?|What is something you never told me?|What was the funniest moment with me?|What do you like to hear from me?|What is your happiest day so far?|What are you afraid of?|What is one habit of mine you like?|What is one habit of mine that bothers you a little?|When did I surprise you?|What gift would you love from me?|What is your idea of a perfect day?|Where do you want to travel with me?|What food should we try together?|What did you think after our first talk?|When do you think of me most?|What makes you jealous?|What helps you when you are sad?|What is your favourite photo of us?|What is one thing you are proud of?|What do you want to learn together?|What was your childhood dream?|What is your most silly habit?|Who was your best friend as a child?|What is one thing you want me to understand?|What is the sweetest thing I said to you?|What would you change about your day today?|How do you imagine us in five years?|What movie feels like our story?|What is your favourite way to get attention?|What small thing can I do for you this week?|What makes you laugh every time?|What is a secret talent you have?|What was your most shy moment?|Which of my clothes do you like best?|What nickname do you like from me?|What did you dream about lately?|What is one rule our home should have?|What are you thankful for today?|What was hard for you this year?|What is your favourite time of day with me?|What did you want to say but felt shy?|What is the best advice you got?|What season reminds you of us?|What would you cook for me?|What do you like most about yourself?|When did you feel closest to me?|What is one promise you want from me?|What makes a good partner to you?|What was your first crush like?|What do you hope never changes between us?`.split('|');

Q.dare = `Sing two lines of a song for me.|Give me three sweet words about me.|Say I love you in a funny voice.|Tell me a joke.|Do your best copy of my voice.|Send me a flying kiss with sound.|Make a cat sound.|Make up a short poem about me.|Say my name in your sweetest way.|Talk like a news reader for 20 seconds.|Describe our dream house in 30 seconds.|Hum a song and let me guess it.|Count to ten as fast as you can.|Say a film line with drama.|Tell me a two minute story about us.|Speak only in questions for one minute.|Laugh like a villain.|Say three things you see and link them to me.|Act like you are meeting me for the first time.|Give me a new nickname.|Say a tongue twister three times.|Tell me about your day like a sports match.|Whisper one thing you like about me.|Sing my name like an opera singer.|Make the sound of rain with your mouth.|Invite me on a date in a royal way.|Say sorry for something very silly.|Name five things you love about us.|Talk like a small child for 20 seconds.|Sell me a spoon like a shop owner.|Say the alphabet backwards from J.|Give a short speech about my smile.|Make your best animal sound and let me guess.|Sing a birthday song in a slow sad way.|Tell me your plan for our next meeting.|Say a sweet line in another language.|Describe me using only food names.|Make up an advert about me.|Be quiet for 15 seconds, then say something sweet.|Say five words that rhyme with love.|Draw a heart on your hand and tell me.|Tell me the best thing I did this month.|Speak like a robot for 30 seconds.|Clap a song beat and let me guess.|Give me a weather report about our love.|Say good night in three different ways.|Name ten fruits in 20 seconds.|Praise yourself for 20 seconds.|Make a promise for tomorrow.|Tell me a happy memory with your eyes closed.|Say hello like a king or queen.|Ask me to be yours again.|Make a kissing sound three times.|Sing any song with only la la.|Describe your mood as a colour and say why.|Tell me one thing you will cook for me.|Say a thank you speech to me.|Act surprised as if you got a big gift.|Say your favourite thing about today.|Tell me how you would cheer me up.`.split('|');

/* question, then four options */
Q.know = `My favourite colour?|Red|Blue|Black|Pink
My favourite season?|Summer|Rainy|Winter|Spring
My favourite meal?|Breakfast|Lunch|Snacks|Dinner
My favourite drink?|Tea|Coffee|Juice|Cold drink
My favourite taste?|Sweet|Spicy|Sour|Salty
My free time choice?|Sleep|Phone|Friends|Hobby
My best time of day?|Morning|Afternoon|Evening|Night
My dream trip?|Mountains|Beach|Big city|Village
When I am sad I want?|A hug|Space|A talk|Food
When I am angry I?|Go quiet|Speak out|Cry|Walk away
My favourite pet?|Dog|Cat|Bird|Fish
My favourite film type?|Love|Comedy|Action|Horror
My favourite music?|Soft|Dance|Old songs|Rap
The gift I like most?|Flowers|Letter|Watch or jewellery|Surprise trip
My biggest fear?|Dark|Height|Insects|Being alone
I am mostly?|Calm|Funny|Shy|Talkative
In the morning I?|Wake early|Snooze|Check phone|Wake late
My favourite dessert?|Ice cream|Chocolate|Cake|Indian sweets
I like to travel by?|Car|Train|Plane|Bike
My love style is?|Words|Time|Gifts|Care
On a date I want?|Dinner|Movie|Long walk|Long drive
My phone use is?|Very low|Normal|High|Always on
I prefer to?|Text|Call|Video call|Meet
My weak point is?|Food|Sleep|Shopping|Phone
I want to live in?|A flat|A big house|A farm|Near the sea
My favourite day?|Friday|Saturday|Sunday|My birthday
I shop for?|Clothes|Food|Gadgets|Books
At a party I?|Dance|Eat|Talk|Leave early
My cooking level?|Expert|Good|Learning|Only noodles
I forget most often?|Dates|Keys|Replies|Water
My favourite weather?|Sunny|Cloudy|Rain|Cold
I feel happy when?|You call|I eat|I sleep|I win
My favourite fruit?|Mango|Apple|Banana|Grapes
I watch mostly?|Films|Series|Short videos|Sports
My school self was?|Topper|Naughty|Quiet|Dreamer
My superpower wish?|Fly|Read minds|Stop time|Be invisible
I say sorry?|Fast|After a while|With a gift|Rarely
My favourite flower?|Rose|Lily|Sunflower|Jasmine
I like surprises?|Love them|Small ones|Planned ones|Not much
My dream job feel?|Own business|Creative work|Safe job|Travel work
When bored I?|Scroll|Eat|Sleep|Call someone
My snack choice?|Chips|Fried snacks|Biscuits|Nuts
My style is?|Simple|Stylish|Traditional|Comfy
I miss you most?|At night|In the morning|At work|All day
My best quality?|Kind|Honest|Funny|Caring
My worst habit?|Late replies|Overthinking|Anger|Laziness
I save money for?|Travel|Home|Gadgets|Family
My favourite place?|My bed|A cafe|Outdoors|With you
I celebrate by?|Eating out|Party|Time with family|Time with you
In a fight I?|Explain|Stay silent|Make jokes|Wait for you`.split('\n').map(x => x.split('|'));

Q.wyr = `Have a candle dinner|Take a night drive;Live by the sea|Live in the hills;Get a love letter|Get a surprise visit;Cook together|Dance together;Watch the sunrise|Count the stars;Visit the mountains|Visit the beach;Have a big wedding|Have a small wedding;Get up early together|Stay up late together;Watch a film at home|Go to the cinema;Eat street food|Eat at a fine place;Have a dog|Have a cat;Walk in the rain|Sit by a fire;Hear my voice|See my face;Get one big gift|Get many small gifts;Travel by train|Travel by car;Live in a city|Live in a village;Drink tea|Drink coffee;Eat sweet food|Eat spicy food;Have more time|Have more money;Take photos|Just enjoy the moment;Plan a trip|Go without a plan;Sing for me|Dance for me;Read my mind|Know my past;Relive our first talk|See us in ten years;Have a picnic|Have a boat ride;Wear matching clothes|Wear matching rings;Play games all night|Talk all night;Get breakfast in bed|Get a foot massage;Have a quiet birthday|Have a loud party;See snow|See a desert;Own a small cafe|Own a book shop;Call for one hour|Text all day;Cook for me|Order food for me;Hold hands|Get a long hug;Visit a temple|Visit a museum;Ride a bike|Ride a horse;Fly in a balloon|Dive in the sea;Have a garden|Have a big window;Watch comedy|Watch a love story;Summer holiday|Winter holiday;Be famous|Be rich and unknown;Fix a fight at once|Sleep first then talk;Keep old memories|Make new ones;Get flowers|Get chocolate;Learn a language|Learn music;Stay home on Sunday|Go out on Sunday;Always be early|Always be relaxed;Win a car|Win a trip;Live near family|Live far and free;Eat only pizza|Eat only rice;No phone for a week|No sweets for a month;Big house far away|Small house in town;Share one ice cream|Get your own;Choose the movie|Let me choose;Morning walk|Evening walk;Gold jewellery|Silver jewellery;Road trip with music|Quiet train ride;Paint a wall together|Plant a tree together;Surprise me|Be surprised;Old songs|New songs;Hill station|Island;Make me laugh|Make me blush;Send voice notes|Send photos;Know the future|Change the past;Shop together|Travel together;Have two kids|Have a pet family;Night market|Flower garden;Write our story|Film our story;Be the cook|Be the cleaner;Visit Paris|Visit Japan;Sleep under stars|Sleep in a tree house;Long weekend at home|One day adventure;Matching tattoos|Matching bracelets;Hear a secret|Tell a secret;First to say sorry|First to hug;Snacks at midnight|Big breakfast;Rainy day date|Sunny day date`.split(';').map(x => ['Would you rather...', ...x.split('|')]);

/* batch 2 */
Q.truth.push(...`What is your favourite smell?|Which day with me would you live again?|What do you want me to ask you more?|What makes you feel safe?|What was your best birthday?|What is one thing you wish you were good at?|Who do you look up to?|What is your favourite family memory?|What makes you feel shy?|What did you learn from me?|What is your favourite thing we talk about?|What do you do when you miss me?|What is your biggest goal this year?|Which food can you eat every day?|What was your favourite game as a child?|What is one place that feels like home?|What is the kindest thing someone did for you?|What makes you lose your temper?|What do you want to be remembered for?|What is one thing you want to stop doing?|What was your funniest school moment?|What is your favourite way to relax?|What would you do with one free week?|What is your favourite thing about mornings?|What is one thing you want to try once?|When did you last cry happy tears?|What word describes us best?|What do you want our first trip to be?|What is something small that ruins your mood?|What always fixes your mood?|What is your favourite thing I wear?|Which film can you watch again and again?|What did you want to be when you grew up?|What is your favourite festival and why?|What is one thing you never share with anyone but me?|How do you like to be comforted?|What is the best meal you ever had?|What is one fear you have beaten?|What makes you feel proud of me?|What do you wish we did more often?|What is your favourite thing to shop for?|What time do you feel most happy?|What is one lesson life taught you?|What is your dream home like?|What would you tell your younger self?|What is one thing about me you find cute?|What makes a day perfect for you?|What is your favourite rainy day plan?|What do you hope we do next year?|What is one wish you have tonight?`.split('|'));

Q.dare.push(...`Say something nice about yourself in a song.|Tell a ghost story in 30 seconds.|Speak in a whisper for one minute.|Give me a tour of your room in words.|Make up a new word for love and explain it.|Say five compliments without stopping.|Copy the sound of a train.|Talk like a cricket commentator about me.|Sing a children's song.|Say my name five different ways.|Tell me the story of how we met as a fairy tale.|Act like a shy person asking me out.|Make up a slogan for us.|Count backwards from 30.|Name five cities in 10 seconds.|Do your best evil laugh and then say sorry.|Talk without using the word I for one minute.|Describe your lunch like a fancy chef.|Make a phone ring sound and answer it.|Give me advice like an old grandparent.|Say a sweet line with a yawn.|Rap about my favourite food.|Sing the last song you heard.|Pretend you are a radio host and play our song.|Say three wishes for us.|Tell me a silly fact you know.|Make the sound of three animals.|Describe me in three words and explain each.|Ask me three quick questions.|Say good morning like it is a film scene.|Promise me one small treat.|Tell me your best pick up line.|Spell my name backwards.|Name five colours and link each to me.|Give me a one minute pep talk.|Talk like a tour guide about our memories.|Hum for 20 seconds without laughing.|Say something sweet very fast.|Pretend you won an award and thank me.|Tell me a riddle.|Make up a two line rhyme with my name.|Say what you would pack for our trip.|Sound like a sleepy bear.|Tell me what you will do when we meet.|Sing happy words to any tune.|Say a sweet goodbye as if for one hour only.|Order food from me like I am a waiter.|List three things you want to cook together.|Speak like a teacher giving me marks.|End with the words you like best for me.`.split('|'));

Q.know.push(...`My favourite animal?|Lion|Panda|Horse|Rabbit
My favourite ice cream?|Vanilla|Chocolate|Mango|Strawberry
My favourite number group?|1 to 3|4 to 6|7 to 9|Above 9
I wake up feeling?|Fresh|Sleepy|Hungry|Grumpy
My favourite pizza?|Cheese|Veg loaded|Spicy|I avoid pizza
My study or work style?|Early|Late night|Last minute|Planned
I spend most money on?|Food|Clothes|Phone|Travel
My favourite sport?|Cricket|Football|Badminton|None
My dream vehicle?|Bike|Small car|Big car|No need
My laugh is?|Loud|Soft|Silent|Funny
I get scared of?|Dogs|Lizards|Ghosts|Exams
My favourite room?|Bedroom|Kitchen|Living room|Balcony
I like my tea or coffee?|Strong|Light|Very sweet|I have neither
My texting style?|Long|Short|Emojis|Voice notes
My favourite time of year?|Festivals|Birthday|Holidays|Monsoon
When I am tired I?|Sleep|Scroll|Eat|Complain
My favourite street food?|Chaat|Vada pav|Pani puri|Sandwich
I make decisions?|Fast|Slowly|By asking you|By luck
My secret wish is?|Fame|Money|Peace|Adventure
My favourite jewel or metal?|Gold|Silver|Diamond|None
My favourite view?|Sunset|Sea|Stars|Green hills
I cry at?|Sad films|Fights|Happy moments|Almost never
My favourite bread?|Roti|Paratha|Puri|Toast
My hidden talent?|Singing|Drawing|Cooking|Acting
I want our evenings to be?|Quiet|Fun|Outside|Cosy
My biggest distraction?|Phone|Food|Daydreams|Friends
My favourite way to say love?|Words|Hug|Food|Help
I like gifts that are?|Useful|Sentimental|Fancy|Handmade
My patience is?|High|Medium|Low|Depends
I dream of learning?|Music|Dance|Cooking|A language`.split('\n').map(x => x.split('|')));

Q.wyr.push(...`Have a pillow fight|Have a water fight;Get a poem|Get a song;Camp in a forest|Stay in a palace;Eat breakfast out|Eat dinner out;Visit a lake|Visit a waterfall;Kite flying|Cycling;Have a theme park day|Have a spa day;Watch fireworks|Watch the moon;Build a sand castle|Build a blanket fort;Do a puzzle|Play cards;Try a new dish|Order our usual;Work in the same office|Meet only after work;Get a hand written note|Get a video message;Save money|Spend on a trip;Be a great singer|Be a great dancer;Own a farm|Own a boat;Visit London|Visit Dubai;Have a fireplace|Have a swimming pool;Matching shoes|Matching caps;Click selfies|Paint portraits;Eat mango|Eat strawberries;Have endless holidays|Have a job you love;Talk in the car|Talk on the roof;Get a puppy|Get a kitten;Read one book together|Watch one series together;Go to a fair|Go to a concert;Dress up fancy|Stay in pyjamas;Cook a big feast|Bake one cake;Have a lazy day|Have a busy fun day;Be able to fly|Be able to teleport;Wake to birds|Wake to rain;Visit old forts|Visit new malls;Get a ring|Get a bracelet;Plan my birthday|Let me plan yours;Have one best photo|Have a hundred funny ones;Walk on grass|Walk on sand;Sit on a swing|Lie in a hammock;Drink hot chocolate|Drink cold coffee;Go on a safari|Go on a cruise;Teach me something|Learn from me;Have a tiny kitchen|Have a tiny balcony;Live without films|Live without music;Meet at sunrise|Meet at midnight;Laugh a lot|Cuddle a lot;Know my favourite memory|Know my biggest wish`.split(';').map(x => ['Would you rather...', ...x.split('|')]));

/* batch 3 */
Q.truth.push(...`What is your favourite thing about our calls?|What made you trust me?|What is your best childhood memory?|Which of your habits do you want to change?|What is one thing you find hard to say?|What makes you feel special?|What was your biggest mistake as a child?|What is your favourite sound?|Who taught you the most in life?|What is one thing you collect or want to collect?|What would you do if we had one day left of holiday?|What is your favourite thing to do alone?|What do you think is my best talent?|What makes you feel tired inside?|What is the best surprise you ever got?|What do you want to hear when you wake up?|What is one thing you want us to celebrate?|What is your favourite childhood food?|What is one place you never want to visit again?|What are you most curious about?|What made you smile today?|What is your favourite line from a film?|What is one thing you want me to teach you?|When do you feel most confident?|What is your favourite thing about your home?|What would our team name be?|What is one thing you overthink?|What is the nicest thing a stranger did for you?|What do you want to do before the next year ends?|What is your favourite way to say sorry?|What gift did you keep for a long time?|What is your favourite thing about evenings?|What is one rule you always break?|What do you think we do best as a couple?|What was your most proud school moment?|What would you like me to cook badly for fun?|What is your favourite thing to talk about at night?|What makes you feel free?|What is one thing you miss from the past?|What do you imagine when you think of our future home?|What is your favourite way to spend money on me?|What is a small dream you have not told anyone?|What is one thing that surprised you about me?|What helps you sleep?|What is your favourite word?|What is your best quality as a friend?|What do you want more of in your life?|What is one thing you are happy you did?|What makes you blush?|What would you name our pet?`.split('|'));

Q.dare.push(...`Sing a love song in a robot voice.|Tell me a story using only five word lines.|Say my best quality like a lawyer.|Make the sound of an ambulance softly.|Name five animals that start with B or C.|Say a thank you to your pillow.|Pretend to sell me our own love story.|Talk like a king giving an order.|Hum a wedding tune.|Say three nice things about my eyes.|Act like you lost your voice and found it.|Tell me a joke and laugh at it first.|Describe the sky as if I cannot see it.|Say I miss you in three moods.|Count your blessings aloud for 20 seconds.|Make a drum beat with your mouth.|Give me a silly new title.|Speak very slowly for 30 seconds.|Say the months backwards.|Invent a dish and name it after me.|Read out your last thought like a poem.|Act like a cooking show host.|Say five words that describe my voice.|Pretend we are on a plane and be the pilot.|Sing our names together in a tune.|Tell me your best excuse for being late.|Make the sound of the sea.|Say a sweet line like an old film hero.|Ask me on a picnic in a poem.|Give me three reasons to smile.|Speak like you are very sleepy.|Name six vegetables in ten seconds.|Do a happy cheer for me.|Tell me a fake fact with a serious face voice.|Say what animal I am and why.|Make a one line wish for both of us.|Pretend to interview me about love.|Say a blessing for our future.|Copy a baby laugh.|Tell me your favourite thing about me without saying love.|Sing about what you ate today.|Say a compliment for each letter of hug.|Talk like a magician and make my sadness vanish.|Describe our first meet in ten words.|Call me by three cute names.|Act surprised to hear my voice.|Tell me one thing you will do for me tomorrow.|Give a weather forecast for our next date.|Say something sweet without using the letter E if you can.|Finish with your softest good night.`.split('|'));

Q.know.push(...`My favourite chocolate?|Milk|Dark|White|Any
I like my food?|Very spicy|Medium|Mild|Sweet
My shoe choice?|Sneakers|Sandals|Formal|Slippers
My favourite sky?|Sunrise|Sunset|Cloudy|Starry
My first thought in a free hour?|Sleep|Phone|Food|You
I am better at?|Listening|Talking|Fixing|Planning
My favourite game type?|Board|Mobile|Outdoor|Cards
When I get money I?|Save|Shop|Eat out|Gift
My favourite noodle or rice?|Noodles|Biryani|Pulao|Plain rice
I feel loved by?|A call|A visit|A message|A gift
My favourite fragrance?|Floral|Fruity|Strong|Fresh
I want to grow?|Career|Health|Skills|Family time
My sleeping style?|Early|Late|Short naps|Long sleep
My favourite drink in summer?|Lemon water|Lassi|Cold coffee|Soda
I am scared to?|Speak on stage|Swim|Drive|Be alone
My favourite memory type?|Trips|Talks|Festivals|Surprises
I apologise by?|Words|Food|Gifts|Hugs
My mood today is?|Happy|Tired|Busy|Missing you
My favourite fried snack?|Samosa|Pakora|Fries|Kachori
On holiday I like to?|Explore|Rest|Eat|Shop
My favourite kind of day?|Sunny|Rainy|Cold|Windy
I prefer a home that is?|Neat|Cosy|Big|Colourful
My favourite thing to hold?|Your hand|Phone|Pillow|Cup
I show care by?|Asking|Helping|Reminding|Gifting
My biggest wish this year?|Travel|Job success|Health|More of you
My favourite fun?|Teasing you|Music|Games|Long talks
I feel shy when?|Praised|Watched|Meeting new people|You stare
My favourite cake?|Chocolate|Pineapple|Red velvet|Butterscotch
I would pick to live near?|River|Mountain|Sea|Market
My best time to talk?|Morning|Lunch|Evening|Midnight`.split('\n').map(x => x.split('|')));

Q.wyr.push(...`Get a morning call|Get a night call;Have my cooking|Have my singing;Swim in a pool|Walk on a beach;Live in an old house|Live in a new flat;Meet a film star|Meet a great chef;Be always warm|Be always cool;Have a red rose|Have a white lily;Ride on a bus top|Ride in an open car;Visit a zoo|Visit an aquarium;Share headphones|Share a blanket;Eat with hands|Eat with chopsticks;Learn to paint|Learn to bake;Get a big teddy|Get a small plant;Have a photo wall|Have a memory box;Win a quiz|Win a race;Travel light|Carry everything;Stay one place a month|See ten places in a month;Tell the truth always|Keep sweet surprises;Have a tea date|Have an ice cream date;Watch cartoons|Watch old films;Be a teacher|Be a doctor;Snow holiday|Forest holiday;Send a parcel|Deliver it yourself;Get praised in private|Get praised in front of all;Hold my hand|Rest on my shoulder;Play in mud|Play in snow;Have a rooftop dinner|Have a lakeside lunch;Choose my outfit|Let me choose yours;Never be late|Never be hungry;Read old chats|Make new plans;Hear my laugh|Hear my song;Start a business together|Start a garden together;Sweet breakfast|Spicy breakfast;Candle light|Fairy lights;Get a nickname|Give a nickname;Cool winter morning|Warm summer night;Climb a hill|Row a boat;A surprise party|A quiet dinner;Lose your phone for a day|Lose your sleep for a night;Talk about the past|Talk about the future;Have one best friend|Have many friends;A long hug|A sweet note;Dance in the rain|Sing in the car;Visit me first thing|Stay with me till late;Know what I think|Know what I dream`.split(';').map(x => ['Would you rather...', ...x.split('|')]));

/* batch 4 */
Q.know.push(...`My favourite vegetable?|Potato|Paneer dishes|Okra|None
My bathing time?|Very quick|Normal|Very long|With songs
I charge my phone?|At night|Often|At 1 percent|Always full
My favourite pen colour?|Blue|Black|Red|Pink
My usual answer is?|Okay|Hmm|Yes|We will see
I lose most?|Keys|Charger|Money|Patience
My favourite bag?|Backpack|Handbag|Sling bag|Pockets only
I walk?|Fast|Slow|Looking at phone|While talking
My favourite window seat?|Train|Bus|Plane|Car
My shopping style?|Quick|Very long|Online|Only needed things
My favourite milk drink?|Milkshake|Lassi|Plain milk|Buttermilk
I react to spiders by?|Scream|Run|Stay calm|Call someone
My favourite sweet?|Gulab jamun|Rasgulla|Barfi|Jalebi
My alarm habit?|One alarm|Many alarms|Someone wakes me|No alarm
My favourite corner?|Sofa|Bed|Desk|Balcony
When lost I?|Use a map|Ask people|Guess|Call you
My favourite bird?|Peacock|Parrot|Sparrow|Swan
I eat fast food?|Daily|Weekly|Monthly|Rarely
My hair care?|Very careful|Normal|Lazy|Only for events
My handwriting?|Neat|Okay|Messy|Only I can read
My singing is?|Great|Fine|Bathroom only|Please no
My driving or riding?|Safe|Fast|Learning|I do not
I plan trips?|Months before|Weeks before|Same day|Others plan
My favourite light?|Sunlight|Candle|Fairy lights|Dim lamp
I take photos of?|Food|Sky|Myself|People
My promise style?|Always keep|Try hard|Forget sometimes|Rarely promise
My favourite number of friends?|One|Few|Many|Just you
My reply when busy?|Quick word|Later|Voice note|Nothing
My favourite indoor fun?|Ludo|Carrom|Cards|Video games
I feel calm with?|Music|Rain|Silence|Your voice
My sweet or salty pick?|Sweet|Salty|Both|Depends on mood
My favourite outfit colour?|White|Black|Bright|Pastel
My favourite part of a trip?|Packing|Journey|Sightseeing|Food
I show anger by?|Silence|Loud voice|Short replies|Tears
My favourite comfort food?|Khichdi|Maggi|Rice and dal|Ice cream
I would keep as a memory?|Photo|Ticket|Letter|Gift
My favourite place to eat?|Home|Street stall|Restaurant|Cafe
I laugh most at?|Memes|You|Comedy shows|My own jokes
My favourite day plan?|Lie in|Go out|Visit family|Meet you
I want to be known as?|Kind|Smart|Funny|Strong
My first thing after waking?|Phone|Water|Wash|Sleep again
My last thing before sleep?|Phone|Prayer|Thinking of you|Music
My favourite cold treat?|Kulfi|Ice gola|Cone|Falooda
I get bored in?|Queues|Long talks|Classes or meetings|Travel
My favourite win?|Games|Arguments|Prizes|Your heart
My gift giving style?|Early|Last minute|Handmade|Ask you first
My favourite tree or plant?|Mango tree|Rose plant|Tulsi|Cactus
I like messages that are?|Sweet|Funny|Short|Long
My brave side shows?|At work|For family|For you|In the dark
My favourite festival part?|Food|Clothes|Lights|Family
I feel old when?|I am tired|I see kids|I forget things|Never
My favourite sound?|Rain|Laughter|Birds|Your name for me
My food sharing?|Happily|A little|Only with you|Never
I want for my birthday?|Party|Trip|Gift|Time with you
My favourite way to travel at night?|Sleeper train|Night bus|Car|Flight
My morning drink?|Tea|Coffee|Milk|Water
I fix a bad day by?|Sleeping|Eating|Talking|Walking
My favourite kind of shop?|Clothes|Sweets|Books|Gadgets
My love for surprises?|Giving|Getting|Both|Neither
I will always?|Care|Tease you|Call you|Choose you`.split('\n').map(x => x.split('|')));

Q.truth.push(...`What did you think about today before sleeping?|What is your favourite thing about weekends?|What makes you feel grown up?|What is one thing you are still learning?|What was your first favourite song?|What is one thing you want to own one day?|What do you do when you cannot sleep?|What is your favourite memory with rain?|What makes you feel calm with me?|What is one thing you would change in the world?|What is your favourite smell of food?|What did your family call you as a child?|What is the longest you stayed awake and why?|What is one thing you are glad you said no to?|What do you want to be better at with me?|What is your favourite kind of message from me?|What is one thing you do that nobody notices?|What was your best holiday?|What is your favourite childhood show?|What is one thing you always carry?|What makes you feel lucky?|What is your idea of a good partner day?|What do you want our old age to be like?|What is one fear you have about the future?|What is something you find very funny but others do not?|What is the best thing about being you?|What is your favourite thing about your city?|What is one food you hated but now like?|What do you want me to never forget?|What was the last thing that made you proud?|What is your favourite way to start a day?|What is a small thing that means a lot to you?|What would you do first if you won a big prize?|What do you like about how we fight and make up?|What is one memory you want to make this month?|What is your favourite thing about night time?|What makes you want to hug someone?|What is one thing you want to thank me for?|What do you think I am thinking now?|What is one word for how you feel today?`.split('|'));

Q.dare.push(...`Say a thank you in a sing song way.|Describe your day in five words.|Make a train station announcement about us.|Say something sweet like a poet.|Give me your best movie trailer voice.|Count how many nice things you can say in 15 seconds.|Sing a lullaby for me.|Talk like a very polite robot.|Name four things near you that are soft.|Make up a toast for us.|Say my name like a secret.|Tell me a story about a shy cloud.|Pretend to be a flight attendant.|Whistle or hum a happy tune.|Say three things you will never do again.|Act like you just woke up.|Praise my choice in partners.|Make a sound and let me guess the animal.|Invent a secret code word for us.|Tell me your silliest wish.|Give a speech as the best partner winner.|Say I love you without using those words.|Talk about spoons for 20 seconds with passion.|Make up a song about waiting for my call.|Say a line that would make me smile.|Ask me three either or questions.|Speak like a shopkeeper giving a discount.|Tell me about a perfect dinner.|Say our story in one breath.|Do a fake sneeze in three styles.|Give me a gentle pep talk for tomorrow.|Name six places you want to see.|Say something kind to your own self.|Sound like a very excited child.|Tell me a secret recipe for a happy day.|Describe my smile like a painting.|Act like a detective asking if I missed you.|Say a tiny prayer or wish for me.|Make me laugh in 20 seconds.|End your turn with a sweet promise.`.split('|'));

Q.wyr.push(...`Have a video call|Have a voice call;Win a teddy at a fair|Buy one for me;Sit by the window|Sit beside me;Make tea for me|Have me make it;Old city walk|New mall walk;Get a surprise gift now|Get a big gift later;Know my password|Keep a little mystery;Share a dessert|Share a secret;Be taller|Be faster;Ride a camel|Ride an elephant toy train;Live with many plants|Live with many books;Win at ludo|Let me win;Picnic by a river|Picnic on a hill;Have a long chat|Have a long silence together;Go back to school|Jump to retirement;Hear good news early|Get it as a surprise;Eat hot samosas|Eat cold kulfi;Own a swing|Own a hammock;Make a scrapbook|Make a video;Walk hand in hand|Sit head on shoulder;Visit a snow town|Visit a beach shack;Get woken gently|Sleep in peace;One week in hills|Three days by sea;Tell a joke|Hear a joke;Cook without a recipe|Follow it step by step;Dress for me|Let me dress up for you;Late night drive|Early morning ride;Watch a match|Watch a drama;Play truth|Play dare;Have a lucky day|Have a lazy day;Get a letter every month|Get a text every hour;Plant a mango tree|Plant a rose bush;Visit a fort|Visit a garden;Celebrate small days|Celebrate big days only;Be first to call|Be first to be called;Share a bicycle|Share an umbrella;Keep this code a secret|Make a new one every time`.split(';').map(x => ['Would you rather...', ...x.split('|')]));

/* batch 5 */
Q.truth.push(...`What is your favourite thing to do on a holiday morning?|What is one thing you want to hear more often?|What was your favourite subject in school?|What did you hate most as a child?|What is one thing you do to impress me?|What is the best thing you ate this month?|What makes you feel peaceful at home?|What is your favourite way to spend a cold day?|What is one mistake that made you wiser?|What do you want to know about my childhood?|What was your first phone like?|What is your favourite thing about your family?|What would you do if you could not use your phone for a week?|What is one thing you are very picky about?|What is your favourite small shop or stall?|What makes you feel brave?|What is one question you have been scared to ask?|What did you like about today?|What is your favourite kind of weather for a date?|What would you want in our first home?|What is one thing you find romantic?|What is one thing you find not romantic at all?|What is your favourite memory of a festival?|What is one thing you want to improve this month?|What was the best news you ever got?|What is one thing you keep putting off?|What do you like about the way I talk?|What is your favourite thing about your work or study?|What is one thing that stresses you lately?|How can I support you this week?|What is your favourite childhood hiding place?|What is one thing you want to see with your own eyes?|What is your favourite thing to do with your hands?|What song would you play at our party?|What is one thing you learned this year?|What makes you feel missed?|What is your favourite way to be woken?|What is one thing you would never trade?|What do you want our evenings to look like?|What is your favourite joke?|What is one time you felt really lucky to have me?|What is one thing you want me to stop worrying about?|What is your favourite thing about being together?|What did you want as a gift when you were small?|What is one thing you are shy to ask for?|What is your dream weekend?|What is one thing you admire in me?|What would you write on our photo?|What makes you feel at peace with me?|What is one hope you have for tomorrow?`.split('|'));

Q.dare.push(...`Sing a song about tea or coffee.|Make a sound like a ringing bell.|Say a sweet thing in a deep voice.|Say a sweet thing in a high voice.|Tell me about our future in the style of news.|Name five things that are red.|Pretend you are calling me for the first time.|Give a speech on why I am lucky.|Give a speech on why you are lucky.|Act like a proud parent praising me.|Make up a short story with a happy end.|Say the days of the week in a song.|Talk like you are underwater.|Say five nice words starting with S.|Do a drum roll and announce my name.|Tell me what you see if you close your eyes.|Describe a hug using only sounds and words.|Act like a waiter at our candle dinner.|Teach me something in 30 seconds.|Say a line you want written on a cup.|Sing a happy song in a serious voice.|Say something sweet as if reading a letter.|Name four films and link one to us.|Make an owl sound and then say good night.|Tell me your plan to make me smile tomorrow.|Pretend you are a clock and tell the time sweetly.|Talk about my voice for 20 seconds.|Give me a sweet title like a queen or king.|Tell me about your favourite meal very slowly.|Say a wish while counting to five.|Make a happy sound and explain why.|Ask me for a date in the most polite way.|Pretend you are selling me an umbrella.|Say three things you will bring on our picnic.|Recite our story like a bedtime tale.|Tell me a joke about yourself.|Say thank you five different ways.|Hum our favourite tune.|Make a promise in a funny voice.|Say my name and then one reason you like it.|Describe our perfect rainy day.|Act like you cannot stop smiling.|Give me a countdown to a virtual hug.|Say a sweet thing that starts with Today.|Tell me the first thing you will say when we meet.|Sing a line with my name in it.|Talk like a sports coach cheering me.|Name five things that make you happy.|Say a kind wish for my family.|Close the turn with three flying kisses.`.split('|'));

Q.know.push(...`My favourite metal of gift box?|Gold wrap|Red wrap|Plain paper|No wrap
My work snack?|Biscuits|Fruit|Chips|Nothing
I keep my room?|Very neat|Okay|Messy|Depends
My favourite thing on toast?|Butter|Jam|Cheese|Nothing
My umbrella habit?|Always carry|Forget it|Share one|Love getting wet
My favourite old game?|Hide and seek|Marbles|Kho kho|Video games
I choose clothes?|Night before|In a rush|Ask someone|Same favourites
My dream pet name?|Sweet|Funny|Royal|Simple
My favourite soup?|Tomato|Sweet corn|Hot and sour|No soup
I sleep with?|Light on|Light off|Music|Phone
My favourite juice?|Orange|Sugarcane|Mango|Watermelon
My reaction to a gift?|Big smile|Shy|Tears|Act calm
I remember best?|Faces|Names|Dates|Words
My favourite place for a photo?|Beach|Hills|Home|Old fort
I feel hungry most?|Morning|Noon|Evening|Midnight
My favourite dinner side?|Pickle|Papad|Salad|Curd
My travel problem?|Motion sickness|Overpacking|Sleeping|No problem
My favourite story type?|Love|Mystery|Funny|Real life
I talk most about?|Food|Work|Family|Us
My favourite pillow count?|One|Two|Three|None
My reaction to thunder?|Enjoy it|Get scared|Sleep|Take a video
My favourite ride at a fair?|Giant wheel|Swing boat|Merry go round|None
I want to hear first?|Good news|Bad news|A joke|Your voice
My favourite sandwich?|Veg|Cheese grill|Chocolate|Bombay style
My idea of exercise?|Walk|Gym|Yoga|Later
I feel jealous?|Never|A little|Often|I hide it
My favourite school thing?|Lunch break|Sports|Friends|Holidays
My type of film seat?|Back row|Middle|Front|My own bed
I would rather learn?|Swimming|Driving|Cooking|Guitar
My favourite thing in a garden?|Flowers|Swing|Grass|Butterflies
My way to wait?|Calmly|Check time|Call again|Get grumpy
My favourite gift for you?|Letter|Watch|Dress|Time
I keep old things?|All of them|Special ones|Very few|None
My favourite hour?|6 am|12 noon|6 pm|12 midnight
I want our trip to be?|Cheap and fun|Comfortable|Luxury|Adventurous
My happy food at night?|Ice cream|Noodles|Milk|Chocolate
My stress sign?|Quiet|Headache|Eating more|Short temper
My favourite kind of rain?|Drizzle|Heavy|With thunder|No rain
My favourite thing you do?|Call me|Tease me|Care for me|Listen to me
My first choice for Sunday lunch?|Home food|Order in|Eat out|Skip it
I am best at keeping?|Secrets|Time|Promises|Snacks
My favourite blanket weather?|Winter|Rain|Fan or AC|Never
My way to cheer you?|Jokes|Food|Hugs|Talk
I dream mostly about?|Future|Past|Strange things|I forget
My favourite word to you?|Love|Okay|Silly|Your nickname`.split('\n').map(x => x.split('|')));

Q.wyr.push(...`Have a sunrise walk|Have a sunset walk;Drink from one glass|Eat from one plate;Get a surprise call|Get a surprise photo;Watch me cook|Cook for me;Be a bird for a day|Be a fish for a day;Visit space|Visit the deep sea;Have a treehouse|Have a houseboat;Choose our song|Let me choose it;Win the argument|End it quickly;Ride a toy train|Ride a giant wheel;Wear white together|Wear black together;Get mehndi design|Get a painted card;Listen to a story|Tell a story;Do the dishes together|Do the laundry together;Get one rose daily|Get a bouquet yearly;Eat lunch together|Eat dinner together;See your baby photos|See your school photos;Have a secret language|Have a secret sign;A movie marathon|A game marathon;Travel north|Travel south;Holiday with family|Holiday just us;Know every thought|Know every feeling;Stay young|Stay wise;Have no alarm|Have no traffic;A walk after dinner|Dessert after dinner;Be the one who plans|Be the one who follows;Get breakfast made|Get your feet pressed;A forest cabin|A sea view room;Surprise gift box|Choose your own gift;Sing together badly|Dance together badly;Visit a sweet shop|Visit a flower shop;Talk until sunrise|Sleep on call;Save every chat|Save every photo;First meeting again|First call again;Live one day as me|Have me live as you;A grand party for us|A silent evening for us;Always know what to say|Always know when to listen;Share a scooter ride|Share a long walk;Eat pani puri contest|Ice cream contest;Have your name on my cup|My name on yours;Plan our old age|Enjoy only today;Build a small house|Decorate a rented one;Watch the rain|Play in the rain`.split(';').map(x => ['Would you rather...', ...x.split('|')]));

/* batch 6 */
Q.truth.push(...`What is your favourite thing to do after dinner?|What makes you feel cared for when you are sick?|What was your favourite toy?|What is one thing you are very bad at?|What do you like about quiet time?|What is your favourite shared joke with me?|What is one thing you want to give me one day?|What did you think about love as a child?|What is your favourite kind of surprise?|What is one thing you do when you are nervous?|What part of your day do you wish I could see?|What is one thing you want to forgive yourself for?|What makes you feel most like yourself?|What is your favourite thing about rain?|What would you like to do on our next anniversary?|What is one new food you want to try?|What is your favourite memory with your friends?|What is one thing you want your family to know about me?|What do you find hardest about distance?|What do you find sweet about waiting?|What is one thing you want to do slowly and enjoy?|What was the last dream you remember?|What is your favourite way to say good night?|What would you keep in a memory box?|What is one thing that always makes you hungry?|What is your favourite thing about festivals?|What is one thing you want us to do every year?|What makes you lose track of time?|What is one thing you wish you said earlier?|What is your favourite thing about your childhood home?|What do you think makes us strong?|What is one thing you want to be more patient about?|What is your favourite memory of laughing?|What is the first thing you notice in a person?|What is one thing you are excited about?|What would you like me to ask you tomorrow?|What small habit of yours should I know?|What is your favourite kind of walk?|What is one thing you want to try cooking?|What makes you feel welcome?|What is one thing you do differently because of me?|What is your favourite part of getting ready?|What is one thing you would love to hear from your family?|What do you hope I remember about today?|What is your favourite quiet place?|What is one thing you want to protect in us?|What would you call this chapter of your life?|What is one thing you are still hoping for?|What do you like most about how we started?|What is one thing you want to say to me right now?`.split('|'));

Q.dare.push(...`Sing good night in your own tune.|Say a sweet thing like a shy child.|Make a doorbell sound and greet me.|Name five sweet dishes quickly.|Pretend you are reading our wedding news.|Tell me a story about two birds.|Say what you like about today in a rhyme.|Speak like a village elder giving a blessing.|Make the sound of wind.|Act like you are very cold.|Act like you are very hungry and ask nicely.|Say five things in our future home.|Give me a royal welcome.|Sing the word love in five styles.|Say a sweet line while smiling widely.|Tell me how to make your favourite tea.|Describe a sunset for me.|Pretend you are a coach for our couple team.|Say our names like a film title.|Make up a tag line for your own self.|Tell me three things you will thank me for.|Talk like an auction seller selling a hug.|Say a kind thing about my family.|Do a gentle happy dance and describe it.|Say the sweetest thing in three words.|Tell me a joke about food.|Pretend our call is a radio show with a caller.|Whistle, hum or clap a greeting.|Say what you would draw for me.|Draw my name in the air and tell me.|Say a wish for our next year.|Give me a five second silent smile, then speak.|Read the date like a poem.|Say sorry to a chair with full feeling.|Make a sound of a happy puppy.|Tell me one reason to sleep well tonight.|Say what colour our love is today.|Name four places for a first trip.|Ask me how my day was like a caring doctor.|Tell me the last nice thing you saw.|Say a sweet line in your mother tongue.|Make up a holiday named after us.|Say three rules for our happy home.|Give me a cheer for being me.|Tell me what you will send me next.|Say your best line as slowly as you can.|Describe my laugh.|Sing one line of thank you.|Say what you like to do with me on Sunday.|End with the words: always yours, and my name.`.split('|'));

Q.know.push(...`My favourite paratha?|Aloo|Paneer|Plain|Gobi
My way of reading?|Books|Phone|Only captions|I avoid it
My favourite topping?|Cheese|Sauce|Sprinkles|Nuts
I feel most lazy?|Morning|After lunch|Evening|All day
My favourite type of photo?|Selfie|Candid|Posed|No photos
I get excited by?|Trips|Food|Gifts|Your call
My favourite card colour?|Red|Black|Gold|Blue
My dream weekend?|Trip|Home|Friends|Just us
My favourite cold weather thing?|Blanket|Hot tea|Sweater|Bonfire
I respond to praise by?|Smiling|Denying|Praising back|Going quiet
My favourite pickle?|Mango|Lemon|Chilli|None
I spend evenings?|Walking|Scrolling|Working|Talking
My kind of humour?|Silly|Smart|Teasing|Dry
My favourite thing in the sky?|Moon|Stars|Clouds|Rainbow
I hate most?|Waiting|Noise|Lies|Waking early
My favourite gift wrap surprise?|Big box|Small box|Envelope|No wrap
I am most proud of?|Family|Work|My heart|My looks
My favourite breakfast?|Poha|Idli or dosa|Paratha|Thepla
My ideal call length?|10 minutes|30 minutes|1 hour|All night
I want to hear daily?|Good morning|I miss you|I love you|Good night
My favourite fair food?|Cotton candy|Popcorn|Corn|Chaat
My decision on what to eat?|I decide|You decide|We toss|Takes an hour
My favourite home smell?|Food|Incense|Flowers|Fresh wash
I am more of a?|Planner|Dreamer|Doer|Thinker
My first choice to relax?|Bath|Nap|Music|Call
My favourite sweet drink?|Badam milk|Rose milk|Shake|Sharbat
I feel awkward when?|Silent|Complimented|Photographed|Asked to sing
My favourite direction of travel?|Mountains|Sea|Desert|Forest
My wish for our home?|Big kitchen|Big balcony|Big bed|Garden
My way of saying goodbye?|Quick|Very slow|Again and again|I do not like it
My favourite fun night?|Stories|Games|Film|Stargazing
I value most?|Trust|Time|Respect|Care
My favourite hill thing?|View|Weather|Food|Walks
I would choose to be?|Early bird|Night owl|Both|Neither
My favourite thing to receive?|Voice note|Photo|Long text|Call
I calm down by?|Silence|Water|Talking|Sleeping
My strongest sense?|Smell|Taste|Hearing|Sight
My favourite lunch?|Gujarati thali|Punjabi food|South Indian|Chinese
I keep promises for?|Everyone|Close people|You first|Depends
My favourite nut?|Cashew|Almond|Peanut|Pistachio
My biggest comfort?|Family|You|Food|Sleep
I like attention?|All the time|Sometimes|Rarely|Only from you
My favourite time to travel?|Winter|Summer|Monsoon|Anytime
I would gift myself?|Clothes|Gadget|Trip|Rest
My way of showing joy?|Jumping|Smiling|Talking fast|Eating sweets
My favourite word for food?|Yum|Tasty|Nice|More
I notice first?|Eyes|Smile|Voice|Manners
My favourite sweet memory?|First talk|First meet|First gift|Every day
My dream evening?|Terrace|Beach|Cafe|Sofa
My usual mood with you?|Playful|Calm|Shy|Talkative
My favourite festival?|Diwali|Holi|Navratri|Other
My secret snack time?|Late night|Afternoon|While working|No secret
I am happiest?|With family|With you|Alone|With friends
My favourite kind of surprise date?|Food|Travel|Movie|Gift
I want us to grow?|Closer|Wiser|Richer|Happier
My top wish today?|Rest|A hug|Good food|Your time
My favourite season for love?|Winter|Rain|Spring|All
My way to end a fight?|Sorry|Joke|Food|Sleep on it
My favourite line to hear?|I am here|I am proud|I miss you|Come soon
I choose love over?|Sleep|Food|Phone|Everything
My favourite thing about us?|Talks|Laughs|Care|Trust
My next dream?|Home|Trip|Career|Wedding
I like to be called?|My name|Nickname|Sweet name|Any
My favourite goodbye gift?|Hug|Smile|Promise|Snack
After a long day I need?|You|Food|Sleep|Quiet`.split('\n').map(x => x.split('|')));