import { buildCards, n, q, t } from './builders';

export const BN_ENGLISH_CARDS = buildCards('english', 801, [
  n(
    'Subject-Verb Agreement',
    'Singular ও Plural Verb-এর মৌলিক নিয়ম',
    'ইংরেজি ব্যাকরণের সবচেয়ে বেশি নম্বর তোলা অংশ হলো Subject-Verb Agreement। "Neither...nor" বা "Either...or" থাকলে Verb সর্বদা কাছের Subject অনুযায়ী বসে।',
    'Each / Every / Everyone / Nobody / Either / Neither → সর্বদা Singular verb (is, has, was)|Either...or / Neither...nor / Not only...but also → কাছের (nearest) Subject অনুযায়ী Verb|Along with / Together with / As well as / Besides → প্রথম Subject অনুযায়ী Verb|উদাহরণ → Neither the teacher nor the students WERE present.|উদাহরণ → The captain, along with his players, IS ready.',
    'সাবধান: "A number of" এর পরে Plural verb বসে (A number of students are), কিন্তু "The number of" এর পরে Singular verb বসে (The number of students is)।'
  ),
  n(
    'Subject-Verb Agreement',
    'Plural দেখতে কিন্তু Singular অর্থ',
    'কিছু বিষয়ের নাম, রোগ ও খেলার নাম দেখতে Plural (শেষে s) মনে হলেও এগুলি সর্বদা Singular verb নেয়।',
    'বিষয় → Mathematics, Physics, Economics, Civics, Linguistics (singular verb)|রোগ → Measles, Mumps, Rickets, Diabetes|খেলা → Billiards, Darts, Gymnastics|অন্যান্য → News, Politics, Ethics, Summons|উদাহরণ → Physics IS my favourite subject. | No news IS good news.',
    'তবে যদি "His mathematics" (= হিসাবনিকাশ করার ক্ষমতা) বোঝায়, তখন Plural verb (are) বসতে পারে।'
  ),
  n(
    'Subject-Verb Agreement',
    'One of the + Plural Noun নিয়ম',
    'পিএসসি ও এসএসসি পরীক্ষায় স্পটিং এরর (Error Spotting)-এর সবচেয়ে প্রিয় নিয়মগুলির একটি।',
    'গঠন → One of the + Plural Noun + Singular Verb|উদাহরণ → One of the BOYS IS missing. (boy বা are হবে না)|Relative Pronoun (who/which/that) থাকলে → Antecedent অনুযায়ী Verb বসে|উদাহরণ → He is one of those men who WORK hard. (men অনুযায়ী work)',
    'যদি "The only one of..." থাকে তবে কিন্তু Singular verb বসবে (She is the only one of the girls who IS selected)।'
  ),
  n(
    'Fixed Preposition',
    'তুলনা ও প্রাধান্যের Fixed Preposition (to)',
    'সাধারণত তুলনায় "than" বসে, কিন্তু লাতিন তুলনামূলক (-ior যুক্ত) বিশেষণগুলির পরে সর্বদা "to" বসে, কখনো "than" বা "more" নয়।',
    'Senior to | Junior to | Superior to | Inferior to | Prior to | Anterior to | Posterior to|Prefer A to B (বরং পছন্দ করা)|উদাহরণ → He is senior TO me. (senior than নয়)|উদাহরণ → I prefer tea TO coffee.',
    'তবে দুটি Infinitive-এর তুলনা হলে "rather than" বসে (I prefer to walk rather than run)।'
  ),
  n(
    'Fixed Preposition',
    'অপরাধ, মৃত্যু ও ভয়ের Preposition',
    'মৃত্যু, অভিযোগ, দক্ষতা এবং ভয়ের ক্ষেত্রে কোন Preposition বসে—WBP, KP ও Clerkship পরীক্ষায় সরাসরি শূন্যস্থানে আসে।',
    'Die OF → রোগ, ক্ষুধা বা তৃষ্ণায় (died of cancer/cholera)|Die FROM → অতিরিক্ত কাজ, আঘাত বা বিষক্রিয়ায় (died from overwork/wound)|Die FOR → দেশের বা মহৎ আদর্শের জন্য (died for the country)|Die IN → যুদ্ধ বা দুর্ঘটনায় (died in an accident)|Accused OF / Guilty OF → অভিযুক্ত বা দোষী|Afraid OF / Fond OF / Proud OF → ভীত, অনুরাগী, গর্বিত|Good AT / Bad AT → দক্ষ বা কাঁচা',
    'মনে রাখুন: "Congratulate ON", "Depend ON", "Insist ON" এবং "Abstain FROM" (বিরত থাকা)।'
  ),
  n(
    'Fixed Preposition',
    'যেসব Verb-এর পরে কোনো Preposition বসে না',
    'Active Voice-এ কিছু Transitive Verb-এর পরে বাংলা অর্থের প্রভাবে আমরা ভুল করে Preposition বসিয়ে দিই।',
    'Discuss (about নয়) | Describe (about নয়) | Emphasize (on নয়)|Comprise (of নয়) | Resemble (to/with নয়) | Enter (into নয় — ঘরে ঢোকার অর্থে)|Order (for নয়) | Attack (on নয়) | Marry (with নয় — Active voice-এ)|Reach (at নয়) | Await (for নয় = wait for)|উদাহরণ → We discussed the matter. (discussed about নয়)',
    'ব্যতিক্রম: "Enter into" কেবল চুক্তি, আলোচনা বা ব্যবসায় যুক্ত হওয়ার ক্ষেত্রে ব্যবহৃত হয়।'
  ),
  n(
    'Fixed Preposition',
    'At, On, In (সময় ও স্থানের ব্যবহার)',
    'সময়ের ও স্থানের ক্ষেত্রে সবচেয়ে কমন ভুল দূর করতে এই তিনটির স্তরবিন্যাস মনে রাখুন।',
    'AT → নির্দিষ্ট সময় (at 5 pm, at noon, at night), ছোট স্থান/ঠিকানা|ON → বার ও তারিখ (on Monday, on 15th August), উপরিভাগ (on the table)|IN → মাস, বছর, ঋতু (in May, in 2025, in winter), বড় শহর/দেশ|BETWEEN → দুইজনের মধ্যে | AMONG → দুইয়ের বেশির মধ্যে|BESIDE → পাশে | BESIDES → তাছাড়াও / অতিরিক্ত|SINCE → নির্দিষ্ট শুরুর সময় (since 2020) | FOR → সময়ের দৈর্ঘ্য (for 5 years)',
    'আগামীর সময়ের আগে "Next / Last / This / Every" থাকলে কোনো Preposition বসে না (go there next Monday)।'
  ),
  n(
    'Fixed Preposition',
    'গুরুত্বপূর্ণ Preposition জোড়া (Exam Hits)',
    'এসএসসি ও পিএসসি বিগত বছরের প্রশ্নে বারবার আসা ১৫টি Fixed Preposition এক কার্ডে।',
    'Abide BY (নিয়ম মানা) | Accordance WITH (অনুসারে) | Adhere TO (লেগে থাকা)|Beware OF (সাবধান হওয়া) | Blind TO (দোষ না দেখা) | Blind IN (চোখে অন্ধ)|Comply WITH (সম্মত হওয়া) | Cope WITH (মানিয়ে নেওয়া — cope up with নয়)|Deprived OF (বঞ্চিত) | Different FROM (ভিন্ন)|Eager FOR (আগ্রহী) | Eligible FOR (যোগ্য) | Endowed WITH (গুণসম্পন্ন)|Familiar WITH (বস্তু) / Familiar TO (ব্যক্তি) | Grateful TO (ব্যক্তি) / FOR (কাজ)',
    '"Cope up with" একটি খুব সাধারণ ভুল ইংরেজি; সঠিক রূপ সর্বদা "cope with"। '
  ),
  n(
    'Conditional Sentences',
    'চার ধরনের Conditional (If) বাক্য',
    'If-যুক্ত বাক্যের দুটি অংশের Tense-এর সঠিক মেলবন্ধন পরীক্ষায় প্রায় প্রতিবার আসে।',
    'Zero (চিরন্তন সত্য) → If + Present Simple, Present Simple|First (সম্ভাব্য ভবিষ্যৎ) → If + Present Simple, will + V1|Second (কাল্পনিক বর্তমান) → If + Past Simple (were), would + V1|Third (অতীত আফসোস/অসম্ভব) → If + had + V3, would have + V3|উদাহরণ → If I WERE a bird, I would fly.|উদাহরণ → Had he worked hard, he would have passed.',
    'সাবধান: If-clause-এ কখনো "will" বা "would have" বসবে না! (If he will come নয় → If he comes)।'
  ),
  n(
    'Tense Traps',
    'It is high time ও Hardly/Scarcely নিয়ম',
    'দুটি বিশেষ বাক্যগঠন যা প্রায় প্রতিটি প্রতিযোগিতামূলক পরীক্ষায় Error Spotting হিসেবে আসে।',
    'It is time / It is high time + Subject + Past Simple (V2)|উদাহরণ → It is high time we LEFT the place. (leave নয়)|Past Perfect জোড়া → আগে ঘটা কাজ (had + V3), পরে ঘটা কাজ (V2)|উদাহরণ → The train had left before we reached the station.|Since (যখন থেকে) → Present Perfect + since + Past Simple|উদাহরণ → Ten years have passed since I MET him.',
    'যদি "It is time" এর পরে Subject না থেকে "to" থাকে, তবে V1 বসবে (It is time to leave)।'
  ),
  n(
    'Tense Traps',
    'Present Continuous-এ অপ্রচলিত Stative Verb',
    'অনুভূতি, অধিকার বা চিন্তামূলক কিছু Verb সাধারণত Continuous (-ing) রূপে ব্যবহৃত হয় না।',
    'Know, Understand, Believe, Hate, Love, Like, Own, Belong, Seem, Appear, Contain, Possess, Smell, Taste|ভুল → I am knowing him. | সঠিক → I know him.|ভুল → This bag is belonging to me. | সঠিক → This bag belongs to me.|ভুল → I am having a car. | সঠিক → I have a car.',
    'তবে "have" যখন খাওয়া/উপভোগ করা অর্থে ব্যবহৃত হয়, তখন "I am having lunch" সম্পূর্ণ সঠিক।'
  ),
  n(
    'Inversion Rules',
    'Negative Adverb দিয়ে বাক্য শুরু হলে Inversion',
    'যখন বাক্য কোনো নেতিবাচক ক্রিয়াবিশেষণ দিয়ে শুরু হয়, তখন Auxiliary Verb Subject-এর আগে বসে।',
    'Hardly / Scarcely ... WHEN | No sooner ... THAN|গঠন → No sooner + had/did + Subject + V3/V1 ... than...|উদাহরণ → No sooner DID he see the police THAN he ran away.|উদাহরণ → Hardly HAD I reached home WHEN it began to rain.|অন্যান্য → Never, Seldom, Rarely, Not only, Under no circumstances দিয়ে বাক্য শুরু হলেও Inversion হয়',
    'সবচেয়ে কমন ফাঁদ: "No sooner"-এর পরে "when" নয় "than" (T-H-A-N) বসে এবং "Hardly/Scarcely"-এর পরে "when" বসে।'
  ),
  n(
    'Articles (A, An, The)',
    'A ও An ব্যবহারের ধ্বনি-ভিত্তিক নিয়ম',
    'A বা An কখনোই বানান (a, e, i, o, u) দেখে বসে না; সর্বদা প্রথম উচ্চারিত ধ্বনি (Vowel sound / Consonant sound) দেখে বসে।',
    'AN বসে (স্বরধ্বনি) → an hour, an honest man, an heir, an MP, an MLA, an FIR, an X-ray, an LLB|A বসে (ব্যঞ্জনধ্বনি) → a university, a European, a union, a unique idea, a one-rupee note, a useful book|উদাহরণ → He is AN honest officer and AN MLA.',
    'সংক্ষিপ্ত রূপ (Acronym) উচ্চারণ করে দেখুন: "M" = এম্ (স্বরধ্বনি → an MP); "B" = বি (ব্যঞ্জন → a BDO)।'
  ),
  n(
    'Articles (A, An, The)',
    'The-এর অপরিহার্য ব্যবহার ও বাদ দেওয়া',
    'নদী, পর্বতশ্রেণি, বাদ্যযন্ত্র ও তুলনামূলক বিশেষণের আগে The বসে, কিন্তু ভাষা, রোগ ও খেলার আগে সাধারণত বসে না।',
    'THE বসে → নদী (the Ganga), মহাসাগর, পর্বতশ্রেণি (the Himalayas — একক শৃঙ্গ Mount Everest-এর আগে নয়), সংবাদপত্র, ধর্মগ্রন্থ, বাদ্যযন্ত্র (play the guitar), দেশের নামের সাথে Republic/Kingdom/States (the USA, the UK)|THE বসে না → ভাষা (Bengali, English), খেলা (cricket), খাবার (lunch), রোগ (fever — ব্যতিক্রম the measles/the flu), সাধারণ পদার্থ|বিশেষ ব্যবহার → দুইয়ের মধ্যে তুলনা: "The higher you go, the cooler you feel."',
    'ব্যক্তি বিশেষের তুলনা হলে নামের আগে "the" বসে (Kalidas is the Shakespeare of India)।'
  ),
  n(
    'Noun Rules',
    'সর্বদা Uncountable ও সর্বদা Plural Noun',
    'কিছু Noun কখনোই Plural (শেষে s/es) হয় না এবং তাদের আগে সরাসরি a/an বসে না।',
    'সর্বদা Uncountable (Singular verb) → Furniture, Information, Advice, Luggage, Baggage, Scenery, Poetry, Machinery, Jewellery, Equipment, Bread, Hair|সঠিক রূপ → A piece of advice / Two items of furniture|সর্বদা Plural (Plural verb) → Scissors, Trousers, Spectacles, Police, Cattle, People, Gentry, Peasantry, Poultry, Binoculars|উদাহরণ → The scenery of Kashmir IS charming. | The cattle ARE grazing.',
    'কিন্তু "A pair of scissors IS lying on the table" — এখানে Subject হলো "A pair" (Singular)।'
  ),
  n(
    'Noun Rules',
    'গুরুত্বপূর্ণ Collective Noun ও Irregular Plural',
    'পিএসসি ও ডব্লিউবিসিএস প্রিলিতে দলবাচক নাম ও ব্যতিক্রমী বহুবচন সরাসরি জিজ্ঞাসা করা হয়।',
    'Collective Noun → A pride of lions, A pack of wolves/cards, A herd of cattle, A flock of birds/sheep, A swarm of bees, A fleet of ships, A troupe of dancers, A choir of singers, A murder of crows, A parliament of owls|Irregular Plural → Criterion→Criteria, Phenomenon→Phenomena, Datum→Data, Radius→Radii, Syllabus→Syllabi, Crisis→Crises, Analysis→Analyses, Thesis→Analyses/Theses, Ox→Oxen, Mouse→Mice',
    'মনে রাখুন: "News" দেখতে plural হলেও singular, আর "Data" ও "Criteria" মূলত plural রূপ।'
  ),
  n(
    'Pronoun Rules',
    'সঠিক Pronoun ক্রম (231 ও 123) এবং Case',
    'বাক্যে একাধিক ব্যক্তি (1st, 2nd, 3rd person) একসাথে বসলে তাদের ক্রম অর্থ অনুযায়ী পরিবর্তিত হয়।',
    'ভালো বা সাধারণ কাজ (2-3-1) → You, he and I are friends.|দোষ, অপরাধ বা স্বীকারোক্তি (1-2-3) → I, you and he are guilty.|"Let", "Between", ও Preposition-এর পরে সর্বদা Objective Case (me, him, her, us, them) বসে|উদাহরণ → Let you and ME do it. | Between you and ME.|"Who" (Subject) vs "Whom" (Object) → গুনুন: প্রতি Subject-এর জন্য ১টি Verb আছে কি না',
    'অভ্যাস/সতর্কতা: "One" Subject হলে তার Possessive রূপ "his" নয় সর্বদা "one’s" হয় (One should do one’s duty)।'
  ),
  n(
    'Adjective & Adverb',
    'Few/Little, Much/Many ও Elder/Older',
    'পরিমাণ ও সংখ্যাবাচক বিশেষণগুলির সূক্ষ্ম পার্থক্য শূন্যস্থানে অত্যন্ত গুরুত্বপূর্ণ।',
    'FEW (গণনাযোগ্য) → Few = প্রায় নেই (নেতিবাচক) | A few = কিছু আছে | The few = যতটুকু আছে তার সব|LITTLE (অগণনাযোগ্য) → Little = প্রায় নেই | A little = সামান্য আছে | The little = যতটুকু আছে সব|Much (অগণনাযোগ্য) | Many (গণনাযোগ্য)|Elder / Eldest → একই পরিবারের রক্তের সম্পর্কের বড় (Elder brother — এর পরে to বসে, than নয়)|Older / Oldest → বয়স বা পুরনো (ব্যক্তি বা বস্তু উভয়ই, than বসে)|Farther (ভৌগোলিক দূরত্ব) | Further (অতিরিক্ত/আরও)',
    'উদাহরণ: "A little knowledge is a dangerous thing" — এখানে সামান্য জ্ঞান বোঝাতে "a little" বসে।'
  ),
  n(
    'Active & Passive Voice',
    'Voice পরিবর্তনের দ্রুত নিয়মাবলি',
    'Passive Voice-এর মূল ভিত্তি হলো "be + V3"। Tense কখনো বদলায় না, শুধু সাহায্যকারী Verb রূপ নেয়।',
    'Present Simple → is/am/are + V3|Past Simple → was/were + V3|Continuous (is/was + V-ing) → is/was + BEING + V3|Perfect (has/have/had + V3) → has/have/had + BEEN + V3|Modal (can/will/must + V1) → modal + BE + V3|Imperative (আদেশ) → Let + object + be + V3|Who → By whom | Preposition ব্যতিক্রম → Known TO, Surprised AT, Satisfied WITH, Contained IN, Pleased WITH',
    'উদাহরণ: "I know him" → "He is known TO me" (by me নয়)। এটি পরীক্ষার অন্যতম প্রিয় প্রশ্ন!'
  ),
  n(
    'Narration (Direct-Indirect)',
    'Direct থেকে Indirect Speech-এর মূল পরিবর্তন',
    'Reporting verb Past Tense-এ থাকলে ভেতরের Tense এক ধাপ পিছিয়ে যায় (Backshift), তবে চিরন্তন সত্য বদলায় না।',
    'Present Simple → Past Simple | Present Continuous → Past Continuous | Present Perfect → Past Perfect|Past Simple → Past Perfect | Will → Would | Can → Could | May → Might|সময় ও স্থান → Now→Then, Today→That day, Tomorrow→The next day, Yesterday→The previous day, Here→There, Ago→Before, This→That|প্রশ্নবোধক → said to→asked; Yes/No হলে if/whether; WH হলে সেই WH শব্দ; বাক্য Assertive (S+V) হবে|চিরন্তন সত্য/অভ্যাস → Tense বদলায় না (He said that the earth moves round the sun.)',
    'ইনডাইরেক্ট স্পিচে প্রশ্নবোধক বাক্যে কখনোই প্রশ্নচিহ্ন (?) বা সাহায্যকারী Verb আগে বসবে না।'
  ),
  n(
    'Conjunction Pairs',
    'Correlative Conjunction-এর সঠিক জোড়া',
    'ভুল জোড়া বসিয়ে পরীক্ষায় প্রায়শই স্পটিং এরর প্রশ্ন দেওয়া হয়। নিচের জোড়াগুলি অবিকল মনে রাখুন।',
    'Not only ... but also | Either ... or | Neither ... nor|Both ... AND (as well as নয়)|Although / Though ... YET (বা কমা — কিন্তু "but" কখনোই নয়!)|Hardly / Scarcely ... WHEN|No sooner ... THAN|Lest ... SHOULD (Lest-এর পরে "not" বসে না!)|Such ... AS / THAT | Between ... AND | From ... TO|উদাহরণ → Walk carefully lest you SHOULD fall.',
    'সাবধান: "Though he is poor, but he is honest" ভুল! সঠিক: "Though he is poor, he is honest" বা "yet he is honest"। '
  ),
  n(
    'Gerund & Infinitive',
    'V-ing (Gerund) ও To + V1 ব্যবহারের নিয়ম',
    'কিছু বিশেষ Phrase-এর শেষে "to" থাকা সত্ত্বেও তার পরে V1 নয় বরং V-ing (Gerund) বসে।',
    'To-এর পরে V-ing বসে → Look forward to, With a view to, Accustomed to, Used to (be/get used to), Devoted to, Addicted to, Averse to, Object to, Given to|সরাসরি Gerund (V-ing) → Avoid, Enjoy, Mind, Admit, Deny, Finish, Suggest, Keep, Stop|Bare Infinitive (to ছাড়া V1) → Let, Make, Bid, See, Hear, Watch (Active voice), Had better, Would rather|উদাহরণ → I am looking forward to MEETING you.',
    '"Had better" এর পরে কখনো "to" বা Past verb বসে না: You had better GO now (went নয়)।'
  ),
  n(
    'Question Tags',
    'সঠিক Question Tag তৈরির নিয়ম',
    'মূল বাক্য ইতিবাচক হলে Tag নেতিবাচক এবং বাক্য নেতিবাচক হলে Tag ইতিবাচক হয়।',
    'Tense ও Subject-এর Pronoun অপরিবর্তিত থাকে|I am → aren’t I? (ব্যতিক্রম!)|I am not → am I?|Imperative (আদেশ) → will you? / won’t you?|Let’s ... → shall we?|Everyone / Somebody → they (plural tag: Everyone came, didn’t they?)|Seldom / Hardly / Rarely / Never / Few / Little → বাক্যটিকে নেতিবাচক করে, তাই Tag ইতিবাচক হবে!',
    'উদাহরণ: "He seldom visits us, DOES he?" — কারণ "seldom" একটি নেতিবাচক শব্দ।'
  ),
  n(
    'Modifiers & Redundancy',
    'পুনরাবৃত্তি বা Superfluous ভুল (অতি গুরুত্বপূর্ণ)',
    'একই অর্থের দুটি শব্দ পাশাপাশি বসানোকে Redundancy বলে—WBCS ও SSC-তে খুব আসে।',
    'Return back ❌ → Return ✅ | Repeat again ❌ → Repeat ✅|Cousin brother/sister ❌ → Cousin ✅ | Final conclusion ❌ → Conclusion ✅|Revert back ❌ → Revert ✅ | Mutual agreement ❌ → Agreement ✅|Supposing if ❌ → Supposing বা If ✅ | Free gift ❌ → Gift ✅|Passing marks ❌ → Pass marks ✅ | Good name ❌ → Name ✅|During the period of ❌ → During ✅ | Sufficient enough ❌ → Sufficient বা Enough ✅',
    'একইভাবে "Reason is because" ভুল; সঠিক রূপ হলো "The reason is that..."।'
  ),
  n(
    'Confusing Homophones',
    'প্রায় সমোচ্চারিত ও বিভ্রান্তিকর শব্দযুগল',
    'একই রকম শুনতে কিন্তু ভিন্ন অর্থের শব্দগুলি শূন্যস্থানে (Fill in the blanks) বারবার আসে।',
    'Accept (গ্রহণ করা) vs Except (ব্যতীত)|Affect (প্রভাবিত করা, verb) vs Effect (ফলাফল, noun)|Principal (অধ্যক্ষ/প্রধান) vs Principle (নীতি)|Stationary (স্থির) vs Stationery (লেখার সামগ্রী)|Complement (পরিপূরক) vs Compliment (প্রশংসা)|Advise (উপদেশ দেওয়া, verb) vs Advice (উপদেশ, noun)|Ensure (নিশ্চিত করা) vs Insure (বীমা করা) vs Assure (আশ্বস্ত করা)|Eminent (বিখ্যাত) vs Imminent (আসন্ন বিপদ)|Allusion (পরোক্ষ ইঙ্গিত) vs Illusion (ভ্রম/মরীচিকা)',
    'মনে রাখার ট্রিক: StationEry = PEn/PapEr (উভয়ে E আছে); PrinciPAL = আপনার PAL (বন্ধু/অধ্যক্ষ)।'
  ),
  n(
    'Confusing Word Pairs',
    'আরও ১০টি পরীক্ষায় আসা বিভ্রান্তিকর জোড়া',
    'ছোট বানান পার্থক্যে পুরো অর্থ বদলে যায়—এমন শব্দজোড়া দেখে নিন।',
    'Lose (হারানো) vs Loose (ঢিলে)|Desert (মরুভূমি/ত্যাগ করা) vs Dessert (শেষ পাতের মিষ্টি)|Breathe (শ্বাস নেওয়া, verb) vs Breath (শ্বাস, noun)|Site (জায়গা) vs Sight (দৃশ্য) vs Cite (উদ্ধৃতি দেওয়া)|Council (পরিষদ) vs Counsel (পরামর্শ/আইনজীবী)|Elicit (বের করে আনা) vs Illicit (অবৈধ)|Prescribe (নির্দেশ দেওয়া) vs Proscribe (নিষিদ্ধ করা)|Historic (ঐতিহাসিকভাবে গুরুত্বপূর্ণ) vs Historical (ইতিহাস সংক্রান্ত)|Economic (অর্থনীতিবিষয়ক) vs Economical (মিতব্যয়ী)|Continual (বিরতি দিয়ে লাগাতার) vs Continuous (একটানা বিরতিহীন)',
    '"Dessert"-এ দুটি "S" আছে—কারণ সবাই মিষ্টি (Sweet Stuff) একটু বেশি চায়!'
  ),
  n(
    'Idioms & Phrases',
    'রঙ ও প্রাণীভিত্তিক বিখ্যাত Idioms',
    'ইডিয়মস থেকে সরাসরি অর্থ চাওয়া হয়—WBCS, PSC Clerkship, SSC ও WBP-তে ২–৩টি প্রশ্ন নিশ্চিত।',
    'Once in a blue moon → কদাচিৎ (খুব কম)|Blue blood → অভিজাত বংশ|Green horn → অনভিজ্ঞ ব্যক্তি|White elephant → অত্যন্ত ব্যয়বহুল কিন্তু অপ্রয়োজনীয় বস্তু|Black sheep → পরিবারের কলঙ্ক / অসৎ সদস্য|A bolt from the blue → বিনা মেঘে বজ্রপাত (অপ্রত্যাশিত বিপর্যয়)|Cry over spilt milk → যা ঘটে গেছে তা নিয়ে বৃথা অনুতাপ|Let the cat out of the bag → গোপন কথা ফাঁস করে দেওয়া|Crocodile tears → মায়াকান্না / কৃত্রিম শোক|Dark horse → অপ্রত্যাশিত বিজয়ী',
    'কখনই ইডিয়মের আক্ষরিক বাংলা করবেন না; সর্বদা তার রূপক ভাবার্থ খুঁজুন।'
  ),
  n(
    'Idioms & Phrases',
    'সবচেয়ে বেশি আসা ১৫টি পরীক্ষার Idioms',
    'বিগত ১০ বছরের WBCS, SSC CGL/CHSL ও PSC পরীক্ষায় পুনরাবৃত্ত হওয়া জনপ্রিয় বাগধারা।',
    'A red-letter day → স্মরণীয় শুভ দিন|At sixes and sevens → এলোমেলো অবস্থায়|At a stone’s throw → খুব কাছেই|Beat about the bush → আসল কথা এড়িয়ে ঘুরিয়ে বলা|Break the ice → নীরবতা ভেঙে কথা শুরু করা|Burn the midnight oil → রাত জেগে পড়াশোনা/কাজ করা|Call it a day → আজকের মতো কাজ শেষ করা|Feather in one’s cap → নতুন গর্বের অর্জন|Gift of the gab → বাগ্মিতা (সুন্দর কথা বলার ক্ষমতা)|Hit the nail on the head → ঠিক আসল জায়গায় আঘাত করা / সঠিক বলা|In hot water → বিপদে পড়া|Kill two birds with one stone → এক ঢিলে দুই পাখি মারা|Leave no stone unturned → চেষ্টার কোনো ত্রুটি না রাখা|Pros and cons → ভালো ও মন্দ দিক|Spill the beans → গোপন তথ্য বলে ফেলা',
    'একই সাথে অর্থ মনে রাখতে প্রতিটি ইডিয়ম দিয়ে মনে মনে একটি ছোট বাক্য তৈরি করুন।'
  ),
  n(
    'Idioms & Phrases',
    'আরও ১২টি উচ্চ-ফলনশীল Idioms',
    'আরও কিছু গুরুত্বপূর্ণ বাগধারা যা ব্যাংক, রেল ও পুলিশ পরীক্ষায় প্রায়ই আসে।',
    'A piece of cake → অত্যন্ত সহজ কাজ|By leaps and bounds → দ্রুত গতিতে|Cut corners → খরচ বা সময় বাঁচাতে নিম্নমানের কাজ করা|Face the music → কাজের খারাপ পরিণতি ভোগ করা|From pillar to post → এখান থেকে ওখানে দৌড়ানো|Herculean task → অত্যন্ত কঠিন কাজ|In the nick of time → ঠিক শেষ মুহূর্তে|Maiden speech → জীবনের প্রথম ভাষণ|Man of letters → বিদ্বান/সাহিত্যিক ব্যক্তি|Nip in the bud → অঙ্কুরেই বিনষ্ট করা|Read between the lines → অন্তর্নিহিত অর্থ বোঝা|Turn a deaf ear → কানে না তোলা / উপেক্ষা করা',
    'বৈসাদৃশ্যপূর্ণ বাগধারা: "Silver lining" মানে খারাপ পরিস্থিতির মধ্যেও আশার আলো।'
  ),
  n(
    'Phrasal Verbs',
    'Call, Come ও Put দিয়ে Phrasal Verbs',
    'একই ক্রিয়াপদের পরে ভিন্ন Preposition বসলে অর্থ সম্পূর্ণ বদলে যায়—PSC ও WBP-তে প্রতিবার আসে।',
    'Call off → বাতিল করা (The match was called off)|Call on → কারও সাথে দেখা করা | Call at → কোনো স্থানে যাওয়া|Call in → ডেকে আনা (ডাক্তার) | Call up → মনে পড়া / ফোন করা|Come across → হঠাৎ দেখা পাওয়া | Come about → ঘটে যাওয়া|Come off → সফলভাবে সম্পন্ন হওয়া | Come round → সুস্থ হওয়া / রাজি হওয়া|Put off → স্থগিত করা | Put out → নেভানো (আগুন)|Put up with → সহ্য করা | Put down → দমন করা / লিখে রাখা|Put on → পরিধান করা',
    'পরীক্ষায় সবচেয়ে বেশি বিভ্রান্ত করে: "Call off" (বাতিল করা) বনাম "Put off" (স্থগিত করা)।'
  ),
  n(
    'Phrasal Verbs',
    'Break, Give, Look ও Take দিয়ে Phrasal Verbs',
    'গুরুত্বপূর্ণ এই চারটি Verb-এর Phrasal রূপ মনে থাকলে শূন্যস্থান পূরণ সহজ হয়।',
    'Break out → হঠাৎ ছড়িয়ে পড়া (যুদ্ধ/মহামারি) | Break down → বিকল হওয়া / ভেঙে পড়া|Break into → জোর করে ঢোকা (চোর) | Break up → সম্পর্ক শেষ হওয়া|Give up → ত্যাগ করা | Give in → নতি স্বীকার করা | Give away → বিতরণ করা|Look after → দেখাশোনা করা | Look into → তদন্ত করা | Look up to → শ্রদ্ধা করা | Look down upon → ঘৃণা করা|Take after → দেখতে কারও মতো হওয়া | Take off → বিমান ওড়া / খোলা | Take over → দায়িত্ব নেওয়া',
    '"Look forward to"-এর পরে সর্বদা V-ing (Gerund) বসে; "Look into" = তদন্ত করা।'
  ),
  n(
    'Phrasal Verbs',
    'Bring, Turn, Run ও Set দিয়ে Phrasal Verbs',
    'বাকি অতি প্রয়োজনীয় Phrasal Verbs এক নজরে।',
    'Bring up → লালনপালন করা | Bring out → প্রকাশ করা (বই) | Bring about → ঘটানো|Turn down → প্রত্যাখ্যান করা | Turn up → উপস্থিত হওয়া | Turn out → প্রমাণিত হওয়া|Run into → হঠাৎ দেখা/সংঘর্ষ | Run out of → ফুরিয়ে যাওয়া | Run over → গাড়ি চাপা পড়া|Set up → প্রতিষ্ঠা করা | Set off / Set out → যাত্রা শুরু করা | Set in → ঋতু/দুর্যোগ শুরু হওয়া',
    'উদাহরণ: "He turned down my offer" (প্রত্যাখ্যান করল), কিন্তু "She brought up the child" (বড় করল)।'
  ),
  n(
    'One-Word Substitution',
    'শাসনব্যবস্থা ও সমাজ সংক্রান্ত এককথা',
    '-cracy (শাসন) এবং -archy (রাজত্ব) রুট ওয়ার্ড জানলে অনেক One-Word Substitution আপনাআপনি মনে থাকে।',
    'Democracy → জনগণের শাসন | Autocracy → একজনের স্বেচ্ছাচারী শাসন|Aristocracy → অভিজাতদের শাসন | Oligarchy → মুষ্টিমেয় লোকের শাসন|Plutocracy → ধনীদের শাসন | Theocracy → ধর্মগুরুদের শাসন|Bureaucracy → আমলাদের শাসন | Monarchy → রাজা/রানির শাসন|Anarchy → অরাজকতা (সরকারহীন অবস্থা) | Kleptocracy → চোরদের/দুর্নীতিগ্রস্ত শাসন|Gerontocracy → বৃদ্ধদের শাসন | Matriarchy / Patriarchy → মাতৃ/পিতৃতান্ত্রিক শাসন',
    'রুট "demos" = মানুষ, "plutos" = সম্পদ, "theos" = ঈশ্বর, "autos" = নিজ।'
  ),
  n(
    'One-Word Substitution',
    'হত্যা সংক্রান্ত এককথা (-cide)',
    'ইংরেজিতে "-cide" মানে হত্যা করা। প্রতিটি পরীক্ষায় এখান থেকে অন্তত একটি শব্দ আসতে দেখা যায়।',
    'Homicide → মানুষ হত্যা | Suicide → আত্মহত্যা|Patricide → পিতৃহত্যা | Matricide → মাতৃহত্যা|Fratricide → ভ্রাতৃহত্যা | Sororicide → ভগ্নীহত্যা|Uxoricide → স্ত্রী হত্যা | Mariticide → স্বামী হত্যা|Infanticide → শিশুহত্যা | Foeticide → ভ্রূণহত্যা|Regicide → রাজা হত্যা | Genocide → গণহত্যা|Insecticide → কীটনাশক | Pesticide → পেস্টনাশক',
    'রুট মনে রাখুন: Pater (পিতা), Mater (মাতা), Frater (ভাই), Rex (রাজা), Uxor (স্ত্রী)।'
  ),
  n(
    'One-Word Substitution',
    'ভয় সংক্রান্ত এককথা (-phobia)',
    '"-phobia" মানে অযৌক্তিক ভয় এবং "-phile" মানে অনুরাগ বা ভালোবাসা।',
    'Hydrophobia → জলের ভয় (জলাতঙ্ক) | Claustrophobia → বদ্ধ স্থানের ভয়|Agoraphobia → খোলা/জনসমাগম স্থানের ভয় | Acrophobia → উচ্চতার ভয়|Xenophobia → বিদেশিদের ভয় | Nyctophobia → অন্ধকারের ভয়|Aerophobia → ওড়ার ভয় | Bibliophobia → বইয়ের ভয় (Bibliophile = বইপ্রেমী)|Arachnophobia → মাকড়সার ভয় | Cynophobia → কুকুরের ভয়|Gynophobia → নারীদের ভয় | Pyrophobia → আগুনের ভয়',
    'বিপরীত: Philanthropist = মানবপ্রেমী; Misanthropist = মানববিদ্বেষী।'
  ),
  n(
    'One-Word Substitution',
    'অতি গুরুত্বপূর্ণ বিবিধ এককথা (Set ১)',
    'মানুষের স্বভাব, দক্ষতা ও ধর্মবিশ্বাস নিয়ে পরীক্ষায় সবচেয়ে বেশি আসা শব্দাবলি।',
    'Theist → আস্তিক | Atheist → নাস্তিক | Agnostic → অজ্ঞেয়বাদী|Optimist → আশাবাদী | Pessimist → হতাশাবাদী|Introvert → অন্তর্মুখী | Extrovert → বহির্মুখী | Ambivert → উভয়মুখী|Altruist → পরোপকারী | Egoist → স্বার্থপর | Stoic → সুখ-দুঃখে নির্বিকার|Omniscient → সর্বজ্ঞ | Omnipotent → সর্বশক্তিমান | Omnipresent → সর্বব্যাপী|Polyglot → বহুভাষী | Bilingual → দ্বিভাষী | Ambidextrous → দুই হাতেই সমান দক্ষ',
    'মনে রাখুন: "Omni-" মানে সর্ব/সব (all) — Omni + scient (জ্ঞান) = সর্বজ্ঞ।'
  ),
  n(
    'One-Word Substitution',
    'অতি গুরুত্বপূর্ণ বিবিধ এককথা (Set ২)',
    'WBCS ও SSC-তে বহুবার জিজ্ঞাসা করা আরও ১৫টি এককথার প্রকাশ।',
    'Fatalist → ভাগ্যবাদী | Fastidious → খুঁতখুঁতে | Gullible → অতি সরল (সহজে ঠকানো যায়)|Infallible → যে কখনো ভুল করে না | Inevitable → অনিবার্য|Invincible → অজেয় | Illegible → অস্পষ্ট হাতের লেখা (পড়া যায় না)|Illiterate → নিরক্ষর | Incorrigible → যা সংশোধন করা যায় না|Mercenary → ভাড়াটে সৈনিক/অর্থলোভী | Misanthrope → মানববিদ্বেষী | Misogynist → নারীবিদ্বেষী|Veteran → অভিজ্ঞ ব্যক্তি | Novice / Tyro → শিক্ষানবিশ | Contemporary → সমসাময়িক',
    '"Inaudible" = যা শোনা যায় না; "Edible" = খাওয়ার যোগ্য; "Potable" = পান করার যোগ্য।'
  ),
  n(
    'One-Word Substitution',
    'স্থান সংক্রান্ত এককথা',
    'কোনো প্রাণী বা বস্তু কোথায় রাখা হয় তা বোঝাতে ব্যবহৃত বিশেষ ইংরেজি শব্দ।',
    'Apiary → মৌমাছির খামার | Aviary → পাখির খাঁচা/শালা|Aquarium → মাছের পাত্র | Arboretum → বৃক্ষোদ্যান|Archive → ঐতিহাসিক নথিপত্রের স্থান | Arsenal → অস্ত্রাগার|Cemetery / Graveyard → কবরস্থান | Crematorium → শ্মশান|Dormitory → শয়নাগার | Granary → শস্যভান্ডার|Hangar → বিমান রাখার ঘর | Mint → টাঁকশাল (মুদ্রা তৈরির স্থান)|Morgue / Mortuary → মর্গ | Museum → জাদুঘর | Observatory → মানমন্দির',
    'সবচেয়ে বেশি গুলিয়ে যায়: Apiary (মৌমাছি — Bee-তে মনে রাখুন p) vs Aviary (পাখি — Aviation থেকে এভিয়ান)।'
  ),
  n(
    'Synonyms & Antonyms',
    'অতি সাধারণ উচ্চ-মানের Synonyms (সমার্থক)',
    'পরীক্ষার ভোকাবুলারি অংশে বারবার আসা শব্দ ও তাদের প্রধান সমার্থক শব্দ।',
    'Abandon → Forsake, Relinquish (ত্যাগ করা)|Abundant → Plentiful, Copious (প্রচুর)|Adversity → Misfortune, Hardship (দুর্দশা)|Benevolent → Kind, Generous (দয়ালু)|Candid → Frank, Honest (স্পষ্টভাষী)|Diligent → Hardworking, Industrious (পরিশ্রমী)|Ephemeral → Short-lived, Transient (ক্ষণস্থায়ী)|Frugal → Economical, Thrifty (মিতব্যয়ী)|Gregarious → Sociable (মিশুক)|Impeccable → Flawless, Faultless (নিখুঁত)',
    'Ephemeral (ক্ষণস্থায়ী)-এর বিপরীত শব্দ হলো Perennial / Eternal (চিরস্থায়ী)।'
  ),
  n(
    'Synonyms & Antonyms',
    'পরীক্ষার প্রিয় Antonyms (বিপরীত শব্দ)',
    'যেকোনো ইংরেজি পেপারে বিপরীত শব্দে ভালো করতে জোড়া করে মুখস্থ করা সবচেয়ে কার্যকর।',
    'Acquit (মুক্তি দেওয়া) ↔ Convict (দোষী সাব্যস্ত)|Ambiguous (অস্পষ্ট) ↔ Lucid / Clear (স্পষ্ট)|Arrogant (উদ্ধত) ↔ Humble / Modest (বিনয়ী)|Barren (অনুর্বর) ↔ Fertile (উর্বর)|Courage (সাহস) ↔ Cowardice (ভীরুতা)|Extravagant (অপব্যয়ী) ↔ Frugal / Thrifty (মিতব্যয়ী)|Hostile (শত্রুভাবাপন্ন) ↔ Friendly / Amicable (বন্ধুত্বপূর্ণ)|Mandatory (বাধ্যতামূলক) ↔ Optional (ঐচ্ছিক)|Pragmatic (বাস্তববাদী) ↔ Idealistic (আদর্শবাদী)|Zenith (শীর্ষবিন্দু) ↔ Nadir (সর্বনিম্ন বিন্দু)',
    'Zenith (সর্বোচ্চ) ↔ Nadir (সর্বনিম্ন) জুটিটি SSC ও WBCS-এ বহুবার এসেছে।'
  ),
  n(
    'Synonyms & Antonyms',
    'আরও ১০টি গুরুত্বপূর্ণ Exam Vocabulary',
    'কম্প্রিহেনশন ও ক্লোজ টেস্ট বুঝতেও এই শব্দগুলি কাজে আসে।',
    'Ubiquitous → সর্বত্র বিরাজমান | Pragmatic → বাস্তবসম্মত|Lethargic → অলস/নিস্তেজ | Resilient → সহনশীল (আঘাত সামলে ফিরে আসার ক্ষমতা)|Verbose → বাগ্বহুল (প্রয়োজনের চেয়ে বেশি কথা বলা) ↔ Laconic (সংক্ষিপ্ত)|Sycophant → চাটুকার | Magnanimous → উদারমনা|Melancholy → বিষাদময় | Obsolete → সেকেলে/অপ্রচলিত|Voracious → পেটুক / প্রবল আগ্রহী (voracious reader)',
    'Laconic (অল্প কথায় বলা) ও Verbose (অতিরিক্ত কথায় বলা) হলো একে অপরের চমৎকার বিপরীত জোড়া।'
  ),
  n(
    'Spelling Rules',
    'সবচেয়ে বেশি ভুল হওয়া ২৫টি ইংরেজি বানান',
    'একটি অক্ষর এদিক-ওদিক হলেই নম্বর কাটা যায়—এসএসসি ও পিএসসির ফেভারিট বানান তালিকা।',
    'Accommodation (cc, mm) | Committee (mm, tt, ee) | Millennium (ll, nn)|Embarrassment (rr, ss) | Harassment (একটি r, দুটি s) | Occurrence (cc, rr)|Separate (sep-a-rate) | Definite (def-i-nite) | Vacuum (একটি c, দুটি u)|Privilege (no d) | Knowledge | Maintenance (ten নয় tain নয়: main-ten-ance)|LieutEnant (L-i-e-u-t-e-n-a-n-t — "Lie u ten ant")|Bureaucracy | Surveillance | Miscellaneous | Rhythm (একটিও vowel নেই, কেবল y)|Guarantee | Queue | Questionnaire | Independent',
    'বানানের ট্রিক: "I before E, except after C" — যেমন Believe, Achieve, কিন্তু Receive, Deceive, Perceive।'
  ),
  n(
    'Word Roots',
    'গুরুত্বপূর্ণ ল্যাটিন ও গ্রিক রুট ওয়ার্ড',
    'নতুন অজানা ইংরেজি শব্দের অর্থ অনুমান করতে রুট ওয়ার্ড হলো জাদুকরী চাবিকাঠি।',
    'Bene (ভালো) → Benefit, Benevolent, Benefactor|Mal (মন্দ) → Malice, Malfunction, Malnutrition|Chron (সময়) → Chronology, Chronic, Synchronize|Geo (পৃথিবী) → Geography, Geology|Graph (লেখা) → Autograph, Biography, Calligraphy (সুন্দর লেখা)|Loqu / Loc (কথা বলা) → Loquacious (বাচাল), Eloquent, Soliloquy|Mort (মৃত্যু) → Mortal, Immortal, Post-mortem|Omni (সব) → Omniscient, Omnipotent, Omnivore|Poly (অনেক) → Polygon, Polyglot, Polytheism',
    'মনে রাখুন: "Calligraphy" = সুন্দর লেখা, আর "Cacography" = খারাপ/কুৎসিত লেখা!'
  ),
  n(
    'Foreign Phrases',
    'ইংরেজিতে ব্যবহৃত জনপ্রিয় বিদেশি (Latin/French) ফ্রেজ',
    'WBCS প্রিলিমিনারি এবং ব্যাংক/জুডিশিয়াল পরীক্ষায় এখান থেকে সরাসরি প্রশ্ন আসে।',
    'Alma mater → নিজের প্রাক্তন শিক্ষাপ্রতিষ্ঠান|Bona fide → সৎ উদ্দেশ্যে / খাঁটি|De facto → বাস্তবে বা প্রকৃতপক্ষে | De jure → আইনত|En masse → একযোগে / দলবদ্ধভাবে|Ex officio → পদাধিকারবলে (যেমন উপ-রাষ্ট্রপতি রাজ্যসভার সভাপতি)|Faux pas → সামাজিক ভুল বা লজ্জাজনক আচরণ|In toto → সম্পূর্ণরূপে|Modus operandi → কাজ করার বিশেষ পদ্ধতি|Prima facie → প্রথম দর্শনে|Status quo → বর্তমান বা পূর্বের অবস্থা বজায় রাখা|Vice versa → উল্টোভাবেও সত্য',
    '"Magnum opus" মানে কোনো লেখক বা শিল্পীর জীবনের সর্বশ্রেষ্ঠ কীর্তি।'
  ),
  n(
    'Gender & Young Ones',
    'প্রাণী, তাদের বিপরীত লিঙ্গ ও শাবকের নাম',
    'পশ্চিমবঙ্গের ক্লার্কশিপ, WBP এবং TET পরীক্ষায় প্রাণীর ডাক ও বাচ্চার নাম প্রায়ই আসে।',
    'বিপরীত লিঙ্গ → Drake (হাঁস) - Duck | Gander - Goose | Stallion - Mare | Fox - Vixen | Buck - Doe | Rooster - Hen | Boar - Sow | Monk - Nun|শাবক (Young ones) → Cow - Calf | Horse - Foal/Colt | Lion/Tiger - Cub | Sheep - Lamb | Dog - Puppy | Cat - Kitten | Duck - Duckling | Frog - Tadpole | Butterfly - Caterpillar|ডাক (Cries) → Lion - Roar | Horse - Neigh | Elephant - Trumpet | Owl - Hoot | Frog - Croak',
    'মনে রাখুন: ভীরু বা শৃগাল জাতীয় স্ত্রী প্রাণীর নাম Vixen (Fox-Vixen)।'
  ),
  n(
    'Figures of Speech',
    'গুরুত্বপূর্ণ অলঙ্কার (Simile, Metaphor, Personification)',
    'সাহিত্য ও কম্প্রিহেনশন পরীক্ষায় ব্যবহৃত সাধারণ ইংরেজি অলঙ্কারসমূহ।',
    'Simile → "like" বা "as" দিয়ে সরাসরি তুলনা (He fought like a lion.)|Metaphor → সরাসরি অভিন্ন বলা (He is a lion in battle.)|Personification → জড় বস্তুকে মানুষের গুণ দেওয়া (The wind whispered.)|Hyperbole → অতিরঞ্জন (I cried a river of tears.)|Alliteration → একই ব্যঞ্জনধ্বনির পুনরাবৃত্তি (She sells seashells.)|Oxymoron → বিপরীতধর্মী দুটি শব্দ পাশাপাশি (Sweet sorrow, Open secret)|Onomatopoeia → ধ্বনির অনুকরণ (Buzz, Hiss, Bang)',
    'Oxymoron-এ দুটি বিপরীত শব্দ ঠিক পাশাপাশি বসে, যেমন "deafening silence" বা "living dead"।'
  ),
  n(
    'Adjectives (Degrees)',
    'Degree পরিবর্তনের ভুল ও নিয়ম',
    'তুলনামূলক বিশেষণের (Comparative ও Superlative) ক্ষেত্রে সাধারণ দুটি ভুল এড়িয়ে চলুন।',
    'দ্বিগুণ Comparative/Superlative কখনো বসে না → "more better" ❌, "most tallest" ❌|দুইজনের মধ্যে তুলনা হলে সর্বদা Comparative বসে (He is the taller of the two brothers.)|কোনো কিছুর নিজস্ব শ্রেণির সাথে তুলনা করতে "any other" বসান → Gold is more precious than ANY OTHER metal.|ধীরে ধীরে বাড়া/কমা → "He is getting weaker and weaker."|সমানুপাতিক পরিবর্তন → "The sooner, the better."',
    'সঠিক রূপ: Little - Less - Least | Bad - Worse - Worst | Good - Better - Best | Much/Many - More - Most।'
  ),
  n(
    'Cloze Test & Para-Jumble',
    'Cloze Test ও PQRS দ্রুত সমাধানের কৌশল',
    'কম্প্রিহেনশন, ক্লোজ টেস্ট এবং বাক্য সাজানো (Para-Jumble) অংশে সময় ও নির্ভুলতা বাড়ানোর টিপস।',
    'Para-Jumble (PQRS) → প্রথমেই এমন বাক্য খুঁজুন যা একটি নতুন নাম/বিষয় পরিচয় করায় (Noun আগে, Pronoun পরে)|সংযোগকারী শব্দ → However, Therefore, Thus, He/She/They কখনোই প্রথম বাক্য হয় না|Time flow → অতীত থেকে বর্তমান ক্রম মিলিয়ে দেখুন|Cloze Test → শূন্যস্থানের আগে ও পরের Preposition এবং Tone (ইতিবাচক না নেতিবাচক) মিলিয়ে অপশন বাদ দিন',
    'একটি বাক্য পুরোপুরি না পড়ে কেবল শূন্যস্থানের আগের শব্দ দেখে কখনো উত্তর দেবেন না।'
  ),
  q(
    'Subject-Verb Agreement',
    'Neither...nor বাক্যে Verb নির্বাচন',
    'সঠিক Verb বসান: "Neither the manager nor his assistants ___ arrived yet."',
    'has',
    'have',
    'is',
    'was',
    1,
    'Neither...nor থাকলে Verb কাছের Subject ("assistants" — Plural) অনুযায়ী বসে; তাই সঠিক উত্তর "have"।'
  ),
  q(
    'Subject-Verb Agreement',
    'As well as বাক্যের নিয়ম',
    'সঠিক উত্তরটি বেছে নিন: "The teacher, as well as the students, ___ present at the seminar."',
    'were',
    'are',
    'was',
    'have',
    2,
    '"As well as", "along with", "together with" থাকলে Verb প্রথম Subject ("The teacher" — Singular) অনুযায়ী বসে।'
  ),
  q(
    'Fixed Preposition',
    'Superior-এর পরে Preposition',
    'শূন্যস্থান পূরণ করুন: "This cloth is far superior ___ the one you bought yesterday."',
    'than',
    'to',
    'from',
    'over',
    1,
    'Superior, inferior, senior, junior, prefer — এদের পরে সর্বদা "to" বসে, কখনো "than" নয়।'
  ),
  q(
    'Fixed Preposition',
    'রোগে মৃত্যুর Preposition',
    'শূন্যস্থান পূরণ করুন: "He died ___ malaria last week."',
    'from',
    'by',
    'of',
    'with',
    2,
    'কোনো রোগে বা ক্ষুধা-তৃষ্ণায় মৃত্যু হলে "die OF" বসে; অতিরিক্ত কাজ বা আঘাতে মৃত্যু হলে "die FROM"।'
  ),
  q(
    'Fixed Preposition',
    'Cope verb-এর সঠিক প্রয়োগ',
    'নিচের কোন বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?',
    'She cannot cope up with the pressure.',
    'She cannot cope with the pressure.',
    'She cannot cope in the pressure.',
    'She cannot cope over the pressure.',
    1,
    '"Cope up with" একটি সাধারণ ভুল; সঠিক রূপ সর্বদা "cope with" (মানিয়ে নেওয়া)।'
  ),
  q(
    'Conditional Sentence',
    'কাল্পনিক বর্তমান শর্ত',
    'সঠিক রূপটি নির্বাচন করুন: "If I ___ you, I would accept this job offer."',
    'am',
    'was',
    'were',
    'had been',
    2,
    'অবাস্তব বা কাল্পনিক বর্তমান শর্তে (Second Conditional) সব Subject-এর সাথেই "were" বসে।'
  ),
  q(
    'Inversion',
    'No sooner জোড়া নির্বাচন',
    'শূন্যস্থান পূরণ করুন: "No sooner had he entered the room ___ the lights went out."',
    'when',
    'then',
    'than',
    'before',
    2,
    '"No sooner"-এর সঠিক জোড়া সর্বদা "than" (T-H-A-N)। "Hardly/Scarcely"-এর সঙ্গে "when" বসে।'
  ),
  q(
    'Tense Traps',
    'It is high time নিয়ম',
    'সঠিক Verb বসান: "It is high time we ___ preparing seriously for the exam."',
    'start',
    'started',
    'will start',
    'have started',
    1,
    '"It is time / It is high time + Subject" গঠনের পরে সর্বদা Past Simple (V2) বসে।'
  ),
  q(
    'Articles',
    'উচ্চারণভিত্তিক Article ব্যবহার',
    'সঠিক Article জোড়া নির্বাচন করুন: "He is ___ honest man and ___ university professor."',
    'a, an',
    'an, a',
    'an, an',
    'a, a',
    1,
    '"Honest" স্বরধ্বনি (অ-নেস্ট) → an; "University" ব্যঞ্জনধ্বনি (ইউ-নিভার্সিটি) → a।'
  ),
  q(
    'Noun Rules',
    'Uncountable Noun চিহ্নিতকরণ',
    'নিচের কোন বাক্যটি শুদ্ধ?',
    'He gave me many good advices.',
    'He gave me much good advice.',
    'He gave me an advice.',
    'He gave me good advices.',
    1,
    '"Advice" একটি Uncountable Noun; এর বহুবচন "advices" হয় না এবং আগে "an" বসে না।'
  ),
  q(
    'Conjunction',
    'Lest-এর সাথে সঠিক Modal',
    'শূন্যস্থান পূরণ করুন: "Study regularly lest you ___ fail."',
    'will',
    'shall',
    'should',
    'would not',
    2,
    '"Lest" একটি নেতিবাচক সংযোজক, যার পরে সর্বদা "should" বসে এবং কখনো "not" বসে না।'
  ),
  q(
    'Gerund',
    'Look forward to-এর পরে Verb',
    'সঠিক রূপ বসান: "I am looking forward to ___ you soon."',
    'meet',
    'met',
    'meeting',
    'have met',
    2,
    '"Look forward to", "with a view to", "addicted to"-এর পরে সর্বদা Gerund (V-ing) বসে।'
  ),
  q(
    'Question Tag',
    'Seldom-যুক্ত বাক্যের Tag',
    'সঠিক Question Tag নির্বাচন করুন: "Barking dogs seldom bite, ___?"',
    'don’t they',
    'do they',
    'didn’t they',
    'won’t they',
    1,
    '"Seldom" একটি নেতিবাচক শব্দ; তাই এর Question Tag ইতিবাচক ("do they?") হবে।'
  ),
  q(
    'Voice Change',
    'Known verb-এর Passive রূপ',
    'Passive রূপ কী হবে? "Everyone knows him."',
    'He is known by everyone.',
    'He is known to everyone.',
    'He was known by everyone.',
    'He is known with everyone.',
    1,
    '"Know" verb-এর Passive Voice-এ "by"-এর পরিবর্তে সর্বদা "to" বসে।'
  ),
  q(
    'Redundancy',
    'ভুল পুনরাবৃত্তি শনাক্তকরণ',
    'কোন বাক্যটিতে কোনো পুনরাবৃত্তি (Redundancy) ভুল নেই?',
    'Please repeat the sentence again.',
    'He returned back yesterday.',
    'He is my cousin.',
    'What is the final conclusion?',
    2,
    '"Repeat again", "return back", "final conclusion" ও "cousin brother" সবই ভুল পুনরাবৃত্তি।'
  ),
  q(
    'Homophones',
    'Stationery বনাম Stationary',
    'শূন্যস্থান পূরণ করুন: "I went to the shop to buy some notebooks and other ___."',
    'stationary',
    'stationery',
    'stationaries',
    'stationry',
    1,
    'লেখার সামগ্রী বোঝাতে "stationery" (e যুক্ত) এবং স্থির বোঝাতে "stationary" (a যুক্ত) বসে।'
  ),
  q(
    'Idioms',
    'A bolt from the blue অর্থ',
    '"A bolt from the blue" বাগধারাটির সঠিক অর্থ কী?',
    'খুবই সহজ কাজ',
    'সম্পূর্ণ অপ্রত্যাশিত বিপদ',
    'একজন অনভিজ্ঞ মানুষ',
    'স্মরণীয় আনন্দের দিন',
    1,
    '"A bolt from the blue" মানে বিনা মেঘে বজ্রপাত বা হঠাৎ অপ্রত্যাশিত বিপর্যয়।'
  ),
  q(
    'Idioms',
    'Once in a blue moon অর্থ',
    '"Once in a blue moon" কথাটির অর্থ হলো—',
    'প্রতি মাসে একবার',
    'খুবই কদাচিৎ / বিরল ঘটনা',
    'সবসময়',
    'রাতে জেগে থাকা',
    1,
    '"Once in a blue moon" মানে অত্যন্ত বিরলভাবে বা খুব কদাচিৎ ঘটে এমন ঘটনা।'
  ),
  q(
    'Phrasal Verbs',
    'Put off বনাম Put out',
    'শূন্যস্থান পূরণ করুন: "The meeting was ___ due to heavy rain."',
    'put out',
    'put off',
    'put on',
    'put up',
    1,
    '"Put off" মানে স্থগিত রাখা (postpone); "put out" মানে আগুন নেভানো এবং "put on" মানে পোশাক পরা।'
  ),
  q(
    'Phrasal Verbs',
    'Look into শব্দের অর্থ',
    '"The police promised to look into the matter." এখানে "look into" মানে—',
    'উপেক্ষা করা',
    'তদন্ত করা',
    'দেখাশোনা করা',
    'অপেক্ষা করা',
    1,
    '"Look into" = তদন্ত করা (investigate); "look after" = দেখাশোনা করা।'
  ),
  q(
    'One-Word Substitution',
    'একজন যে সব জানে',
    'One who knows everything — এককথায় কী বলে?',
    'Omnipotent',
    'Omniscient',
    'Omnipresent',
    'Optimist',
    1,
    'Omniscient = সর্বজ্ঞ; Omnipotent = সর্বশক্তিমান; Omnipresent = সর্বব্যাপী।'
  ),
  q(
    'One-Word Substitution',
    'মৌমাছি পালনের স্থান',
    'A place where bees are kept — এককথায় কী হবে?',
    'Aviary',
    'Apiary',
    'Aquarium',
    'Arsenal',
    1,
    'Apiary = মৌমাছির খামার; Aviary = পাখি রাখার স্থান।'
  ),
  q(
    'One-Word Substitution',
    'রাজার হত্যা',
    'Killing of a king — এককথায় কী বলে?',
    'Genocide',
    'Patricide',
    'Regicide',
    'Fratricide',
    2,
    'Regicide = রাজা হত্যা; Patricide = পিতৃহত্যা; Fratricide = ভ্রাতৃহত্যা।'
  ),
  q(
    'Synonyms',
    'Benevolent-এর সমার্থক শব্দ',
    '"Benevolent" শব্দটির সবচেয়ে কাছাকাছি অর্থ (Synonym) কোনটি?',
    'Cruel',
    'Generous',
    'Selfish',
    'Angry',
    1,
    'Bene (ভালো) + volent (ইচ্ছা) = পরোপকারী বা দয়ালু (Kind / Generous)।'
  ),
  q(
    'Antonyms',
    'Barren-এর বিপরীত শব্দ',
    '"Barren" (অনুর্বর) শব্দটির সঠিক বিপরীত শব্দ (Antonym) কোনটি?',
    'Arid',
    'Sterile',
    'Fertile',
    'Empty',
    2,
    'Barren = অনুর্বর/বন্ধ্যা; এর বিপরীত শব্দ Fertile (উর্বর)।'
  ),
  q(
    'Antonyms',
    'Zenith-এর বিপরীত শব্দ',
    '"Zenith" (শীর্ষবিন্দু) শব্দটির সঠিক বিপরীত শব্দ কোনটি?',
    'Peak',
    'Summit',
    'Nadir',
    'Apex',
    2,
    'Zenith (সর্বোচ্চ শিখর)-এর বিপরীত শব্দ হলো Nadir (সর্বনিম্ন বিন্দু)।'
  ),
  q(
    'Spelling',
    'সঠিক বানান নির্বাচন (Committee)',
    'নিচের কোন বানানটি সম্পূর্ণ সঠিক?',
    'Comittee',
    'Commitee',
    'Committee',
    'Comitte',
    2,
    'সঠিক বানান: C-o-m-m-i-t-t-e-e (দুটি m, দুটি t, দুটি e)।'
  ),
  q(
    'Spelling',
    'সঠিক বানান নির্বাচন (Accommodation)',
    'নিচের কোন বানানটি সম্পূর্ণ সঠিক?',
    'Acommodation',
    'Accomodation',
    'Accommodation',
    'Acomodation',
    2,
    'সঠিক বানান: A-c-c-o-m-m-o-d-a-t-i-o-n (দুটি c এবং দুটি m)।'
  ),
  q(
    'Foreign Phrases',
    'Bona fide অর্থ',
    '"Bona fide" লাতিন শব্দবন্ধের সঠিক অর্থ কী?',
    'অবৈধ',
    'খাঁটি / সৎ উদ্দেশ্যে',
    'একযোগে',
    'প্রথম দর্শনে',
    1,
    '"Bona fide" মানে আন্তরিক, খাঁটি বা সৎ বিশ্বাসে (in good faith)।'
  ),
  q(
    'Pronoun Rules',
    'Between-এর পরে Pronoun',
    'শূন্যস্থান পূরণ করুন: "Keep this secret strictly between you and ___."',
    'I',
    'me',
    'mine',
    'myself',
    1,
    'Preposition ("between")-এর পরে সর্বদা Objective case বসে — তাই "you and me" সঠিক।'
  ),
  n(
    'Modals & Auxiliaries',
    'Can/Could, May/Might ও Must/Should',
    'Modal verb-এর পরে সর্বদা Verb-এর মূল রূপ (V1 — bare infinitive) বসে, কখনো s/es বা ed যুক্ত হয় না।',
    'Can → ক্ষমতা/অনুমতি | Could → অতীতের ক্ষমতা বা বিনম্র অনুরোধ|May → সম্ভাবনা বা আনুষ্ঠানিক অনুমতি | Might → কম সম্ভাবনা|Must → বাধ্যতামূলক নিয়ম | Should / Ought to → নৈতিক উপদেশ বা কর্তব্য|Need not / Dare not → Modal হিসেবে ব্যবহার হলে শেষে s বা পরে to বসে না|উদাহরণ → She CAN swim. (cans বা to swim নয়)',
    'বিনম্র অনুরোধ করতে "Could you please...?" বা "Would you mind + V-ing...?" ব্যবহৃত হয়।'
  ),
  n(
    'Preposition (Place & Time)',
    'In/Into, On/Onto ও Over/Above',
    'স্থির অবস্থান এবং গতিশীল প্রবেশ বোঝাতে ইংরেজিতে আলাদা Preposition ব্যবহৃত হয়।',
    'IN → ভেতরে স্থির অবস্থা (He is in the room) | INTO → বাইরে থেকে ভেতরে গতি (He jumped into the pool)|ON → তলের ওপর স্থির | ONTO → গতিসহ ওপরের দিকে|OVER → ঠিক সোজা মাথার ওপর (স্পর্শ ছাড়া বা গতিশীল) | ABOVE → সাধারণভাবে উঁচু স্তরে|UNDER → নিচে | BELOW → একটি নির্দিষ্ট মানদণ্ডের নিচে|ACROSS → এপার থেকে ওপার | THROUGH → কোনো কিছুর ভেতর দিয়ে (tunnel/forest)',
    'পানি বা ঝুড়িতে কিছু ফেলার গতিশীল কাজে সর্বদা "into" ব্যবহার করুন।'
  ),
  n(
    'Verb Forms (Confusing)',
    'Lie/Lay, Rise/Raise ও Fall/Fell',
    'একই রকম দেখতে এই ক্রিয়াপদগুলির V2 ও V3 রূপ পরীক্ষায় প্রায়ই ভুল করায়।',
    'Lie (মিথ্যা বলা) → lied → lied|Lie (শুয়ে থাকা/পড়ে থাকা) → lay → lain|Lay (রাখা/ডিম পাড়া — Object লাগে) → laid → laid|Rise (নিজে ওঠা — সূর্য ওঠা) → rose → risen|Raise (কোনো কিছু তোলা — হাত/প্রশ্ন তোলা) → raised → raised|Fall (পড়ে যাওয়া) → fell → fallen|Fell (কাটা/ফেলে দেওয়া — গাছ কাটা) → felled → felled|Hang (ফাঁসি দেওয়া) → hanged | Hang (ঝোলানো) → hung',
    'ফাঁসি অর্থে "hanged" (The criminal was hanged), কিন্তু ছবি ঝোলানো অর্থে "hung" (He hung the picture)।'
  ),
  n(
    'Possessive Case (Apostrophe)',
    'Apostrophe (’s) ব্যবহারের নিয়মাবলি',
    'জীবন্ত প্রাণীর মালিকানা বোঝাতে ’s বসে, কিন্তু সাধারণত নির্জীব বস্তুর ক্ষেত্রে "of" ব্যবহৃত হয়।',
    'জীবন্ত → Ram’s book | নির্জীব → The legs of the table (the table’s legs নয়)|Plural শেষে s থাকলে কেবল (’) → Girls’ hostel, Boys’ school|Irregular Plural-এ ’s → Men’s club, Children’s park|যৌথ মালিকানা → Ram and Shyam’s house (শেষ নামে ’s) | আলাদা মালিকানা → Ram’s and Shyam’s houses|সর্বনামে ’s নেই → yours, hers, ours, theirs, its ("it’s" মানে "it is")',
    '"The leg of the chair" সঠিক; তবে সময়/দূরত্ব/ব্যক্তিত্বে ’s চলে (a week’s holiday, nature’s law)।'
  ),
  n(
    'Relative Pronouns',
    'Who, Which, That ও Whose ব্যবহার',
    'সঠিক Relative Pronoun নির্বাচন করলে জটিল বাক্যগঠন (Joining) ও স্পটিং এরর সহজ হয়।',
    'Who / Whom → কেবল মানুষের জন্য|Which → বস্তু, প্রাণী বা পুরো ধারণার জন্য|Whose → মালিকানা বোঝাতে (ব্যক্তি বা বস্তু)|That → মানুষ + প্রাণী একসাথে থাকলে, Superlative degree-র পরে, অথবা All, Only, Same, None, Nothing, Few, Little-এর পরে|উদাহরণ → All THAT glitters is not gold. | He is the best man THAT I have met.',
    'সতর্কতা: Superlative degree ("the best", "the only")-র পরে সাধারণত "who/which" নয় "that" বসে।'
  ),
  n(
    'One-Word Substitution',
    'চিকিৎসক ও বিশেষজ্ঞ সংক্রান্ত এককথা',
    'বিভিন্ন রোগের বিশেষজ্ঞ ডাক্তারের ইংরেজি নামগুলি WBCS, PSC ও SSC পরীক্ষায় প্রতি বছর আসে।',
    'Cardiologist → হৃদরোগ বিশেষজ্ঞ | Neurologist → স্নায়ু বিশেষজ্ঞ|Dermatologist → চর্মরোগ বিশেষজ্ঞ | Ophthalmologist → চক্ষু বিশেষজ্ঞ|Paediatrician → শিশুরোগ বিশেষজ্ঞ | Gynaecologist → স্ত্রীরোগ বিশেষজ্ঞ|Orthopaedist → হাড় ও অস্থি বিশেষজ্ঞ | Oncologist → ক্যান্সার বিশেষজ্ঞ|Psychiatrist → মনোরোগ চিকিৎসক | Dentist → দন্ত চিকিৎসক|Veterinarian → পশুচিকিৎসক | Geriatrician → বৃদ্ধদের রোগ বিশেষজ্ঞ',
    'শব্দের মূল: Cardio (হৃৎপিণ্ড), Derma (ত্বক), Ophthalmo (চোখ), Onco (টিউমার/ক্যান্সার)।'
  ),
  n(
    'One-Word Substitution',
    'পেশা ও বিদ্যা (-logy) সংক্রান্ত এককথা',
    'অধ্যয়ন শাখা (-logy) ও পেশাদারদের নাম এক কার্ডে সাজানো হলো।',
    'Ornithology → পাখিবিদ্যা | Entomology → পতঙ্গবিদ্যা|Mycology → ছত্রাকবিদ্যা | Phycology → শৈবালবিদ্যা|Anthropology → নৃতত্ত্ব | Archaeology → প্রত্নতত্ত্ব|Calligraphy → সুন্দর হস্তাক্ষর | Cartography → মানচিত্র অঙ্কনবিদ্যা|Lexicographer → অভিধান সংকলক | Chauffeur → ব্যক্তিগত গাড়িচালক|Somnambulist → ঘুমের মধ্যে হাঁটা ব্যক্তি | Philatelist → ডাকটিকিট সংগ্রাহক',
    'Numismatist = মুদ্রা সংগ্রাহক/বিশেষজ্ঞ এবং Seismologist = ভূমিকম্পবিদ।'
  ),
  n(
    'One-Word Substitution',
    'বক্তব্য, সময় ও জীবনের এককথা',
    'প্রায় প্রতিটি ক্লার্কশিপ ও WBP/KP পরীক্ষায় আসা ১২টি গুরুত্বপূর্ণ শব্দ।',
    'Extempore / Impromptu → পূর্বপ্রস্তুতিহীন ভাষণ | Soliloquy → স্বগতোক্তি (নিজের সাথে কথা)|Posthumous → মরণোত্তর (মৃত্যুর পর প্রকাশিত/প্রদত্ত)|Annual (বার্ষিক) | Biennial (দ্বিবার্ষিক) | Centenarian (১০০ বছর বয়সী ব্যক্তি)|Panacea → সর্বরোগের ওষুধ | Red-tapism → লালফিতার ফাঁস (সরকারি দীর্ঘসূত্রতা)|Teetotaller → যে মদ্যপান করে না | Vegetarian → নিরামিষাশী|Unanimous → সর্বসম্মত | Anonymous → বেনামী / অজ্ঞাতনামা',
    'মনে রাখুন: "Veteran" = অভিজ্ঞ ব্যক্তি, আর "Novice/Tyro" = সম্পূর্ণ নতুন বা অনভিজ্ঞ।'
  ),
  n(
    'Idioms & Phrases',
    'শরীরের অঙ্গভিত্তিক বিখ্যাত Idioms',
    'হাত, চোখ, কান ও জিহ্বা দিয়ে তৈরি জনপ্রিয় ইংরেজি বাগধারা।',
    'All ears → গভীর মনোযোগ দিয়ে শোনা|Break a leg → শুভকামনা জানানো (মঞ্চে ওঠার আগে)|Cost an arm and a leg → অত্যন্ত দামি হওয়া|Cold feet → শেষ মুহূর্তে ভয় পাওয়া বা পিছু হটা|Eye-opener → চোখ খুলে দেওয়া ঘটনা (সত্য উপলব্ধি)|Face to face → সরাসরি মুখোমুখি|Get out of hand → নিয়ন্ত্রণের বাইরে চলে যাওয়া|Keep an eye on → নজর রাখা|Pull someone’s leg → কাউকে নিয়ে মজা/ঠাট্টা করা|Speak one’s mind → নিজের আসল মত স্পষ্ট বলা',
    '"A chip on one’s shoulder" মানে পুরনো ক্ষোভ বা অভিমান পুষে রাখা।'
  ),
  n(
    'Idioms & Phrases',
    'সংখ্যা ও প্রকৃতিভিত্তিক Idioms',
    'আবহাওয়া ও সংখ্যা নিয়ে গঠিত আরও ১০টি পরীক্ষামুখী বাগধারা।',
    'Under the weather → অসুস্থ বা খারাপ লাগা|On cloud nine → প্রচণ্ড আনন্দিত হওয়া|Every cloud has a silver lining → বিপদের মধ্যেও আশার আলো থাকে|In full swing → পূর্ণোদ্যমে চলা|Back to square one → আবার একেবারে শুরুতে ফিরে যাওয়া|Forty winks → অল্প সময়ের ঘুম (tiffin-nap)|At the eleventh hour → একেবারে শেষ মুহূর্তে|Add fuel to the fire → আগুনে ঘি ঢালা (পরিস্থিতি আরও খারাপ করা)|See eye to eye → সম্পূর্ণ একমত হওয়া|Spick and span → ঝকঝকে পরিষ্কার',
    '"At the eleventh hour" ও "In the nick of time" দুটিই শেষ মুহূর্ত বোঝায়।'
  ),
  n(
    'Synonyms & Antonyms',
    'উচ্চ-মানের পরীক্ষা ভোকাবুলারি (Set A)',
    'এসএসসি সিজিএল ও ডব্লিউবিসিএস প্রিলিতে বারবার আসা আরও ১০টি মূল শব্দ।',
    'Abstain → বিরত থাকা (Refrain) | Alleviate → উপশম করা (Mitigate)|Audacious → দুঃসাহসী (Bold) | Cacophony → কর্কশ শব্দ ↔ Harmony|Coherent → সুসঙ্গত (Logical) | Docile → বাধ্য/নম্র ↔ Stubborn|Fastidious → খুঁতখুঁতে | Garrulous → বাচাল (Talkative) ↔ Taciturn|Indefatigable → অক্লান্ত (Tireless) | Ostentatious → আড়ম্বরপূর্ণ/দেখনদার ↔ Modest',
    'Taciturn (স্বল্পভাষী) ও Loquacious/Garrulous (বাচাল) পরীক্ষার অত্যন্ত প্রিয় বিপরীত জোড়া।'
  ),
  n(
    'Synonyms & Antonyms',
    'উচ্চ-মানের পরীক্ষা ভোকাবুলারি (Set B)',
    'আরও ১০টি কঠিন কিন্তু প্রায়ই জিজ্ঞাসা করা শব্দ ও বাংলা অর্থ।',
    'Ameliorate → উন্নত করা | Belligerent → যুদ্ধবাজ/কলহপ্রিয়|Capricious → খামখেয়ালি (Fickle) | Deplete → ফুরিয়ে যাওয়া/ক্ষয় করা|Exonerate → নির্দোষ ঘোষণা করা (Acquit) ↔ Blame|Fortitude → ধৈর্য ও মানসিক সাহস | Haphazard → এলোমেলো (Random)|Meticulous → অতি যত্নবান/সূক্ষ্ম | Mundane → সাধারণ/পার্থিব|Superfluous → অপ্রয়োজনীয় অতিরিক্ত ↔ Essential',
    'Exonerate / Vindicate মানে দোষমুক্ত করা; এর বিপরীত শব্দ Accuse / Indict।'
  ),
  n(
    'Grammar — Inversion & Emphasis',
    'So...that ও Too...to রূপান্তর',
    'ট্রান্সফরমেশন (Transformation of Sentences)-এ Too...to তুলে So...that বসানোর নিয়ম প্রায়ই আসে।',
    'Too ... to (নেতিবাচক অর্থ) → He is TOO weak TO walk. (= সে এত দুর্বল যে হাঁটতে পারে না)|So ... that → He is SO weak THAT he cannot walk.|Past Tense-এ → could not বসে (He was so tired that he could not run)|Enough (ইতিবাচক) → Adjective + enough (He is rich ENOUGH to buy a car — "enough rich" ভুল!)|Hardly / Rarely / Barely দিয়ে অর্থ নেতিবাচক হয়',
    'সাবধান: "enough" সর্বদা Adjective-এর পরে বসে, কিন্তু Noun-এর আগে বসে (enough money)।'
  ),
  n(
    'Subject-Verb Agreement',
    'দূরত্ব, টাকা, সময় ও ভগ্নাংশের নিয়ম',
    'টাকা, দূরত্ব বা সময়ের পরিমাণ যখন একক ইউনিট হিসেবে ব্যবহৃত হয় তখন Singular verb বসে।',
    'একক পরিমাণ → Ten kilometres IS a long walk. | Fifty thousand rupees IS a big amount.|ভগ্নাংশ/শতাংশ → এর পরের Noun অনুযায়ী Verb বসে|উদাহরণ → Two-thirds of the CITY IS flooded. | Two-thirds of the STUDENTS ARE present.|Majority / A lot of / Plenty of → পরের Noun দেখে Verb বসান|উদাহরণ → A lot of water IS wasted. | A lot of books ARE sold.',
    'সতর্কতা: "More than one student IS absent" (Singular), কিন্তু "More students than one ARE absent" (Plural)।'
  ),
  n(
    'Phrasal Verbs',
    'Keep, Hold, Make ও Fall দিয়ে Phrasal Verbs',
    'শেষ গুরুত্বপূর্ণ Phrasal Verb সেট যা ক্লোজ টেস্ট ও শূন্যস্থানে কাজে লাগে।',
    'Keep up → বজায় রাখা | Keep on → চালিয়ে যাওয়া|Hold on → অপেক্ষা করা | Hold back → আটকে রাখা/গোপন করা|Make up → গল্প বানানো / মিটমাট করা / ক্ষতিপূরণ|Make out → বুঝতে পারা (I cannot make out his handwriting)|Fall out → ঝগড়া করা | Fall through → ব্যর্থ হওয়া (পরিকল্পনা)|Get over → কাটিয়ে ওঠা (রোগ/শোক) | Get along → ভালো সম্পর্ক থাকা',
    '"Pass away" মানে মারা যাওয়া এবং "Pass out" মানে অজ্ঞান হওয়া।'
  ),
  n(
    'Punctuation & Capitalization',
    'বিরামচিহ্ন ব্যবহারের জরুরি নিয়ম',
    'ডাইরেক্ট স্পিচ ও বাক্যগঠনে কমা, সেমিকোলন ও কোলনের সঠিক স্থান জানা দরকার।',
    'Full Stop (.) → সাধারণ বিবৃতির শেষে|Semicolon (;) → দুটি সম্পর্কযুক্ত স্বাধীন বাক্যকে জোড়া দিতে (কমার চেয়ে দীর্ঘ বিরতি)|Colon (:) → তালিকা বা উদাহরণ শুরু করতে|Exclamation (!) → আবেগ বা বিস্ময় (Alas!, Bravo!, Hurrah!)|Capital Letter → বাক্যের শুরু, Proper Noun, "I", সপ্তাহ/মাসের নাম ও ভাষার নামের প্রথম অক্ষর',
    'কখনই "No" বা "However" দিয়ে বাক্য শুরু করে কমা দিতে ভুলবেন না (However, he agreed)।'
  ),
  n(
    'Suffix & Parts of Speech',
    'শব্দের শেষে দেখে Parts of Speech চেনার ট্রিক',
    'অপরিচিত ইংরেজি শব্দের Suffix (প্রত্যয়) দেখেই সেটি Noun, Adjective না Adverb তা ২ সেকেন্ডে চেনা যায়।',
    'Noun Suffix → -tion, -sion, -ment, -ness, -ity, -ance, -ence, -hood, -ship, -ism|Adjective Suffix → -ous, -ful, -less, -able, -ible, -al, -ive, -ic, -ary|Verb Suffix → -ize, -ise, -ify, -ate, -en|Adverb Suffix → সাধারণত Adjective + -ly (slowly, happily — তবে friendly, lovely, cowardly কিন্তু Adjective!)',
    'বড় ব্যতিক্রম: "Friendly", "Lovely", "Miserly" দেখতে Adverb মনে হলেও এগুলি Adjective।'
  ),
  q(
    'Verb Forms',
    'Lie বনাম Lay সঠিক ব্যবহার',
    'সঠিক রূপটি নির্বাচন করুন: "The hen ___ an egg every morning."',
    'lies',
    'lays',
    'lain',
    'lying',
    1,
    'ডিম পাড়া বা কোনো কিছু রাখা অর্থে Transitive verb "lay" (present singular: lays) ব্যবহৃত হয়।'
  ),
  q(
    'Voice (Special)',
    'Hang — ফাঁসি দেওয়া বনাম ঝোলানো',
    'সঠিক রূপ বসান: "The murderer was ___ till death."',
    'hung',
    'hanged',
    'hanging',
    'hang',
    1,
    'ফাঁসি দেওয়া অর্থে "hang"-এর V2/V3 হলো "hanged"; আর কোনো বস্তু ঝোলানো অর্থে "hung"।'
  ),
  q(
    'Relative Pronoun',
    'Superlative-এর পরে সঠিক Pronoun',
    'সঠিক শব্দ নির্বাচন করুন: "This is the best book ___ I have ever read."',
    'who',
    'whom',
    'that',
    'whose',
    2,
    'Superlative degree ("the best") বা "all, only, same, nothing"-এর পরে সাধারণত "that" বসে।'
  ),
  q(
    'One-Word Substitution',
    'ঘুমের মধ্যে হাঁটা ব্যক্তি',
    'One who walks in sleep — এককথায় কী বলে?',
    'Somniloquist',
    'Somnambulist',
    'Altruist',
    'Fastidious',
    1,
    'Somnambulist = ঘুমের মধ্যে হাঁটা ব্যক্তি; Somniloquist = ঘুমের মধ্যে কথা বলা ব্যক্তি।'
  ),
  q(
    'Parts of Speech',
    'Friendly শব্দটি কোন Part of Speech?',
    '"She gave me a friendly smile." এই বাক্যে "friendly" শব্দটি কোন Part of Speech?',
    'Adverb',
    'Adjective',
    'Verb',
    'Noun',
    1,
    'শেষে "-ly" থাকা সত্ত্বেও Noun + ly (friend + ly = friendly) হলো একটি Adjective; এটি এখানে "smile" (Noun)-কে বর্ণনা করছে।'
  ),
]);
