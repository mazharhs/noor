/* The 25 prophets named in the Quran. No figure or face is drawn: each has a small constellation made from his story.
   c: [points x,y in a 100 box], g: lines between them. */
const PR=[
['adam','Adam','Adam','آدَم','The first human being','2:30-39, 7:11-27, 20:115-123',
'Allah told the angels He would place someone on earth to look after it. He made Adam from clay, taught him the names of things, and told the angels to bow. All did but Iblis, who said: I am better than him. Adam and Hawwa lived in the Garden until Iblis talked them into eating from the one tree they had been told to leave. They did not blame each other, or him. They said: we have wronged ourselves.',
'The first sin was pride. The first human answer to sin was an honest sorry, and it was accepted.','zalamna',[[50,88],[50,62],[36,48],[64,46],[28,32],[44,30],[58,26],[72,34],[50,14]],[[0,1],[1,2],[1,3],[2,4],[2,5],[3,6],[3,7],[1,8]]],
['idris','Idris','Often linked with Enoch','إِدْرِيس','Raised to a high place','19:56-57, 21:85',
'The Quran says little about him, and says it beautifully. He was a man of truth and a prophet, one of the patient, and "We raised him to a high place." Later writers say that he was the first to write with a pen. That is tradition, not scripture.',
'You can be remembered for two words: truthful and patient.',null,[[50,12],[42,34],[50,46],[58,34],[50,68],[34,84],[66,84],[50,88]],[[0,1],[1,2],[2,3],[3,0],[2,4],[4,7],[7,5],[7,6]]],
['nuh','Nuh','Noah','نُوح','The ark and the flood','11:25-49, 71:1-28',
'He called his people for nine hundred and fifty years, by night and by day, in public and in private. They put their fingers in their ears. When he was told to build a ship on dry land they laughed as they passed. Then the sky opened and the springs burst, and the ship moved "in the name of Allah" through waves like mountains. His own son would not come aboard. It came to rest on Mount Judi.',
'Keep building, even while they laugh. And even a prophet could not choose for his child.','maghlub',[[14,58],[30,76],[70,76],[88,56],[50,58],[50,20],[74,48],[8,88],[30,92],[52,87],[74,92],[94,87]],[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,4],[7,8],[8,9],[9,10],[10,11]]],
['hud','Hud','No clear parallel','هُود','Sent to ʿAd, people of the pillars','7:65-72, 11:50-60, 46:21-26',
'ʿAd were tall and strong and built on every high place. "Who is stronger than us?" they said. Hud asked them to be thankful. When a cloud came toward their valleys they cheered: here is rain. It was a wind. It blew for seven nights and eight days, and in the morning there was nothing to be seen but their houses.',
'Strength is lent. Thank the Lender.',null,[[12,34],[40,26],[66,34],[72,22],[60,14],[14,54],[50,50],[84,56],[88,42],[76,36],[22,74],[54,72],[64,84]],[[0,1],[1,2],[2,3],[3,4],[5,6],[6,7],[7,8],[8,9],[10,11],[11,12]]],
['salih','Salih','No clear parallel','صَالِح','The she-camel of Thamud','7:73-79, 11:61-68, 26:141-159',
'Thamud carved homes into the mountains. They asked Salih for a sign and were given a she-camel, with one rule: let her drink on her day, and do not harm her. Nine men of the city plotted, and they killed her. He told them to enjoy their homes for three days. Then the blast came.',
'How you treat a creature that cannot argue back is the test.',null,[[10,46],[18,34],[24,48],[38,50],[50,30],[62,48],[78,52],[34,84],[42,84],[68,84],[78,84],[12,40]],[[11,1],[1,2],[2,3],[3,4],[4,5],[5,6],[3,7],[3,8],[6,9],[6,10],[11,0]]],
['ibrahim','Ibrahim','Abraham','إِبْرَاهِيم','The friend of Allah','6:74-83, 21:51-70, 37:99-113, 2:124-129',
'As a young man he watched a star, the moon and the sun set, and said: I do not love things that set. He broke the idols of his town, and they built a fire for him. "Fire," said Allah, "be cool and safe." He left his wife and baby in a dry valley because he was told to, and years later raised the walls of the Kaaba there with that same son. He was asked for the hardest thing a father can give, and he was ready. A ram was sent instead.',
'Trust is walking forward before you can see how it ends.','hasbuna',[[50,10],[56,28],[74,30],[60,42],[66,60],[50,48],[34,60],[40,42],[26,30],[44,28],[30,86],[50,76],[70,86]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],[10,11],[11,12]]],
['lut','Lut','Lot','لُوط','Sent to a city that went too far','7:80-84, 11:77-83, 29:28-35',
'He was a nephew of Ibrahim, and settled among a people who robbed travellers, abused strangers and did openly what no one had done before them. He begged them to stop. When guests came to him, who were angels, a crowd came to his door. He was told to leave at night with his family and not to look back. By sunrise the city was gone.',
'Protect your guest. And sometimes the right thing is to leave.',null,[[14,82],[14,50],[30,50],[30,82],[44,82],[44,36],[58,24],[72,36],[72,82],[86,82],[58,60],[58,82]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[10,11]]],
['ismail','Ismaʿil','Ishmael','إِسْمَاعِيل','The son at the well','2:125-129, 19:54-55, 37:101-107',
'His mother Hajar ran seven times between two hills looking for water, until it rose near her baby’s feet. That well is Zamzam. When his father told him of the dream of sacrifice, the boy said: do as you are commanded, and you will find me patient. He helped to build the Kaaba, and was "true to his promise." Muhammad ﷺ came from his line. The Quran does not name the son in the dream. Most Muslims hold that it was Ismaʿil.',
'Hajar’s running is now part of every Hajj. Effort first, then the water.',null,[[8,70],[24,34],[40,70],[60,70],[76,34],[92,70],[50,60],[50,76],[42,86],[58,86],[50,92]],[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[7,9],[8,10],[9,10]]],
['ishaq','Ishaq','Isaac','إِسْحَاق','Good news in old age','11:69-73, 37:112-113, 51:24-30',
'Strangers came to Ibrahim’s tent and he ran to roast a calf for them. They did not eat. They were angels, with news of a son. His wife laughed and struck her face: I am an old, childless woman. "Do you wonder at the command of Allah?" they said. From Ishaq came Yaʿqub, and a long line of prophets.',
'Good news can be late and still be on time.',null,[[50,14],[14,78],[86,78],[34,44],[66,44],[42,78],[50,56],[58,78]],[[0,1],[0,2],[1,5],[7,2],[5,6],[6,7]]],
['yaqub','Yaʿqub','Jacob, Israel','يَعْقُوب','A beautiful patience','2:132-133, 12:4-100',
'His sons came back at night, crying, with a shirt and false blood on it. He knew. "Beautiful patience," he said, and turned to Allah. He wept for years until he lost his sight, and never stopped expecting. When Yusuf’s shirt was laid on his face he could see again. "Did I not tell you?" he said.',
'Crying and hoping can live in the same heart.','bathi',[[12,50],[30,34],[50,28],[70,34],[88,50],[70,64],[50,70],[30,64],[50,49],[50,84],[42,92]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[9,10],[6,9]]],
['yusuf','Yusuf','Joseph','يُوسُف','From the well to the palace','12:1-111',
'He dreamed of eleven stars, the sun and the moon bowing to him. His brothers threw him into a well. He was sold in Egypt, tempted, lied about, and jailed for years for something he had not done. Then the king had a dream that no one could read. Yusuf read it, saved Egypt from famine, and one day looked up to see his own hungry brothers. "No blame on you today," he said. "May Allah forgive you."',
'The Quran calls it the best of stories. Every closed door in it was on the way.',null,[[50,16],[28,22],[72,22],[14,36],[86,36],[22,52],[78,52],[36,10],[64,10],[40,38],[60,38],[34,64],[66,64],[34,90],[66,90],[50,58],[50,70]],[[11,12],[12,14],[14,13],[13,11],[11,15],[15,12],[11,16],[16,12]]],
['ayyub','Ayyub','Job','أَيُّوب','Patience in illness','21:83-84, 38:41-44',
'He lost his children, his wealth and his health. He did not lose his good opinion of Allah. His whole complaint was one line: harm has touched me, and You are the most merciful. He was told to strike the ground with his foot. Water came, cool, to wash in and to drink. His family was given back to him, and as many again.',
'"We found him patient. How excellent a servant."','ayyub',[[50,18],[40,38],[34,56],[42,72],[58,72],[66,56],[60,38],[20,86],[36,82],[50,88],[66,82],[82,86]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[7,8],[8,9],[9,10],[10,11]]],
['shuayb','Shuʿayb','Sometimes linked with Jethro','شُعَيْب','Honest scales','7:85-93, 11:84-95, 26:176-190',
'He was sent to Madyan, a trading people who cheated when they weighed. "Give full measure," he said, "and do not give people less than what is theirs." They mocked him: does your prayer tell you that we cannot do as we like with our money? Yes, it did. An earthquake took them.',
'Worship that does not reach your shop has not reached you.',null,[[50,14],[50,84],[18,26],[82,26],[8,56],[28,56],[72,56],[92,56],[34,88],[66,88]],[[0,1],[2,0],[0,3],[2,4],[2,5],[4,5],[3,6],[3,7],[6,7],[8,9]]],
['musa','Musa','Moses','مُوسَى','The one Allah spoke to','20:9-98, 26:10-68, 28:3-43',
'His mother put him in a basket on the river, and he grew up in the house of the man who wanted him dead. He killed a man by accident, ran, and spent ten years as a shepherd. One cold night he went to fetch fire, and heard: I am your Lord. He was sent back to Pharaoh with a staff and a stammer. At the shore, with an army behind them, his people cried: we are caught. "No," he said. "My Lord is with me. He will guide me." The sea opened.',
'He is the prophet named most often in the Quran. His fear is in there too.','sadri',[[50,10],[50,90],[42,14],[36,22],[10,34],[22,42],[12,54],[24,64],[90,34],[78,42],[88,54],[76,64],[20,90],[80,90]],[[0,1],[0,2],[2,3],[4,5],[5,6],[6,7],[8,9],[9,10],[10,11],[7,12],[11,13]]],
['harun','Harun','Aaron','هَارُون','A brother’s help','19:53, 20:29-36, 20:90-94',
'Musa asked for one helper, and asked for his brother by name: strengthen me with him. Harun spoke well, and spoke gently. When the people made a golden calf while Musa was away, he tried to hold them together without splitting them. Musa came back furious and took hold of him. "Son of my mother," Harun said, and explained.',
'It is not weakness to ask for help by name.',null,[[30,20],[30,84],[70,20],[70,84],[30,50],[50,44],[70,50],[22,26],[78,26]],[[0,1],[2,3],[4,5],[5,6],[0,7],[2,8]]],
['dhulkifl','Dhul-Kifl','Sometimes linked with Ezekiel','ذُو ٱلْكِفْل','One of the patient','21:85-86, 38:48',
'He is named twice, among the patient and among the best. That is all the Quran tells us. Scholars even differ on whether he was a prophet or a righteous man.',
'Some of the best people leave almost no story behind.',null,[[50,16],[74,26],[74,54],[50,86],[26,54],[26,26],[50,38],[40,50],[50,62],[60,50]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[6,7],[7,8],[8,9],[9,6]]],
['dawud','Dawud','David','دَاوُود','The king who made his own living','2:251, 21:78-80, 34:10-11, 38:17-26',
'As a young man in a small army, he killed Jalut, Goliath. Allah gave him a kingdom, wisdom and the Zabur, the Psalms. When he sang praise the mountains and the birds sang with him. Iron was soft in his hands, and he made coats of mail and lived from that work. He slept half the night, prayed a third of it, and fasted every other day.',
'The prayer Allah loves most is the prayer of Dawud (Bukhari 1131).',null,[[30,20],[24,44],[30,70],[50,84],[70,70],[72,34],[62,18],[38,26],[42,78],[50,24],[50,84],[61,22],[59,80]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[7,8],[9,10],[11,12]]],
['sulayman','Sulayman','Solomon','سُلَيْمَان','Wind, birds and an ant','21:81-82, 27:15-44, 34:12-14, 38:30-40',
'He was given a kingdom like no other: the wind carried him, the jinn built for him, and he knew the speech of birds. Marching with his army, he heard an ant warn the others to get into their homes. He stopped, smiled, and asked Allah to help him be thankful. A hoopoe brought him news of the Queen of Sheba, and she came to faith.',
'He had everything, and noticed an ant.','awzini',[[20,40],[32,30],[44,42],[58,36],[74,44],[84,34],[88,48],[26,62],[40,64],[56,62],[70,64],[12,30],[16,24]],[[0,1],[1,2],[2,3],[3,4],[4,5],[4,6],[2,7],[2,8],[3,9],[4,10],[0,11],[1,12]]],
['ilyas','Ilyas','Elijah','إِلْيَاس','Sent to the people of Baal','6:85, 37:123-132',
'His people prayed to an idol called Baal. "Do you call on Baal," he asked, "and leave the best of creators, Allah, your Lord and the Lord of your fathers?" Most of them called him a liar. "Peace be upon Ilyas," says the Quran.',
'One clear question can be a whole sermon.',null,[[10,86],[34,40],[48,60],[64,26],[90,86],[64,10],[58,16],[70,16],[56,6],[72,6]],[[0,1],[1,2],[2,3],[3,4],[3,5],[6,7],[8,5],[5,9]]],
['alyasa','Al-Yasaʿ','Elisha','ٱلْيَسَع','One of the best','6:86, 38:48',
'He is named twice, both times in a list of people Allah preferred and called the best. Tradition says that he followed Ilyas and carried on his work.',
'Carrying on someone else’s good work is a calling too.',null,[[14,74],[36,60],[58,46],[80,32],[88,20],[72,18],[80,46],[24,84],[44,88],[64,84]],[[0,1],[1,2],[2,3],[3,4],[3,5],[3,6],[7,8],[8,9]]],
['yunus','Yunus','Jonah','يُونُس','In the belly of the whale','21:87-88, 37:139-148, 68:48-50',
'He gave up on his people and walked away before he was told to. On a crowded ship in a storm, the lots fell on him. A great fish swallowed him. In layer on layer of darkness he said the words that Muslims still say in trouble. He was cast up on a shore, sick, and a gourd plant was grown to shade him. Then he was sent back, and this time all of them believed, a hundred thousand or more.',
'The way out began with "I was wrong".','yunus',[[10,52],[26,36],[50,30],[72,40],[84,52],[94,36],[96,64],[84,56],[62,68],[34,70],[16,62],[28,48],[46,16],[40,8],[54,8]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,0],[2,12],[12,13],[12,14]]],
['zakariyya','Zakariyya','Zechariah','زَكَرِيَّا','A prayer said in secret','3:37-41, 19:2-11, 21:89-90',
'He looked after young Maryam in the sanctuary, and each time he came in he found food beside her. "Where does this come from?" "From Allah." An old man with a childless wife, he prayed right there, in a low voice, for a child. The angels called to him while he was still standing in prayer.',
'Seeing someone else’s blessing can wake your own dua.','fardan',[[24,88],[24,44],[36,24],[50,12],[64,24],[76,44],[76,88],[50,40],[50,58],[44,66],[56,66]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[3,7],[7,8],[8,9],[8,10],[9,10]]],
['yahya','Yahya','John the Baptist','يَحْيَى','Wise as a child','3:39, 19:7-15',
'Allah chose his name Himself, one that no one had been given before. "Yahya, hold on to the Book firmly." He had wisdom as a boy, and was tender, pure and good to his parents. Peace on him, says the Quran, the day he was born, the day he dies and the day he is raised alive.',
'Gentle and firm in the same person.',null,[[50,30],[30,22],[10,28],[10,74],[30,68],[50,76],[70,68],[90,74],[90,28],[70,22]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[5,6],[6,7],[7,8],[8,9],[9,0]]],
['isa','ʿIsa','Jesus','عِيسَى','Son of Maryam, a word from Allah','3:45-59, 5:110-118, 19:16-36, 4:157-158',
'Maryam was alone when the angel came. "How can I have a son, when no man has touched me?" "It is easy for Me," said her Lord. The baby spoke in the cradle to defend her. He healed the blind and the leper and raised the dead, all by the leave of Allah, and was given the Gospel. The Quran says that he was not killed or crucified, but that it was made to appear so, and Allah raised him to Himself. Muslims believe that he will come again. They honour him as a prophet, and do not call him the son of God.',
'A whole surah carries his mother’s name. No other woman is named in the Quran.',null,[[50,8],[50,34],[38,46],[62,46],[24,40],[76,40],[50,60],[40,84],[60,84],[30,20],[70,20]],[[0,1],[1,2],[1,3],[2,4],[3,5],[2,6],[3,6],[6,7],[6,8]]],
['muhammad','Muhammad ﷺ','The last of the prophets','مُحَمَّد','A mercy to all the worlds','33:40, 21:107, 48:29, 96:1-5, 93:1-11',
'He was born in Makkah in about 570, after his father had died, and lost his mother at six. People called him al-Amin, the trustworthy. At forty, alone in the cave of Hira, he was told: Read. He ran home shaking, and Khadijah wrapped him in a cloak and believed him. For thirteen years he called people in Makkah and was mocked, boycotted and hunted. In 622 he moved to Madinah, and there built a community. He came back to Makkah in 630 at the head of an army, and forgave the city. He mended his own shoes, played with his grandchildren on his back in prayer, and died in 632 with his head in Aisha’s lap.',
'"I was only sent to perfect good character" (Muwatta 47.8).','atina',[[50,10],[61,22],[78,22],[78,39],[90,50],[78,61],[78,78],[61,78],[50,90],[39,78],[22,78],[22,61],[10,50],[22,39],[22,22],[39,22]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,0]]]
].map(p=>({id:p[0],n:p[1],b:p[2],ar:p[3],l:p[4],q:p[5],s:p[6],le:p[7],d:p[8],c:p[9],g:p[10]}));

/* ninety-nine names: Arabic, how it sounds, meaning */
const NM=`ٱلرَّحْمَٰن|Ar-Rahman|The Most Gracious
ٱلرَّحِيم|Ar-Rahim|The Most Merciful
ٱلْمَلِك|Al-Malik|The King
ٱلْقُدُّوس|Al-Quddus|The Holy
ٱلسَّلَام|As-Salam|The Source of Peace
ٱلْمُؤْمِن|Al-Muʾmin|The Giver of Safety
ٱلْمُهَيْمِن|Al-Muhaymin|The Guardian
ٱلْعَزِيز|Al-ʿAziz|The Mighty
ٱلْجَبَّار|Al-Jabbar|The One who compels and mends
ٱلْمُتَكَبِّر|Al-Mutakabbir|The Supreme
ٱلْخَالِق|Al-Khaliq|The Creator
ٱلْبَارِئ|Al-Bariʾ|The Maker
ٱلْمُصَوِّر|Al-Musawwir|The Giver of Form
ٱلْغَفَّار|Al-Ghaffar|The Ever-Forgiving
ٱلْقَهَّار|Al-Qahhar|The One who prevails
ٱلْوَهَّاب|Al-Wahhab|The Giver
ٱلرَّزَّاق|Ar-Razzaq|The Provider
ٱلْفَتَّاح|Al-Fattah|The Opener
ٱلْعَلِيم|Al-ʿAlim|The All-Knowing
ٱلْقَابِض|Al-Qabid|The One who withholds
ٱلْبَاسِط|Al-Basit|The One who gives widely
ٱلْخَافِض|Al-Khafid|The One who brings low
ٱلرَّافِع|Ar-Rafiʿ|The One who raises
ٱلْمُعِزّ|Al-Muʿizz|The Giver of Honour
ٱلْمُذِلّ|Al-Mudhill|The One who humbles
ٱلسَّمِيع|As-Samiʿ|The All-Hearing
ٱلْبَصِير|Al-Basir|The All-Seeing
ٱلْحَكَم|Al-Hakam|The Judge
ٱلْعَدْل|Al-ʿAdl|The Just
ٱللَّطِيف|Al-Latif|The Subtle, the Kind
ٱلْخَبِير|Al-Khabir|The Aware
ٱلْحَلِيم|Al-Halim|The Forbearing
ٱلْعَظِيم|Al-ʿAzim|The Magnificent
ٱلْغَفُور|Al-Ghafur|The Forgiving
ٱلشَّكُور|Ash-Shakur|The One who appreciates
ٱلْعَلِيّ|Al-ʿAliyy|The Most High
ٱلْكَبِير|Al-Kabir|The Great
ٱلْحَفِيظ|Al-Hafiz|The Preserver
ٱلْمُقِيت|Al-Muqit|The Sustainer
ٱلْحَسِيب|Al-Hasib|The One who reckons and suffices
ٱلْجَلِيل|Al-Jalil|The Majestic
ٱلْكَرِيم|Al-Karim|The Generous
ٱلرَّقِيب|Ar-Raqib|The Watchful
ٱلْمُجِيب|Al-Mujib|The One who answers
ٱلْوَاسِع|Al-Wasiʿ|The All-Embracing
ٱلْحَكِيم|Al-Hakim|The Wise
ٱلْوَدُود|Al-Wadud|The Loving
ٱلْمَجِيد|Al-Majid|The Glorious
ٱلْبَاعِث|Al-Baʿith|The One who raises the dead
ٱلشَّهِيد|Ash-Shahid|The Witness
ٱلْحَقّ|Al-Haqq|The Truth
ٱلْوَكِيل|Al-Wakil|The Trustee
ٱلْقَوِيّ|Al-Qawiyy|The Strong
ٱلْمَتِين|Al-Matin|The Firm
ٱلْوَلِيّ|Al-Waliyy|The Protecting Friend
ٱلْحَمِيد|Al-Hamid|The Praiseworthy
ٱلْمُحْصِي|Al-Muhsi|The One who counts all things
ٱلْمُبْدِئ|Al-Mubdiʾ|The One who begins
ٱلْمُعِيد|Al-Muʿid|The One who restores
ٱلْمُحْيِي|Al-Muhyi|The Giver of Life
ٱلْمُمِيت|Al-Mumit|The One who brings death
ٱلْحَيّ|Al-Hayy|The Ever-Living
ٱلْقَيُّوم|Al-Qayyum|The Sustainer of all
ٱلْوَاجِد|Al-Wajid|The One who finds and lacks nothing
ٱلْمَاجِد|Al-Majid|The Noble
ٱلْوَاحِد|Al-Wahid|The One
ٱلصَّمَد|As-Samad|The One all depend on
ٱلْقَادِر|Al-Qadir|The Able
ٱلْمُقْتَدِر|Al-Muqtadir|The All-Powerful
ٱلْمُقَدِّم|Al-Muqaddim|The One who brings forward
ٱلْمُؤَخِّر|Al-Muʾakhkhir|The One who puts back
ٱلْأَوَّل|Al-Awwal|The First
ٱلْآخِر|Al-Akhir|The Last
ٱلظَّاهِر|Az-Zahir|The Manifest
ٱلْبَاطِن|Al-Batin|The Hidden
ٱلْوَالِي|Al-Wali|The Governor
ٱلْمُتَعَالِي|Al-Mutaʿali|The Exalted
ٱلْبَرّ|Al-Barr|The Source of Goodness
ٱلتَّوَّاب|At-Tawwab|The One who accepts repentance
ٱلْمُنْتَقِم|Al-Muntaqim|The One who repays wrong
ٱلْعَفُوّ|Al-ʿAfuww|The Pardoner
ٱلرَّءُوف|Ar-Raʾuf|The Tender
مَالِكُ ٱلْمُلْك|Malik al-Mulk|Owner of the Kingdom
ذُو ٱلْجَلَالِ وَٱلْإِكْرَام|Dhul-Jalali wal-Ikram|Lord of Majesty and Honour
ٱلْمُقْسِط|Al-Muqsit|The Fair
ٱلْجَامِع|Al-Jamiʿ|The Gatherer
ٱلْغَنِيّ|Al-Ghaniyy|The Self-Sufficient
ٱلْمُغْنِي|Al-Mughni|The One who frees from need
ٱلْمَانِع|Al-Maniʿ|The One who holds back
ٱلضَّارّ|Ad-Darr|The One who can bring harm
ٱلنَّافِع|An-Nafiʿ|The One who brings benefit
ٱلنُّور|An-Nur|The Light
ٱلْهَادِي|Al-Hadi|The Guide
ٱلْبَدِيع|Al-Badiʿ|The Originator
ٱلْبَاقِي|Al-Baqi|The Everlasting
ٱلْوَارِث|Al-Warith|The Inheritor
ٱلرَّشِيد|Ar-Rashid|The One who directs rightly
ٱلصَّبُور|As-Sabur|The Patient
ٱللَّه|Allah|The name that holds all the names`.split('\n').map(x=>x.split('|'));
/* names to call on, by need */
const NEED={anxious:[4,51,29],sad:[29,81,46],afraid:[5,37,51],hopeless:[17,29,46],lonely:[46,54,43],overwhelmed:[62,52,51],angry:[31,80,4],guilty:[13,78,80],wronged:[28,43,27],far:[92,46,78],doubt:[92,50,37],ill:[81,59,29],carer:[81,0,29],sleepless:[4,37,81],nightmare:[37,5,4],tired:[52,29,4],birth:[29,58,37],grief:[95,1,4],debt:[16,87,17],work:[16,17,15],exam:[17,18,92],decision:[92,45,51],marriage:[46,4,85],child:[15,43,10],parents:[1,81,46],harm:[37,5,6],travel:[37,51,4],storm:[37,31,5],grateful:[34,41,15]};
