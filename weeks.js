/* Weekly Hebrew lessons. One week = one grammar topic (follows Basics of Biblical Hebrew, ch. 1–12).
   Vocab: [Hebrew, gloss, note]. Hebrew in the HTML is set in the Hebrew font automatically. */
window.WEEKS=[];
window.WEEKS.push({n:1,title:"The alphabet",bbh:"BBH 1",drill:"bbh01",
goal:"Read and write all 22 consonants and the 5 final forms, and know when ב כ פ are hard or soft.",
grammar:`
<h4>Right to left, consonants only</h4>
<p>Hebrew is written right to left. The alphabet has 22 letters, all consonants. There are no capital letters. The vowel marks you see under and over letters were added later (next week). This week you learn to recognize the letters on their own.</p>
<table class="abc"><thead><tr><th style="text-align:right">Letter</th><th>Name</th><th>Sound</th><th>Translit.</th></tr></thead><tbody>
<tr><td class="h">א</td><td>Alef</td><td>silent (a glottal stop)</td><td>ʾ</td></tr>
<tr><td class="h">ב</td><td>Bet</td><td>b with a dot (בּ), v without (ב)</td><td>b, v</td></tr>
<tr><td class="h">ג</td><td>Gimel</td><td>g as in "go"</td><td>g</td></tr>
<tr><td class="h">ד</td><td>Dalet</td><td>d</td><td>d</td></tr>
<tr><td class="h">ה</td><td>He</td><td>h</td><td>h</td></tr>
<tr><td class="h">ו</td><td>Vav</td><td>v (originally w)</td><td>w</td></tr>
<tr><td class="h">ז</td><td>Zayin</td><td>z</td><td>z</td></tr>
<tr><td class="h">ח</td><td>Het</td><td>ch as in Bach</td><td>ḥ</td></tr>
<tr><td class="h">ט</td><td>Tet</td><td>t</td><td>ṭ</td></tr>
<tr><td class="h">י</td><td>Yod</td><td>y</td><td>y</td></tr>
<tr><td class="h">כ ך</td><td>Kaf</td><td>k with a dot (כּ), kh without (כ)</td><td>k, kh</td></tr>
<tr><td class="h">ל</td><td>Lamed</td><td>l</td><td>l</td></tr>
<tr><td class="h">מ ם</td><td>Mem</td><td>m</td><td>m</td></tr>
<tr><td class="h">נ ן</td><td>Nun</td><td>n</td><td>n</td></tr>
<tr><td class="h">ס</td><td>Samekh</td><td>s</td><td>s</td></tr>
<tr><td class="h">ע</td><td>Ayin</td><td>silent (originally a throat sound)</td><td>ʿ</td></tr>
<tr><td class="h">פ ף</td><td>Pe</td><td>p with a dot (פּ), f without (פ)</td><td>p, f</td></tr>
<tr><td class="h">צ ץ</td><td>Tsade</td><td>ts as in "cats"</td><td>ṣ</td></tr>
<tr><td class="h">ק</td><td>Qof</td><td>k (made further back)</td><td>q</td></tr>
<tr><td class="h">ר</td><td>Resh</td><td>r</td><td>r</td></tr>
<tr><td class="h">שׂ</td><td>Sin</td><td>s (dot on the left)</td><td>ś</td></tr>
<tr><td class="h">שׁ</td><td>Shin</td><td>sh (dot on the right)</td><td>š</td></tr>
<tr><td class="h">ת</td><td>Tav</td><td>t</td><td>t</td></tr>
</tbody></table>
<p class="small muted">Sin and shin count as one letter in the alphabet. The second column of shapes (ך ם ן ף ץ) are final forms.</p>

<h4>Five final forms</h4>
<p>Five letters change shape at the end of a word: <b>כ → ך</b>, <b>מ → ם</b>, <b>נ → ן</b>, <b>פ → ף</b>, <b>צ → ץ</b>. Same letter, same sound, different shape. Four of them drop below the line; final mem is a closed box. Compare <b>מֶלֶךְ</b> "king": the כ at the end is written ך.</p>

<h4>Begadkefat letters and the dagesh</h4>
<p>Six letters, <b>ב ג ד כ פ ת</b> (memory word: <i>begadkefat</i>), can carry a dot called <b>dagesh lene</b>. With the dot they are hard (stops); without it, soft (spirants). In the pronunciation most students use, you only hear the difference in three:</p>
<div class="pair"><div class="pill hi"><span class="heb">בּ</span>b</div><div class="pill"><span class="heb">ב</span>v</div><div class="pill hi"><span class="heb">כּ</span>k</div><div class="pill"><span class="heb">כ</span>kh</div><div class="pill hi"><span class="heb">פּ</span>p</div><div class="pill"><span class="heb">פ</span>f</div></div>
<p>A begadkefat letter takes dagesh lene when it does <b>not</b> follow a vowel: at the start of a word (<b>בַּיִת</b> bayit, "house") or right after a closed syllable. After a vowel it goes soft: in <b>דָּבָר</b> da-var, "word," the first ד is hard and the ב after the vowel is v.</p>

<h4>Look-alikes to watch</h4>
<table><tbody>
<tr><td class="h">ב כ</td><td>Bet has a little foot at the bottom right; kaf is rounded.</td></tr>
<tr><td class="h">ג נ</td><td>Gimel has a foot kicking left; nun is a narrow hook.</td></tr>
<tr><td class="h">ד ר ך</td><td>Dalet has a corner that sticks out; resh is round; final kaf drops below the line.</td></tr>
<tr><td class="h">ה ח ת</td><td>He has a gap at the top left; het is closed; tav has a foot on the left.</td></tr>
<tr><td class="h">ו ז ן</td><td>Vav is a straight hook; zayin has a cap; final nun drops below the line.</td></tr>
<tr><td class="h">ם ס</td><td>Final mem is square; samekh is round.</td></tr>
<tr><td class="h">ע צ</td><td>Ayin's tail leans left at the bottom; tsade's right arm is a separate stroke.</td></tr>
<tr><td class="h">שׂ שׁ</td><td>Dot on the left is sin (s); on the right is shin (sh).</td></tr>
</tbody></table>

<h4>Gutturals</h4>
<p>Four letters are made in the throat: <b>א ה ח ע</b>. Resh <b>ר</b> often behaves like them. Remember this group: from Week 2 on, gutturals change the vowels around them.</p>

<h4>Example: your first verse, consonants only</h4>
<p class="big">בראשית ברא אלהים את השמים ואת הארץ</p>
<p>Genesis 1:1, "In the beginning God created the heavens and the earth." Find the final form (ץ, end of the last word) and the final mem (ם, twice).</p>`,
vocab:[
["יְהוָה","the LORD (YHWH), God's personal name","Read aloud as Adonai, \"Lord.\" Most English Bibles print LORD in small capitals"],
["יִשְׂרָאֵל","Israel","Yisrael · \"God strives\" or \"he strives with God\" (Gen 32:28; 32:29 in Hebrew)"],
["דָּוִד","David","David · also spelled דָּוִיד in later books"],
["מֹשֶׁה","Moses","Mosheh · Ex 2:10 links it to מָשָׁה \"draw out\""],
["יְהוּדָה","Judah","Yehudah · Gen 29:35 links it to \"praise\""],
["מִצְרַיִם","Egypt","Mitsrayim"],
["יְרוּשָׁלַםִ","Jerusalem","Yerushalayim · usually written without a yod before the final mem"],
["אַבְרָהָם","Abraham","Avraham · Gen 17:5: \"father of a multitude\""],
["יַעֲקֹב","Jacob","Yaʿaqov · עָקֵב \"heel\" (Gen 25:26)"],
["אַהֲרֹן","Aaron","Aharon"],
["שָׁאוּל","Saul","Shaʾul · \"asked for\""],
["שְׁלֹמֹה","Solomon","Shelomoh · sounds like שָׁלוֹם \"peace\""],
["פַּרְעֹה","Pharaoh","Parʿoh · from Egyptian \"great house\""],
["יוֹסֵף","Joseph","Yosef · \"may he add\" (Gen 30:24)"],
["יְהוֹשֻׁעַ","Joshua","Yehoshuaʿ · \"the LORD saves\"; Yeshua (Jesus) is a later short form"],
["בָּבֶל","Babylon, Babel","Bavel · Gen 11:9 plays on בָּלַל \"confuse\""],
["צִיּוֹן","Zion","Tsiyyon · the hill of Jerusalem, then the city and God's people"]],
hw:[
["Write the alphabet","<p>Write each letter five times while saying its name out loud. Then write all 22 from memory, in order, and check against the table.</p>",""],
["Final forms","<p>Which five letters have final forms? Write each letter next to its final form.</p>","<p>כ ך · מ ם · נ ן · פ ף · צ ץ</p>"],
["Name every letter","<p>Name each letter, right to left:</p><ol class=\"heb-list\"><li>שלום</li><li>מלך</li><li>דוד</li><li>ישראל</li><li>צדק</li><li>ארץ</li></ol>","<ol><li>Shin, Lamed, Vav, Final Mem (shalom)</li><li>Mem, Lamed, Final Kaf (melekh)</li><li>Dalet, Vav, Dalet (David)</li><li>Yod, Sin, Resh, Alef, Lamed (Israel)</li><li>Tsade, Dalet, Qof (tsedeq, righteousness)</li><li>Alef, Resh, Final Tsade (erets, earth)</li></ol>"],
["Tell the look-alikes apart","<p>Write each pair and say the difference out loud: ב כ · ד ר · ה ח · ו ז · ם ס · שׂ שׁ. Then cover the table and name these: ח ה ת ר ד ך ס ם ז ו.</p>","<p>Het, He, Tav, Resh, Dalet, Final Kaf, Samekh, Final Mem, Zayin, Vav.</p>"],
["Hard or soft?","<p>Say each sound: בּ ב כּ כ פּ פ. Then say why the ב in <b>בַּיִת</b> has a dot but the ב in <b>דָּבָר</b> does not.</p>","<p>b, v, k, kh, p, f. In בַּיִת the ב starts the word, so it takes dagesh lene and is hard (b). In דָּבָר the ב comes right after a vowel, so it is soft (v): da-var.</p>"],
["Match the names","<p>Match each Hebrew name (consonants only) to its English name: Moses, Israel, Egypt, Jacob, Judah, Solomon, Pharaoh, Zion.</p><ol class=\"heb-list\"><li>יעקב</li><li>מצרים</li><li>שלמה</li><li>ציון</li><li>משה</li><li>פרעה</li><li>יהודה</li><li>ישראל</li></ol>","<ol><li>Jacob</li><li>Egypt</li><li>Solomon</li><li>Zion</li><li>Moses</li><li>Pharaoh</li><li>Judah</li><li>Israel</li></ol>"],
["Copy Genesis 1:1","<p>Copy <b>בראשית ברא אלהים את השמים ואת הארץ</b> by hand three times, naming each letter as you write it.</p>","<p>Bet Resh Alef Shin Yod Tav · Bet Resh Alef · Alef Lamed He Yod Final-Mem · Alef Tav · He Shin Mem Yod Final-Mem · Vav Alef Tav · He Alef Resh Final-Tsade.</p>"],
["Vocabulary","<p>Download this week's deck into Anki (or study it here) and review every day. You are done when you can read all the names at a glance.</p>",""]]
});

window.WEEKS.push({n:2,title:"Vowels",bbh:"BBH 2",drill:"bbh02",
goal:"Read any pointed word aloud: know every vowel sign, its class and length, and the vowel letters.",
grammar:`
<h4>Where the vowels came from</h4>
<p>For most of its history the Hebrew Bible was written with consonants only. Between about AD 600 and 1000, scholars called the <b>Masoretes</b> added dots and dashes (the <i>niqqud</i>) to preserve how the text was read aloud. They never changed a consonant; they only added marks around them.</p>

<h4>The vowel signs</h4>
<p>A vowel is read <b>after</b> the consonant it sits under (or over). Here they are on <b>ב</b>, grouped by class:</p>
<table><thead><tr><th>Class</th><th style="text-align:right">Long</th><th style="text-align:right">Short</th><th style="text-align:right">Very short</th></tr></thead><tbody>
<tr><td><b>a</b></td><td class="h">בָ</td><td class="h">בַ</td><td class="h">אֲ</td></tr>
<tr><td><b>e</b></td><td class="h">בֵ · בֵי</td><td class="h">בֶ</td><td class="h">אֱ</td></tr>
<tr><td><b>i</b></td><td class="h">בִי</td><td class="h">בִ</td><td></td></tr>
<tr><td><b>o</b></td><td class="h">בֹ · בוֹ</td><td class="h">בָ (qamets hatuf)</td><td class="h">אֳ</td></tr>
<tr><td><b>u</b></td><td class="h">בוּ</td><td class="h">בֻ</td><td></td></tr>
</tbody></table>
<table><thead><tr><th style="text-align:right">Sign</th><th>Name</th><th>Sound</th></tr></thead><tbody>
<tr><td class="h">בָ</td><td>Qamets</td><td>a as in "father"</td></tr>
<tr><td class="h">בַ</td><td>Patach</td><td>a as in "father"</td></tr>
<tr><td class="h">בֵ</td><td>Tsere</td><td>e as in "they"</td></tr>
<tr><td class="h">בֶ</td><td>Segol</td><td>e as in "bed"</td></tr>
<tr><td class="h">בִי · בִ</td><td>Hireq-yod · hireq</td><td>i as in "machine"</td></tr>
<tr><td class="h">בֹ · בוֹ</td><td>Holem · holem-vav</td><td>o as in "role"</td></tr>
<tr><td class="h">בוּ · בֻ</td><td>Shureq · qibbuts</td><td>u as in "rule"</td></tr>
<tr><td class="h">בְ</td><td>Sheva</td><td>a quick "e," or silent (Week 3)</td></tr>
<tr><td class="h">אֲ אֱ אֳ</td><td>Hateph patach, segol, qamets</td><td>quick a, e, o</td></tr>
</tbody></table>
<p>The three <b>hateph</b> ("hurried") vowels mostly appear under gutturals (א ה ח ע), which cannot take a plain vocal sheva: <b>אֱלֹהִים</b> ʾĕlōhîm, "God"; <b>אֲנִי</b> ʾănî, "I."</p>

<h4>Vowel letters</h4>
<p>Before the Masoretes, scribes already used three consonants to hint at vowels: <b>ה</b> at the end of a word (־ָה, ־ֶה), <b>ו</b> for o or u (וֹ, וּ), and <b>י</b> for i or e (ִי, ֵי). These are called <i>matres lectionis</i>, "mothers of reading." When they work as vowels, they are not pronounced as consonants: <b>תּוֹרָה</b> is to-ra, not to-v-ra-h.</p>

<h4>Two special cases</h4>
<p><b>Furtive patach.</b> A patach under a final <b>ח</b> or <b>ע</b> (or <b>הּ</b>) is said <i>before</i> the letter: <b>רוּחַ</b> ru-ach, "spirit"; <b>יְהוֹשֻׁעַ</b> ye-ho-shu-a.</p>
<p><b>Qamets hatuf.</b> The qamets sign usually says "a," but in a closed syllable without the stress it is a short "o": <b>כָּל־</b> kol, "all" (joined to the next word by a maqaf, so it has no stress of its own); <b>חָכְמָה</b> chokh-mah, "wisdom." Week 3 shows how to spot closed syllables.</p>

<h4>Examples</h4>
<table><tbody>
<tr><td class="h">שָׁלוֹם</td><td>sha-lom</td><td>peace</td></tr>
<tr><td class="h">אֱלֹהִים</td><td>e-lo-him</td><td>God</td></tr>
<tr><td class="h">מֶלֶךְ</td><td>me-lekh</td><td>king</td></tr>
<tr><td class="h">תּוֹרָה</td><td>to-rah</td><td>instruction, law</td></tr>
<tr><td class="h">בְּרֵאשִׁית</td><td>be-re-shit</td><td>in the beginning (the א is silent)</td></tr>
</tbody></table>`,
vocab:[
["אָב","father","av · plural אָבוֹת"],
["אֵם","mother","em · feminine"],
["אָח","brother","ach · plural אַחִים"],
["בֵּן","son","ben · plural בָּנִים · בֶּן־ \"son of\""],
["בַּת","daughter","bat · plural בָּנוֹת"],
["יוֹם","day","yom · plural יָמִים · הַיּוֹם today"],
["לַיְלָה","night","laylah · masculine despite the ־ָה"],
["מַיִם","water","mayim · plural in form"],
["אֵשׁ","fire","esh · usually feminine"],
["הַר","mountain, hill","har · plural הָרִים"],
["יָם","sea","yam · plural יַמִּים · also \"west\""],
["עִיר","city, town","ʿir · feminine · plural עָרִים"],
["בַּיִת","house, household","bayit · plural בָּתִּים · בֵּית־ \"house of\""],
["לֶחֶם","bread, food","lechem · בֵּית לֶחֶם Bethlehem"],
["דָּם","blood","dam"],
["עֵץ","tree, wood","ʿets · עֵץ הַחַיִּים the tree of life"],
["אוֹר","light","or · Gen 1:3"]],
hw:[
["Name the vowels","<p>Name every vowel and give its sound:</p><p class=\"big\">בָּ · בַּ · בֵּ · בֶּ · בִּי · בֹּ · בוּ · בֻּ · בְּ · אֲ · אֱ · אֳ</p>","<p>qamets a · patach a · tsere ey · segol e · hireq-yod i · holem o · shureq u · qibbuts u · sheva (quick e) · hateph patach (quick a) · hateph segol (quick e) · hateph qamets (quick o).</p>"],
["Read aloud and transliterate","<ol class=\"heb-list\"><li>אָב</li><li>בֵּן</li><li>יוֹם</li><li>לַיְלָה</li><li>מַיִם</li><li>עִיר</li><li>לֶחֶם</li><li>עֵץ</li><li>אוֹר</li><li>הַר</li></ol>","<ol><li>av</li><li>ben</li><li>yom</li><li>lay-lah</li><li>ma-yim</li><li>ʿir</li><li>le-chem</li><li>ʿets</li><li>or</li><li>har</li></ol>"],
["Find the vowel letters","<p>Which letters are vowel letters (not pronounced as consonants)?</p><ol class=\"heb-list\"><li>תּוֹרָה</li><li>אֱלֹהִים</li><li>קוֹל</li><li>דָּוִיד</li><li>שִׁירָה</li></ol>","<ol><li>ו (o) and final ה (a)</li><li>י (i)</li><li>ו (o)</li><li>י (i). The ו here is a real consonant v</li><li>י (i) and final ה (a)</li></ol>"],
["Furtive patach","<p>Read these, saying the patach before the last letter: <b>רוּחַ · מִזְבֵּחַ · יְהוֹשֻׁעַ</b></p>","<p>ru-ach (spirit), miz-be-ach (altar), ye-ho-shu-a (Joshua).</p>"],
["Last week's names, now with vowels","<p>Read and transliterate: <b>יִשְׂרָאֵל · מֹשֶׁה · אַבְרָהָם · יַעֲקֹב · שְׁלֹמֹה · יְרוּשָׁלַםִ</b></p>","<p>yis-ra-el · mo-sheh · av-ra-ham · ya-ʿa-qov · she-lo-moh · ye-ru-sha-la-yim (traditional reading).</p>"],
["Read Genesis 1:1 aloud","<p class=\"big\">בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ</p><p>Read it three times, slowly, then at normal speed.</p>","<p>be-re-shit ba-ra e-lo-him et hash-sha-ma-yim ve-et ha-a-rets.</p>"],
["Vocabulary","<p>Review this week's words every day. Say each one out loud: this week is about reading, not just recognizing.</p>",""]]
});

window.WEEKS.push({n:3,title:"Syllables and roots",bbh:"BBH 3",drill:"bbh03",
goal:"Divide words into syllables, tell vocal from silent sheva and dagesh forte from lene, and find the three-letter root.",
grammar:`
<h4>Syllable rules</h4>
<ul>
<li>Every syllable <b>starts with a consonant</b> and has <b>one vowel</b>. (The only exception is the word "and," וּ, at the start of a word.)</li>
<li>An <b>open</b> syllable ends in a vowel: the first syllable of <b>דָּ־בָר</b>. A <b>closed</b> syllable ends in a consonant: <b>בָר</b>.</li>
<li>The stress usually falls on the <b>last</b> syllable. A big exception is the <b>segolate</b> nouns, stressed on the first: <b>מֶ֫לֶךְ</b> ME-lekh, <b>אֶ֫רֶץ</b> E-rets.</li>
</ul>

<h4>Vocal or silent sheva?</h4>
<p>A sheva is <b>vocal</b> (a quick "e") when:</p>
<ol><li>it is under the first letter of a word: <b>בְּרִית</b> be-rit</li>
<li>it is the second of two shevas in a row: <b>יִשְׁמְרוּ</b> yish-me-ru</li>
<li>it is under a letter with dagesh forte: <b>דִּבְּרוּ</b> dib-be-ru</li>
<li>it follows a long vowel: <b>שֹׁמְרִים</b> sho-me-rim</li></ol>
<p>Otherwise it is <b>silent</b> and simply closes a syllable after a short vowel: <b>מִשְׁ־פָּט</b> mish-pat. A sheva at the end of a word is silent: <b>מֶלֶךְ</b>.</p>

<h4>Dagesh forte or lene?</h4>
<p>The same dot does two jobs. If it comes <b>right after a vowel</b>, it is <b>forte</b> and doubles the letter: <b>הַמֶּלֶךְ</b> ham-me-lekh. The doubled letter closes one syllable and opens the next. If it is in a begadkefat letter <b>not</b> after a vowel, it is <b>lene</b> and only makes it hard: <b>בְּרִית</b>, <b>מִשְׁפָּט</b> (the פּ follows a closed syllable).</p>

<h4>Examples</h4>
<table><tbody>
<tr><td class="h">בְּרֵאשִׁית</td><td>בְּ־רֵא־שִׁית</td><td>be-re-shit · vocal sheva, א silent</td></tr>
<tr><td class="h">יִשְׂרָאֵל</td><td>יִשְׂ־רָ־אֵל</td><td>yis-ra-el · silent sheva</td></tr>
<tr><td class="h">מִשְׁפָּט</td><td>מִשְׁ־פָּט</td><td>mish-pat · silent sheva, dagesh lene</td></tr>
<tr><td class="h">הַמֶּלֶךְ</td><td>הַמ־מֶ־לֶךְ</td><td>ham-me-lekh · dagesh forte</td></tr>
<tr><td class="h">דְּבָרִים</td><td>דְּ־בָ־רִים</td><td>de-va-rim · vocal sheva</td></tr>
</tbody></table>

<h4>Roots</h4>
<p>Most Hebrew words grow from a <b>root</b> of three consonants that carries the core meaning. Prefixes, suffixes and vowel patterns build words around it. Lexicons are arranged by root, so finding the root is how you look a word up.</p>
<table><tbody>
<tr><td class="h">שׁ־פ־ט</td><td><b>שָׁפַט</b> he judged · <b>שֹׁפֵט</b> a judge · <b>מִשְׁפָּט</b> justice</td></tr>
<tr><td class="h">מ־ל־ך</td><td><b>מָלַךְ</b> he reigned · <b>מֶלֶךְ</b> king</td></tr>
<tr><td class="h">ע־ב־ד</td><td><b>עָבַד</b> he served · <b>עֶבֶד</b> servant · <b>עֲבֹדָה</b> service</td></tr>
<tr><td class="h">ק־ד־שׁ</td><td><b>קָדַשׁ</b> he was holy · <b>קֹדֶשׁ</b> holiness · <b>קָדוֹשׁ</b> holy (Week 7)</td></tr>
</tbody></table>
<p>The prefix <b>מ</b> often makes a noun of place or result: <b>מִשְׁפָּט</b> "judgment," <b>מִזְבֵּחַ</b> "altar" (place of sacrifice, from ז־ב־ח).</p>
<p class="small muted">The maqaf (־) joins two words into one stress unit: <b>כָּל־הָאָרֶץ</b> "all the earth."</p>`,
vocab:[
["מֶלֶךְ","king","melekh · plural מְלָכִים · root מלך"],
["מָלַךְ","he reigned, became king","malakh · root מלך"],
["דָּבָר","word, thing, matter","davar · plural דְּבָרִים"],
["דִּבֶּר","he spoke","dibber · root דבר (Piel stem)"],
["שָׁפַט","he judged","shafat · root שׁפט"],
["שֹׁפֵט","judge","shofet · plural שֹׁפְטִים, the book of Judges"],
["מִשְׁפָּט","justice, judgment, custom","mishpat · root שׁפט"],
["עֶבֶד","servant, slave","ʿeved · root עבד"],
["עָבַד","he served, worked, worshipped","ʿavad"],
["עֲבֹדָה","work, service","ʿavodah"],
["קֹדֶשׁ","holiness, something holy","qodesh · קֹדֶשׁ הַקֳּדָשִׁים the Holy of Holies"],
["קָדַשׁ","he was holy","qadash · Piel קִדֵּשׁ \"sanctify\""],
["בֵּרַךְ","he blessed","berakh · root ברך (Piel)"],
["בְּרָכָה","blessing","berakhah"],
["זָכַר","he remembered","zakhar"],
["כָּתַב","he wrote","katav"],
["שָׁלוֹם","peace, wholeness, well-being","shalom · root שׁלם \"be complete\""]],
hw:[
["Divide into syllables","<p>Divide, mark each syllable open (O) or closed (C), and say the word:</p><ol class=\"heb-list\"><li>דָּבָר</li><li>מִשְׁפָּט</li><li>שָׁלוֹם</li><li>עֲבֹדָה</li><li>מֶלֶךְ</li><li>הַמֶּלֶךְ</li><li>יִשְׂרָאֵל</li><li>בְּרָכָה</li></ol>","<ol><li>דָּ־בָר: O, C (da-var)</li><li>מִשְׁ־פָּט: C, C (mish-pat)</li><li>שָׁ־לוֹם: O, C (sha-lom)</li><li>עֲ־בֹ־דָה: O, O, O (ʿa-vo-dah; final ה is a vowel letter)</li><li>מֶ־לֶךְ: O, C (ME-lekh, stress on the first)</li><li>הַמ־מֶ־לֶךְ: C, O, C (ham-me-lekh)</li><li>יִשְׂ־רָ־אֵל: C, O, C (yis-ra-el)</li><li>בְּ־רָ־כָה: O, O, O (be-ra-khah)</li></ol>"],
["Vocal or silent sheva?","<ol class=\"heb-list\"><li>בְּרִית</li><li>מִשְׁפָּט</li><li>יִשְׁמְרוּ (both shevas)</li><li>שֹׁמְרִים</li><li>דְּבָרִים</li><li>יִשְׁפְּטוּ (both)</li></ol>","<ol><li>vocal (start of word)</li><li>silent (closes מִשְׁ)</li><li>first silent, second vocal: yish-me-ru</li><li>vocal (after long holem)</li><li>vocal (start of word)</li><li>first silent, second vocal: yish-pe-tu</li></ol>"],
["Forte or lene?","<p>Is each dagesh forte (doubling) or lene (hardening)?</p><ol class=\"heb-list\"><li>בַּיִת (the בּ)</li><li>הַמֶּלֶךְ (the מּ)</li><li>מִשְׁפָּט (the פּ)</li><li>דִּבֶּר (the בּ)</li><li>הַשָּׁמַיִם (the שּׁ)</li><li>כָּתַב (the כּ)</li></ol>","<ol><li>lene: start of word</li><li>forte: after a vowel (מ is not begadkefat)</li><li>lene: after a closed syllable</li><li>forte: after a vowel, so it doubles: dib-ber</li><li>forte: hash-sha-ma-yim</li><li>lene: start of word</li></ol>"],
["Find the root","<ol class=\"heb-list\"><li>מִשְׁפָּט</li><li>עֲבֹדָה</li><li>מְלָכִים</li><li>דְּבָרִים</li><li>בְּרָכָה</li><li>מִזְבֵּחַ</li><li>כְּתוּבִים</li><li>שֹׁפְטִים</li></ol>","<ol><li>שׁפט</li><li>עבד</li><li>מלך</li><li>דבר</li><li>ברך</li><li>זבח (מ is a prefix)</li><li>כתב</li><li>שׁפט</li></ol>"],
["Read the Shema by syllables","<p class=\"big\">שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד</p><p>Deuteronomy 6:4. Divide each word into syllables and read it aloud.</p>","<p>shə-maʿ · yis-ra-el · (Adonai) · ʾe-lo-he-nu · (Adonai) · ʾe-chad. \"Hear, O Israel: the LORD our God, the LORD is one.\" יְהוָה is read Adonai; its vowels are a reminder of that, not its original pronunciation.</p>"],
["Vocabulary","<p>Learn the words in root families: say the root, then each word built from it.</p>",""]]
});

window.WEEKS.push({n:4,title:"Nouns: gender and number",bbh:"BBH 4",drill:"bbh04",
goal:"Recognize masculine and feminine, singular, plural and dual nouns, including the common irregular plurals.",
grammar:`
<h4>Endings</h4>
<table><thead><tr><th></th><th style="text-align:right">Singular</th><th style="text-align:right">Plural</th><th style="text-align:right">Dual</th></tr></thead><tbody>
<tr><td>Masculine</td><td class="h">סוּס</td><td class="h">סוּסִים</td><td class="h">יוֹמַיִם</td></tr>
<tr><td>Feminine</td><td class="h">סוּסָה</td><td class="h">סוּסוֹת</td><td class="h">יָדַיִם</td></tr>
</tbody></table>
<p>Masculine singular has no ending. Feminine singular usually ends in <b>־ָה</b> or <b>־ת</b> (<b>בְּרִית</b> covenant, <b>עֵת</b> time). The plural endings are <b>־ִים</b> (m) and <b>־וֹת</b> (f). The dual <b>־ַיִם</b> is used for things that come in pairs, mostly body parts (<b>עֵינַיִם</b> eyes, <b>רַגְלַיִם</b> feet) and pairs of time (<b>יוֹמַיִם</b> two days).</p>

<h4>Gender is grammar, not biology</h4>
<p>Every noun is masculine or feminine. Some feminine nouns have no ending: <b>אֶרֶץ</b> earth, <b>עִיר</b> city, <b>יָד</b> hand, <b>נֶפֶשׁ</b> soul. Endings can mislead in the plural: <b>אָבוֹת</b> "fathers" is masculine with ־וֹת, and <b>שָׁנִים</b> "years" is feminine with ־ִים. The singular and the words that agree with a noun tell you its gender.</p>

<h4>Vowels change in the plural</h4>
<p>Adding an ending moves the stress, and vowels far from the stress shorten: <b>דָּבָר → דְּבָרִים</b>. Segolate nouns take a new pattern: <b>מֶלֶךְ → מְלָכִים</b>. Learn these common irregular plurals as vocabulary:</p>
<table><tbody>
<tr><td class="h">אִישׁ → אֲנָשִׁים</td><td>man → men</td></tr>
<tr><td class="h">אִשָּׁה → נָשִׁים</td><td>woman → women</td></tr>
<tr><td class="h">בַּיִת → בָּתִּים</td><td>house → houses</td></tr>
<tr><td class="h">עִיר → עָרִים</td><td>city → cities</td></tr>
<tr><td class="h">יוֹם → יָמִים</td><td>day → days</td></tr>
<tr><td class="h">בֵּן → בָּנִים · בַּת → בָּנוֹת</td><td>son → sons · daughter → daughters</td></tr>
<tr><td class="h">רֹאשׁ → רָאשִׁים</td><td>head → heads</td></tr>
</tbody></table>

<h4>Plural in form, singular in meaning</h4>
<p>A few nouns are always plural in form: <b>שָׁמַיִם</b> heavens, <b>מַיִם</b> water, <b>פָּנִים</b> face. <b>אֱלֹהִים</b> is plural in form; with a singular verb it means the one God. In Genesis 1:1, <b>בָּרָא אֱלֹהִים</b>, the verb בָּרָא is singular: "God created." With plural words around it, it can mean "gods" (Psalm 82:1, the second אֱלֹהִים).</p>

<h4>Lexical form</h4>
<p>Dictionaries list a noun in its singular form (for most nouns, the masculine singular). So to look up <b>מְלָכִים</b> you find <b>מֶלֶךְ</b>.</p>`,
vocab:[
["אִישׁ","man, husband, each","ʾish · plural אֲנָשִׁים"],
["אִשָּׁה","woman, wife","ʾishshah · plural נָשִׁים"],
["אָדָם","man, humankind; Adam","ʾadam · no plural"],
["אֶרֶץ","earth, land","ʾerets · feminine · הָאָרֶץ the earth"],
["אֱלֹהִים","God; gods","ʾElohim · singular verb = God"],
["עַם","people","ʿam · plural עַמִּים"],
["גּוֹי","nation","goy · plural גּוֹיִם \"nations\""],
["יָד","hand; power","yad · feminine · dual יָדַיִם"],
["פָּנִים","face","panim · plural in form · לִפְנֵי \"before\""],
["עַיִן","eye; spring","ʿayin · feminine · dual עֵינַיִם"],
["לֵב","heart, mind","lev · also לֵבָב"],
["נֶפֶשׁ","soul, life, self","nefesh · feminine · also throat, appetite"],
["רוּחַ","spirit, wind, breath","ruach · usually feminine"],
["שֵׁם","name","shem · plural שֵׁמוֹת (Exodus)"],
["שָׁנָה","year","shanah · feminine · plural שָׁנִים"],
["דֶּרֶךְ","way, road","derekh · usually feminine"],
["שָׁמַיִם","heavens, sky","shamayim · plural in form"],
["כֹּהֵן","priest","kohen · plural כֹּהֲנִים"],
["רֶגֶל","foot","regel · feminine · dual רַגְלַיִם"]],
hw:[
["Parse gender and number","<p>Give gender and number for each (watch the tricky ones):</p><ol class=\"heb-list\"><li>סוּסוֹת</li><li>דְּבָרִים</li><li>תּוֹרָה</li><li>יָדַיִם</li><li>שָׁנִים</li><li>אָבוֹת</li><li>נָשִׁים</li><li>עֵינַיִם</li><li>מְלָכִים</li><li>בְּרִית</li></ol>","<ol><li>f. pl. (mares)</li><li>m. pl. (words)</li><li>f. sg. (law)</li><li>dual, f. (two hands)</li><li>f. pl. (years), feminine despite ־ִים</li><li>m. pl. (fathers), masculine despite ־וֹת</li><li>f. pl. (women)</li><li>dual, f. (eyes)</li><li>m. pl. (kings)</li><li>f. sg. (covenant), feminine ending ־ת</li></ol>"],
["Make it plural","<ol class=\"heb-list\"><li>אִישׁ</li><li>אִשָּׁה</li><li>יוֹם</li><li>בַּיִת</li><li>עִיר</li><li>בֵּן</li><li>בַּת</li><li>דָּבָר</li><li>מֶלֶךְ</li><li>שָׁנָה</li></ol>","<ol><li>אֲנָשִׁים</li><li>נָשִׁים</li><li>יָמִים</li><li>בָּתִּים</li><li>עָרִים</li><li>בָּנִים</li><li>בָּנוֹת</li><li>דְּבָרִים</li><li>מְלָכִים</li><li>שָׁנִים</li></ol>"],
["Translate into Hebrew","<p>sons · daughters · men · women · two hands · eyes · words · kings · years · nations</p>","<p>בָּנִים · בָּנוֹת · אֲנָשִׁים · נָשִׁים · יָדַיִם · עֵינַיִם · דְּבָרִים · מְלָכִים · שָׁנִים · גּוֹיִם</p>"],
["Nouns in Genesis 1:1","<p class=\"big\">בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ</p><p>Find the four nouns (ignore the little prefixes for now) and give gender and number. Why is \"God created\" right and not \"gods created\"?</p>","<p>רֵאשִׁית beginning (f. sg.) · אֱלֹהִים God (m. pl. in form) · שָׁמַיִם heavens (m. pl. in form) · אֶרֶץ earth (f. sg.). The verb בָּרָא is singular (3rd masc. sing.), so its subject is one God.</p>"],
["Vocabulary","<p>Learn each noun with its plural. Anki cards show the plural in the note.</p>",""]]
});
window.WEEKS.push({n:5,title:"The article and \"and\"",bbh:"BBH 5",drill:"bbh05",
goal:"Add \"the\" and \"and\" to any noun with the right vowel and dagesh, and recognize them in a verse.",
grammar:`
<h4>"The": הַ plus doubling</h4>
<p>Hebrew has no word for "a." A noun without the article is indefinite: <b>מֶלֶךְ</b> "a king." The definite article is <b>הַ</b> attached to the front, plus a <b>dagesh forte</b> in the next letter: <b>הַמֶּלֶךְ</b> ham-melekh, "the king"; <b>הַיּוֹם</b> hay-yom, "the day, today."</p>

<h4>When the next letter cannot double</h4>
<p>Gutturals (א ה ח ע) and ר refuse a dagesh forte, so the article changes:</p>
<table><tbody>
<tr><td class="h">הָ</td><td>before <b>א ע ר</b> the vowel lengthens</td><td class="h">הָאָרֶץ · הָעִיר · הָרֹאשׁ</td></tr>
<tr><td class="h">הַ</td><td>before <b>ה ח</b> it stays הַ, with no dagesh</td><td class="h">הַהוּא · הַחֹשֶׁךְ · הַחֶרֶב</td></tr>
<tr><td class="h">הֶ</td><td>before <b>חָ</b>, and before unstressed <b>הָ</b> or <b>עָ</b></td><td class="h">הֶחָכָם · הֶהָרִים · הֶעָרִים</td></tr>
</tbody></table>
<p>Compare <b>הָהָר</b> "the mountain" (stressed הָ, so הָ) with <b>הֶהָרִים</b> "the mountains" (stress moved to the end, so הֶ). A few short words also change their own vowel after the article: <b>אֶרֶץ → הָאָרֶץ</b>, <b>הַר → הָהָר</b>, <b>עַם → הָעָם</b>.</p>
<p>Letters with a sheva often drop the doubling: <b>הַיְלָדִים</b> "the children."</p>

<h4>"And": וְ</h4>
<table><tbody>
<tr><td class="h">וְ</td><td>normally</td><td class="h">וְשָׁלוֹם · וְעִיר</td></tr>
<tr><td class="h">וּ</td><td>before <b>ב מ פ</b> ("BuMP") and before a vocal sheva</td><td class="h">וּמֶלֶךְ · וּבַיִת · וּדְבַר</td></tr>
<tr><td class="h">וִי</td><td>before <b>יְ</b> (the yod's sheva disappears)</td><td class="h">וִיהוּדָה</td></tr>
<tr><td class="h">וַ וֶ וָ</td><td>before a hateph, the matching short vowel</td><td class="h">וַאֲנִי</td></tr>
<tr><td class="h">וֵ</td><td>before אֱלֹהִים the א goes silent</td><td class="h">וֵאלֹהִים</td></tr>
<tr><td class="h">וָ</td><td>sometimes in tight pairs, before the stressed syllable</td><td class="h">תֹהוּ וָבֹהוּ · טוֹב וָרָע</td></tr>
</tbody></table>
<p>After "and" a begadkefat letter loses its dagesh lene, because it now follows a vowel: <b>כֶּסֶף</b> kesef but <b>וְכֶסֶף</b> ve-khesef; <b>בַּיִת</b> but <b>וּבַיִת</b> u-vayit.</p>
<p class="small muted">The וַ of וַיֹּאמֶר "and he said" is a different form, the waw-consecutive, covered with the verb.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:1 <b>אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ</b> "the heavens and the earth": הַ + doubled שּׁ; הָ before א.</li>
<li>Genesis 1:2 <b>תֹהוּ וָבֹהוּ</b> "formless and void": וָ in a pair; ב soft after the vowel.</li>
<li>Genesis 2:9 <b>עֵץ הַדַּעַת טוֹב וָרָע</b> "the tree of the knowledge of good and evil."</li>
</ul>`,
vocab:[
["רֹאשׁ","head, top, chief","rosh · plural רָאשִׁים · הָרֹאשׁ"],
["אֹהֶל","tent","ʾohel · הָאֹהֶל"],
["חֶרֶב","sword","cherev · feminine · הַחֶרֶב"],
["עוֹלָם","eternity, long ago, forever","ʿolam · לְעוֹלָם forever"],
["עֵת","time","ʿet · feminine · בָּעֵת הַהִיא at that time"],
["אֶבֶן","stone","ʾeven · feminine · plural אֲבָנִים"],
["חֶסֶד","steadfast love, loyalty, kindness","chesed · covenant faithfulness"],
["שַׁעַר","gate","shaʿar"],
["קוֹל","voice, sound","qol"],
["כֶּסֶף","silver, money","kesef"],
["זָהָב","gold","zahav"],
["מָקוֹם","place","maqom · plural מְקֹמוֹת"],
["שָׂדֶה","field, open country","sadeh"],
["חֹדֶשׁ","month, new moon","chodesh"],
["הֵיכָל","palace, temple","hekhal"],
["חֹשֶׁךְ","darkness","choshekh · Gen 1:2"],
["אֱמֶת","truth, faithfulness","ʾemet · feminine"]],
hw:[
["Add the article","<ol class=\"heb-list\"><li>מֶלֶךְ</li><li>יוֹם</li><li>אָדָם</li><li>עִיר</li><li>רֹאשׁ</li><li>חֶרֶב</li><li>שַׁעַר</li><li>עַם</li><li>הַר</li><li>הָרִים</li><li>אֹהֶל</li><li>קוֹל</li></ol>","<ol><li>הַמֶּלֶךְ</li><li>הַיּוֹם</li><li>הָאָדָם</li><li>הָעִיר</li><li>הָרֹאשׁ</li><li>הַחֶרֶב</li><li>הַשַּׁעַר</li><li>הָעָם</li><li>הָהָר</li><li>הֶהָרִים</li><li>הָאֹהֶל</li><li>הַקּוֹל</li></ol>"],
["Add \"and\"","<ol class=\"heb-list\"><li>מֶלֶךְ</li><li>בַּיִת</li><li>דְּבַר</li><li>אֲנִי</li><li>יְהוּדָה</li><li>שָׁלוֹם</li><li>עִיר</li><li>כֶּסֶף</li></ol>","<ol><li>וּמֶלֶךְ</li><li>וּבַיִת (u-vayit)</li><li>וּדְבַר</li><li>וַאֲנִי</li><li>וִיהוּדָה</li><li>וְשָׁלוֹם</li><li>וְעִיר</li><li>וְכֶסֶף (ve-khesef)</li></ol>"],
["Translate into English","<ol class=\"heb-list\"><li>הַמֶּלֶךְ וְהַכֹּהֵן</li><li>הָאִישׁ וְהָאִשָּׁה</li><li>הַשָּׁמַיִם וְהָאָרֶץ</li><li>כֶּסֶף וְזָהָב</li><li>הָאוֹר וְהַחֹשֶׁךְ</li><li>טוֹב וָרָע</li><li>הָעָם</li><li>הַיּוֹם</li></ol>","<ol><li>the king and the priest</li><li>the man and the woman</li><li>the heavens and the earth</li><li>silver and gold</li><li>the light and the darkness</li><li>good and evil</li><li>the people</li><li>the day, today</li></ol>"],
["Translate into Hebrew","<p>the city and the mountain · the gate · the voice · the sword and the fire · the tent · the stone</p>","<p>הָעִיר וְהָהָר · הַשַּׁעַר · הַקּוֹל · הַחֶרֶב וְהָאֵשׁ · הָאֹהֶל · הָאֶבֶן</p>"],
["Genesis 1:1 again","<p class=\"big\">בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ</p><p>Find two articles and one \"and.\" Explain why the article is הַ in one word and הָ in the other.</p>","<p>Articles: הַשָּׁמַיִם (הַ + dagesh forte in שּׁ) and הָאָרֶץ (הָ, because א cannot double). \"And\": וְאֵת.</p>"],
["Vocabulary","<p>Practice each new noun with the article out loud: הָרֹאשׁ, הָאֹהֶל, הַחֶרֶב…</p>",""]]
});

window.WEEKS.push({n:6,title:"Prepositions",bbh:"BBH 6",drill:"bbh06",
goal:"Read prepositions in all three forms, attach בְּ לְ כְּ and מִן correctly, and spot the object marker אֵת.",
grammar:`
<h4>Three kinds</h4>
<ul>
<li><b>Independent</b> words: <b>אֶל</b> to, <b>עַל</b> on, <b>עִם</b> with, <b>עַד</b> until, <b>תַּחַת</b> under, <b>בֵּין</b> between.</li>
<li>Joined with a <b>maqaf</b> to the next word: <b>אֶל־הַמֶּלֶךְ</b> "to the king," <b>עַל־הָאָרֶץ</b> "on the earth."</li>
<li><b>Inseparable</b> prefixes: <b>בְּ</b> in, with, by · <b>לְ</b> to, for · <b>כְּ</b> like, as.</li>
</ul>

<h4>Attaching בְּ לְ כְּ</h4>
<table><tbody>
<tr><td>Normally with a sheva</td><td class="h">בְּבַיִת · לְמֶלֶךְ</td></tr>
<tr><td>Before a vocal sheva it becomes hireq (two shevas cannot start a word)</td><td class="h">לִשְׁלֹמֹה · בִּדְבַר</td></tr>
<tr><td>Before יְ the sheva drops and you get ִי</td><td class="h">לִיהוּדָה</td></tr>
<tr><td>Before a hateph, the matching short vowel</td><td class="h">כַּאֲשֶׁר · לֶאֱכֹל</td></tr>
<tr><td>Before אֱלֹהִים the א goes silent</td><td class="h">לֵאלֹהִים</td></tr>
<tr><td><b>With the article</b>, the ה drops out and the preposition takes its vowel (and dagesh)</td><td class="h">בַּבַּיִת · לַמֶּלֶךְ · בָּאָרֶץ · לָעָם</td></tr>
</tbody></table>
<p>So <b>בְּ + הַשָּׁמַיִם = בַּשָּׁמַיִם</b> "in the heavens," but <b>בְּשָׁמַיִם</b> would be "in heavens." The vowel under the preposition tells you if "the" is hiding there. One special case: <b>לַיהוָה</b> "to the LORD" has patach because the name is read Adonai.</p>

<h4>מִן "from"</h4>
<p>It can stand alone with a maqaf, <b>מִן־הָאָרֶץ</b>, or attach as <b>מִ</b> with the נ assimilated into a dagesh forte: <b>מִמֶּלֶךְ</b> "from a king," <b>מִשָּׁם</b> "from there." Before a guttural or ר it lengthens to <b>מֵ</b>: <b>מֵאֶרֶץ</b>, <b>מֵעִיר</b>. מִן also means "than" in comparisons (Week 7).</p>

<h4>The object marker אֵת</h4>
<p><b>אֵת</b> (with maqaf <b>אֶת־</b>) marks a <b>definite direct object</b>. It is not translated. In Genesis 1:1 it marks "the heavens" and "the earth" as what God created. A different word with the same spelling, <b>אֵת</b> II, means "with." You can tell them apart when they take endings (Week 9).</p>

<h4>Compound prepositions</h4>
<p>Some are built from a preposition plus a noun: <b>לִפְנֵי</b> "before" (literally "to the face of"), <b>מִפְּנֵי</b> "from before, because of," <b>בְּתוֹךְ</b> "in the midst of," <b>עַל־פְּנֵי</b> "over the surface of."</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:2 <b>וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם</b> "and the Spirit of God was hovering over the face of the waters."</li>
<li>Genesis 1:4 <b>וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ</b> "and God separated between the light and the darkness."</li>
<li>Genesis 1:5 <b>וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם</b> "and God called the light Day" (לְ + הָ = לָ).</li>
</ul>`,
vocab:[
["בְּ","in, with, by","inseparable · בַּ = in the"],
["לְ","to, for","inseparable · לַ = to the"],
["כְּ","like, as","inseparable · כַּאֲשֶׁר as, when"],
["מִן","from, out of; than","min · often מִ + dagesh, or מֵ"],
["אֶל","to, toward","ʾel · usually with maqaf אֶל־"],
["עַל","on, over, about, against","ʿal · עַל־פְּנֵי over the face of"],
["עִם","with","ʿim"],
["אֵת","[marks a definite direct object]","ʾet · אֶת־ with maqaf · not translated"],
["אֵת","with (II)","ʾet · אִתּוֹ with him"],
["עַד","until, as far as","ʿad · עַד־הַיּוֹם הַזֶּה to this day"],
["תַּחַת","under, instead of","tachat"],
["בֵּין","between","ben · בֵּין … וּבֵין between … and"],
["אַחַר","after, behind","ʾachar · also אַחֲרֵי"],
["לִפְנֵי","before, in front of","lifne · לְ + פְּנֵי \"face of\""],
["תּוֹךְ","midst, middle","tokh · בְּתוֹךְ in the midst of"],
["סָבִיב","around, all around","saviv"],
["נֶגֶד","in front of, opposite","neged · כְּנֶגְדּוֹ \"corresponding to him\" (Gen 2:18)"],
["לְמַעַן","for the sake of, so that","lemaʿan"]],
hw:[
["Attach the preposition","<ol class=\"heb-list\"><li>בְּ + בַּיִת</li><li>בְּ + הַבַּיִת</li><li>לְ + הַמֶּלֶךְ</li><li>בְּ + הָאָרֶץ</li><li>לְ + שְׁלֹמֹה</li><li>לְ + יְהוּדָה</li><li>כְּ + אֲשֶׁר</li><li>לְ + אֱלֹהִים</li><li>מִן + מֶלֶךְ</li><li>מִן + עִיר</li><li>מִן + שָׁם</li><li>לְ + הָעָם</li></ol>","<ol><li>בְּבַיִת in a house</li><li>בַּבַּיִת in the house</li><li>לַמֶּלֶךְ to the king</li><li>בָּאָרֶץ in the land</li><li>לִשְׁלֹמֹה to Solomon</li><li>לִיהוּדָה to Judah</li><li>כַּאֲשֶׁר as, when</li><li>לֵאלֹהִים to God</li><li>מִמֶּלֶךְ from a king</li><li>מֵעִיר from a city</li><li>מִשָּׁם from there</li><li>לָעָם to the people</li></ol>"],
["Translate into English","<ol class=\"heb-list\"><li>עַל־הָאָרֶץ</li><li>בַּשָּׁמַיִם</li><li>אֶל־הָעִיר</li><li>מִן־הָהָר</li><li>לִפְנֵי יְהוָה</li><li>תַּחַת הָעֵץ</li><li>עִם־הָעָם</li><li>עַד־הַיּוֹם</li><li>בְּתוֹךְ הָעִיר</li><li>בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ</li></ol>","<ol><li>on the earth</li><li>in the heavens</li><li>to the city</li><li>from the mountain</li><li>before the LORD</li><li>under the tree</li><li>with the people</li><li>until the day / until today</li><li>in the midst of the city</li><li>between the light and the darkness</li></ol>"],
["Translate into Hebrew","<p>in the house · to the king · from the city · on the earth · before the LORD · in the heavens</p>","<p>בַּבַּיִת · לַמֶּלֶךְ (or אֶל־הַמֶּלֶךְ) · מִן־הָעִיר (or מֵהָעִיר) · עַל־הָאָרֶץ (or בָּאָרֶץ) · לִפְנֵי יְהוָה · בַּשָּׁמַיִם</p>"],
["Find the object marker","<p>In Genesis 1:1 and in Genesis 1:4 <b>וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב</b> (\"and God saw the light, that it was good\"), what does אֵת / אֶת־ mark?</p>","<p>Gen 1:1: הַשָּׁמַיִם and הָאָרֶץ, the things God created. Gen 1:4: הָאוֹר, the thing God saw. Each is definite (it has the article), which is why אֵת appears.</p>"],
["Read Genesis 1:2b–1:5a","<p class=\"big\">וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם</p><p class=\"big\">וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ</p><p class=\"big\">וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם</p><p>Gloss each preposition and article.</p>","<p>עַל־פְּנֵי over the face of · הַמָּיִם the waters · בֵּין … וּבֵין between … and · הָאוֹר the light · הַחֹשֶׁךְ the darkness · לָאוֹר to/for the light (לְ + הָ). \"And the Spirit of God was hovering over the face of the waters… and God separated between the light and the darkness… and God called the light Day.\"</p>"],
["Vocabulary","<p>Say each preposition with a noun you know: עַל־הָהָר, אֶל־הָעִיר, תַּחַת הָעֵץ.</p>",""]]
});

window.WEEKS.push({n:7,title:"Adjectives",bbh:"BBH 7",drill:"bbh07",
goal:"Inflect adjectives and tell the three uses apart: describing, stating and standing alone.",
grammar:`
<h4>Forms</h4>
<p>Adjectives take the same endings as nouns and agree with their noun in gender and number:</p>
<table><thead><tr><th></th><th style="text-align:right">m. sg.</th><th style="text-align:right">f. sg.</th><th style="text-align:right">m. pl.</th><th style="text-align:right">f. pl.</th></tr></thead><tbody>
<tr><td>good</td><td class="h">טוֹב</td><td class="h">טוֹבָה</td><td class="h">טוֹבִים</td><td class="h">טוֹבוֹת</td></tr>
<tr><td>great</td><td class="h">גָּדוֹל</td><td class="h">גְּדוֹלָה</td><td class="h">גְּדוֹלִים</td><td class="h">גְּדֹלוֹת</td></tr>
<tr><td>bad</td><td class="h">רַע</td><td class="h">רָעָה</td><td class="h">רָעִים</td><td class="h">רָעוֹת</td></tr>
<tr><td>many</td><td class="h">רַב</td><td class="h">רַבָּה</td><td class="h">רַבִּים</td><td class="h">רַבּוֹת</td></tr>
</tbody></table>
<p>Like nouns, a qamets far from the stress reduces (<b>גָּדוֹל → גְּדוֹלָה</b>), and some adjectives double their last letter before an ending (<b>רַב → רַבִּים</b>). Spelling varies: <b>גְּדֹלוֹת</b> or <b>גְּדֹלוֹת</b>.</p>

<h4>1. Describing (attributive)</h4>
<p>The adjective comes <b>after</b> the noun and matches it in gender, number <b>and definiteness</b>:</p>
<p><b>אִישׁ טוֹב</b> "a good man" · <b>הָאִישׁ הַטּוֹב</b> "the good man" · <b>הָעִיר הַגְּדוֹלָה</b> "the great city"</p>

<h4>2. Stating (predicate)</h4>
<p>The adjective agrees in gender and number but <b>never has the article</b>. It usually comes first. Hebrew needs no word for "is":</p>
<p><b>טוֹב הָאִישׁ</b> or <b>הָאִישׁ טוֹב</b> "the man is good" · <b>קָדוֹשׁ הַיּוֹם</b> "the day is holy" (Nehemiah 8:10)</p>
<div class="note">The test: if the noun has the article and the adjective doesn't, it's a statement.</div>

<h4>3. Standing alone (substantive)</h4>
<p>An adjective can act as a noun: <b>הַצַּדִּיק</b> "the righteous one," <b>רָשָׁע</b> "a wicked person," <b>הַזְּקֵנִים</b> "the elders."</p>

<h4>Comparing with מִן</h4>
<p>Hebrew has no "-er" ending. It says "good from" for "better than": <b>טוֹב … מִן</b>. The superlative uses the article (<b>הַקָּטָן</b> "the youngest," 1 Samuel 16:11) or a phrase like <b>קֹדֶשׁ הַקֳּדָשִׁים</b> "the holiest place." <b>מְאֹד</b> means "very."</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:31 <b>וְהִנֵּה־טוֹב מְאֹד</b> "and behold, it was very good."</li>
<li>Genesis 2:18 <b>לֹא־טוֹב הֱיוֹת הָאָדָם לְבַדּוֹ</b> "it is not good for the man to be alone" (predicate).</li>
<li>Isaiah 6:3 <b>קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ יְהוָה צְבָאוֹת</b> "Holy, holy, holy is the LORD of hosts" (predicate, repeated for emphasis).</li>
<li>Psalm 118:8 <b>טוֹב לַחֲסוֹת בַּיהוָה מִבְּטֹחַ בָּאָדָם</b> "It is better to take refuge in the LORD than to trust in man."</li>
</ul>`,
vocab:[
["טוֹב","good","tov · also \"good thing, goodness\""],
["רַע","bad, evil","raʿ · רָעָה also \"evil, disaster\""],
["גָּדוֹל","great, big","gadol"],
["קָטָן","small, young","qatan · also spelled קָטֹן"],
["קָדוֹשׁ","holy","qadosh · plural קְדֹשִׁים"],
["רַב","many, much, great","rav · plural רַבִּים"],
["חַי","living, alive","chay · plural חַיִּים also \"life\""],
["צַדִּיק","righteous, just","tsaddiq"],
["רָשָׁע","wicked, guilty","rashaʿ"],
["זָקֵן","old; elder","zaqen · plural זְקֵנִים elders"],
["חָכָם","wise, skilled","chakham"],
["יָשָׁר","upright, straight","yashar"],
["חָזָק","strong, firm","chazaq"],
["אַחֵר","other, another","ʾacher · plural אֲחֵרִים"],
["חָדָשׁ","new","chadash"],
["קָרוֹב","near","qarov"],
["רָחוֹק","far, distant","rachoq"],
["מְאֹד","very; strength","meʾod · טוֹב מְאֹד very good"]],
hw:[
["Four forms","<p>Write m. sg., f. sg., m. pl., f. pl.:</p><p>טוֹב · גָּדוֹל · צַדִּיק · חָכָם</p>","<p>טוֹב טוֹבָה טוֹבִים טוֹבוֹת · גָּדוֹל גְּדוֹלָה גְּדוֹלִים גְּדֹלוֹת · צַדִּיק צַדִּיקָה צַדִּיקִים צַדִּיקוֹת · חָכָם חֲכָמָה חֲכָמִים חֲכָמוֹת (the qamets reduces to a hateph under ח)</p>"],
["Describing, stating or alone?","<p>Label each and translate:</p><ol class=\"heb-list\"><li>הָאִישׁ הַטּוֹב</li><li>טוֹב הָאִישׁ</li><li>הָעִיר הַגְּדוֹלָה</li><li>גְּדוֹלָה הָעִיר</li><li>אֲנָשִׁים רַבִּים</li><li>הַצַּדִּיק</li><li>קָדוֹשׁ יְהוָה</li><li>הַמֶּלֶךְ זָקֵן</li></ol>","<ol><li>describing: the good man</li><li>stating: the man is good</li><li>describing: the great city</li><li>stating: the city is great</li><li>describing: many men</li><li>alone: the righteous one</li><li>stating: the LORD is holy</li><li>stating: the king is old</li></ol>"],
["Translate into Hebrew","<p>a good man · the good woman · the woman is good · the great cities · the holy place · many peoples · the wise king</p>","<p>אִישׁ טוֹב · הָאִשָּׁה הַטּוֹבָה · טוֹבָה הָאִשָּׁה (or הָאִשָּׁה טוֹבָה) · הֶעָרִים הַגְּדֹלוֹת (עִיר is feminine; note הֶ before unstressed עָ) · הַמָּקוֹם הַקָּדוֹשׁ · עַמִּים רַבִּים · הַמֶּלֶךְ הֶחָכָם</p>"],
["Read three verses","<p class=\"big\">וְהִנֵּה־טוֹב מְאֹד</p><p class=\"big\">לֹא־טוֹב הֱיוֹת הָאָדָם לְבַדּוֹ</p><p class=\"big\">קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ יְהוָה צְבָאוֹת</p><p>Genesis 1:31, Genesis 2:18, Isaiah 6:3. Is each adjective describing or stating?</p>","<p>All three are stating (predicate): \"behold, it was very good\"; \"it is not good that the man should be alone\" (הֱיוֹת \"to be,\" לְבַדּוֹ \"by himself\"); \"Holy, holy, holy is the LORD of hosts.\"</p>"],
["Vocabulary","<p>Learn adjectives in pairs of opposites: טוֹב/רַע, גָּדוֹל/קָטָן, צַדִּיק/רָשָׁע, קָרוֹב/רָחוֹק.</p>",""]]
});

window.WEEKS.push({n:8,title:"Pronouns and demonstratives",bbh:"BBH 8",drill:"bbh08",
goal:"Know the personal pronouns by heart, use \"this/that\" both ways, and ask who, what and why.",
grammar:`
<h4>Personal pronouns</h4>
<table><thead><tr><th></th><th style="text-align:right">Singular</th><th></th><th style="text-align:right">Plural</th><th></th></tr></thead><tbody>
<tr><td>1st</td><td class="h">אֲנִי · אָנֹכִי</td><td>I</td><td class="h">אֲנַחְנוּ</td><td>we</td></tr>
<tr><td>2nd m.</td><td class="h">אַתָּה</td><td>you</td><td class="h">אַתֶּם</td><td>you all</td></tr>
<tr><td>2nd f.</td><td class="h">אַתְּ</td><td>you</td><td class="h">אַתֵּן</td><td>you all</td></tr>
<tr><td>3rd m.</td><td class="h">הוּא</td><td>he, it</td><td class="h">הֵם · הֵמָּה</td><td>they</td></tr>
<tr><td>3rd f.</td><td class="h">הִיא</td><td>she, it</td><td class="h">הֵנָּה · הֵן</td><td>they</td></tr>
</tbody></table>
<p>They are the subject of a sentence, often with no verb: <b>אֲנִי יְהוָה</b> "I am the LORD" (Exodus 6:2); <b>אַתָּה הָאִישׁ</b> "You are the man!" (2 Samuel 12:7). With a verb they add emphasis, since the verb already shows the person. In the Torah "she" is often written <b>הִוא</b> but read hi.</p>

<h4>This, that, these, those</h4>
<table><tbody>
<tr><td>near</td><td class="h">זֶה · זֹאת · אֵלֶּה</td><td>this (m) · this (f) · these</td></tr>
<tr><td>far</td><td class="h">הַהוּא · הַהִיא · הָהֵם · הָהֵמָּה · הָהֵנָּה</td><td>that (m · f) · those</td></tr>
</tbody></table>
<p>Demonstratives work like adjectives. <b>Describing:</b> after the noun, both with the article: <b>הָאִישׁ הַזֶּה</b> "this man," <b>בַּיּוֹם הַהוּא</b> "on that day," <b>בַּיָּמִים הָהֵם</b> "in those days." <b>Stating:</b> first, without the article: <b>זֶה הָאִישׁ</b> "this is the man," <b>אֵלֶּה הַדְּבָרִים</b> "these are the words" (Deuteronomy 1:1).</p>

<h4>Questions</h4>
<ul>
<li><b>מִי</b> who? <b>מִי־אָתְּ</b> "Who are you?" (Ruth 3:9)</li>
<li><b>מָה</b> what? Usually <b>מַה־</b> with a doubled next letter: <b>מַה־שְּׁמוֹ</b> "What is his name?" (Exodus 3:13)</li>
<li><b>לָמָּה</b> why? (literally "for what")</li>
<li><b>הֲ</b> turns a sentence into a yes/no question: <b>הֲשֹׁמֵר אָחִי אָנֹכִי</b> "Am I my brother's keeper?" (Genesis 4:9). Don't confuse it with the article: הֲ has a hateph and no doubling.</li>
</ul>

<h4>The relative אֲשֶׁר</h4>
<p><b>אֲשֶׁר</b> means "who, which, that" and never changes form. Exodus 20:2: <b>אָנֹכִי יְהוָה אֱלֹהֶיךָ אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם</b> "I am the LORD your God, who brought you out of the land of Egypt."</p>`,
vocab:[
["אֲנִי","I","ʾani"],
["אָנֹכִי","I","ʾanokhi · older form, Ex 20:2"],
["אַתָּה","you (m. sg.)","ʾattah"],
["אַתְּ","you (f. sg.)","ʾatt"],
["הוּא","he, it; that","hu"],
["הִיא","she, it; that","hi"],
["אֲנַחְנוּ","we","ʾanachnu"],
["אַתֶּם","you (m. pl.)","ʾattem"],
["אַתֵּן","you (f. pl.)","ʾatten · rare"],
["הֵם","they (m.); those","hem · also הֵמָּה"],
["הֵנָּה","they (f.); those","hennah · also הֵן"],
["זֶה","this (m.)","zeh"],
["זֹאת","this (f.)","zot"],
["אֵלֶּה","these","ʾelleh"],
["מִי","who?","mi"],
["מָה","what?","mah · usually מַה־"],
["לָמָּה","why?","lammah"],
["אֲשֶׁר","who, which, that","ʾasher · never changes"],
["הֲ","[yes/no question]","ha- · prefix"]],
hw:[
["Write the pronouns","<p>From memory: I, you (m), you (f), he, she, we, you all (m), you all (f), they (m), they (f).</p>","<p>אֲנִי / אָנֹכִי · אַתָּה · אַתְּ · הוּא · הִיא · אֲנַחְנוּ · אַתֶּם · אַתֵּן · הֵם / הֵמָּה · הֵנָּה / הֵן</p>"],
["Translate the verbless sentences","<ol class=\"heb-list\"><li>אֲנִי יְהוָה</li><li>אַתָּה הָאִישׁ</li><li>הוּא מֶלֶךְ גָּדוֹל</li><li>אֲנַחְנוּ עֲבָדִים</li><li>מִי אַתָּה</li><li>הִיא הָעִיר הַגְּדוֹלָה</li></ol>","<ol><li>I am the LORD.</li><li>You are the man.</li><li>He is a great king.</li><li>We are servants.</li><li>Who are you?</li><li>She/it is the great city. (עִיר is feminine, so הִיא)</li></ol>"],
["Near and far","<ol class=\"heb-list\"><li>הָאִישׁ הַזֶּה</li><li>הָאִישׁ הַהוּא</li><li>הָאִשָּׁה הַזֹּאת</li><li>בַּיָּמִים הָהֵם</li><li>הַדְּבָרִים הָאֵלֶּה</li><li>זֶה הַיּוֹם</li><li>אֵלֶּה הַדְּבָרִים</li><li>זֹאת הָאָרֶץ</li></ol>","<ol><li>this man</li><li>that man</li><li>this woman</li><li>in those days</li><li>these words</li><li>this is the day</li><li>these are the words</li><li>this is the land</li></ol>"],
["Translate into Hebrew","<p>this city · that day · these words · this is the man · who is the king? · what is his name?</p>","<p>הָעִיר הַזֹּאת (עִיר is feminine) · הַיּוֹם הַהוּא · הַדְּבָרִים הָאֵלֶּה · זֶה הָאִישׁ · מִי הַמֶּלֶךְ · מַה־שְּׁמוֹ</p>"],
["Read Exodus 20:2","<p class=\"big\">אָנֹכִי יְהוָה אֱלֹהֶיךָ אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם מִבֵּית עֲבָדִים</p><p>Gloss each word you know. Use these for the rest: אֱלֹהֶיךָ \"your God\"; הוֹצֵאתִיךָ \"I brought you out\"; עֲבָדִים \"slaves.\"</p>","<p>אָנֹכִי I (am) · יְהוָה the LORD · אֱלֹהֶיךָ your God · אֲשֶׁר who · הוֹצֵאתִיךָ I brought you out · מֵאֶרֶץ from the land of · מִצְרַיִם Egypt · מִבֵּית from the house of · עֲבָדִים slaves. \"I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.\"</p>"],
["Vocabulary","<p>Drill the pronouns both directions until you can say all ten in under 20 seconds.</p>",""]]
});
window.WEEKS.push({n:9,title:"Pronoun suffixes",bbh:"BBH 9",drill:"bbh09",
goal:"Read \"my, your, his…\" on nouns and \"to me, with him…\" on prepositions.",
grammar:`
<h4>Possessive endings</h4>
<p>"My horse" is one word: <b>סוּסִי</b>. Singular nouns take one set of endings; plural nouns take a set with a <b>yod</b> (often silent):</p>
<table><thead><tr><th></th><th style="text-align:right">one horse</th><th style="text-align:right">horses</th></tr></thead><tbody>
<tr><td>my</td><td class="h">סוּסִי</td><td class="h">סוּסַי</td></tr>
<tr><td>your (m. sg.)</td><td class="h">סוּסְךָ</td><td class="h">סוּסֶיךָ</td></tr>
<tr><td>your (f. sg.)</td><td class="h">סוּסֵךְ</td><td class="h">סוּסַיִךְ</td></tr>
<tr><td>his</td><td class="h">סוּסוֹ</td><td class="h">סוּסָיו</td></tr>
<tr><td>her</td><td class="h">סוּסָהּ</td><td class="h">סוּסֶיהָ</td></tr>
<tr><td>our</td><td class="h">סוּסֵנוּ</td><td class="h">סוּסֵינוּ</td></tr>
<tr><td>your (m. pl.)</td><td class="h">סוּסְכֶם</td><td class="h">סוּסֵיכֶם</td></tr>
<tr><td>your (f. pl.)</td><td class="h">סוּסְכֶן</td><td class="h">סוּסֵיכֶן</td></tr>
<tr><td>their (m.)</td><td class="h">סוּסָם</td><td class="h">סוּסֵיהֶם</td></tr>
<tr><td>their (f.)</td><td class="h">סוּסָן</td><td class="h">סוּסֵיהֶן</td></tr>
</tbody></table>
<p>The dot in the final ה of <b>סוּסָהּ</b> is a <b>mappiq</b>: it tells you the ה is a real consonant ("her"), not a vowel letter. A noun with a suffix is definite: "my horse," never "a horse of mine."</p>

<h4>How nouns change</h4>
<ul>
<li>Feminine ־ָה becomes ־ָת: <b>תּוֹרָה → תּוֹרָתוֹ</b> "his law" (Psalm 1:2).</li>
<li>Vowels reduce as the stress moves: <b>דָּבָר → דְּבָרִי</b>, <b>שֵׁם → שְׁמוֹ</b>, but <b>שִׁמְךָ</b> "your name."</li>
<li>Segolates go back to a one-syllable base: <b>מֶלֶךְ → מַלְכִּי</b> "my king."</li>
<li>Some short nouns add ־ִי־: <b>אָב → אָבִי, אָבִיו</b>; <b>אָח → אָחִי</b>; <b>פֶּה → פִּי</b>.</li>
<li>Nouns with a doubled last letter show it: <b>עַם → עַמִּי</b>, <b>לֵב → לִבִּי</b>.</li>
<li><b>אֱלֹהִים</b> takes plural-noun endings: <b>אֱלֹהַי</b> my God, <b>אֱלֹהֶיךָ</b> your God, <b>אֱלֹהֵינוּ</b> our God.</li>
</ul>

<h4>Prepositions take the same endings</h4>
<table><thead><tr><th></th><th style="text-align:right">לְ to, for</th><th style="text-align:right">בְּ in</th><th style="text-align:right">אֵת (object)</th><th style="text-align:right">עִם with</th></tr></thead><tbody>
<tr><td>me</td><td class="h">לִי</td><td class="h">בִּי</td><td class="h">אֹתִי</td><td class="h">עִמִּי</td></tr>
<tr><td>you (m)</td><td class="h">לְךָ</td><td class="h">בְּךָ</td><td class="h">אֹתְךָ</td><td class="h">עִמְּךָ</td></tr>
<tr><td>him</td><td class="h">לוֹ</td><td class="h">בּוֹ</td><td class="h">אֹתוֹ</td><td class="h">עִמּוֹ</td></tr>
<tr><td>her</td><td class="h">לָהּ</td><td class="h">בָּהּ</td><td class="h">אֹתָהּ</td><td class="h">עִמָּהּ</td></tr>
<tr><td>us</td><td class="h">לָנוּ</td><td class="h">בָּנוּ</td><td class="h">אֹתָנוּ</td><td class="h">עִמָּנוּ</td></tr>
<tr><td>them (m)</td><td class="h">לָהֶם</td><td class="h">בָּהֶם</td><td class="h">אֹתָם</td><td class="h">עִמָּם</td></tr>
</tbody></table>
<p>Watch the pair <b>אֹתוֹ</b> "him" (object marker) and <b>אִתּוֹ</b> "with him." <b>אֶל</b> and <b>עַל</b> take the plural-noun endings: <b>אֵלַי</b> to me, <b>אֵלָיו</b> to him, <b>עָלָיו</b> on him. <b>מִן</b> doubles up: <b>מִמֶּנִּי</b> from me, <b>מִמֶּנּוּ</b> from him (or from us).</p>
<p><b>עִמָּנוּ אֵל</b> "God is with us" (Isaiah 7:14) is Immanuel: עִם + "us" + אֵל.</p>

<h4>Having: יֵשׁ לִי</h4>
<p>Hebrew has no verb "to have." It says "there is to me": <b>יֵשׁ לִי</b> "I have," <b>אֵין לִי</b> "I don't have."</p>

<h4>In real verses</h4>
<ul>
<li>Psalm 23:1 <b>יְהוָה רֹעִי לֹא אֶחְסָר</b> "The LORD is my shepherd; I shall not want."</li>
<li>Genesis 12:1 <b>לֶךְ־לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ וּמִבֵּית אָבִיךָ</b> "Go from your land, from your kindred and from your father's house."</li>
<li>Ruth 1:16 <b>עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי</b> "Your people, my people; your God, my God."</li>
</ul>`,
vocab:[
["לֹא","not","lo · negates statements"],
["אַל","not, do not","ʾal · with commands and wishes"],
["כִּי","for, because, that, when","ki · also \"indeed\""],
["גַּם","also, even","gam"],
["כֹּל","all, every, whole","kol · usually כָּל־ (kol)"],
["עוֹד","still, yet, again","ʿod · עוֹדֶנּוּ he is still"],
["עַתָּה","now","ʿattah · וְעַתָּה and now"],
["שָׁם","there","sham · שָׁמָּה to there"],
["כֵּן","so, thus; right","ken · עַל־כֵּן therefore"],
["כֹּה","thus, so","koh · כֹּה אָמַר יְהוָה thus says the LORD"],
["אִם","if","ʾim · also introduces questions and oaths"],
["רַק","only","raq"],
["אַךְ","surely, only","ʾakh"],
["יֵשׁ","there is, there are","yesh · יֵשׁ לִי I have"],
["אַיִן","there is not","ʾayin · usually אֵין"],
["הִנֵּה","behold!, here is","hinneh · הִנְנִי here I am"],
["אָז","then","ʾaz"],
["פֹּה","here","poh"]],
hw:[
["The סוּס paradigm","<p>Write all ten forms of \"horse\" with endings, singular and plural, from memory.</p>","<p>See the table above: סוּסִי, סוּסְךָ, סוּסֵךְ, סוּסוֹ, סוּסָהּ, סוּסֵנוּ, סוּסְכֶם, סוּסְכֶן, סוּסָם, סוּסָן · סוּסַי, סוּסֶיךָ, סוּסַיִךְ, סוּסָיו, סוּסֶיהָ, סוּסֵינוּ, סוּסֵיכֶם, סוּסֵיכֶן, סוּסֵיהֶם, סוּסֵיהֶן.</p>"],
["Parse the suffix","<p>Give the noun and the owner:</p><ol class=\"heb-list\"><li>שְׁמוֹ</li><li>יָדְךָ</li><li>עַמִּי</li><li>אָבִיו</li><li>אֱלֹהֵינוּ</li><li>תּוֹרָתוֹ</li><li>בֵּיתוֹ</li><li>עֲבָדָיו</li><li>אַרְצְךָ</li><li>דְּבָרַי</li></ol>","<ol><li>שֵׁם name · his</li><li>יָד hand · your (m. sg.)</li><li>עַם people · my</li><li>אָב father · his</li><li>אֱלֹהִים God · our</li><li>תּוֹרָה law · his</li><li>בַּיִת house · his</li><li>עֲבָדִים servants (plural) · his</li><li>אֶרֶץ land · your (m. sg.)</li><li>דְּבָרִים words (plural) · my</li></ol>"],
["Add the suffix","<p>my king · his people · our God · your (m. sg.) name · his hand · my words · their (m.) fathers</p>","<p>מַלְכִּי · עַמּוֹ · אֱלֹהֵינוּ · שִׁמְךָ · יָדוֹ · דְּבָרַי · אֲבוֹתָם</p>"],
["Prepositions with endings","<p>Translate:</p><ol class=\"heb-list\"><li>לִי</li><li>לוֹ</li><li>לָהֶם</li><li>עִמּוֹ</li><li>אִתּוֹ</li><li>אֹתוֹ</li><li>אֵלָיו</li><li>בָּהּ</li><li>אֹתָם</li><li>יֵשׁ לָנוּ</li></ol>","<ol><li>to/for me</li><li>to/for him</li><li>to/for them</li><li>with him</li><li>with him (אֵת II)</li><li>him (object)</li><li>to him</li><li>in her/it</li><li>them (object)</li><li>we have</li></ol>"],
["Read Psalm 23:1 and Genesis 12:1","<p class=\"big\">יְהוָה רֹעִי לֹא אֶחְסָר</p><p class=\"big\">לֶךְ־לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ וּמִבֵּית אָבִיךָ</p><p>Find every suffix. Helps: רֹעֶה shepherd · אֶחְסָר I lack · לֶךְ go! · מוֹלֶדֶת kindred.</p>","<p>רֹעִי my shepherd · לְךָ for yourself (\"go, you\") · מֵאַרְצְךָ from your land · וּמִמּוֹלַדְתְּךָ and from your kindred · אָבִיךָ your father. Every suffix in Gen 12:1 is 2nd masc. sing.: God is speaking to Abram.</p>"],
["Vocabulary","<p>This week's words are the little words that hold sentences together. Learn them well: they appear thousands of times.</p>",""]]
});

window.WEEKS.push({n:10,title:"The construct chain",bbh:"BBH 10",drill:"bbh10",
goal:"Read \"X of Y\" phrases, recognize construct forms, and know when a chain is definite.",
grammar:`
<h4>"Of" without a word for "of"</h4>
<p>Hebrew puts two nouns side by side: <b>דְּבַר יְהוָה</b> "the word of the LORD." The first noun is in the <b>construct</b> form (it often shortens); the last is in the normal <b>absolute</b> form. The two are said as one unit, often joined by a maqaf.</p>

<h4>Definite or not</h4>
<p>Only the <b>last</b> noun can be definite, and it decides for the whole chain. The construct noun never takes the article.</p>
<table><tbody>
<tr><td class="h">בֵּית הַמֶּלֶךְ</td><td>the house of the king (article)</td></tr>
<tr><td class="h">מֶלֶךְ יִשְׂרָאֵל</td><td>the king of Israel (a name is definite)</td></tr>
<tr><td class="h">בֵּית אָבִיךָ</td><td>your father's house (a suffix is definite)</td></tr>
<tr><td class="h">בֶּן־מֶלֶךְ</td><td>a son of a king (indefinite)</td></tr>
</tbody></table>

<h4>Construct forms</h4>
<table><thead><tr><th></th><th style="text-align:right">absolute</th><th style="text-align:right">construct</th></tr></thead><tbody>
<tr><td>m. sg.: vowels shorten</td><td class="h">דָּבָר</td><td class="h">דְּבַר</td></tr>
<tr><td>f. sg.: ־ָה → ־ַת</td><td class="h">תּוֹרָה</td><td class="h">תּוֹרַת</td></tr>
<tr><td>m. pl.: ־ִים → ־ֵי</td><td class="h">בָּנִים</td><td class="h">בְּנֵי</td></tr>
<tr><td>f. pl.: ־וֹת stays</td><td class="h">בָּנוֹת</td><td class="h">בְּנוֹת</td></tr>
<tr><td>dual: ־ַיִם → ־ֵי</td><td class="h">עֵינַיִם</td><td class="h">עֵינֵי</td></tr>
</tbody></table>
<p>Irregular construct forms to know: <b>בַּיִת → בֵּית</b>, <b>אָב → אֲבִי</b>, <b>אָח → אֲחִי</b>, <b>פֶּה → פִּי</b>, <b>אִשָּׁה → אֵשֶׁת</b>, <b>כֹּל → כָּל־</b>, <b>בֵּן → בֶּן־</b>, <b>מַיִם → מֵי</b>, <b>שָׁנָה → שְׁנַת</b>, <b>מְלָכִים → מַלְכֵי</b>, <b>דְּבָרִים → דִּבְרֵי</b>.</p>

<h4>What "of" can mean</h4>
<ul>
<li>Possession: <b>בֵּית הַמֶּלֶךְ</b> the king's house</li>
<li>Material: <b>כְּלֵי־כֶסֶף</b> vessels of silver (Genesis 24:53)</li>
<li>Description: <b>הַר קָדְשִׁי</b> "my holy mountain," literally "mountain of my holiness" (Psalm 2:6). A suffix on the last noun belongs to the whole phrase.</li>
<li>Superlative: <b>שִׁיר הַשִּׁירִים</b> "the Song of Songs," the greatest song (Song 1:1); <b>קֹדֶשׁ הַקֳּדָשִׁים</b> "the Holy of Holies."</li>
</ul>
<p>An adjective describing a chain comes after the whole chain: <b>בֵּית הַמֶּלֶךְ הַגָּדוֹל</b> can mean "the great house of the king" or "the house of the great king." Context decides.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:2 <b>וְרוּחַ אֱלֹהִים</b> "and the Spirit of God."</li>
<li>Psalm 82:1 <b>בַּעֲדַת־אֵל</b> "in the council of El" (עֵדָה → עֲדַת).</li>
<li>Exodus 3:6 <b>אֱלֹהֵי אַבְרָהָם אֱלֹהֵי יִצְחָק וֵאלֹהֵי יַעֲקֹב</b> "the God of Abraham, the God of Isaac and the God of Jacob." Jesus quotes this in Matthew 22:32.</li>
<li>Psalm 19:8 (19:7 in English) <b>תּוֹרַת יְהוָה תְּמִימָה מְשִׁיבַת נָפֶשׁ</b> "The law of the LORD is perfect, restoring the soul."</li>
</ul>`,
vocab:[
["בְּרִית","covenant","berit · feminine · כָּרַת בְּרִית \"cut\" a covenant"],
["תּוֹרָה","instruction, law","torah · construct תּוֹרַת"],
["מִצְוָה","commandment","mitsvah · plural מִצְוֹת"],
["חֹק","statute, decree","choq · plural חֻקִּים"],
["מִשְׁפָּחָה","clan, family","mishpachah · construct מִשְׁפַּחַת"],
["שֵׁבֶט","tribe; rod, staff","shevet · construct pl. שִׁבְטֵי"],
["מַטֶּה","tribe; staff","matteh"],
["נָבִיא","prophet","naviʾ · plural נְבִיאִים"],
["מַלְאָךְ","messenger, angel","malʾakh · construct מַלְאַךְ"],
["מִזְבֵּחַ","altar","mizbeach · root זבח"],
["צָבָא","army, host","tsava · יְהוָה צְבָאוֹת the LORD of hosts"],
["כָּבוֹד","glory, honor","kavod · root כבד \"heavy\""],
["מִדְבָּר","wilderness, desert","midbar"],
["מִלְחָמָה","war, battle","milchamah"],
["נַחֲלָה","inheritance, possession","nachalah"],
["זֶרַע","seed, offspring","zeraʿ"],
["עֹלָה","burnt offering","ʿolah · root עלה \"go up\""],
["כְּלִי","vessel, tool, weapon","keli · plural כֵּלִים · construct pl. כְּלֵי"]],
hw:[
["Make the construct","<ol class=\"heb-list\"><li>דָּבָר</li><li>תּוֹרָה</li><li>בָּנִים</li><li>בַּיִת</li><li>שָׁנָה</li><li>אִשָּׁה</li><li>עֵינַיִם</li><li>מְלָכִים</li><li>אָב</li><li>דְּבָרִים</li></ol>","<ol><li>דְּבַר</li><li>תּוֹרַת</li><li>בְּנֵי</li><li>בֵּית</li><li>שְׁנַת</li><li>אֵשֶׁת</li><li>עֵינֵי</li><li>מַלְכֵי</li><li>אֲבִי</li><li>דִּבְרֵי</li></ol>"],
["Translate the chains","<ol class=\"heb-list\"><li>דְּבַר יְהוָה</li><li>בֵּית הַמֶּלֶךְ</li><li>בְּנֵי יִשְׂרָאֵל</li><li>אֶרֶץ מִצְרַיִם</li><li>תּוֹרַת מֹשֶׁה</li><li>אִישׁ הָאֱלֹהִים</li><li>מַלְכֵי הָאָרֶץ</li><li>כְּלֵי־כֶסֶף</li><li>שִׁיר הַשִּׁירִים</li><li>הַר קָדְשִׁי</li></ol>","<ol><li>the word of the LORD</li><li>the house of the king, the king's house</li><li>the sons (children) of Israel</li><li>the land of Egypt</li><li>the law of Moses</li><li>the man of God</li><li>the kings of the earth</li><li>vessels of silver, silver vessels (indefinite)</li><li>the Song of Songs</li><li>my holy mountain</li></ol>"],
["Translate into Hebrew","<p>the king of Israel · the house of the priest · the sons of the man · the law of the LORD · the covenant of the LORD · the gods of Egypt · a man's word</p>","<p>מֶלֶךְ יִשְׂרָאֵל · בֵּית הַכֹּהֵן · בְּנֵי הָאִישׁ · תּוֹרַת יְהוָה · בְּרִית יְהוָה · אֱלֹהֵי מִצְרַיִם · דְּבַר אִישׁ</p>"],
["Definite or indefinite?","<ol class=\"heb-list\"><li>סוּס מֶלֶךְ</li><li>סוּס הַמֶּלֶךְ</li><li>סוּס מַלְכִּי</li><li>סוּסֵי מִצְרַיִם</li></ol>","<ol><li>indefinite: a king's horse</li><li>definite: the king's horse</li><li>definite: my king's horse</li><li>definite: the horses of Egypt (a name)</li></ol>"],
["Read Exodus 3:6 and Psalm 19:8","<p class=\"big\">אֱלֹהֵי אַבְרָהָם אֱלֹהֵי יִצְחָק וֵאלֹהֵי יַעֲקֹב</p><p class=\"big\">תּוֹרַת יְהוָה תְּמִימָה מְשִׁיבַת נָפֶשׁ</p><p>Mark every construct form. Helps: תְּמִימָה perfect, whole · מְשִׁיבַת restoring (of).</p>","<p>אֱלֹהֵי (construct of אֱלֹהִים) three times: \"the God of Abraham, the God of Isaac and the God of Jacob.\" תּוֹרַת (of תּוֹרָה) and מְשִׁיבַת (a feminine participle in construct): \"The law of the LORD is perfect, restoring the soul.\" תְּמִימָה is a predicate adjective (no article).</p>"],
["Vocabulary","<p>Learn each word with its construct form where the card gives one.</p>",""]]
});

window.WEEKS.push({n:11,title:"Numbers",bbh:"BBH 11",drill:"bbh11",
goal:"Count to ten and beyond, use the right form with masculine and feminine nouns, and read ordinals.",
grammar:`
<h4>One to ten</h4>
<table><thead><tr><th>#</th><th style="text-align:right">with m. nouns</th><th style="text-align:right">with f. nouns</th><th style="text-align:right">ordinal (m.)</th></tr></thead><tbody>
<tr><td>1</td><td class="h">אֶחָד</td><td class="h">אַחַת</td><td class="h">רִאשׁוֹן</td></tr>
<tr><td>2</td><td class="h">שְׁנַיִם</td><td class="h">שְׁתַּיִם</td><td class="h">שֵׁנִי</td></tr>
<tr><td>3</td><td class="h">שְׁלֹשָׁה</td><td class="h">שָׁלֹשׁ</td><td class="h">שְׁלִישִׁי</td></tr>
<tr><td>4</td><td class="h">אַרְבָּעָה</td><td class="h">אַרְבַּע</td><td class="h">רְבִיעִי</td></tr>
<tr><td>5</td><td class="h">חֲמִשָּׁה</td><td class="h">חָמֵשׁ</td><td class="h">חֲמִישִׁי</td></tr>
<tr><td>6</td><td class="h">שִׁשָּׁה</td><td class="h">שֵׁשׁ</td><td class="h">שִׁשִּׁי</td></tr>
<tr><td>7</td><td class="h">שִׁבְעָה</td><td class="h">שֶׁבַע</td><td class="h">שְׁבִיעִי</td></tr>
<tr><td>8</td><td class="h">שְׁמֹנָה</td><td class="h">שְׁמֹנֶה</td><td class="h">שְׁמִינִי</td></tr>
<tr><td>9</td><td class="h">תִּשְׁעָה</td><td class="h">תֵּשַׁע</td><td class="h">תְּשִׁיעִי</td></tr>
<tr><td>10</td><td class="h">עֲשָׂרָה</td><td class="h">עֶשֶׂר</td><td class="h">עֲשִׂירִי</td></tr>
</tbody></table>
<p><b>One and two agree</b> with their noun. <b>Three to ten flip</b>: the form with the feminine-looking ־ָה goes with <b>masculine</b> nouns, and the short form with feminine nouns. Job 1:2: <b>שִׁבְעָה בָנִים וְשָׁלוֹשׁ בָּנוֹת</b> "seven sons and three daughters."</p>

<h4>Where the number goes</h4>
<ul>
<li><b>One</b> follows its noun like an adjective: <b>יוֹם אֶחָד</b> "one day" (Genesis 1:5).</li>
<li><b>Two</b> usually comes first, often in construct: <b>שְׁנֵי</b> (m.), <b>שְׁתֵּי</b> (f.).</li>
<li><b>Three to ten</b> usually come first, in the absolute (<b>שְׁלֹשָׁה בָנִים</b> "three sons," Genesis 6:10) or construct (<b>שִׁבְעַת יָמִים</b> "seven days," Genesis 8:10; <b>עֲשֶׂרֶת הַדְּבָרִים</b> "the ten words," Exodus 34:28).</li>
</ul>

<h4>Beyond ten</h4>
<p><b>11–19</b>: unit + ten: <b>שְׁנֵים עָשָׂר</b> twelve (m.), <b>שְׁתֵּים עֶשְׂרֵה</b> twelve (f.). <b>Tens</b> look like plurals of the units: <b>עֶשְׂרִים</b> 20, <b>שְׁלֹשִׁים</b> 30, <b>אַרְבָּעִים</b> 40, <b>חֲמִשִּׁים</b> 50 … <b>שִׁבְעִים</b> 70. <b>מֵאָה</b> 100, <b>מָאתַיִם</b> 200, <b>אֶלֶף</b> 1,000. After numbers above ten, common nouns are often singular: <b>אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה</b> "forty days and forty nights" (Genesis 7:4).</p>

<h4>Ordinals</h4>
<p>Ordinals 2–10 end in <b>־ִי</b> (fem. <b>־ִית</b>) and follow the noun like adjectives: <b>יוֹם שֵׁנִי</b> "a second day" (Genesis 1:8), <b>בַּיּוֹם הַשְּׁבִיעִי</b> "on the seventh day" (Genesis 2:2). Above ten, cardinals do the job. Genesis 1:5 says <b>יוֹם אֶחָד</b> "day one," not "the first day," then uses ordinals for days 2–6.</p>`,
vocab:[
["אֶחָד","one (m.)","ʾechad · fem. אַחַת · Deut 6:4"],
["שְׁנַיִם","two (m.)","shenayim · fem. שְׁתַּיִם · construct שְׁנֵי, שְׁתֵּי"],
["שְׁלֹשָׁה","three (with m. nouns)","sheloshah · with f. nouns שָׁלֹשׁ"],
["אַרְבָּעָה","four (with m. nouns)","ʾarbaʿah · with f. nouns אַרְבַּע"],
["חֲמִשָּׁה","five (with m. nouns)","chamishshah · with f. nouns חָמֵשׁ"],
["שִׁשָּׁה","six (with m. nouns)","shishshah · with f. nouns שֵׁשׁ"],
["שִׁבְעָה","seven (with m. nouns)","shivʿah · with f. nouns שֶׁבַע"],
["שְׁמֹנָה","eight (with m. nouns)","shemonah · with f. nouns שְׁמֹנֶה"],
["תִּשְׁעָה","nine (with m. nouns)","tishʿah · with f. nouns תֵּשַׁע"],
["עֲשָׂרָה","ten (with m. nouns)","ʿasarah · with f. nouns עֶשֶׂר"],
["עָשָׂר","-teen (with m. nouns)","ʿasar · fem. עֶשְׂרֵה · שְׁנֵים עָשָׂר twelve"],
["עֶשְׂרִים","twenty","ʿesrim"],
["שְׁלֹשִׁים","thirty","sheloshim"],
["אַרְבָּעִים","forty","ʾarbaʿim"],
["מֵאָה","hundred","meʾah · dual מָאתַיִם 200"],
["אֶלֶף","thousand; clan","ʾelef"],
["רִאשׁוֹן","first, former","rishon"],
["שֵׁנִי","second","sheni"],
["שְׁבִיעִי","seventh","shevi'i · Gen 2:2"]],
hw:[
["Count","<p>Write 1–10 in both forms from memory, then the ordinals 1st–10th.</p>","<p>See the table above.</p>"],
["Pick the right form","<p>Write in Hebrew:</p><ol><li>three sons</li><li>three daughters</li><li>seven years</li><li>seven days</li><li>two hands</li><li>forty days</li><li>the ten words</li></ol>","<ol><li>שְׁלֹשָׁה בָנִים (בֵּן is masculine, so the ־ָה form)</li><li>שָׁלֹשׁ בָּנוֹת</li><li>שֶׁבַע שָׁנִים (שָׁנָה is feminine)</li><li>שִׁבְעָה יָמִים or שִׁבְעַת יָמִים</li><li>שְׁתֵּי יָדַיִם (יָד is feminine)</li><li>אַרְבָּעִים יוֹם</li><li>עֲשֶׂרֶת הַדְּבָרִים</li></ol>"],
["Read the numbers in verses","<ol class=\"heb-list\"><li>וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד</li><li>וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי</li><li>שִׁבְעָה בָנִים וְשָׁלוֹשׁ בָּנוֹת</li><li>אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה</li><li>עֲשֶׂרֶת הַדְּבָרִים</li></ol><p>Genesis 1:5, 1:8, Job 1:2, Genesis 7:4, Exodus 34:28. Help: וַיְהִי \"and there was\" · עֶרֶב evening · בֹּקֶר morning.</p>","<ol><li>\"And there was evening and there was morning, day one.\" (cardinal)</li><li>\"…a second day.\" (ordinal)</li><li>\"seven sons and three daughters\": שִׁבְעָה with masculine בָּנִים, שָׁלוֹשׁ with feminine בָּנוֹת</li><li>\"forty days and forty nights\": singular nouns after forty</li><li>\"the ten words\" (the Ten Commandments), עֲשֶׂרֶת is the construct of עֲשָׂרָה, the form for a masculine noun (דָּבָר)</li></ol>"],
["Genesis 2:2","<p class=\"big\">וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה</p><p>Help: וַיְכַל \"and he finished\" · מְלָאכָה work · עָשָׂה he had done. Translate and explain בַּיּוֹם הַשְּׁבִיעִי.</p>","<p>\"And on the seventh day God finished his work that he had done.\" בַּיּוֹם הַשְּׁבִיעִי = בְּ + הַ + יוֹם, then the ordinal with the article, following its noun like an adjective. מְלַאכְתּוֹ = his work.</p>"],
["Vocabulary","<p>Practice counting objects around you out loud, using the right form for each noun's gender.</p>",""]]
});

window.WEEKS.push({n:12,title:"How verbs work",bbh:"BBH 12",drill:"bbh12",
goal:"Parse a verb's four parts, know the seven stems and the main conjugations, and recognize the Qal perfect and imperfect of a strong verb.",
grammar:`
<h4>Four questions for every verb</h4>
<p>Parsing a verb means naming its <b>stem</b>, <b>conjugation</b>, <b>person-gender-number</b> and <b>root</b>. <b>בָּרָא</b> in Genesis 1:1 = Qal perfect 3rd masc. sing. of ב־ר־א, "he created." The dictionary form of a verb is the Qal perfect 3ms (<b>שָׁמַר</b>, "he kept"); English glosses it "to keep."</p>

<h4>The seven main stems</h4>
<table class="stack"><thead><tr><th>Stem</th><th>Sense</th><th>Clue</th><th>Example of ק־ד־שׁ</th></tr></thead><tbody>
<tr><td><b>Qal</b></td><td>simple active</td><td>plain root</td><td><b>קָדַשׁ</b> he was holy</td></tr>
<tr><td><b>Niphal</b></td><td>passive or reflexive of Qal</td><td>נִ prefix</td><td><b>נִקְדַּשׁ</b> he was shown holy</td></tr>
<tr><td><b>Piel</b></td><td>intensive, or causing a state</td><td>doubled middle letter</td><td><b>קִדֵּשׁ</b> he made holy, sanctified</td></tr>
<tr><td><b>Pual</b></td><td>passive of Piel</td><td>u-vowel + doubling</td><td><b>קֻדַּשׁ</b> he was sanctified</td></tr>
<tr><td><b>Hiphil</b></td><td>causative</td><td>הִ prefix, often ִי</td><td><b>הִקְדִּישׁ</b> he consecrated</td></tr>
<tr><td><b>Hophal</b></td><td>passive of Hiphil</td><td>הָ or הֻ prefix</td><td><b>הָקְדַּשׁ</b> he was consecrated</td></tr>
<tr><td><b>Hithpael</b></td><td>reflexive</td><td>הִתְ prefix + doubling</td><td><b>הִתְקַדֵּשׁ</b> he sanctified himself</td></tr>
</tbody></table>
<p class="small muted">The stem senses are tendencies, not rules: each verb's meaning in each stem has to be learned from the lexicon. Not every root occurs in every stem, and some of the ק־ד־שׁ forms above show the pattern rather than a form found in the Bible.</p>

<h4>Conjugations</h4>
<ul>
<li><b>Perfect</b> (suffixes): usually a whole, completed action: "he kept."</li>
<li><b>Imperfect</b> (prefixes): usually incomplete, ongoing or future action: "he will keep," "he keeps."</li>
<li><b>Waw-consecutive</b> (וַ + imperfect): the main past tense of narrative: <b>וַיֹּאמֶר</b> "and he said."</li>
<li><b>Imperative, cohortative, jussive</b>: commands and wishes.</li>
<li><b>Infinitives and participles</b>: verbal nouns and verbal adjectives: <b>שֹׁמֵר</b> "keeping, a keeper."</li>
</ul>

<h4>Preview: the Qal of שָׁמַר "keep"</h4>
<table><thead><tr><th></th><th style="text-align:right">perfect</th><th style="text-align:right">imperfect</th></tr></thead><tbody>
<tr><td>3 m. sg. he</td><td class="h">שָׁמַר</td><td class="h">יִשְׁמֹר</td></tr>
<tr><td>3 f. sg. she</td><td class="h">שָׁמְרָה</td><td class="h">תִּשְׁמֹר</td></tr>
<tr><td>2 m. sg. you</td><td class="h">שָׁמַרְתָּ</td><td class="h">תִּשְׁמֹר</td></tr>
<tr><td>2 f. sg. you</td><td class="h">שָׁמַרְתְּ</td><td class="h">תִּשְׁמְרִי</td></tr>
<tr><td>1 c. sg. I</td><td class="h">שָׁמַרְתִּי</td><td class="h">אֶשְׁמֹר</td></tr>
<tr><td>3 pl. they</td><td class="h">שָׁמְרוּ</td><td class="h">יִשְׁמְרוּ (m) · תִּשְׁמֹרְנָה (f)</td></tr>
<tr><td>2 m. pl. you</td><td class="h">שְׁמַרְתֶּם</td><td class="h">תִּשְׁמְרוּ</td></tr>
<tr><td>2 f. pl. you</td><td class="h">שְׁמַרְתֶּן</td><td class="h">תִּשְׁמֹרְנָה</td></tr>
<tr><td>1 c. pl. we</td><td class="h">שָׁמַרְנוּ</td><td class="h">נִשְׁמֹר</td></tr>
</tbody></table>
<div class="note">The perfect endings echo the pronouns: <b>־תִּי</b> sounds like <b>אֲנִי</b>, <b>־תָּ</b> like <b>אַתָּה</b>, <b>־נוּ</b> like <b>אֲנַחְנוּ</b>, <b>־תֶּם</b> like <b>אַתֶּם</b>. The imperfect prefixes spell <b>אֵיתָן</b> (א י ת נ).</div>

<h4>Weak verbs</h4>
<p>A <b>strong</b> verb like שָׁמַר keeps all three root letters in every form. A <b>weak</b> verb has a root letter that causes changes: a guttural, an א, a final ה, a first נ or י, or a middle ו/י. Weak classes are named by position with the letters of <b>פ־ע־ל</b>, or simply I, II, III: <b>נָתַן</b> is I-נ (Pe-Nun), <b>שָׁמַע</b> is III-guttural, <b>בָּנָה</b> is III-ה, <b>קוּם</b> is II-ו ("hollow").</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:3 <b>וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר</b> "And God said, 'Let there be light,' and there was light."</li>
<li>Genesis 4:9 <b>הֲשֹׁמֵר אָחִי אָנֹכִי</b> "Am I my brother's keeper?" (Qal participle of שָׁמַר).</li>
<li>Numbers 6:24 <b>יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ</b> "The LORD bless you and keep you" (imperfects used as wishes, with "you" suffixes).</li>
</ul>`,
vocab:[
["אָמַר","say","ʾamar · וַיֹּאמֶר and he said · לֵאמֹר saying"],
["הָיָה","be, become, happen","hayah · וַיְהִי and it came to pass"],
["עָשָׂה","do, make","ʿasah"],
["בּוֹא","come, go in","bo · hollow verb"],
["נָתַן","give, put, set","natan"],
["רָאָה","see","raʾah"],
["שָׁמַע","hear, listen, obey","shamaʿ · שְׁמַע hear! (Deut 6:4)"],
["יָשַׁב","sit, dwell, live","yashav"],
["יָצָא","go out, come out","yatsa"],
["שׁוּב","turn, return, repent","shuv · hollow verb"],
["הָלַךְ","walk, go","halakh"],
["לָקַח","take","laqach"],
["יָדַע","know","yadaʿ"],
["עָלָה","go up","ʿalah"],
["שָׁלַח","send, stretch out","shalach"],
["מוּת","die","mut · hollow verb"],
["אָכַל","eat","ʾakhal"],
["קָרָא","call, proclaim, read","qaraʾ"],
["שָׁמַר","keep, guard, watch","shamar · the model strong verb"],
["נָשָׂא","lift, carry, bear","nasa"],
["מָצָא","find","matsa"]],
hw:[
["Which stem?","<p>Name the stem from its clue:</p><ol class=\"heb-list\"><li>קָדַשׁ</li><li>נִקְדַּשׁ</li><li>קִדֵּשׁ</li><li>הִקְדִּישׁ</li><li>הִתְקַדֵּשׁ</li><li>דִּבֶּר</li><li>כָּתַב</li><li>נִשְׁמַר</li></ol>","<ol><li>Qal</li><li>Niphal (נִ prefix)</li><li>Piel (doubled ד)</li><li>Hiphil (הִ prefix, ִי)</li><li>Hithpael (הִתְ + doubling)</li><li>Piel (doubled ב)</li><li>Qal</li><li>Niphal</li></ol>"],
["Perfect or imperfect? Who?","<ol class=\"heb-list\"><li>שָׁמַרְתָּ</li><li>יִשְׁמְרוּ</li><li>אֶזְכֹּר</li><li>כָּתְבוּ</li><li>נִכְתֹּב</li><li>זָכַרְתִּי</li><li>תִּשְׁמְרִי</li><li>שְׁמַרְתֶּם</li><li>כָּתְבָה</li><li>תִּזְכֹּר</li></ol>","<ol><li>perfect 2ms: you kept</li><li>imperfect 3mp: they will keep</li><li>imperfect 1cs: I will remember</li><li>perfect 3cp: they wrote</li><li>imperfect 1cp: we will write</li><li>perfect 1cs: I remembered</li><li>imperfect 2fs: you will keep</li><li>perfect 2mp: you all kept</li><li>perfect 3fs: she wrote</li><li>imperfect 2ms or 3fs: you / she will remember</li></ol>"],
["Write the paradigm of זָכַר","<p>זָכַר \"remember\" is strong, like שָׁמַר. Write its Qal perfect and imperfect.</p>","<p>Perfect: זָכַר, זָכְרָה, זָכַרְתָּ, זָכַרְתְּ, זָכַרְתִּי, זָכְרוּ, זְכַרְתֶּם, זְכַרְתֶּן, זָכַרְנוּ. Imperfect: יִזְכֹּר, תִּזְכֹּר, תִּזְכֹּר, תִּזְכְּרִי, אֶזְכֹּר, יִזְכְּרוּ, תִּזְכֹּרְנָה, תִּזְכְּרוּ, תִּזְכֹּרְנָה, נִזְכֹּר.</p>"],
["Strong or weak?","<p>Say which root letter makes each verb weak:</p><ol class=\"heb-list\"><li>אָמַר</li><li>שָׁמַע</li><li>עָשָׂה</li><li>נָתַן</li><li>יָשַׁב</li><li>שׁוּב</li><li>קָרָא</li><li>כָּתַב</li></ol>","<ol><li>first letter א (I-guttural, I-א)</li><li>last letter ע (III-guttural)</li><li>first ע (I-guttural) and final ה (III-ה)</li><li>first נ (I-נ)</li><li>first י (I-י)</li><li>middle ו (hollow)</li><li>final א (III-א)</li><li>strong: none</li></ol>"],
["Read Genesis 1:3 and Numbers 6:24","<p class=\"big\">וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר</p><p class=\"big\">יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ</p><p>Find the root of each verb. Which is a waw-consecutive?</p>","<p>וַיֹּאמֶר from אמר (waw-consecutive, \"and he said\") · יְהִי from היה (jussive, \"let there be\") · וַיְהִי from היה (waw-consecutive, \"and there was\") · יְבָרֶכְךָ from ברך (Piel imperfect + \"you\": \"may he bless you\") · וְיִשְׁמְרֶךָ from שׁמר (Qal imperfect + \"you\": \"and keep you\").</p>"],
["Vocabulary","<p>These are the most common verbs in the Bible. For each, say the root and the meaning. Next comes the Qal perfect in full.</p>",""]]
});

window.WEEKS.push({n:13,title:"The Qal perfect: strong verbs",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Write and recognize all nine Qal perfect forms of a strong verb, and translate a perfect in context: past, present-state, or completed.",
grammar:`
<h4>One set of endings</h4>
<p>The perfect is built from the root plus <b>endings</b> that show who did the action. Learn the endings once and they work for almost every verb in every stem.</p>
<table><thead><tr><th>Person</th><th style="text-align:right">Ending</th><th style="text-align:right">שָׁמַר "keep"</th><th>Meaning</th></tr></thead><tbody>
<tr><td>3 m. sg.</td><td class="h">(none)</td><td class="h">שָׁמַר</td><td>he kept</td></tr>
<tr><td>3 f. sg.</td><td class="h">ָה</td><td class="h">שָׁמְרָה</td><td>she kept</td></tr>
<tr><td>2 m. sg.</td><td class="h">תָּ</td><td class="h">שָׁמַרְתָּ</td><td>you (m) kept</td></tr>
<tr><td>2 f. sg.</td><td class="h">תְּ</td><td class="h">שָׁמַרְתְּ</td><td>you (f) kept</td></tr>
<tr><td>1 c. sg.</td><td class="h">תִּי</td><td class="h">שָׁמַרְתִּי</td><td>I kept</td></tr>
<tr><td>3 c. pl.</td><td class="h">וּ</td><td class="h">שָׁמְרוּ</td><td>they kept</td></tr>
<tr><td>2 m. pl.</td><td class="h">תֶּם</td><td class="h">שְׁמַרְתֶּם</td><td>you (m pl) kept</td></tr>
<tr><td>2 f. pl.</td><td class="h">תֶּן</td><td class="h">שְׁמַרְתֶּן</td><td>you (f pl) kept</td></tr>
<tr><td>1 c. pl.</td><td class="h">נוּ</td><td class="h">שָׁמַרְנוּ</td><td>we kept</td></tr>
</tbody></table>
<div class="note">Two vowel changes to watch. When the ending starts with a vowel (<b>ָה</b>, <b>וּ</b>), the second root vowel drops to a sheva: <b>שָׁמְרָה</b>, <b>שָׁמְרוּ</b>. When the ending is heavy (<b>תֶּם</b>, <b>תֶּן</b>), the accent moves onto it and the first vowel drops: <b>שְׁמַרְתֶּם</b>.</div>

<h4>State verbs</h4>
<p>Some verbs describe a state, not an action. Their 3ms has <b>ֵ</b> or <b>ֹ</b> in the second syllable: <b>כָּבֵד</b> "be heavy," <b>קָטֹן</b> "be small," <b>יָרֵא</b> "fear." The endings are the same: <b>קָטֹנְתִּי</b> "I am small."</p>

<h4>What the perfect means</h4>
<ul>
<li><b>Completed action</b>, usually English past: <b>שָׁמַעְתִּי</b> "I heard."</li>
<li><b>A present state</b> with state verbs and verbs of knowing or feeling: <b>יָדַעְתִּי</b> "I know," <b>קָטֹנְתִּי</b> "I am too small."</li>
<li><b>Past perfect</b> when the context sets it earlier: "which God <i>had</i> made."</li>
</ul>
<p>Hebrew has no tense the way English does. The perfect presents an action as a whole, from the outside. Context decides the English tense.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 3:10 <b>אֶת־קֹלְךָ שָׁמַעְתִּי בַּגָּן</b> "I heard your voice in the garden."</li>
<li>Genesis 22:12 <b>עַתָּה יָדַעְתִּי כִּי־יְרֵא אֱלֹהִים אַתָּה</b> "Now I know that you fear God."</li>
<li>Psalm 119:11 <b>בְּלִבִּי צָפַנְתִּי אִמְרָתֶךָ</b> "In my heart I have hidden your word."</li>
<li>Genesis 32:11 (32:10 in English) <b>קָטֹנְתִּי מִכֹּל הַחֲסָדִים</b> "I am not worthy of the least of all the mercies," literally "I am smaller than all the kindnesses."</li>
</ul>`,
vocab:[
["עָבַר","pass over, cross, transgress","ʿavar · עֵבֶר the region across"],
["עָמַד","stand, stand still","ʿamad"],
["נָפַל","fall","naphal"],
["כָּרַת","cut, cut off","karat · כָּרַת בְּרִית make (cut) a covenant"],
["פָּקַד","visit, attend to, appoint, count","paqad"],
["קָרַב","draw near, approach","qarav · קָרְבָּן offering"],
["מָלֵא","be full, fill","maleʾ · state verb"],
["זָבַח","sacrifice, slaughter","zavach · מִזְבֵּחַ altar"],
["שָׁכַב","lie down, sleep","shakhav"],
["קָבַר","bury","qavar · קֶבֶר grave"],
["לָכַד","capture, seize","lakhad"],
["בָּטַח","trust","batach · בָּטַחְתִּי I trust"],
["שָׂרַף","burn","saraph · שָׂרָף seraph"],
["שָׁפַךְ","pour out, shed","shaphakh"],
["לָבֵשׁ","put on, wear, be clothed","lavesh · state verb"],
["סָפַר","count","saphar · סֵפֶר book"],
["שָׁכַח","forget","shakhach"],
["כָּבֵד","be heavy, be honored","kaved · כָּבוֹד glory"],
["פֶּה","mouth","peh · פִּי my mouth"],
["צֹאן","flock, sheep and goats","tsoʾn"]],
hw:[
["Fill the chart","<p>Write all nine Qal perfect forms of <b>כָּתַב</b> \"write.\" Then do the same for <b>זָכַר</b> \"remember\" without looking.</p>","<p>כָּתַב · כָּתְבָה · כָּתַבְתָּ · כָּתַבְתְּ · כָּתַבְתִּי · כָּתְבוּ · כְּתַבְתֶּם · כְּתַבְתֶּן · כָּתַבְנוּ</p><p>זָכַר · זָכְרָה · זָכַרְתָּ · זָכַרְתְּ · זָכַרְתִּי · זָכְרוּ · זְכַרְתֶּם · זְכַרְתֶּן · זָכַרְנוּ</p>"],
["Parse and translate","<ol class=\"heb-list\"><li>עָמַדְתִּי</li><li>נָפְלוּ</li><li>שְׁכַחְתֶּם</li><li>כָּרַתְנוּ</li><li>בָּטְחָה</li><li>שָׂרַפְתָּ</li><li>פָּקַד</li><li>שָׁפַכְתְּ</li></ol>","<ol><li>Qal pf 1cs, I stood</li><li>Qal pf 3cp, they fell</li><li>Qal pf 2mp, you (pl) forgot</li><li>Qal pf 1cp, we cut</li><li>Qal pf 3fs, she trusted</li><li>Qal pf 2ms, you burned</li><li>Qal pf 3ms, he visited / appointed</li><li>Qal pf 2fs, you (f) poured out</li></ol>"],
["Read three verses","<p>Translate, then check the tense you chose:</p><ol class=\"heb-list\"><li>וְאָנֹכִי לֹא יָדָעְתִּי (Gen 28:16)</li><li>לְךָ לְבַדְּךָ חָטָאתִי (Ps 51:6; 51:4 in English)</li><li>אֲנִי בְּחַסְדְּךָ בָטַחְתִּי (Ps 13:6; 13:5 in English)</li></ol>","<ol><li>\"And I did not know [it].\" Jacob, waking at Bethel.</li><li>\"Against you, you only, have I sinned.\"</li><li>\"But I have trusted in your mercy.\" English often uses a present: \"I trust.\"</li></ol>"],
["Make it yours","<p>Write five short Hebrew sentences about your week using this week's verbs in the perfect, such as <b>שָׁמַרְתִּי אֶת־הַתּוֹרָה</b>. Read them aloud twice.</p>",""]]});

window.WEEKS.push({n:14,title:"The Qal perfect: weak verbs",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Recognize Qal perfects of III-ה, III-א, hollow, geminate, guttural and I-נ verbs, and find the root of each.",
grammar:`
<h4>The endings never change</h4>
<p>Weak verbs use the same endings as last week. What changes is the stem in front of them. Find the ending first, then rebuild the root.</p>

<h4>III-ה verbs: ה becomes י</h4>
<p>The final ה is not a real consonant. Before a consonant ending it turns into <b>ִי</b>; before a vowel ending it drops.</p>
<table><thead><tr><th></th><th style="text-align:right">בָּנָה "build"</th></tr></thead><tbody>
<tr><td>3ms · 3fs</td><td class="h">בָּנָה · בָּנְתָה</td></tr>
<tr><td>2ms · 2fs · 1cs</td><td class="h">בָּנִיתָ · בָּנִית · בָּנִיתִי</td></tr>
<tr><td>3cp · 2mp · 1cp</td><td class="h">בָּנוּ · בְּנִיתֶם · בָּנִינוּ</td></tr></tbody></table>

<h4>III-א verbs: א goes quiet</h4>
<p>The א stays in the spelling but closes no syllable, so the vowel before it lengthens and the ת loses its dagesh: <b>מָצָא</b>, <b>מָצְאָה</b>, <b>מָצָאתָ</b>, <b>מָצָאתִי</b>, <b>מָצְאוּ</b>, <b>מְצָאתֶם</b>, <b>מָצָאנוּ</b>.</p>

<h4>Hollow verbs: two letters you can see</h4>
<p>Roots with a middle ו or י (listed as <b>קוּם</b>, <b>שׁוּב</b>, <b>שִׂים</b>) show only two letters in the perfect: <b>קָם</b> "he arose," <b>קָמָה</b>, <b>קַמְתָּ</b>, <b>קַמְתִּי</b>, <b>קָמוּ</b>, <b>קַמְתֶּם</b>. The state verb <b>מוּת</b> has <b>מֵת</b> "he died." The 3ms perfect <b>קָם</b> looks like the participle; context decides.</p>

<h4>Geminate verbs: doubled letters merge</h4>
<p>When the second and third root letters are the same (<b>ס־ב־ב</b> "go around"), they often merge into one letter with a dagesh, and a linking <b>וֹ</b> appears: <b>סַבּוֹתִי</b> "I turned." Before a vowel they may stay apart: <b>סָבְבוּ</b> "they surrounded."</p>

<h4>Gutturals and I-נ</h4>
<ul>
<li>A guttural can't take a plain sheva, so it takes a composite one: <b>עֲמַדְתֶּם</b>, not עְמַדְתֶּם.</li>
<li>A final ח or ע takes a helping patach before the 2fs ending: <b>שָׁמַעַתְּ</b> "you (f) heard" (Ruth 2:8).</li>
<li>In <b>נָתַן</b> the last נ assimilates into the ת: <b>נָתַתָּ</b> "you gave," <b>נָתַתִּי</b> "I gave."</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>1 Kings 8:13 <b>בָּנֹה בָנִיתִי בֵּית זְבֻל לָךְ</b> "I have surely built you a house to dwell in."</li>
<li>2 Samuel 12:13 <b>חָטָאתִי לַיהוָה</b> "I have sinned against the LORD."</li>
<li>Micah 7:8 <b>כִּי נָפַלְתִּי קָמְתִּי</b> "When I fall, I shall arise." The perfects describe a sure outcome.</li>
<li>Zechariah 8:3 <b>שַׁבְתִּי אֶל־צִיּוֹן</b> "I have returned to Zion."</li>
</ul>`,
vocab:[
["בָּנָה","build","banah · III-ה"],
["חָיָה","live, be alive","chayah · חַי alive"],
["שָׁתָה","drink","shatah"],
["נָטָה","stretch out, extend, turn aside","natah"],
["גָּלָה","uncover, reveal, go into exile","galah · גּוֹלָה exile"],
["כָּלָה","be finished, come to an end","kalah"],
["שִׂים","put, place, set","sim · hollow · also spelled שׂוּם"],
["סוּר","turn aside, depart","sur · hollow"],
["קוּם","arise, stand up","qum · hollow · Mark 5:41 'talitha qumi' is the Aramaic cousin"],
["רוּם","be high, be exalted","rum · hollow"],
["נוּס","flee","nus · hollow"],
["סָבַב","turn, go around, surround","savav · geminate"],
["יָרֵא","fear, be afraid","yareʾ · state verb · III-א"],
["חָטָא","sin, miss the mark","chataʾ · III-א"],
["שָׂנֵא","hate","saneʾ · state verb · III-א"],
["חַטָּאת","sin, sin offering","chattaʾt"],
["עָוֹן","iniquity, guilt, punishment","ʿavon"],
["אַף","nose, anger; also, even","ʾaph · חָרָה אַף anger burned"],
["בָּשָׂר","flesh, meat, body","basar · בְּשׂוֹרָה good news"],
["יָכֹל","be able, can","yakhol · state verb"]],
hw:[
["Find the root","<p>Give the root and the person for each:</p><ol class=\"heb-list\"><li>עָשִׂיתָ</li><li>קַמְתֶּם</li><li>מָצָאתִי</li><li>רָאִינוּ</li><li>מֵתוּ</li><li>נָתַתִּי</li><li>שַׂמְתָּ</li><li>חָטְאוּ</li></ol>","<ol><li>ע־שׂ־ה, 2ms: you made</li><li>ק־ו־ם, 2mp: you (pl) arose</li><li>מ־צ־א, 1cs: I found</li><li>ר־א־ה, 1cp: we saw</li><li>מ־ו־ת, 3cp: they died</li><li>נ־ת־ן, 1cs: I gave</li><li>שׂ־י־ם, 2ms: you put</li><li>ח־ט־א, 3cp: they sinned</li></ol>"],
["Build the forms","<p>Write the Qal perfect 3ms, 3fs, 1cs and 3cp of <b>עָלָה</b> \"go up,\" <b>קָרָא</b> \"call\" and <b>שׁוּב</b> \"return.\"</p>","<p>עָלָה · עָלְתָה · עָלִיתִי · עָלוּ</p><p>קָרָא · קָרְאָה · קָרָאתִי · קָרְאוּ</p><p>שָׁב · שָׁבָה · שַׁבְתִּי · שָׁבוּ</p>"],
["Translate","<ol class=\"heb-list\"><li>חָטָאתִי לַיהוָה</li><li>כִּי נָפַלְתִּי קָמְתִּי</li><li>שַׁבְתִּי אֶל־צִיּוֹן</li><li>בָּנֹה בָנִיתִי בֵּית זְבֻל לָךְ</li></ol>","<ol><li>\"I have sinned against the LORD\" (2 Sam 12:13).</li><li>\"When I fall, I shall arise\" (Mic 7:8).</li><li>\"I have returned to Zion\" (Zech 8:3).</li><li>\"I have surely built you a house to dwell in\" (1 Kgs 8:13). The doubled verb is emphasis, which you'll meet in Week 21.</li></ol>"],
["Speed round","<p>Set a two-minute timer and read every Hebrew verb in this week's lesson aloud, naming its root. Repeat until you finish in time.</p>",""]]});

window.WEEKS.push({n:15,title:"The Qal imperfect: strong verbs",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Write and recognize all ten Qal imperfect forms of a strong verb, and translate the imperfect as future, habitual, or modal.",
grammar:`
<h4>Prefixes, with a few endings</h4>
<p>The imperfect puts a <b>prefix</b> before the root. A few forms also add an ending. The prefixes are <b>א י ת נ</b>, which spell <b>אֵיתָן</b>.</p>
<table><thead><tr><th>Person</th><th style="text-align:right">שָׁמַר</th><th>Meaning</th></tr></thead><tbody>
<tr><td>3 m. sg.</td><td class="h">יִשְׁמֹר</td><td>he will keep</td></tr>
<tr><td>3 f. sg.</td><td class="h">תִּשְׁמֹר</td><td>she will keep</td></tr>
<tr><td>2 m. sg.</td><td class="h">תִּשְׁמֹר</td><td>you (m) will keep</td></tr>
<tr><td>2 f. sg.</td><td class="h">תִּשְׁמְרִי</td><td>you (f) will keep</td></tr>
<tr><td>1 c. sg.</td><td class="h">אֶשְׁמֹר</td><td>I will keep</td></tr>
<tr><td>3 m. pl.</td><td class="h">יִשְׁמְרוּ</td><td>they (m) will keep</td></tr>
<tr><td>3 f. pl.</td><td class="h">תִּשְׁמֹרְנָה</td><td>they (f) will keep</td></tr>
<tr><td>2 m. pl.</td><td class="h">תִּשְׁמְרוּ</td><td>you (m pl) will keep</td></tr>
<tr><td>2 f. pl.</td><td class="h">תִּשְׁמֹרְנָה</td><td>you (f pl) will keep</td></tr>
<tr><td>1 c. pl.</td><td class="h">נִשְׁמֹר</td><td>we will keep</td></tr>
</tbody></table>
<div class="note">Some forms look alike: 3fs and 2ms are both <b>תִּשְׁמֹר</b>, and 3fp and 2fp are both <b>תִּשְׁמֹרְנָה</b>. Context and the subject tell them apart.</div>

<h4>Two vowel patterns</h4>
<ul>
<li><b>o-class</b>, most action verbs: <b>יִשְׁמֹר</b>, <b>יִזְכֹּר</b>, <b>יִכְתֹּב</b>.</li>
<li><b>a-class</b>, state verbs and verbs ending in a guttural: <b>יִכְבַּד</b> "he will be heavy," <b>יִלְמַד</b> "he will learn," <b>יִשְׁמַע</b> "he will hear."</li>
</ul>
<p>Sometimes a final <b>ן</b> is added to the forms ending in <b>וּ</b>: <b>תִּשְׁמְרוּן</b> for תִּשְׁמְרוּ. It doesn't change the meaning.</p>

<h4>What the imperfect means</h4>
<ul>
<li><b>Future</b>: "he will keep."</li>
<li><b>Habitual</b> or ongoing, past or present: "he used to keep," "he keeps." Job 1:5 says <b>כָּכָה יַעֲשֶׂה אִיּוֹב</b>, "this is what Job would always do."</li>
<li><b>Modal</b>: "may," "should," "can." In law it is a command: <b>לֹא תִּרְצָח</b> "you shall not murder" (Exod 20:13).</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>Psalm 121:7 <b>יְהוָה יִשְׁמָרְךָ מִכָּל־רָע</b> "The LORD will keep you from all evil."</li>
<li>Exodus 20:15 <b>לֹא תִּגְנֹב</b> "You shall not steal."</li>
<li>Psalm 23:1 <b>יְהוָה רֹעִי לֹא אֶחְסָר</b> "The LORD is my shepherd; I shall not want." It is an imperfect of a guttural verb.</li>
</ul>`,
vocab:[
["מָשַׁל","rule, have dominion","mashal · also a different root meaning 'speak in proverbs'"],
["שָׁבַר","break, shatter","shavar"],
["רָדַף","pursue, chase","radaph"],
["פָּתַח","open","patach · פֶּתַח doorway"],
["שָׁאַל","ask, request","shaʾal · Saul = 'asked for'"],
["בָּחַר","choose","bachar"],
["הָרַג","kill","harag"],
["דָּרַשׁ","seek, inquire, require","darash · מִדְרָשׁ midrash"],
["קָבַץ","gather, collect","qavats"],
["סָגַר","shut, close","sagar"],
["מָכַר","sell","makhar"],
["שָׁבַת","cease, rest","shavat · שַׁבָּת Sabbath"],
["זָעַק","cry out, call for help","zaʿaq · also צָעַק"],
["רָחַץ","wash, bathe","rachats"],
["מָשַׁח","anoint","mashach · מָשִׁיחַ anointed, messiah"],
["חָסֵר","lack, be lacking","chaser · לֹא אֶחְסָר (Ps 23:1)"],
["מָוֶת","death","mavet · מוֹת construct"],
["מִנְחָה","gift, tribute, grain offering","minchah · the afternoon prayer"],
["סֵפֶר","book, scroll, letter","sepher"],
["כִּסֵּא","throne, seat","kisseʾ"]],
hw:[
["Fill the chart","<p>Write all ten Qal imperfect forms of <b>כָּתַב</b>. Then write the 3ms of <b>מָשַׁל</b>, <b>שָׁמַע</b> and <b>כָּבֵד</b>, and say which vowel class each takes.</p>","<p>יִכְתֹּב · תִּכְתֹּב · תִּכְתֹּב · תִּכְתְּבִי · אֶכְתֹּב · יִכְתְּבוּ · תִּכְתֹּבְנָה · תִּכְתְּבוּ · תִּכְתֹּבְנָה · נִכְתֹּב</p><p>יִמְשֹׁל (o-class) · יִשְׁמַע (a-class: ends in a guttural) · יִכְבַּד (a-class: state verb)</p>"],
["Parse","<ol class=\"heb-list\"><li>תִּזְכְּרִי</li><li>נִשְׁבֹּר</li><li>יִרְדְּפוּ</li><li>אֶבְחַר</li><li>תִּשְׁאֲלוּ</li><li>יִמְשֹׁל</li><li>תִּפְקֹדְנָה</li><li>יִשְׁבֹּת</li></ol>","<ol><li>Qal impf 2fs, you (f) will remember</li><li>Qal impf 1cp, we will break</li><li>Qal impf 3mp, they will pursue</li><li>Qal impf 1cs, I will choose (a-class: guttural ח)</li><li>Qal impf 2mp, you (pl) will ask (composite sheva under א)</li><li>Qal impf 3ms, he will rule</li><li>Qal impf 3fp or 2fp, they (f) or you (f pl) will visit</li><li>Qal impf 3ms, he will cease</li></ol>"],
["The commandments","<p>Translate Exodus 20:13–15 and say why these imperfects are commands:</p><p class=\"h\">לֹא תִּרְצָח · לֹא תִּנְאָף · לֹא תִּגְנֹב</p>","<p>\"You shall not murder. You shall not commit adultery. You shall not steal.\" In law, <b>לֹא</b> plus the imperfect makes a permanent prohibition. A command for right now uses <b>אַל</b> plus a jussive instead (Week 18).</p>"],
["Translate","<ol class=\"heb-list\"><li>יְהוָה יִשְׁמָרְךָ מִכָּל־רָע</li><li>יְהוָה רֹעִי לֹא אֶחְסָר</li><li>כָּכָה יַעֲשֶׂה אִיּוֹב כָּל־הַיָּמִים</li></ol>","<ol><li>\"The LORD will keep you from all evil\" (Ps 121:7).</li><li>\"The LORD is my shepherd; I shall not want\" (Ps 23:1).</li><li>\"This is what Job always did\" (Job 1:5): a habitual imperfect in the past.</li></ol>"]]});

window.WEEKS.push({n:16,title:"The Qal imperfect: weak verbs",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Recognize Qal imperfects of I-נ, I-י, I-א, III-ה and hollow verbs, including their short forms, and recover the root.",
grammar:`
<h4>Read the prefix vowel</h4>
<p>In the strong verb the prefix vowel is <b>ִ</b> (יִשְׁמֹר). In weak verbs the vowel under the prefix is your best clue to the root.</p>
<table class="stack"><thead><tr><th>Class</th><th>Clue</th><th style="text-align:right">Examples</th></tr></thead><tbody>
<tr><td><b>I-נ</b></td><td>נ assimilates: dagesh in the 2nd letter</td><td class="h">נָפַל → יִפֹּל · נָתַן → יִתֵּן · נָשָׂא → יִשָּׂא</td></tr>
<tr><td><b>לָקַח</b></td><td>acts like I-נ</td><td class="h">יִקַּח</td></tr>
<tr><td><b>I-י</b> (once I-ו)</td><td>prefix with <b>ֵ</b>, first letter gone</td><td class="h">יָשַׁב → יֵשֵׁב · יָרַד → יֵרֵד · יָצָא → יֵצֵא · יָדַע → יֵדַע</td></tr>
<tr><td><b>הָלַךְ</b></td><td>acts like I-י</td><td class="h">יֵלֵךְ</td></tr>
<tr><td><b>true I-י</b></td><td>prefix with <b>ִי</b></td><td class="h">יָטַב → יִיטַב · יָרֵא → יִירָא · יָרַשׁ → יִירַשׁ</td></tr>
<tr><td><b>I-א</b> (5 verbs)</td><td>prefix with <b>ֹ</b>, א silent</td><td class="h">אָמַר → יֹאמַר · אָכַל → יֹאכַל · אָבַד → יֹאבַד</td></tr>
<tr><td><b>I-guttural</b></td><td>prefix with <b>ַ</b> or <b>ֶ</b> and a composite sheva</td><td class="h">עָמַד → יַעֲמֹד · חָזַק → יֶחֱזַק · אָהֵב → יֶאֱהַב</td></tr>
<tr><td><b>hollow</b></td><td>prefix with <b>ָ</b>, long middle vowel</td><td class="h">קוּם → יָקוּם · שִׂים → יָשִׂים · בּוֹא → יָבוֹא</td></tr>
<tr><td><b>III-ה</b></td><td>ending <b>ֶה</b></td><td class="h">בָּנָה → יִבְנֶה · עָשָׂה → יַעֲשֶׂה · רָאָה → יִרְאֶה</td></tr>
</tbody></table>
<p>The verb <b>יָכֹל</b> "be able" is irregular: <b>יוּכַל</b> "he can."</p>

<h4>Short forms</h4>
<p>III-ה and hollow verbs have a <b>shortened</b> imperfect. It is used for wishes (Week 18) and after the narrative וַ (Week 17). Learn to spot it now, because it fills every story:</p>
<table><thead><tr><th>Root</th><th style="text-align:right">Long</th><th style="text-align:right">Short with וַ</th></tr></thead><tbody>
<tr><td>בָּנָה build</td><td class="h">יִבְנֶה</td><td class="h">וַיִּבֶן</td></tr>
<tr><td>עָשָׂה make</td><td class="h">יַעֲשֶׂה</td><td class="h">וַיַּעַשׂ</td></tr>
<tr><td>רָאָה see</td><td class="h">יִרְאֶה</td><td class="h">וַיַּרְא</td></tr>
<tr><td>עָלָה go up</td><td class="h">יַעֲלֶה</td><td class="h">וַיַּעַל</td></tr>
<tr><td>הָיָה be</td><td class="h">יִהְיֶה</td><td class="h">וַיְהִי</td></tr>
<tr><td>קוּם arise</td><td class="h">יָקוּם</td><td class="h">וַיָּקָם</td></tr>
<tr><td>מוּת die</td><td class="h">יָמוּת</td><td class="h">וַיָּמָת</td></tr>
</tbody></table>

<h4>In real verses</h4>
<ul>
<li>Ruth 1:16 <b>כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ</b> "For where you go, I will go." Both verbs are I-י type forms of הָלַךְ.</li>
<li>Psalm 23:4 <b>לֹא־אִירָא רָע</b> "I will fear no evil," from יָרֵא.</li>
<li>Psalm 121:1 <b>מֵאַיִן יָבֹא עֶזְרִי</b> "From where will my help come?" from בּוֹא.</li>
</ul>`,
vocab:[
["יָרַד","go down, come down","yarad · יַרְדֵּן Jordan"],
["יָלַד","bear, give birth, father","yalad · יֶלֶד child"],
["יָרַשׁ","possess, inherit, dispossess","yarash"],
["יָסַף","add, do again","yasaph · Joseph"],
["נָגַע","touch, reach","nagaʿ · נֶגַע plague"],
["נָסַע","set out, journey","nasaʿ"],
["נָגַשׁ","come near, approach","nagash"],
["אָהֵב","love","ʾahev · אַהֲבָה love"],
["אָסַף","gather, take away","ʾasaph"],
["אָבַד","perish, be lost","ʾavad"],
["בָּכָה","weep","bakhah"],
["עָנָה","answer, respond","ʿanah · a second root means 'be afflicted'"],
["קָנָה","buy, acquire, create","qanah"],
["רָעָה","pasture, shepherd, tend","raʿah · רֹעֶה shepherd"],
["חָנָה","camp, encamp","chanah"],
["מַחֲנֶה","camp, army","machaneh"],
["בֹּקֶר","morning","boqer"],
["עֶרֶב","evening","ʿerev · וַיְהִי־עֶרֶב"],
["רָעָב","famine, hunger","raʿav"],
["רָכַב","ride","rakhav · רֶכֶב chariots"]],
hw:[
["Name the class","<p>Give the root and the weak class:</p><ol class=\"heb-list\"><li>יִפֹּל</li><li>תֵּשֵׁב</li><li>יֹאכְלוּ</li><li>נַעֲשֶׂה</li><li>אָקוּם</li><li>יִקַּח</li><li>תֵּלְכִי</li><li>יִירְשׁוּ</li></ol>","<ol><li>נ־פ־ל, I-נ</li><li>י־שׁ־ב, I-י (once I-ו)</li><li>א־כ־ל, I-א</li><li>ע־שׂ־ה, III-ה and I-guttural</li><li>ק־ו־ם, hollow</li><li>ל־ק־ח, acts like I-נ</li><li>ה־ל־ך, acts like I-י</li><li>י־ר־שׁ, true I-י</li></ol>"],
["Long or short?","<p>Give the long imperfect 3ms for each short form, and the root:</p><ol class=\"heb-list\"><li>וַיִּבֶן</li><li>וַיַּרְא</li><li>וַיַּעַל</li><li>וַיָּשָׁב</li><li>וַיָּמָת</li></ol>","<ol><li>יִבְנֶה, ב־נ־ה</li><li>יִרְאֶה, ר־א־ה</li><li>יַעֲלֶה, ע־ל־ה</li><li>יָשׁוּב, ש־ו־ב</li><li>יָמוּת, מ־ו־ת</li></ol>"],
["Translate Ruth's vow","<p>Read Ruth 1:16–17 in Hebrew. Find every imperfect, give its root, and translate the vow.</p><p class=\"h\">כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ וּבַאֲשֶׁר תָּלִינִי אָלִין עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי</p>","<p>תֵּלְכִי, אֵלֵךְ (ה־ל־ך); תָּלִינִי, אָלִין (ל־י־ן, hollow, \"lodge\"). \"For where you go, I will go, and where you lodge, I will lodge. Your people shall be my people, and your God my God.\" Verse 17 adds תָּמוּתִי, אָמוּת (\"where you die, I will die\") and אֶקָּבֵר (Niphal, \"I will be buried\").</p>"],
["Read aloud","<p>Read Psalm 121 aloud in Hebrew. Underline each imperfect and name its root: יָבֹא, יִתֵּן, יָנוּם, יִישָׁן, יִשְׁמָרְךָ and more.</p>",""]]});

window.WEEKS.push({n:17,title:"The narrative chain: wayyiqtol and weqatal",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Spot the narrative past (וַיִּקְטֹל) and the consecutive future (וְקָטַל), follow the chain of a Hebrew story, and notice when the chain is broken on purpose.",
grammar:`
<h4>How Hebrew tells a story</h4>
<p>Biblical stories move forward with a special form: <b>וַ</b> plus a dagesh in the prefix, then the imperfect. It is called the <b>wayyiqtol</b> (or waw-consecutive imperfect) and is translated as an English past: <b>וַיִּשְׁמֹר</b> "and he kept." It is the most common verb form in the Bible.</p>
<ul>
<li>Before א, which can't take a dagesh, the vowel lengthens: <b>וָאֹמַר</b> "and I said."</li>
<li>III-ה and hollow verbs use their short form (Week 16): <b>וַיְהִי</b>, <b>וַיַּעַשׂ</b>, <b>וַיָּקָם</b>.</li>
<li>The accent often moves back: <b>וַיֹּאמֶר</b> (not וַיֹּאמַר).</li>
</ul>

<h4>The mirror image: weqatal</h4>
<p><b>וְ</b> plus a perfect, in a chain about the future or about commands, continues that future or command: <b>וְשָׁמַרְתָּ</b> "and you shall keep." In the 1cs and 2ms the accent usually moves to the end, which helps you spot it.</p>
<table><thead><tr><th>Chain</th><th>Starts with</th><th style="text-align:right">Continues with</th></tr></thead><tbody>
<tr><td>Past story</td><td>a perfect or וַיְהִי</td><td class="h">וַיִּקְטֹל, וַיִּקְטֹל, וַיִּקְטֹל…</td></tr>
<tr><td>Future or instructions</td><td>an imperfect or imperative</td><td class="h">וְקָטַלְתָּ, וְקָטַלְתָּ…</td></tr>
</tbody></table>

<h4>Breaking the chain</h4>
<p>When the narrator puts a <b>noun first</b>, with plain <b>וְ</b>, the chain stops. This "disjunctive" clause gives background, a contrast, or a new scene: <b>וְהַנָּחָשׁ הָיָה עָרוּם</b> "Now the serpent was crafty" (Gen 3:1). Watch for them. They are the narrator's footnotes.</p>

<h4>וַיְהִי: "and it came to pass"</h4>
<p><b>וַיְהִי</b> often opens a scene with a time phrase: <b>וַיְהִי בִּימֵי שְׁפֹט הַשֹּׁפְטִים</b> "In the days when the judges ruled…" (Ruth 1:1). The KJV renders it "and it came to pass."</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 22:3 <b>וַיַּשְׁכֵּם אַבְרָהָם בַּבֹּקֶר וַיַּחֲבֹשׁ אֶת־חֲמֹרוֹ… וַיָּקָם וַיֵּלֶךְ</b> "Abraham rose early in the morning and saddled his donkey… and he arose and went." Count the wayyiqtols: the verse is a rush of action.</li>
<li>Jonah 1:3 <b>וַיָּקָם יוֹנָה לִבְרֹחַ תַּרְשִׁישָׁה</b> "But Jonah rose to flee to Tarshish."</li>
<li>Deuteronomy 6:5 <b>וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ</b> "And you shall love the LORD your God": a weqatal continuing the command of 6:4.</li>
</ul>`,
vocab:[
["נַעַר","boy, young man, servant","naʿar"],
["נַעֲרָה","girl, young woman","naʿarah"],
["רֵעַ","friend, neighbor, fellow","reaʿ · וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ (Lev 19:18)"],
["אֹזֶן","ear","ʾozen"],
["יָמִין","right hand, right side; south","yamin · Benjamin"],
["שְׂמֹאל","left hand, left side; north","semoʾl"],
["צָפוֹן","north","tsaphon"],
["נֶגֶב","south, the Negev","negev"],
["קֶדֶם","east; ancient times","qedem · קֵדְמָה eastward"],
["מִזְרָח","east, sunrise","mizrach"],
["בְּהֵמָה","animal, livestock","behemah"],
["בָּקָר","cattle, herd","baqar"],
["סוּס","horse","sus"],
["חֲמוֹר","donkey","chamor"],
["גָּמָל","camel","gamal"],
["שׁוֹר","ox, bull","shor"],
["כֶּבֶשׂ","lamb, young ram","keves"],
["עֵז","goat","ʿez"],
["אַיִל","ram","ʾayil"],
["שָׁכַם","rise early","shakham · usually Hiphil: וַיַּשְׁכֵּם"]],
hw:[
["Mark the chain","<p>In Genesis 22:3 underline each wayyiqtol and give its root.</p><p class=\"h\">וַיַּשְׁכֵּם אַבְרָהָם בַּבֹּקֶר וַיַּחֲבֹשׁ אֶת־חֲמֹרוֹ וַיִּקַּח אֶת־שְׁנֵי נְעָרָיו אִתּוֹ וְאֵת יִצְחָק בְּנוֹ וַיְבַקַּע עֲצֵי עֹלָה וַיָּקָם וַיֵּלֶךְ אֶל־הַמָּקוֹם אֲשֶׁר־אָמַר־לוֹ הָאֱלֹהִים</p>","<p>וַיַּשְׁכֵּם (שׁ־כ־ם, \"rose early\"), וַיַּחֲבֹשׁ (ח־ב־שׁ, \"saddled\"), וַיִּקַּח (ל־ק־ח), וַיְבַקַּע (ב־ק־ע, \"split\"), וַיָּקָם (ק־ו־ם), וַיֵּלֶךְ (ה־ל־ך). Six actions in one verse, and not one word about what Abraham felt. The silence is part of the story.</p>"],
["Find the break","<p>In Genesis 3:1, which clause breaks the chain and why?</p><p class=\"h\">וְהַנָּחָשׁ הָיָה עָרוּם מִכֹּל חַיַּת הַשָּׂדֶה… וַיֹּאמֶר אֶל־הָאִשָּׁה</p>","<p><b>וְהַנָּחָשׁ הָיָה עָרוּם</b>: the noun comes first with plain וְ and a perfect. It is background, introducing a new character. Then <b>וַיֹּאמֶר</b> restarts the action. There is also a pun: the serpent is עָרוּם \"crafty,\" just after the humans were עֲרוּמִּים \"naked\" (2:25).</p>"],
["Past or future?","<p>Translate, deciding from the chain:</p><ol class=\"heb-list\"><li>וַיִּשְׁמַע אַבְרָם</li><li>וְשָׁמַרְתָּ אֶת־מִצְוֹתָיו</li><li>וָאֹמַר</li><li>וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד</li></ol>","<ol><li>\"And Abram heard\"</li><li>\"And you shall keep his commandments\"</li><li>\"And I said\"</li><li>\"And there was evening and there was morning, one day\" (Gen 1:5)</li></ol>"],
["Read a whole story","<p>Read Jonah 1:1–3 in Hebrew with a lexicon. List every wayyiqtol and translate the passage in your own words.</p>","<p>וַיְהִי, וַיָּקָם, וַיֵּרֶד, וַיִּמְצָא, וַיִּתֵּן, וַיֵּרֶד. \"The word of the LORD came to Jonah son of Amittai: 'Get up, go to Nineveh, that great city, and cry out against it, for their evil has come up before me.' But Jonah rose to flee to Tarshish from the presence of the LORD. He went down to Joppa and found a ship going to Tarshish. He paid the fare and went down into it.\" Notice how Jonah keeps going <i>down</i> (יָרַד).</p>"]]});

window.WEEKS.push({n:18,title:"Commands and wishes",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Form and recognize the Qal imperative, cohortative and jussive, and tell a lasting prohibition (לֹא) from an urgent one (אַל).",
grammar:`
<h4>The imperative: the imperfect without its prefix</h4>
<p>Take the 2nd-person imperfect, drop the prefix, and you have a command.</p>
<table><thead><tr><th></th><th style="text-align:right">Imperfect</th><th style="text-align:right">Imperative</th><th>Meaning</th></tr></thead><tbody>
<tr><td>m. sg.</td><td class="h">תִּשְׁמֹר</td><td class="h">שְׁמֹר</td><td>keep! (to a man)</td></tr>
<tr><td>f. sg.</td><td class="h">תִּשְׁמְרִי</td><td class="h">שִׁמְרִי</td><td>keep! (to a woman)</td></tr>
<tr><td>m. pl.</td><td class="h">תִּשְׁמְרוּ</td><td class="h">שִׁמְרוּ</td><td>keep! (to a group)</td></tr>
<tr><td>f. pl.</td><td class="h">תִּשְׁמֹרְנָה</td><td class="h">שְׁמֹרְנָה</td><td>keep! (to women)</td></tr>
</tbody></table>
<p>Two sheva in a row can't open a word, so <b>שְׁמְרִי</b> becomes <b>שִׁמְרִי</b>. A longer form with <b>ָה</b> adds urgency or politeness: <b>שָׁמְרָה</b>.</p>

<h4>Weak imperatives you'll see everywhere</h4>
<table class="stack"><tbody>
<tr><td>I-י and הָלַךְ</td><td class="h">שֵׁב sit · צֵא go out · רֵד go down · דַּע know · לֵךְ go</td></tr>
<tr><td>I-נ and לָקַח</td><td class="h">תֵּן give · קַח take</td></tr>
<tr><td>hollow</td><td class="h">קוּם arise · שׁוּב return · שִׂים put · בּוֹא come</td></tr>
<tr><td>III-ה</td><td class="h">בְּנֵה build · עֲלֵה go up · רְאֵה see</td></tr>
<tr><td>III-guttural</td><td class="h">שְׁמַע hear · שְׁלַח send</td></tr>
</tbody></table>

<h4>Let me, let him: cohortative and jussive</h4>
<ul>
<li><b>Cohortative</b> (1st person, "let me, let us"): the imperfect plus <b>ָה</b>: <b>אֶשְׁמְרָה</b> "let me keep," <b>נִשְׁמְרָה</b> "let us keep."</li>
<li><b>Jussive</b> (3rd person, "let him, may he"): usually looks like the imperfect, but III-ה and hollow verbs use the short form: <b>יְהִי</b> "let there be," <b>יָקֹם</b> "let him arise."</li>
</ul>

<h4>Two ways to say "don't"</h4>
<ul>
<li><b>לֹא + imperfect</b>: a lasting prohibition. <b>לֹא תִּגְנֹב</b> "You shall not steal" (Exod 20:15).</li>
<li><b>אַל + jussive</b>: an urgent "don't," here and now. <b>אַל־תִּשְׁלַח יָדְךָ</b> "Do not lay your hand on the boy" (Gen 22:12). There is no negative imperative.</li>
</ul>
<p>The particle <b>נָא</b> after a command softens it or makes it urgent: "please," "now."</p>

<h4>In real verses</h4>
<ul>
<li>Deuteronomy 6:4 <b>שְׁמַע יִשְׂרָאֵל</b> "Hear, O Israel."</li>
<li>Genesis 1:3 <b>יְהִי אוֹר</b> "Let there be light" (jussive).</li>
<li>Exodus 15:1 <b>אָשִׁירָה לַיהוָה</b> "I will sing to the LORD," or "let me sing" (cohortative).</li>
<li>Psalm 34:4 (34:3 in English) <b>גַּדְּלוּ לַיהוָה אִתִּי וּנְרוֹמְמָה שְׁמוֹ יַחְדָּו</b> "Magnify the LORD with me, and let us exalt his name together."</li>
<li>Numbers 6:24–26, the priestly blessing, is a chain of jussives: <b>יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ</b> "May the LORD bless you and keep you."</li>
</ul>`,
vocab:[
["נָא","please, now (softens or urges)","na · הוֹשִׁיעָה נָּא hosanna (Ps 118:25)"],
["שִׁיר","sing; song","shir · verb and noun look the same · שִׁירָה song"],
["הָלַל","praise (Piel)","halal · הַלְלוּ־יָהּ hallelujah"],
["זָמַר","sing praise, make music","zamar"],
["רוּץ","run","ruts · hollow"],
["עָזַר","help","ʿazar · עֵזֶר help (Gen 2:18)"],
["שָׂמַח","rejoice, be glad","samach"],
["בָּרַח","flee, run away","barach · לִבְרֹחַ (Jonah 1:3)"],
["מָהַר","hurry (Piel)","mahar · מַהֵר quickly"],
["חָזַק","be strong; (Hiphil) seize","chazaq · חֲזַק וֶאֱמָץ (Josh 1:6)"],
["אָמֵץ","be strong, be bold","ʾamets"],
["רָפָא","heal","raphaʾ · רֹפֵא doctor"],
["חָנַן","be gracious, show favor","chanan · Hannah, John (Yochanan)"],
["שָׁכַן","dwell, settle","shakhan · מִשְׁכָּן tabernacle"],
["תְּפִלָּה","prayer","tephillah"],
["שִׂמְחָה","joy, gladness","simchah"],
["חֵן","grace, favor","chen · מָצָא חֵן find favor"],
["תְּהִלָּה","praise, song of praise","tehillah · תְּהִלִּים Psalms"],
["מִזְמוֹר","psalm","mizmor · מִזְמוֹר לְדָוִד"],
["צוּר","rock","tsur · a title of God"]],
hw:[
["Command it","<p>Write the four imperatives of <b>זָכַר</b> \"remember\" and of <b>כָּתַב</b> \"write.\" Then give the masculine singular imperative of <b>יָשַׁב</b>, <b>נָתַן</b>, <b>שׁוּב</b>, <b>עָלָה</b> and <b>שָׁמַע</b>.</p>","<p>זְכֹר · זִכְרִי · זִכְרוּ · זְכֹרְנָה</p><p>כְּתֹב · כִּתְבִי · כִּתְבוּ · כְּתֹבְנָה</p><p>שֵׁב · תֵּן · שׁוּב · עֲלֵה · שְׁמַע</p>"],
["Which kind of form?","<p>Imperative, cohortative or jussive? Translate.</p><ol class=\"heb-list\"><li>קוּם לֵךְ</li><li>נִבְנֶה־לָּנוּ עִיר</li><li>יְהִי אוֹר</li><li>אָשִׁירָה לַיהוָה</li><li>יָאֵר יְהוָה פָּנָיו אֵלֶיךָ</li><li>שִׁמְעוּ</li></ol>","<ol><li>Two imperatives: \"Arise, go\" (Jonah 1:2).</li><li>Cohortative sense, 1cp: \"Let us build ourselves a city\" (Gen 11:4).</li><li>Jussive, short form of הָיָה: \"Let there be light.\"</li><li>Cohortative 1cs: \"Let me sing to the LORD\" (Exod 15:1).</li><li>Jussive, Hiphil of אוֹר: \"May the LORD make his face shine on you\" (Num 6:25).</li><li>Imperative m. pl.: \"Hear!\"</li></ol>"],
["לֹא or אַל?","<p>Explain the difference in force:</p><ol class=\"heb-list\"><li>לֹא תִּרְצָח</li><li>אַל־תִּירָא אַבְרָם</li><li>אַל־תִּשְׁלַח יָדְךָ אֶל־הַנַּעַר</li></ol>","<ol><li>A permanent law: \"You shall not murder\" (Exod 20:13).</li><li>Urgent comfort for right now: \"Fear not, Abram\" (Gen 15:1).</li><li>An immediate stop: \"Do not lay your hand on the boy\" (Gen 22:12).</li></ol>"],
["Pray it in Hebrew","<p>Memorize the priestly blessing (Num 6:24–26). Say it aloud each day this week, and mark each jussive.</p><p class=\"h\">יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ · יָאֵר יְהוָה פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ · יִשָּׂא יְהוָה פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם</p>","<p>Jussives: יְבָרֶכְךָ, וְיִשְׁמְרֶךָ, יָאֵר, וִיחֻנֶּךָּ, יִשָּׂא, וְיָשֵׂם. \"May the LORD bless you and keep you. May the LORD make his face shine upon you and be gracious to you. May the LORD lift up his face toward you and give you peace.\"</p>"]]});

window.WEEKS.push({n:19,title:"Object suffixes on verbs",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Recognize a pronoun object attached to a verb (\"he kept me,\" \"keep me\") and separate the verb from its suffix.",
grammar:`
<h4>"Him," "me," "us" on the end of a verb</h4>
<p>Hebrew can write the object as a separate word, <b>אֹתוֹ</b> "him," or attach it to the verb as a <b>suffix</b>. The suffixes are almost the same ones you learned on nouns in Week 9.</p>
<table><thead><tr><th>Object</th><th style="text-align:right">Suffix</th><th style="text-align:right">Attested example</th><th>Meaning</th></tr></thead><tbody>
<tr><td>me</td><td class="h">נִי</td><td class="h">שָׁמְרֵנִי</td><td>keep me (Ps 16:1)</td></tr>
<tr><td>you (m)</td><td class="h">ךָ</td><td class="h">יְבָרֶכְךָ</td><td>may he bless you (Num 6:24)</td></tr>
<tr><td>you (f)</td><td class="h">ךְ</td><td class="h">לְעָזְבֵךְ</td><td>to leave you (Ruth 1:16)</td></tr>
<tr><td>him</td><td class="h">וֹ / הוּ</td><td class="h">וַיִּשְׁלָחֵהוּ</td><td>and he sent him (Gen 37:14)</td></tr>
<tr><td>her</td><td class="h">הּ / הָ</td><td class="h">לְעָבְדָהּ</td><td>to work it (Gen 2:15)</td></tr>
<tr><td>us</td><td class="h">נוּ</td><td class="h">הוֹשִׁיעֵנוּ</td><td>save us</td></tr>
<tr><td>them</td><td class="h">ם</td><td class="h">וַיְבָרֶךְ אֹתָם</td><td>and he blessed them (separate word)</td></tr>
</tbody></table>
<p>Notice <b>נִי</b> "me" on verbs, but <b>ִי</b> "my" on nouns: <b>שָׁמְרֵנִי</b> "keep me," but <b>סוּסִי</b> "my horse."</p>

<h4>What the suffix does to the verb</h4>
<ul>
<li>The accent moves toward the suffix, so earlier vowels shrink: <b>שָׁמַר</b> + "me" becomes <b>שְׁמָרַנִי</b> "he kept me."</li>
<li>A linking vowel often appears before the suffix: <b>ַ</b> or <b>ָ</b> on perfects, <b>ֵ</b> on imperfects (<b>יִשְׁמְרֵנִי</b>).</li>
<li>In the imperfect an extra <b>נּ</b> (the "energic nun") may appear: <b>יִשְׁמְרֶנּוּ</b> "he will keep him." It adds no meaning you need to translate.</li>
<li>The 2ms perfect ending <b>תָּ</b> becomes <b>תַּ</b> before a suffix: <b>חֲקַרְתַּנִי</b> "you have searched me."</li>
</ul>

<h4>How to read them</h4>
<p>Work from the right: find the root, then the person of the verb, then peel the suffix off the end. If the word is longer than you expect, look for a suffix.</p>

<h4>In real verses</h4>
<ul>
<li>Psalm 139:1 <b>יְהוָה חֲקַרְתַּנִי וַתֵּדָע</b> "O LORD, you have searched me and known me."</li>
<li>Psalm 16:1 <b>שָׁמְרֵנִי אֵל כִּי־חָסִיתִי בָךְ</b> "Keep me, O God, for in you I take refuge."</li>
<li>Psalm 23:4 <b>שִׁבְטְךָ וּמִשְׁעַנְתֶּךָ הֵמָּה יְנַחֲמֻנִי</b> "Your rod and your staff, they comfort me."</li>
</ul>`,
vocab:[
["אֹיֵב","enemy","ʾoyev · participle of אָיַב 'be hostile'"],
["שָׂפָה","lip, speech, language; edge, shore","saphah · Gen 11:1"],
["לָשׁוֹן","tongue, language","lashon"],
["כַּף","palm of the hand, sole of the foot","kaph"],
["זְרוֹעַ","arm, strength","zeroaʿ · בִּזְרוֹעַ נְטוּיָה with an outstretched arm"],
["עֶצֶם","bone; the very (same)","ʿetsem · בְּעֶצֶם הַיּוֹם הַזֶּה on this very day"],
["בֶּטֶן","belly, womb","beten"],
["כָּנָף","wing, edge of a garment","kanaph"],
["עוֹר","skin, hide","ʿor"],
["שֵׁן","tooth","shen · עַיִן תַּחַת עַיִן שֵׁן תַּחַת שֵׁן"],
["גֵּר","stranger, resident foreigner","ger"],
["יֶלֶד","child, boy","yeled"],
["אָחוֹת","sister","ʾachot"],
["בְּכוֹר","firstborn","bekhor"],
["אָדוֹן","lord, master","ʾadon"],
["אֲדֹנָי","the Lord","ʾadonai · read in place of יהוה"],
["שַׂר","prince, official, commander","sar · שָׂרָה Sarah 'princess'"],
["אַלְמָנָה","widow","ʾalmanah"],
["יָתוֹם","orphan, fatherless","yatom"],
["חָסָה","take refuge","chasah · חָסִיתִי (Ps 16:1)"]],
hw:[
["Peel the suffix","<p>Give the verb, its person, and the object:</p><ol class=\"heb-list\"><li>שָׁמְרֵנִי</li><li>יְבָרֶכְךָ</li><li>חֲקַרְתַּנִי</li><li>לְעָבְדָהּ</li><li>יְנַחֲמֻנִי</li><li>וַיִּשְׁלָחֵהוּ</li></ol>","<ol><li>Imperative ms of שׁ־מ־ר + \"me\": keep me</li><li>Piel jussive 3ms of ב־ר־ך + \"you\" (m): may he bless you</li><li>Qal pf 2ms of ח־ק־ר + \"me\": you have searched me</li><li>Qal inf. cstr. of ע־ב־ד with לְ + the feminine suffix \"her/it\": to work it. The suffix is feminine though גַּן is usually masculine, so it may point to the ground (אֲדָמָה)</li><li>Piel impf 3mp of נ־ח־ם + \"me\": they comfort me</li><li>wayyiqtol 3ms of שׁ־ל־ח + \"him\": and he sent him (Gen 37:14)</li></ol>"],
["Two ways to say it","<p>Rewrite with the object as a separate word using אֵת: שְׁמָרַנִי, שְׁמָרוֹ, שְׁמָרָהּ. Then translate.</p>","<p>שָׁמַר אֹתִי \"he kept me\" · שָׁמַר אֹתוֹ \"he kept him\" · שָׁמַר אֹתָהּ \"he kept her.\" Same meaning. The suffix form is shorter, and it is common in poetry.</p>"],
["Read Psalm 139:1–3","<p>Translate, and mark every suffix on a verb or noun:</p><p class=\"h\">יְהוָה חֲקַרְתַּנִי וַתֵּדָע · אַתָּה יָדַעְתָּ שִׁבְתִּי וְקוּמִי בַּנְתָּה לְרֵעִי מֵרָחוֹק</p>","<p>\"O LORD, you have searched me and known me. You know my sitting down and my rising up; you understand my thought from far away.\" Suffixes: חֲקַרְתַּנִי (me), שִׁבְתִּי and קוּמִי (my, on infinitives used as nouns), לְרֵעִי (my thought).</p>"],
["Body words","<p>Draw a simple figure and label as many body parts in Hebrew as you can from Weeks 4–19: רֹאשׁ, עַיִן, אֹזֶן, פֶּה, שָׂפָה, לָשׁוֹן, שֵׁן, יָד, כַּף, זְרוֹעַ, לֵב, בֶּטֶן, רֶגֶל, עוֹר, עֶצֶם.</p>",""]]});

window.WEEKS.push({n:20,title:"The infinitive construct",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Recognize the infinitive construct with and without לְ, בְּ, כְּ and suffixes, and translate it as purpose, time, or \"to …\".",
grammar:`
<h4>The verbal noun</h4>
<p>The infinitive construct looks like the masculine singular imperative: <b>שְׁמֹר</b>. It is a verb that acts like a noun: it can take prepositions and suffixes.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">Example</th><th>Meaning</th></tr></thead><tbody>
<tr><td>with לְ: purpose, "to"</td><td class="h">לִשְׁמֹר</td><td>to keep, in order to keep</td></tr>
<tr><td>with בְּ: "when," "while"</td><td class="h">בְּשָׁמְרוֹ</td><td>when he kept</td></tr>
<tr><td>with כְּ: "as soon as," "when"</td><td class="h">כִּשְׁמֹעַ</td><td>when (he) heard</td></tr>
<tr><td>with a suffix as subject</td><td class="h">שָׁמְרְךָ</td><td>your keeping</td></tr>
<tr><td>negative</td><td class="h">לְבִלְתִּי שְׁמֹר</td><td>so as not to keep</td></tr>
</tbody></table>
<p>The most common infinitive in the Bible is <b>לֵאמֹר</b>, "saying," from אָמַר. It works like a quotation mark.</p>

<h4>Weak infinitives: many end in ת</h4>
<table class="stack"><tbody>
<tr><td>I-י and הָלַךְ</td><td class="h">לָשֶׁבֶת to sit · לָצֵאת to go out · לָרֶדֶת to go down · לָדַעַת to know · לָלֶכֶת to go</td></tr>
<tr><td>I-נ and לָקַח</td><td class="h">לָתֵת to give · לָקַחַת to take</td></tr>
<tr><td>III-ה (ending וֹת)</td><td class="h">לִבְנוֹת to build · לַעֲשׂוֹת to do · לִרְאוֹת to see · לִהְיוֹת to be</td></tr>
<tr><td>hollow</td><td class="h">לָקוּם to arise · לָבוֹא to come · לָמוּת to die</td></tr>
</tbody></table>

<h4>Time clauses</h4>
<p>Hebrew often says "in his going out" where English says "when he went out." <b>בְּ</b> + infinitive + suffix is a time clause, and the suffix is the subject: <b>בְּצֵאתוֹ מֵחָרָן</b> "when he went out from Haran" (Gen 12:4).</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 2:15 <b>לְעָבְדָהּ וּלְשָׁמְרָהּ</b> "to work it and to keep it."</li>
<li>Deuteronomy 6:7 <b>בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ וּבְשָׁכְבְּךָ וּבְקוּמֶךָ</b> "when you sit in your house and when you walk by the way, when you lie down and when you rise." Four infinitives, four suffixes.</li>
<li>Ecclesiastes 3:2 <b>עֵת לָלֶדֶת וְעֵת לָמוּת</b> "a time to be born and a time to die."</li>
<li>Micah 6:8 <b>כִּי אִם־עֲשׂוֹת מִשְׁפָּט וְאַהֲבַת חֶסֶד וְהַצְנֵעַ לֶכֶת עִם־אֱלֹהֶיךָ</b> "but to do justice, to love mercy, and to walk humbly with your God."</li>
</ul>`,
vocab:[
["לִקְרַאת","to meet, toward, against","liqraʾt · infinitive of קָרָא 'meet'"],
["בִּלְתִּי","not, except; לְבִלְתִּי so as not to","bilti"],
["יַעַן","because; יַעַן אֲשֶׁר because","yaʿan"],
["פֶּן","lest, so that not","pen"],
["כְּמוֹ","like, as","kemo · poetic form of כְּ"],
["בַּעַד","behind, around; on behalf of","baʿad · הִתְפַּלֵּל בְּעַד pray for"],
["אֵצֶל","beside, near","ʾetsel"],
["יַחַד","together","yachad · also יַחְדָּו"],
["מַעַל","above, upward; מִמַּעַל from above","maʿal"],
["חוּץ","outside, street","chuts · הַחוּצָה outside"],
["תָּמִיד","always, continually","tamid"],
["מְעַט","a little, few","meʿat"],
["אֵיךְ","how? how!","ʾekh · אֵיכָה Lamentations"],
["מַדּוּעַ","why?","madduaʿ"],
["דּוֹר","generation","dor · לְדֹר וָדֹר to all generations"],
["קֵץ","end","qets"],
["אַחֲרִית","end, latter part, future","ʾacharit · בְּאַחֲרִית הַיָּמִים in the last days"],
["רֵאשִׁית","beginning, first, best","reʾshit · בְּרֵאשִׁית"],
["פַּעַם","time, occurrence; footstep","paʿam · הַפַּעַם this time"],
["לְבַד","alone, only; מִלְּבַד besides","levad · לְבַדּוֹ by himself"]],
hw:[
["Find the infinitives","<p>Give the root and translate:</p><ol class=\"heb-list\"><li>לָלֶכֶת</li><li>לַעֲשׂוֹת</li><li>לָתֵת</li><li>בְּצֵאתוֹ</li><li>לָדַעַת</li><li>לִרְאוֹת</li><li>לֵאמֹר</li><li>בְּשָׁכְבְּךָ</li></ol>","<ol><li>ה־ל־ך, to go</li><li>ע־שׂ־ה, to do</li><li>נ־ת־ן, to give</li><li>י־צ־א, when he went out</li><li>י־ד־ע, to know</li><li>ר־א־ה, to see</li><li>א־מ־ר, saying</li><li>שׁ־כ־ב, when you lie down</li></ol>"],
["Time clauses","<p>Translate as English time clauses:</p><ol class=\"heb-list\"><li>בְּצֵאתוֹ מֵחָרָן</li><li>בְּשִׁבְתְּךָ בְּבֵיתֶךָ</li><li>כִּשְׁמֹעַ עֵשָׂו אֶת־דִּבְרֵי אָבִיו</li></ol>","<ol><li>\"When he went out from Haran\" (Gen 12:4).</li><li>\"When you sit in your house\" (Deut 6:7).</li><li>\"When Esau heard his father's words\" (Gen 27:34).</li></ol>"],
["Read Micah 6:8","<p>Translate, and mark the three things the LORD requires:</p><p class=\"h\">הִגִּיד לְךָ אָדָם מַה־טּוֹב וּמָה־יְהוָה דּוֹרֵשׁ מִמְּךָ כִּי אִם־עֲשׂוֹת מִשְׁפָּט וְאַהֲבַת חֶסֶד וְהַצְנֵעַ לֶכֶת עִם־אֱלֹהֶיךָ</p>","<p>\"He has told you, O man, what is good, and what does the LORD require of you, but to do justice, to love mercy, and to walk humbly with your God?\" The three are infinitives: עֲשׂוֹת (do), אַהֲבַת (love), and הַצְנֵעַ לֶכֶת (walk humbly; לֶכֶת is the infinitive of הָלַךְ).</p>"],
["A time for everything","<p>Read Ecclesiastes 3:1–8 aloud. List ten infinitives and their roots.</p>","<p>For example: לָלֶדֶת (י־ל־ד), לָמוּת (מ־ו־ת), לָטַעַת (נ־ט־ע), לַעֲקוֹר (ע־ק־ר), לַהֲרוֹג (ה־ר־ג), לִרְפּוֹא (ר־פ־א), לִבְכּוֹת (ב־כ־ה), לִשְׂחוֹק (שׂ־ח־ק), לִפְרוֹץ (פ־ר־ץ), לֶאֱהֹב (א־ה־ב), לִשְׂנֹא (שׂ־נ־א).</p>"]]});

window.WEEKS.push({n:21,title:"The infinitive absolute",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Recognize the infinitive absolute and translate it in its four uses: emphasis, ongoing action, command, and adverb.",
grammar:`
<h4>The form</h4>
<p>The Qal infinitive absolute usually has <b>ָ</b> then <b>וֹ</b> or <b>ֹ</b>: <b>שָׁמוֹר</b>. It never takes prepositions or suffixes, which helps you tell it from the infinitive construct (<b>שְׁמֹר</b>).</p>
<table class="stack"><tbody>
<tr><td>strong</td><td class="h">שָׁמוֹר · זָכוֹר · אָכֹל</td></tr>
<tr><td>III-ה</td><td class="h">בָּנֹה · רָאֹה</td></tr>
<tr><td>hollow</td><td class="h">מוֹת · שׁוֹב</td></tr>
<tr><td>הָלַךְ</td><td class="h">הָלוֹךְ</td></tr>
</tbody></table>

<h4>Four uses</h4>
<ol>
<li><b>Emphasis</b>, placed before a finite verb of the same root. English uses "surely," "indeed," or stress: <b>מוֹת תָּמוּת</b> "you shall surely die" (Gen 2:17).</li>
<li><b>Ongoing action</b>, placed after the verb, or paired: <b>הָלוֹךְ וָשׁוֹב</b> "going and returning," that is, "steadily receding" (Gen 8:3).</li>
<li><b>Command</b>, standing in for an imperative: <b>זָכוֹר אֶת־יוֹם הַשַּׁבָּת</b> "Remember the Sabbath day" (Exod 20:8).</li>
<li><b>Adverb</b>: a few have become fixed words: <b>הַרְבֵּה</b> "much," <b>מַהֵר</b> "quickly."</li>
</ol>

<h4>Exodus 20 and Deuteronomy 5</h4>
<p>The two versions of the Sabbath commandment open with different infinitive absolutes: <b>זָכוֹר</b> "remember" (Exod 20:8) and <b>שָׁמוֹר</b> "keep" (Deut 5:12). Jewish tradition says God spoke both words at once (Talmud, Shevuot 20b), and the Friday-night hymn <i>Lecha Dodi</i> begins its first verse with them.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 2:16–17 <b>מִכֹּל עֵץ־הַגָּן אָכֹל תֹּאכֵל… מוֹת תָּמוּת</b> "Of every tree of the garden you may freely eat… you shall surely die."</li>
<li>Exodus 3:7 <b>רָאֹה רָאִיתִי אֶת־עֳנִי עַמִּי</b> "I have surely seen the affliction of my people."</li>
<li>Isaiah 6:9 <b>שִׁמְעוּ שָׁמוֹעַ וְאַל־תָּבִינוּ</b> "Keep on hearing, but do not understand."</li>
</ul>`,
vocab:[
["זֶבַח","sacrifice","zevach"],
["שֶׁלֶם","peace offering","shelem · usually plural שְׁלָמִים"],
["חַג","feast, festival, pilgrimage","chag · חַג שָׂמֵחַ"],
["שַׁבָּת","Sabbath","shabbat"],
["מוֹעֵד","appointed time, feast; meeting","moʿed · אֹהֶל מוֹעֵד tent of meeting"],
["מִקְדָּשׁ","sanctuary, holy place","miqdash · בֵּית הַמִּקְדָּשׁ the Temple"],
["מִשְׁכָּן","tabernacle, dwelling","mishkan"],
["אָרוֹן","ark, chest","ʾaron · אֲרוֹן הַבְּרִית ark of the covenant"],
["כְּרוּב","cherub","kerub · pl. כְּרוּבִים"],
["מִשְׁמֶרֶת","charge, duty, watch","mishmeret"],
["חֻקָּה","statute, ordinance","chuqqah"],
["טָהוֹר","clean, pure","tahor · Ps 51:12"],
["טָמֵא","unclean; be unclean","tameʾ"],
["תּוֹעֵבָה","abomination, detestable thing","toʿevah"],
["קָהָל","assembly, congregation","qahal"],
["עֵדָה","congregation, community","ʿedah"],
["פַּר","young bull, bullock","par"],
["שֶׁמֶן","oil, olive oil","shemen"],
["קָרְבָּן","offering, gift","qorban · Mark 7:11"],
["תְּרוּמָה","contribution, offering","terumah"]],
hw:[
["Which use?","<p>Name the use (emphasis, ongoing, command) and translate:</p><ol class=\"heb-list\"><li>מוֹת תָּמוּת</li><li>זָכוֹר אֶת־יוֹם הַשַּׁבָּת</li><li>הָלוֹךְ וָשׁוֹב</li><li>רָאֹה רָאִיתִי</li><li>בָּנֹה בָנִיתִי</li><li>שָׁמוֹר אֶת־יוֹם הַשַּׁבָּת</li></ol>","<ol><li>Emphasis: you shall surely die (Gen 2:17)</li><li>Command: remember the Sabbath day (Exod 20:8)</li><li>Ongoing: going and returning, steadily (Gen 8:3)</li><li>Emphasis: I have surely seen (Exod 3:7)</li><li>Emphasis: I have surely built (1 Kgs 8:13)</li><li>Command: keep the Sabbath day (Deut 5:12)</li></ol>"],
["Construct or absolute?","<p>Sort these into infinitive construct or absolute:</p><p class=\"h\">לִשְׁמֹר · שָׁמוֹר · בְּצֵאתוֹ · מוֹת · לָמוּת · זָכוֹר · לֶכֶת · הָלוֹךְ</p>","<p>Construct: לִשְׁמֹר, בְּצֵאתוֹ, לָמוּת, לֶכֶת. Absolute: שָׁמוֹר, מוֹת, זָכוֹר, הָלוֹךְ. The construct can take prepositions and suffixes; the absolute can't.</p>"],
["Compare the two Sabbath commands","<p>Read Exodus 20:8–11 and Deuteronomy 5:12–15. Which reason does each give for the Sabbath?</p>","<p>Exodus grounds it in creation: \"for in six days the LORD made heaven and earth… and rested the seventh day\" (20:11). Deuteronomy grounds it in redemption: \"remember that you were a servant in the land of Egypt, and the LORD your God brought you out\" (5:15). Both open with an infinitive absolute: זָכוֹר and שָׁמוֹר.</p>"],
["Worship words","<p>Using this week's vocabulary, write a short paragraph in English about the tabernacle and put the Hebrew word after each term, such as \"the ark (אָרוֹן) stood in the holy place.\" Use at least twelve of the words.</p>",""]]});

window.WEEKS.push({n:22,title:"The participle",bbh:"Part 2 · The Qal verb",drill:"",
goal:"Recognize active and passive Qal participles and translate them as ongoing action, as a noun (\"one who\"), or as a description.",
grammar:`
<h4>A verb that works like an adjective</h4>
<p>The participle has noun endings for gender and number, not person endings. The active form has <b>ֹ</b> then <b>ֵ</b>; the passive has <b>ָ</b> then <b>וּ</b>.</p>
<table><thead><tr><th></th><th style="text-align:right">Active</th><th style="text-align:right">Passive</th></tr></thead><tbody>
<tr><td>m. sg.</td><td class="h">שֹׁמֵר</td><td class="h">שָׁמוּר</td></tr>
<tr><td>f. sg.</td><td class="h">שֹׁמֶרֶת or שֹׁמְרָה</td><td class="h">שְׁמוּרָה</td></tr>
<tr><td>m. pl.</td><td class="h">שֹׁמְרִים</td><td class="h">שְׁמוּרִים</td></tr>
<tr><td>f. pl.</td><td class="h">שֹׁמְרוֹת</td><td class="h">שְׁמוּרוֹת</td></tr>
</tbody></table>
<p>Weak verbs: <b>בֹּנֶה</b> "building" (III-ה), <b>יֹשֵׁב</b> "sitting," <b>שֹׁמֵעַ</b> "hearing" (helping patach). Hollow verbs look like their perfect: <b>קָם</b> "rising," <b>בָּא</b> "coming," <b>מֵת</b> "dying, dead." Context decides.</p>

<h4>Three uses</h4>
<ol>
<li><b>Ongoing action</b>, usually present: <b>וְהוּא יֹשֵׁב פֶּתַח־הָאֹהֶל</b> "as he was sitting at the tent door" (Gen 18:1). With הִנֵּה it can mean "about to."</li>
<li><b>Noun</b>, "one who …": <b>שֹׁמֵר</b> "keeper," <b>שֹׁפֵט</b> "judge," <b>רֹעֶה</b> "shepherd," <b>אֹיֵב</b> "enemy."</li>
<li><b>Description</b>, often with the article as "the one who": <b>הַבָּא</b> "the one who comes."</li>
</ol>
<p>Two passive participles became worship words: <b>בָּרוּךְ</b> "blessed" and <b>אָרוּר</b> "cursed." Every Jewish blessing still begins <b>בָּרוּךְ אַתָּה</b> "Blessed are you."</p>

<h4>Hebrew has no "is"</h4>
<p>A participle with a subject makes a full sentence with no verb "to be": <b>שֹׁמֵעַ עַבְדֶּךָ</b> "your servant is listening." The time comes from context.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 4:9 <b>הֲשֹׁמֵר אָחִי אָנֹכִי</b> "Am I my brother's keeper?"</li>
<li>Psalm 121:4 <b>הִנֵּה לֹא־יָנוּם וְלֹא יִישָׁן שׁוֹמֵר יִשְׂרָאֵל</b> "Behold, he who keeps Israel will neither slumber nor sleep."</li>
<li>1 Samuel 3:10 <b>דַּבֵּר כִּי שֹׁמֵעַ עַבְדֶּךָ</b> "Speak, for your servant is listening."</li>
<li>Psalm 118:26 <b>בָּרוּךְ הַבָּא בְּשֵׁם יְהוָה</b> "Blessed is he who comes in the name of the LORD," the crowd's cry in Matthew 21:9.</li>
</ul>`,
vocab:[
["גִּבּוֹר","mighty man, warrior, hero","gibbor · אֵל גִּבּוֹר (Isa 9:5)"],
["חַיִל","strength, wealth, army","chayil · אֵשֶׁת חַיִל woman of valor"],
["רֶכֶב","chariots, chariotry","rekhev"],
["חוֹמָה","wall (of a city)","chomah"],
["מָגֵן","shield","magen · מָגֵן דָּוִד"],
["קֶשֶׁת","bow; rainbow","qeshet"],
["חֵץ","arrow","chets"],
["שָׁלָל","plunder, spoil","shalal"],
["גְּבוּל","border, territory","gevul"],
["נַחַל","stream, wadi, valley","nachal"],
["נָהָר","river","nahar"],
["עֵמֶק","valley, plain","ʿemeq"],
["גִּבְעָה","hill","givʿah"],
["שֶׁמֶשׁ","sun","shemesh"],
["עָנָן","cloud","ʿanan"],
["עָפָר","dust, dry earth","ʿaphar"],
["אֲדָמָה","ground, land, soil","ʾadamah · אָדָם from the אֲדָמָה (Gen 2:7)"],
["כֶּרֶם","vineyard","kerem"],
["יַיִן","wine","yayin"],
["פְּרִי","fruit","peri · בּוֹרֵא פְּרִי הַגָּפֶן"]],
hw:[
["Parse","<p>Active or passive, gender and number, root:</p><ol class=\"heb-list\"><li>שֹׁמְרִים</li><li>בָּרוּךְ</li><li>יֹשֶׁבֶת</li><li>כְּתוּבִים</li><li>בֹּנֶה</li><li>הַבָּא</li><li>אֲרוּרָה</li><li>שֹׁמֵעַ</li></ol>","<ol><li>Active m. pl., שׁ־מ־ר: keepers, keeping</li><li>Passive m. sg., ב־ר־ך: blessed</li><li>Active f. sg., י־שׁ־ב: sitting, dwelling</li><li>Passive m. pl., כ־ת־ב: written</li><li>Active m. sg., ב־נ־ה: building, builder</li><li>Article + active m. sg. of ב־ו־א: the one who comes</li><li>Passive f. sg., א־ר־ר: cursed</li><li>Active m. sg., שׁ־מ־ע: hearing, listening</li></ol>"],
["Which use?","<p>Ongoing action, noun, or description? Translate.</p><ol class=\"heb-list\"><li>הֲשֹׁמֵר אָחִי אָנֹכִי</li><li>וְהוּא יֹשֵׁב פֶּתַח־הָאֹהֶל</li><li>בָּרוּךְ הַבָּא בְּשֵׁם יְהוָה</li><li>דַּבֵּר כִּי שֹׁמֵעַ עַבְדֶּךָ</li></ol>","<ol><li>Noun: \"Am I my brother's keeper?\"</li><li>Ongoing action: \"as he was sitting at the tent door\"</li><li>Description with the article: \"Blessed is he who comes in the name of the LORD\"</li><li>Ongoing action: \"Speak, for your servant is listening\"</li></ol>"],
["Psalm 121","<p>Psalm 121 uses the root שׁ־מ־ר six times. Find each one and parse it.</p>","<p>v. 3 שֹׁמְרֶךָ (participle + \"you\": your keeper) · v. 4 שׁוֹמֵר (participle: he who keeps) · v. 5 שֹׁמְרֶךָ (your keeper) · v. 7 יִשְׁמָרְךָ (impf 3ms + \"you\") and יִשְׁמֹר (impf 3ms) · v. 8 יִשְׁמָר (impf 3ms, with a pause vowel). The psalm is built on this one verb.</p>"],
["Review Weeks 13–22","<p>You now know the whole Qal. Write the 3ms of each form of <b>כָּתַב</b>: perfect, imperfect, wayyiqtol, imperative, cohortative (1cs), infinitive construct, infinitive absolute, active and passive participle.</p>","<p>כָּתַב · יִכְתֹּב · וַיִּכְתֹּב · כְּתֹב · אֶכְתְּבָה · כְּתֹב (לִכְתֹּב) · כָּתוֹב · כֹּתֵב · כָּתוּב</p>"]]});

window.WEEKS.push({n:23,title:"Meet the stems",bbh:"Part 3 · The derived stems",drill:"",
goal:"Identify any verb's stem from its clues (prefix, prefix vowel, doubling, ִי, מ in the participle) using the stem chart.",
grammar:`
<h4>One root, seven shapes</h4>
<p>In Week 12 you met the seven stems. Now you'll learn to spot each one. The traditional model verb is <b>קָטַל</b> "kill." Many of its forms are not in the Bible, but every grammar uses it because it is regular. Learn the shapes, not the verb.</p>
<table class="stack"><thead><tr><th>Stem</th><th style="text-align:right">Perfect 3ms</th><th style="text-align:right">Imperfect 3ms</th><th style="text-align:right">Imperative</th><th style="text-align:right">Participle</th></tr></thead><tbody>
<tr><td><b>Qal</b></td><td class="h">קָטַל</td><td class="h">יִקְטֹל</td><td class="h">קְטֹל</td><td class="h">קֹטֵל</td></tr>
<tr><td><b>Niphal</b></td><td class="h">נִקְטַל</td><td class="h">יִקָּטֵל</td><td class="h">הִקָּטֵל</td><td class="h">נִקְטָל</td></tr>
<tr><td><b>Piel</b></td><td class="h">קִטֵּל</td><td class="h">יְקַטֵּל</td><td class="h">קַטֵּל</td><td class="h">מְקַטֵּל</td></tr>
<tr><td><b>Pual</b></td><td class="h">קֻטַּל</td><td class="h">יְקֻטַּל</td><td class="h">(none)</td><td class="h">מְקֻטָּל</td></tr>
<tr><td><b>Hiphil</b></td><td class="h">הִקְטִיל</td><td class="h">יַקְטִיל</td><td class="h">הַקְטֵל</td><td class="h">מַקְטִיל</td></tr>
<tr><td><b>Hophal</b></td><td class="h">הָקְטַל</td><td class="h">יָקְטַל</td><td class="h">(none)</td><td class="h">מָקְטָל</td></tr>
<tr><td><b>Hithpael</b></td><td class="h">הִתְקַטֵּל</td><td class="h">יִתְקַטֵּל</td><td class="h">הִתְקַטֵּל</td><td class="h">מִתְקַטֵּל</td></tr>
</tbody></table>

<h4>The clues, in the order to check them</h4>
<ol>
<li><b>הִתְ / יִתְ / מִתְ</b> before the root → Hithpael.</li>
<li><b>נִ</b> before the root in the perfect or participle, or a <b>dagesh in the first root letter</b> after the imperfect prefix (<b>יִקָּטֵל</b>) → Niphal.</li>
<li><b>Dagesh in the middle root letter</b> → Piel (with <b>ִ</b> or <b>ַ</b>) or Pual (with <b>ֻ</b>).</li>
<li><b>ה</b> prefix in the perfect, <b>ַ</b> under the imperfect prefix, <b>ִי</b> before the last letter → Hiphil.</li>
<li><b>ָ</b> or <b>ֻ</b> under the prefix, with an <b>a</b> vowel at the end → Hophal.</li>
<li>None of these → Qal.</li>
</ol>
<p>Every stem except Qal and Niphal starts its participle with <b>מ</b>. Pual and Hophal, the two passives, have <b>u</b> or <b>o</b> vowels and no imperative.</p>

<h4>The names</h4>
<p>The stems are named after the verb <b>פָּעַל</b> "do": <b>נִפְעַל</b> Niphal, <b>פִּעֵל</b> Piel, <b>פֻּעַל</b> Pual, <b>הִפְעִיל</b> Hiphil, <b>הָפְעַל</b> Hophal, <b>הִתְפַּעֵל</b> Hithpael. The Qal ("light") is the plain stem.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:4 <b>וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ</b> "God separated the light from the darkness" (Hiphil).</li>
<li>Genesis 2:3 <b>וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ</b> "God blessed the seventh day and made it holy" (two Piels).</li>
<li>Genesis 3:8 <b>מִתְהַלֵּךְ בַּגָּן</b> "walking about in the garden" (Hithpael participle).</li>
<li>Genesis 2:4 <b>בְּהִבָּרְאָם</b> "when they were created" (Niphal infinitive of בָּרָא).</li>
</ul>`,
vocab:[
["צְדָקָה","righteousness, right action","tsedaqah · today also 'charity'"],
["צֶדֶק","righteousness, justice, what is right","tsedeq · Melchizedek"],
["חָכְמָה","wisdom, skill","chokhmah"],
["דַּעַת","knowledge","daʿat · עֵץ הַדַּעַת tree of knowledge"],
["חֶרְפָּה","reproach, disgrace","cherpah"],
["חֵמָה","wrath, heat, fury","chemah"],
["פֶּשַׁע","transgression, rebellion","peshaʿ"],
["אָוֶן","trouble, wickedness, iniquity","ʾaven"],
["הֶבֶל","breath, vapor, futility","hevel · Abel · Eccl 1:2"],
["כֹּחַ","strength, power","koach"],
["עֹז","strength, might","ʿoz"],
["גְּבוּרָה","might, mighty deed","gevurah"],
["תִּפְאֶרֶת","beauty, glory, splendor","tiphʾeret"],
["מְלָאכָה","work, craft, business","melaʾkhah · Gen 2:2"],
["מַעֲשֶׂה","deed, work, what is made","maʿaseh"],
["רָעָה","evil, harm, disaster","raʿah · feminine of רַע"],
["טוֹבָה","good thing, welfare, prosperity","tovah"],
["תָּמִים","whole, blameless, complete","tamim · Gen 6:9"],
["אַהֲבָה","love","ʾahavah"],
["יִרְאָה","fear, reverence","yirʾah · יִרְאַת יְהוָה the fear of the LORD"]],
hw:[
["Name the stem","<ol class=\"heb-list\"><li>נִשְׁבַּר</li><li>דִּבֶּר</li><li>הִשְׁלִיךְ</li><li>מִתְהַלֵּךְ</li><li>יְבַקֵּשׁ</li><li>מְקֻדָּשׁ</li><li>יַבְדִּיל</li><li>יִכָּרֵת</li><li>הָשְׁלַךְ</li><li>שָׁמַר</li></ol>","<ol><li>Niphal (נִ prefix)</li><li>Piel (doubled middle letter, ִ)</li><li>Hiphil (ה prefix, ִי)</li><li>Hithpael (מִתְ)</li><li>Piel (יְ prefix, doubling)</li><li>Pual (מְ + ֻ + doubling)</li><li>Hiphil (יַ prefix, ִי)</li><li>Niphal (dagesh in the first root letter after the prefix)</li><li>Hophal (ָ under the ה, a-vowel at the end)</li><li>Qal</li></ol>"],
["Copy the chart","<p>Write the stem chart from memory on a card: 7 stems × perfect, imperfect, imperative and participle. Check it against the lesson. Do this every day until it's perfect.</p>",""],
["Same root, different stems","<p>Translate and name each stem. The root is ק־ד־שׁ.</p><ol class=\"heb-list\"><li>וַיְקַדֵּשׁ אֹתוֹ</li><li>וְהִתְקַדִּשְׁתֶּם וִהְיִיתֶם קְדֹשִׁים</li><li>קָדוֹשׁ אָנִי</li></ol>","<ol><li>Piel: \"and he made it holy\" (Gen 2:3)</li><li>Hithpael: \"you shall sanctify yourselves and be holy\" (Lev 11:44)</li><li>The adjective: \"I am holy\" (Lev 11:44)</li></ol>"],
["Hunt in Genesis 1–3","<p>Find one example of each of five different stems in Genesis 1–3. Use an interlinear if you need to.</p>","<p>Examples: Qal בָּרָא (1:1); Hiphil וַיַּבְדֵּל (1:4); Piel וַיְבָרֶךְ (1:22); Niphal בְּהִבָּרְאָם (2:4); Hithpael מִתְהַלֵּךְ and וַיִּתְחַבֵּא (3:8).</p>"]]});

window.WEEKS.push({n:24,title:"The Niphal: strong verbs",bbh:"Part 3 · The derived stems",drill:"",
goal:"Write and recognize the Niphal of a strong verb in every form, and translate it as passive, reflexive, or reciprocal.",
grammar:`
<h4>The form</h4>
<p>The Niphal adds <b>נ</b>. In the perfect and participle you see it as <b>נִ</b>. In the imperfect, imperative and infinitive the נ assimilates into the first root letter, leaving a <b>dagesh</b>.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">שָׁמַר</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Perfect 3ms · 3cp</td><td class="h">נִשְׁמַר · נִשְׁמְרוּ</td><td>he was kept / was on guard · they were kept</td></tr>
<tr><td>Perfect 1cs</td><td class="h">נִשְׁמַרְתִּי</td><td>I was kept</td></tr>
<tr><td>Imperfect 3ms · 3mp</td><td class="h">יִשָּׁמֵר · יִשָּׁמְרוּ</td><td>he will be kept</td></tr>
<tr><td>Imperative ms</td><td class="h">הִשָּׁמֵר</td><td>be on guard! beware!</td></tr>
<tr><td>Infinitive construct</td><td class="h">הִשָּׁמֵר</td><td>to be kept</td></tr>
<tr><td>Participle ms</td><td class="h">נִשְׁמָר</td><td>being kept</td></tr>
</tbody></table>
<p>The perfect endings and imperfect prefixes are the same ones you know from the Qal. Only the stem changes.</p>
<div class="note">The Niphal perfect 3ms <b>נִשְׁמַר</b> and the Qal imperfect 1cp <b>נִשְׁמֹר</b> both start with <b>נִ</b>. Look at the second vowel: <b>ַ</b> in the Niphal, <b>ֹ</b> in the Qal.</div>

<h4>When the first letter is a guttural</h4>
<p>A guttural can't take the dagesh, so the prefix vowel lengthens: <b>יֵעָזֵב</b> "he will be left," not יִעָּזֵב.</p>

<h4>What it means</h4>
<ul>
<li><b>Passive</b> of the Qal: <b>נִשְׁבַּר</b> "it was broken."</li>
<li><b>Reflexive</b>: <b>הִשָּׁמֶר לְךָ</b> "guard yourself, take care" (Deut 4:9).</li>
<li><b>Reciprocal</b>, doing something to each other: <b>נִלְחַם</b> "fight," <b>נוֹעֲצוּ</b> "they consulted together."</li>
<li>Some verbs appear <b>only</b> in the Niphal, with an active English meaning: <b>נִלְחַם</b> "he fought," <b>נִשְׁבַּע</b> "he swore."</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>Exodus 14:14 <b>יְהוָה יִלָּחֵם לָכֶם וְאַתֶּם תַּחֲרִישׁוּן</b> "The LORD will fight for you, and you shall hold your peace."</li>
<li>Genesis 12:3 <b>וְנִבְרְכוּ בְךָ כֹּל מִשְׁפְּחֹת הָאֲדָמָה</b> "And in you all the families of the earth shall be blessed."</li>
<li>Genesis 6:11 <b>וַתִּשָּׁחֵת הָאָרֶץ לִפְנֵי הָאֱלֹהִים</b> "The earth was corrupt before God."</li>
<li>Isaiah 53:5 <b>וּבַחֲבֻרָתוֹ נִרְפָּא־לָנוּ</b> "and with his stripes we are healed."</li>
</ul>`,
vocab:[
["לָחַם","fight (Niphal); eat (Qal, rare)","lacham · נִלְחַם · מִלְחָמָה war"],
["שָׁבַע","swear an oath (Niphal)","shavaʿ · נִשְׁבַּע · Beersheba 'well of the oath'"],
["שָׁאַר","remain, be left (Niphal)","shaʾar · נִשְׁאַר"],
["סָתַר","hide (Hiphil); be hidden (Niphal)","satar · סֵתֶר hiding place"],
["מָלַט","escape (Niphal); rescue (Piel)","malat"],
["פָּלָא","be wonderful, extraordinary (Niphal)","palaʾ · פֶּלֶא wonder (Isa 9:5)"],
["נָחַם","regret, relent (Niphal); comfort (Piel)","nacham · Nahum, Nehemiah"],
["יָתַר","be left over (Niphal)","yatar"],
["נָצַב","stand, take one's stand (Niphal)","natsav · מַצֵּבָה standing stone"],
["יָעַץ","advise, counsel; consult (Niphal)","yaʿats · יוֹעֵץ counselor"],
["בָּהַל","be terrified, be in a hurry (Niphal)","bahal"],
["כָּנַע","be humbled, humble oneself (Niphal)","kanaʿ"],
["שָׁמַד","be destroyed (Niphal); destroy (Hiphil)","shamad"],
["שְׁאֵרִית","remnant, rest","sheʾerit · the remnant of Israel"],
["יֶתֶר","remainder, rest; excess","yeter"],
["שְׁבוּעָה","oath","shevuʿah"],
["אָלָה","oath, curse","ʾalah"],
["עֵצָה","counsel, advice, plan","ʿetsah"],
["מַמְלָכָה","kingdom","mamlakhah"],
["מַלְכוּת","kingship, reign, kingdom","malkhut"]],
hw:[
["Build the Niphal","<p>Write the Niphal perfect 3ms, 3cp and 1cs, imperfect 3ms, imperative ms and participle ms of <b>כָּתַב</b> and <b>שָׁבַר</b>.</p>","<p>נִכְתַּב · נִכְתְּבוּ · נִכְתַּבְתִּי · יִכָּתֵב · הִכָּתֵב · נִכְתָּב</p><p>נִשְׁבַּר · נִשְׁבְּרוּ · נִשְׁבַּרְתִּי · יִשָּׁבֵר · הִשָּׁבֵר · נִשְׁבָּר</p>"],
["Qal or Niphal?","<ol class=\"heb-list\"><li>נִשְׁמַר</li><li>נִשְׁמֹר</li><li>יִשָּׁבֵר</li><li>יִשְׁבֹּר</li><li>נִלְחַם</li><li>נִזְכֹּר</li></ol>","<ol><li>Niphal pf 3ms: he was kept</li><li>Qal impf 1cp: we will keep</li><li>Niphal impf 3ms: it will be broken</li><li>Qal impf 3ms: he will break</li><li>Niphal pf 3ms: he fought</li><li>Qal impf 1cp: we will remember</li></ol>"],
["Translate","<ol class=\"heb-list\"><li>יְהוָה יִלָּחֵם לָכֶם</li><li>וְנִבְרְכוּ בְךָ כֹּל מִשְׁפְּחֹת הָאֲדָמָה</li><li>וַתִּשָּׁחֵת הָאָרֶץ לִפְנֵי הָאֱלֹהִים</li><li>וּבַחֲבֻרָתוֹ נִרְפָּא־לָנוּ</li></ol>","<ol><li>\"The LORD will fight for you\" (Exod 14:14).</li><li>\"In you all the families of the earth shall be blessed\" (Gen 12:3). Paul quotes it in Galatians 3:8.</li><li>\"The earth was corrupt before God\" (Gen 6:11).</li><li>\"With his stripes we are healed\" (Isa 53:5).</li></ol>"],
["Passive or reflexive?","<p>For each, decide whether the Niphal is passive, reflexive, or reciprocal: נִשְׁבַּר (broke), הִשָּׁמֶר (take care), נִלְחֲמוּ (they fought), נִסְתַּר (hid, was hidden), נוֹעֲצוּ (consulted).</p>","<p>Passive: נִשְׁבַּר. Reflexive: הִשָּׁמֶר. Reciprocal: נִלְחֲמוּ, נוֹעֲצוּ. נִסְתַּר can be either: \"was hidden\" or \"hid himself.\" Context decides.</p>"]]});

window.WEEKS.push({n:25,title:"The Niphal: weak verbs",bbh:"Part 3 · The derived stems",drill:"",
goal:"Recognize Niphal forms of I-י, I-נ, III-ה, hollow and guttural verbs, especially נוֹ- perfects and short wayyiqtols like וַיֵּרָא.",
grammar:`
<h4>The classes</h4>
<table class="stack"><thead><tr><th>Class</th><th>What happens</th><th style="text-align:right">Examples</th></tr></thead><tbody>
<tr><td><b>I-י</b> (once I-ו)</td><td>The old ו comes back: <b>נוֹ</b> in the perfect, <b>וָּ</b> in the imperfect</td><td class="h">נוֹלַד he was born · נוֹדַע it became known · יִוָּלֵד he will be born · נוֹלָד born</td></tr>
<tr><td><b>I-נ</b></td><td>נ assimilates: a dagesh in the second letter</td><td class="h">נִגַּשׁ he drew near · יִנָּצֵל he will be rescued</td></tr>
<tr><td><b>III-ה</b></td><td>ending <b>ָה</b>, <b>ֶה</b>; short wayyiqtol</td><td class="h">נִרְאָה he appeared · יֵרָאֶה he will appear · וַיֵּרָא and he appeared</td></tr>
<tr><td><b>hollow</b></td><td><b>נָ</b> with a <b>וֹ</b></td><td class="h">נָכוֹן established, firm · יִכּוֹן it will be established</td></tr>
<tr><td><b>I-א</b></td><td>composite sheva; the prefix vowel lengthens</td><td class="h">נֶאֱמָן faithful, sure · יֵאָמֵן it will be confirmed</td></tr>
<tr><td><b>III-א</b></td><td>the א is quiet</td><td class="h">נִמְצָא he was found · נִקְרָא he was called</td></tr>
</tbody></table>

<h4>Watch for וַיֵּרָא</h4>
<p>"The LORD appeared" is <b>וַיֵּרָא</b> (Niphal). "And he saw" is <b>וַיַּרְא</b> (Qal). The only difference is the vowel under the prefix: <b>ֵ</b> for Niphal, <b>ַ</b> for Qal. Exodus 3:2 has both in one verse.</p>

<h4>Faithful and firm: א־מ־ן</h4>
<p>The root א־מ־ן is the source of <b>אָמֵן</b> "amen." In the Niphal, <b>נֶאֱמָן</b> means "faithful, reliable, sure." In the Hiphil (Week 30), <b>הֶאֱמִין</b> means "believe, trust." Isaiah plays on both: <b>אִם לֹא תַאֲמִינוּ כִּי לֹא תֵאָמֵנוּ</b> "If you will not believe, surely you shall not be established" (Isa 7:9).</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 12:7 <b>וַיֵּרָא יְהוָה אֶל־אַבְרָם</b> "The LORD appeared to Abram."</li>
<li>Genesis 21:3 <b>אֶת־שֶׁם־בְּנוֹ הַנּוֹלַד־לוֹ</b> "the name of his son who was born to him."</li>
<li>2 Samuel 7:16 <b>וְנֶאְמַן בֵּיתְךָ וּמַמְלַכְתְּךָ עַד־עוֹלָם</b> "Your house and your kingdom shall be made sure forever."</li>
<li>Genesis 22:14 <b>בְּהַר יְהוָה יֵרָאֶה</b> "On the mount of the LORD it shall be seen (or, he will appear)."</li>
</ul>`,
vocab:[
["כּוּן","be firm, established (Niphal); prepare (Hiphil)","kun · נָכוֹן"],
["אָמַן","be faithful, sure (Niphal); believe (Hiphil)","ʾaman · נֶאֱמָן · הֶאֱמִין"],
["בִּין","understand, discern","bin · נָבוֹן discerning"],
["נָבָא","prophesy (Niphal, Hithpael)","navaʾ · נָבִיא prophet"],
["חָלָה","be sick, weak","chalah"],
["פּוּץ","be scattered, scatter","puts · Gen 11:4"],
["חָלַם","dream","chalam"],
["חָזָה","see, behold (in a vision)","chazah"],
["אֱמוּנָה","faithfulness, steadiness","ʾemunah · Hab 2:4"],
["בִּינָה","understanding, insight","binah"],
["תְּבוּנָה","understanding, skill","tevunah"],
["חֲלוֹם","dream","chalom"],
["חָזוֹן","vision","chazon"],
["מַרְאֶה","sight, appearance, vision","marʾeh"],
["אוֹת","sign, mark, miracle","ʾot · pl. אֹתוֹת"],
["מוֹפֵת","wonder, sign, portent","mophet"],
["עֵד","witness","ʿed"],
["עֵדוּת","testimony, the covenant law","ʿedut · אֲרוֹן הָעֵדֻת ark of the testimony"],
["שֶׁקֶר","lie, falsehood","sheqer · עֵד שָׁקֶר false witness"],
["אָמֵן","amen, surely, so be it","ʾamen · Deut 27:15"]],
hw:[
["Find the root","<ol class=\"heb-list\"><li>נוֹלַד</li><li>וַיֵּרָא</li><li>נָכוֹן</li><li>נִגַּשׁ</li><li>נוֹדַע</li><li>נִמְצָא</li><li>נֶאֱמָן</li><li>יִגָּלֶה</li></ol>","<ol><li>י־ל־ד, he was born</li><li>ר־א־ה, and he appeared</li><li>כ־ו־ן, established</li><li>נ־ג־שׁ, he drew near</li><li>י־ד־ע, it became known</li><li>מ־צ־א, he was found</li><li>א־מ־ן, faithful</li><li>ג־ל־ה, it will be revealed</li></ol>"],
["Saw or appeared?","<p>Read Exodus 3:2 and find both forms of ר־א־ה. Which is Qal and which is Niphal?</p><p class=\"h\">וַיֵּרָא מַלְאַךְ יְהוָה אֵלָיו בְּלַבַּת־אֵשׁ מִתּוֹךְ הַסְּנֶה וַיַּרְא וְהִנֵּה הַסְּנֶה בֹּעֵר בָּאֵשׁ</p>","<p><b>וַיֵּרָא</b> is Niphal: \"the angel of the LORD appeared to him in a flame of fire.\" <b>וַיַּרְא</b> is Qal: \"and he looked, and behold, the bush was burning.\"</p>"],
["Isaiah's wordplay","<p>Translate Isaiah 7:9b and explain the pun.</p><p class=\"h\">אִם לֹא תַאֲמִינוּ כִּי לֹא תֵאָמֵנוּ</p>","<p>\"If you will not believe, surely you shall not be established.\" Both verbs come from א־מ־ן: Hiphil תַאֲמִינוּ \"you believe,\" Niphal תֵאָמֵנוּ \"you will be made firm.\" One English attempt: \"If you do not stand firm in faith, you will not stand at all.\"</p>"],
["Read 2 Samuel 7:16","<p>Translate with a lexicon, and find the two Niphal forms.</p><p class=\"h\">וְנֶאְמַן בֵּיתְךָ וּמַמְלַכְתְּךָ עַד־עוֹלָם לְפָנֶיךָ כִּסְאֲךָ יִהְיֶה נָכוֹן עַד־עוֹלָם</p>","<p>\"Your house and your kingdom shall be made sure forever before you; your throne shall be established forever.\" Niphals: וְנֶאְמַן (א־מ־ן) and נָכוֹן (כ־ו־ן). This promise to David stands behind the hope for a Messiah from David's line (Luke 1:32–33).</p>"]]});

window.WEEKS.push({n:26,title:"The Piel: strong verbs",bbh:"Part 3 · The derived stems",drill:"",
goal:"Write and recognize the Piel of a strong verb, and translate it as causing a state, as intensive or repeated action, or as a verb made from a noun.",
grammar:`
<h4>The form: double the middle letter</h4>
<p>The Piel doubles the second root letter with a <b>dagesh</b>. The perfect has <b>ִ</b> under the first letter; the imperfect has <b>ְ</b> under the prefix and <b>ַ</b> under the first root letter. All non-perfect forms share the vowel pattern <b>ַ … ֵ</b>.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">לָמַד → "teach"</th></tr></thead><tbody>
<tr><td>Perfect 3ms · 3fs · 1cs · 3cp</td><td class="h">לִמַּד · לִמְּדָה · לִמַּדְתִּי · לִמְּדוּ</td></tr>
<tr><td>Imperfect 3ms · 1cs · 3mp</td><td class="h">יְלַמֵּד · אֲלַמֵּד · יְלַמְּדוּ</td></tr>
<tr><td>Wayyiqtol 3ms</td><td class="h">וַיְלַמֵּד</td></tr>
<tr><td>Imperative ms</td><td class="h">לַמֵּד</td></tr>
<tr><td>Infinitive construct</td><td class="h">לַמֵּד</td></tr>
<tr><td>Participle ms</td><td class="h">מְלַמֵּד</td></tr>
</tbody></table>
<p>The dagesh sometimes drops when its letter has a sheva, especially after <b>וַיְ</b>: <b>וַיְבַקְשׁוּ</b> "and they sought." The <b>ְ</b> under the prefix still marks it as Piel.</p>

<h4>What it means</h4>
<ul>
<li><b>Causing a state</b> (factitive): <b>קָדַשׁ</b> "be holy" → <b>קִדֵּשׁ</b> "make holy, consecrate." <b>גָּדַל</b> "be great, grow" → Piel "raise (a child), magnify." <b>לָמַד</b> "learn" → <b>לִמַּד</b> "teach."</li>
<li><b>Intensive or repeated</b>: <b>שָׁבַר</b> "break" → <b>שִׁבַּר</b> "smash to pieces."</li>
<li><b>From a noun</b> (denominative): <b>כֹּהֵן</b> "priest" → <b>כִּהֵן</b> "serve as priest."</li>
<li>Some verbs are <b>Piel only</b>: <b>בִּקֵּשׁ</b> "seek," <b>דִּבֶּר</b> "speak."</li>
</ul>

<h4>Atonement: כִּפֶּר</h4>
<p>The Piel <b>כִּפֶּר</b> "make atonement" is the verb of the Day of Atonement, <b>יוֹם כִּפֻּרִים</b> (Yom Kippur). The lid of the ark is the <b>כַּפֹּרֶת</b>, the "mercy seat." Paul uses the Greek word for it of Christ in Romans 3:25.</p>

<h4>In real verses</h4>
<ul>
<li>Leviticus 16:30 <b>כִּי־בַיּוֹם הַזֶּה יְכַפֵּר עֲלֵיכֶם לְטַהֵר אֶתְכֶם</b> "For on this day atonement shall be made for you, to cleanse you."</li>
<li>Psalm 119:12 <b>בָּרוּךְ אַתָּה יְהוָה לַמְּדֵנִי חֻקֶּיךָ</b> "Blessed are you, O LORD; teach me your statutes."</li>
<li>Isaiah 1:2 <b>בָּנִים גִּדַּלְתִּי וְרוֹמַמְתִּי</b> "I have raised and brought up children."</li>
<li>Isaiah 40:1 <b>נַחֲמוּ נַחֲמוּ עַמִּי</b> "Comfort, comfort my people" (Piel imperatives).</li>
</ul>`,
vocab:[
["בָּקַשׁ","seek (Piel: בִּקֵּשׁ)","baqash"],
["כָּפַר","make atonement (Piel: כִּפֶּר)","kaphar · יוֹם כִּפֻּרִים"],
["לָמַד","learn; (Piel) teach","lamad · תַּלְמוּד Talmud"],
["שָׁרַת","minister, serve (Piel)","sharat · מְשָׁרֵת servant"],
["חָלַל","profane (Piel); begin (Hiphil)","chalal"],
["גָּדַל","grow up, be great; (Piel) raise, magnify","gadal"],
["קָטַר","burn incense, make smoke (Piel, Hiphil)","qatar"],
["שָׁלֵם","be complete; (Piel) repay, make good","shalem · שָׁלוֹם"],
["שָׁחַת","destroy, ruin (Piel, Hiphil)","shachat"],
["קְטֹרֶת","incense","qetoret"],
["כַּפֹּרֶת","mercy seat, atonement cover","kapporet"],
["מְנוֹרָה","lampstand","menorah"],
["שֻׁלְחָן","table","shulchan · שֻׁלְחָן עָרוּךְ"],
["נֵר","lamp","ner · Ps 119:105"],
["אֵפוֹד","ephod (priestly garment)","ʾephod"],
["פָּרֹכֶת","veil, curtain (before the Holy of Holies)","parokhet"],
["מִגְדָּל","tower","migdal · Magdala"],
["חָצֵר","courtyard; village","chatser"],
["עַמּוּד","pillar, column","ʿammud · עַמּוּד עָנָן pillar of cloud"],
["קֶרֶן","horn; ray","qeren"]],
hw:[
["Build the Piel","<p>Write the Piel perfect 3ms, 1cs, 3cp; imperfect 3ms, 3mp; imperative ms; participle ms of <b>דָּבַר</b> \"speak\" and <b>קָדַשׁ</b> \"consecrate.\"</p>","<p>דִּבֶּר · דִּבַּרְתִּי · דִּבְּרוּ · יְדַבֵּר · יְדַבְּרוּ · דַּבֵּר · מְדַבֵּר</p><p>קִדֵּשׁ · קִדַּשְׁתִּי · קִדְּשׁוּ · יְקַדֵּשׁ · יְקַדְּשׁוּ · קַדֵּשׁ · מְקַדֵּשׁ</p>"],
["Qal or Piel?","<ol class=\"heb-list\"><li>לָמַד</li><li>לִמַּד</li><li>יִלְמַד</li><li>יְלַמֵּד</li><li>שָׁבַר</li><li>שִׁבַּר</li><li>מְבַקֵּשׁ</li><li>דַּבֵּר</li></ol>","<ol><li>Qal pf 3ms: he learned</li><li>Piel pf 3ms: he taught</li><li>Qal impf 3ms: he will learn</li><li>Piel impf 3ms: he will teach</li><li>Qal pf 3ms: he broke</li><li>Piel pf 3ms: he smashed</li><li>Piel ptc ms: seeking</li><li>Piel impv ms: speak!</li></ol>"],
["Translate","<ol class=\"heb-list\"><li>בָּרוּךְ אַתָּה יְהוָה לַמְּדֵנִי חֻקֶּיךָ</li><li>נַחֲמוּ נַחֲמוּ עַמִּי יֹאמַר אֱלֹהֵיכֶם</li><li>כִּי־בַיּוֹם הַזֶּה יְכַפֵּר עֲלֵיכֶם</li></ol>","<ol><li>\"Blessed are you, O LORD; teach me your statutes\" (Ps 119:12).</li><li>\"Comfort, comfort my people, says your God\" (Isa 40:1). נַחֲמוּ is a Piel imperative; the ח can't double, so you see no dagesh.</li><li>\"For on this day atonement shall be made for you\" (Lev 16:30).</li></ol>"],
["Draw the tabernacle","<p>Sketch the tabernacle and label in Hebrew: אָרוֹן, כַּפֹּרֶת, כְּרוּבִים, פָּרֹכֶת, מְנוֹרָה, שֻׁלְחָן, מִזְבַּח הַקְּטֹרֶת, מִזְבֵּחַ, חָצֵר, עַמּוּדִים. Read Exodus 25–27 in English as you work.</p>",""]]});

window.WEEKS.push({n:27,title:"The Piel: weak verbs",bbh:"Part 3 · The derived stems",drill:"",
goal:"Recognize Piel forms of guttural, III-ה, hollow and geminate verbs, including compensatory lengthening and short forms like וַיְצַו.",
grammar:`
<h4>When the middle letter can't double</h4>
<p>Gutturals and ר don't take a dagesh. The Piel then does one of two things:</p>
<ul>
<li><b>Lengthens the vowel before it</b> (compensation), with א, ע and ר: <b>בֵּרֵךְ</b> "he blessed" (not בִּרֵּךְ), <b>מֵאֵן</b> "he refused," <b>גֵּרֵשׁ</b> "he drove out."</li>
<li><b>Keeps the short vowel</b> ("virtual doubling"), usually with ה and ח: <b>נִחַם</b> "he comforted," <b>רִחַם</b> "he had compassion," <b>מִהַר</b> "he hurried."</li>
</ul>
<p>Either way the imperfect still has <b>ְ</b> under the prefix: <b>יְבָרֵךְ</b>, <b>יְנַחֵם</b>. That sheva is your Piel clue.</p>

<h4>III-ה Piel</h4>
<p>The pattern is the same as in the Qal, with the Piel doubling: <b>צִוָּה</b> "he commanded," <b>צִוִּיתִי</b> "I commanded," <b>יְצַוֶּה</b> "he will command." The wayyiqtol is short: <b>וַיְצַו</b> "and he commanded." You will see וַיְצַו hundreds of times.</p>

<h4>Hollow and geminate verbs: Polel and Poel</h4>
<p>Hollow and geminate roots form their Piel-type stem by repeating a letter or adding <b>וֹ</b> instead of doubling: <b>קוֹמֵם</b> "raise up," <b>כּוֹנֵן</b> "establish," <b>רוֹמֵם</b> "exalt," <b>סוֹבֵב</b> "go around." These are called Polel and Poel. They mean what a Piel would.</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 22:1 <b>וְהָאֱלֹהִים נִסָּה אֶת־אַבְרָהָם</b> "God tested Abraham" (Piel of נָסָה).</li>
<li>Genesis 3:24 <b>וַיְגָרֶשׁ אֶת־הָאָדָם</b> "So he drove out the man."</li>
<li>Psalm 103:13 <b>כְּרַחֵם אָב עַל־בָּנִים רִחַם יְהוָה עַל־יְרֵאָיו</b> "As a father has compassion on his children, so the LORD has compassion on those who fear him."</li>
<li>Psalm 27:14 <b>קַוֵּה אֶל־יְהוָה חֲזַק וְיַאֲמֵץ לִבֶּךָ</b> "Wait for the LORD; be strong, and let your heart take courage."</li>
</ul>`,
vocab:[
["צָוָה","command (Piel: צִוָּה)","tsavah · מִצְוָה commandment"],
["קָוָה","wait for, hope (Piel: קִוָּה)","qavah · Isa 40:31"],
["כָּסָה","cover, conceal (Piel: כִּסָּה)","kasah"],
["נָסָה","test, try (Piel: נִסָּה)","nasah · Massah"],
["גָּרַשׁ","drive out, cast out (Piel: גֵּרֵשׁ)","garash"],
["מָאֵן","refuse (Piel: מֵאֵן)","maʾen"],
["טָהֵר","be clean; (Piel) cleanse","taher"],
["רָחַם","have compassion (Piel: רִחַם)","racham · רֶחֶם womb"],
["יָחַל","wait, hope (Piel, Hiphil)","yachal"],
["גָּאַל","redeem, act as kinsman","gaʾal · גֹּאֵל redeemer (Job 19:25; Ruth)"],
["בָּזָה","despise","bazah"],
["עָשַׁק","oppress, extort","ʿashaq"],
["תִּקְוָה","hope; cord","tiqvah · הַתִּקְוָה Israel's anthem"],
["רַחֲמִים","compassion, mercy","rachamim · always plural"],
["צָרָה","distress, trouble","tsarah"],
["צַר","adversary, foe; narrow","tsar"],
["דַּל","poor, weak, lowly","dal"],
["עָנִי","poor, afflicted","ʿani"],
["אֶבְיוֹן","needy, poor","ʾevyon"],
["עֳנִי","affliction, misery","ʿoni · Exod 3:7"]],
hw:[
["Spot the Piel","<p>Give the root. Is the middle letter doubled, lengthened, or virtually doubled?</p><ol class=\"heb-list\"><li>בֵּרֵךְ</li><li>נִחַם</li><li>מֵאֵן</li><li>וַיְצַו</li><li>יְבָרֵךְ</li><li>צִוִּיתִי</li><li>רִחַם</li><li>קוֹמֵם</li></ol>","<ol><li>ב־ר־ך, lengthened (ֵ before ר)</li><li>נ־ח־ם, virtual doubling</li><li>מ־א־ן, lengthened</li><li>צ־ו־ה, short wayyiqtol: and he commanded</li><li>ב־ר־ך, lengthened, with the Piel ְ under the prefix</li><li>צ־ו־ה, doubled ו: I commanded</li><li>ר־ח־ם, virtual doubling</li><li>ק־ו־ם, Polel: raise up</li></ol>"],
["Read Genesis 22:1–2","<p>Translate, and parse every verb.</p><p class=\"h\">וַיְהִי אַחַר הַדְּבָרִים הָאֵלֶּה וְהָאֱלֹהִים נִסָּה אֶת־אַבְרָהָם וַיֹּאמֶר אֵלָיו אַבְרָהָם וַיֹּאמֶר הִנֵּנִי</p>","<p>\"After these things God tested Abraham and said to him, 'Abraham!' And he said, 'Here I am.'\" וַיְהִי (Qal wayyiqtol of הָיָה) · נִסָּה (Piel pf 3ms of נ־ס־ה; note the noun-first clause, Week 17) · וַיֹּאמֶר ×2 (Qal wayyiqtol 3ms of אָמַר). הִנֵּנִי is הִנֵּה + \"me.\"</p>"],
["Translate","<ol class=\"heb-list\"><li>כְּרַחֵם אָב עַל־בָּנִים רִחַם יְהוָה עַל־יְרֵאָיו</li><li>קַוֵּה אֶל־יְהוָה</li><li>וַיְגָרֶשׁ אֶת־הָאָדָם</li></ol>","<ol><li>\"As a father has compassion on his children, so the LORD has compassion on those who fear him\" (Ps 103:13).</li><li>\"Wait for the LORD\" (Ps 27:14).</li><li>\"So he drove out the man\" (Gen 3:24).</li></ol>"],
["The redeemer","<p>Read Ruth 3–4 in English. Find every use of \"redeem\" or \"redeemer\" (גָּאַל, גֹּאֵל) and write one paragraph on what a גֹּאֵל did, and how Job 19:25 and Isaiah 47:4 use the word for God.</p>","<p>A גֹּאֵל was the nearest relative, responsible for buying back family land, freeing a relative sold into slavery, and continuing the family line (Lev 25:25, 47–49; Deut 25:5–10). Boaz acts as Ruth's גֹּאֵל. Job says, \"I know that my redeemer (גֹּאֲלִי) lives,\" and Isaiah calls the LORD \"our redeemer (גֹּאֲלֵנוּ).\"</p>"]]});

window.WEEKS.push({n:28,title:"The Pual",bbh:"Part 3 · The derived stems",drill:"",
goal:"Recognize the Pual (the passive of the Piel) by its u-vowel and doubling, and translate it as a passive.",
grammar:`
<h4>The form: Piel shape, u-vowel</h4>
<p>The Pual keeps the Piel's doubled middle letter but puts <b>ֻ</b> (qibbuts) under the first root letter and <b>ַ</b> under the second. It has no imperative, because you can't command someone to <i>be</i> done to.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">Pattern</th><th style="text-align:right">Attested example</th></tr></thead><tbody>
<tr><td>Perfect 3ms</td><td class="h">קֻטַּל</td><td class="h">יֻלַּד was born (Isa 9:5)</td></tr>
<tr><td>Perfect 1cs</td><td class="h">קֻטַּלְתִּי</td><td class="h">גֻּנַּבְתִּי I was stolen (Gen 40:15)</td></tr>
<tr><td>Imperfect 3ms</td><td class="h">יְקֻטַּל</td><td class="h">יְשֻׁלַּח he will be sent</td></tr>
<tr><td>Participle ms</td><td class="h">מְקֻטָּל</td><td class="h">מְהֻלָּל praised (Ps 18:4)</td></tr>
</tbody></table>
<p>With a guttural or ר in the middle, the <b>ֻ</b> lengthens to <b>ֹ</b>: <b>מְבֹרָךְ</b> "blessed" (Ps 113:2).</p>

<h4>What it means</h4>
<p>The Pual is the <b>passive of the Piel</b>: Piel <b>בִּקֵּשׁ</b> "he sought" → Pual "it was sought"; Piel <b>הִלֵּל</b> "he praised" → Pual <b>מְהֻלָּל</b> "praised, worthy of praise."</p>
<div class="note">The Pual is rare: about 470 occurrences in the whole Bible. Many Pual participles work as adjectives, so learn them as words: <b>מְבֹרָךְ</b> "blessed," <b>מְהֻלָּל</b> "praised," <b>מְקֻדָּשׁ</b> "consecrated."</div>

<h4>A hidden stem: the Qal passive</h4>
<p>Some forms with <b>u</b>-vowels are not true Puals but an old <b>Qal passive</b> that later scribes pointed like a Pual or Hophal. The best-known is <b>לֻקֳחָה</b> "she was taken" in Genesis 2:23. Your lexicon will usually say "Qal passive" or list it under Pual.</p>

<h4>In real verses</h4>
<ul>
<li>Isaiah 9:5 (9:6 in English) <b>כִּי־יֶלֶד יֻלַּד־לָנוּ בֵּן נִתַּן־לָנוּ</b> "For to us a child is born, to us a son is given." One Pual, one Niphal.</li>
<li>Psalm 48:2 <b>גָּדוֹל יְהוָה וּמְהֻלָּל מְאֹד</b> "Great is the LORD and greatly to be praised."</li>
<li>Psalm 113:2 <b>יְהִי שֵׁם יְהוָה מְבֹרָךְ</b> "Blessed be the name of the LORD."</li>
<li>Genesis 40:15 <b>כִּי־גֻנֹּב גֻּנַּבְתִּי מֵאֶרֶץ הָעִבְרִים</b> "For I was indeed stolen away from the land of the Hebrews." Joseph, with an infinitive absolute for emphasis.</li>
</ul>`,
vocab:[
["בַּעַל","owner, husband, lord; Baal","baʿal"],
["שִׁפְחָה","maidservant, slave girl","shiphchah · Hagar (Gen 16:1)"],
["אָמָה","maidservant, female slave","ʾamah"],
["כַּלָּה","bride, daughter-in-law","kallah"],
["חָתָן","bridegroom, son-in-law","chatan"],
["נָשִׂיא","prince, chief, leader","nasiʾ · today 'president'"],
["שֹׁטֵר","officer, official","shoter · today 'police officer'"],
["סָרִיס","court official, eunuch","saris · Gen 39:1"],
["מַלְכָּה","queen","malkah"],
["שׁוֹעֵר","gatekeeper","shoʿer"],
["נָכְרִי","foreign; foreigner","nokhri · Ruth 2:10"],
["זָר","strange, foreign; stranger","zar"],
["אַלּוּף","chief, clan leader; friend","ʾalluph"],
["כָּבַס","wash (clothes) (Piel)","kavas"],
["זָרַק","toss, sprinkle","zaraq"],
["חָתַם","seal, seal up","chatam · חוֹתָם seal"],
["זָכָר","male","zakhar · Gen 1:27"],
["נְקֵבָה","female","neqevah · Gen 1:27"],
["בְּתוּלָה","virgin, young woman","betulah"],
["מִשְׁתֶּה","feast, banquet","mishteh · from שָׁתָה drink"]],
hw:[
["Piel or Pual?","<ol class=\"heb-list\"><li>בִּקֵּשׁ</li><li>בֻּקַּשׁ</li><li>מְבַקֵּשׁ</li><li>מְהֻלָּל</li><li>יְדַבֵּר</li><li>יֻלַּד</li><li>מְבֹרָךְ</li><li>קִדֵּשׁ</li></ol>","<ol><li>Piel pf 3ms: he sought</li><li>Pual pf 3ms: it was sought</li><li>Piel ptc: seeking</li><li>Pual ptc: praised</li><li>Piel impf 3ms: he will speak</li><li>Pual pf 3ms: he was born</li><li>Pual ptc: blessed (ֹ before ר)</li><li>Piel pf 3ms: he consecrated</li></ol>"],
["Translate","<ol class=\"heb-list\"><li>כִּי־יֶלֶד יֻלַּד־לָנוּ בֵּן נִתַּן־לָנוּ</li><li>גָּדוֹל יְהוָה וּמְהֻלָּל מְאֹד</li><li>יְהִי שֵׁם יְהוָה מְבֹרָךְ מֵעַתָּה וְעַד־עוֹלָם</li></ol>","<ol><li>\"For to us a child is born, to us a son is given\" (Isa 9:5). יֻלַּד is Pual, נִתַּן is Niphal: two different passives side by side.</li><li>\"Great is the LORD and greatly to be praised\" (Ps 48:2).</li><li>\"Blessed be the name of the LORD from this time forth and forevermore\" (Ps 113:2).</li></ol>"],
["Read Isaiah 9:5","<p>Read the rest of Isaiah 9:5 (9:6 in English) with a lexicon and translate the four throne names.</p><p class=\"h\">וַיִּקְרָא שְׁמוֹ פֶּלֶא יוֹעֵץ אֵל גִּבּוֹר אֲבִי־עַד שַׂר־שָׁלוֹם</p>","<p>\"And his name shall be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.\" פֶּלֶא \"wonder\" (Week 24), יוֹעֵץ \"counselor\" (Qal ptc of יָעַץ), אֵל גִּבּוֹר \"mighty God\" (Week 22), אֲבִי־עַד \"father of eternity,\" שַׂר־שָׁלוֹם \"prince of peace\" (Week 19).</p>"],
["Review the stems so far","<p>Write the 3ms perfect, 3ms imperfect and ms participle of ב־ק־שׁ in the Piel and Pual, and of שׁ־ב־ר in the Qal, Niphal and Piel.</p>","<p>Piel בִּקֵּשׁ · יְבַקֵּשׁ · מְבַקֵּשׁ. Pual בֻּקַּשׁ · יְבֻקַּשׁ · מְבֻקָּשׁ. Qal שָׁבַר · יִשְׁבֹּר · שֹׁבֵר. Niphal נִשְׁבַּר · יִשָּׁבֵר · נִשְׁבָּר. Piel שִׁבַּר · יְשַׁבֵּר · מְשַׁבֵּר.</p>"]]});

window.WEEKS.push({n:29,title:"The Hiphil: strong verbs",bbh:"Part 3 · The derived stems",drill:"",
goal:"Write and recognize the Hiphil of a strong verb, and translate it as causative (\"make someone do\"), declarative, or as a verb from a noun.",
grammar:`
<h4>The form: ה prefix and ִי</h4>
<p>The Hiphil puts <b>ה</b> before the root in the perfect, imperative and infinitive, <b>ַ</b> under the prefix in the imperfect, <b>מַ</b> in the participle, and a long <b>ִי</b> before the last root letter in most forms.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">שָׁלַךְ "throw"</th></tr></thead><tbody>
<tr><td>Perfect 3ms · 3fs · 3cp</td><td class="h">הִשְׁלִיךְ · הִשְׁלִיכָה · הִשְׁלִיכוּ</td></tr>
<tr><td>Perfect 2ms · 1cs</td><td class="h">הִשְׁלַכְתָּ · הִשְׁלַכְתִּי</td></tr>
<tr><td>Imperfect 3ms · 1cs · 3mp</td><td class="h">יַשְׁלִיךְ · אַשְׁלִיךְ · יַשְׁלִיכוּ</td></tr>
<tr><td>Wayyiqtol 3ms (short)</td><td class="h">וַיַּשְׁלֵךְ</td></tr>
<tr><td>Imperative ms</td><td class="h">הַשְׁלֵךְ</td></tr>
<tr><td>Infinitive construct</td><td class="h">הַשְׁלִיךְ</td></tr>
<tr><td>Participle ms</td><td class="h">מַשְׁלִיךְ</td></tr>
</tbody></table>
<p>Before a consonant ending, <b>ִי</b> shortens to <b>ַ</b>: <b>הִשְׁלַכְתִּי</b>. In the jussive, wayyiqtol and imperative it becomes <b>ֵ</b>: <b>וַיַּשְׁלֵךְ</b>, <b>הַשְׁלֵךְ</b>.</p>

<h4>What it means</h4>
<ul>
<li><b>Causative</b>: makes someone do the Qal action. <b>קָרַב</b> "draw near" → <b>הִקְרִיב</b> "bring near, offer." <b>שָׁמַע</b> "hear" → <b>הִשְׁמִיעַ</b> "make hear, proclaim."</li>
<li><b>Declarative</b>: declares someone to be something. <b>צָדַק</b> "be righteous" → Hiphil "declare righteous, justify"; <b>רָשַׁע</b> → <b>הִרְשִׁיעַ</b> "condemn."</li>
<li><b>From a noun</b>: <b>אֹזֶן</b> "ear" → <b>הֶאֱזִין</b> "give ear"; <b>מָטָר</b> "rain" → <b>הִמְטִיר</b> "send rain."</li>
<li>Some verbs are <b>Hiphil only</b>: <b>הִשְׁלִיךְ</b> "throw," <b>הִשְׁכִּים</b> "rise early."</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>Genesis 1:4 <b>וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ</b> "God separated the light from the darkness."</li>
<li>Genesis 2:5 <b>כִּי לֹא הִמְטִיר יְהוָה אֱלֹהִים עַל־הָאָרֶץ</b> "for the LORD God had not sent rain on the earth."</li>
<li>Isaiah 1:2 <b>שִׁמְעוּ שָׁמַיִם וְהַאֲזִינִי אֶרֶץ</b> "Hear, O heavens, and give ear, O earth."</li>
<li>Psalm 5:3 <b>הַקְשִׁיבָה לְקוֹל שַׁוְעִי</b> "Listen to the sound of my cry" (a lengthened Hiphil imperative).</li>
</ul>`,
vocab:[
["שָׁלַךְ","throw, cast (Hiphil: הִשְׁלִיךְ)","shalakh"],
["שָׁקָה","give drink, water (Hiphil: הִשְׁקָה)","shaqah · מַשְׁקֶה drink"],
["שָׁקַט","be quiet, at rest","shaqat"],
["בָּדַל","separate, divide (Hiphil: הִבְדִּיל)","badal · הַבְדָּלָה Havdalah"],
["צָלַח","prosper, succeed; rush upon","tsalach"],
["רָחַק","be far; (Hiphil) remove far","rachaq"],
["קָשַׁב","listen, pay attention (Hiphil)","qashav"],
["שָׂכַל","be wise, prosper (Hiphil: הִשְׂכִּיל)","sakhal · מַשְׂכִּיל"],
["אָזַן","give ear, listen (Hiphil: הֶאֱזִין)","ʾazan · from אֹזֶן ear"],
["נָבַט","look, gaze (Hiphil: הִבִּיט)","navat"],
["כָּעַס","be angry; (Hiphil) provoke","kaʿas"],
["חָרָה","burn with anger","charah · וַיִּחַר אַף"],
["קָצַף","be angry, wrathful","qatsaph"],
["חָרוֹן","burning anger","charon · חֲרוֹן אַף"],
["עֶבְרָה","fury, overflowing wrath","ʿevrah"],
["מָטָר","rain","matar"],
["גֶּשֶׁם","rain, shower","geshem"],
["טַל","dew","tal"],
["שֶׁלֶג","snow","sheleg · Isa 1:18"],
["בָּרָק","lightning","baraq · Barak (Judg 4)"]],
hw:[
["Build the Hiphil","<p>Write the Hiphil perfect 3ms, 1cs, 3cp; imperfect 3ms; wayyiqtol 3ms; imperative ms; participle ms of <b>קָרַב</b> and <b>זָכַר</b>.</p>","<p>הִקְרִיב · הִקְרַבְתִּי · הִקְרִיבוּ · יַקְרִיב · וַיַּקְרֵב · הַקְרֵב · מַקְרִיב</p><p>הִזְכִּיר · הִזְכַּרְתִּי · הִזְכִּירוּ · יַזְכִּיר · וַיַּזְכֵּר · הַזְכֵּר · מַזְכִּיר</p>"],
["Qal or Hiphil?","<ol class=\"heb-list\"><li>קָרַב</li><li>הִקְרִיב</li><li>יִשְׁמַע</li><li>יַשְׁמִיעַ</li><li>הִשְׁלַכְתִּי</li><li>מַשְׁלִיךְ</li><li>וַיַּבְדֵּל</li><li>הַקְשִׁיבָה</li></ol>","<ol><li>Qal pf 3ms: he drew near</li><li>Hiphil pf 3ms: he brought near, offered</li><li>Qal impf 3ms: he will hear</li><li>Hiphil impf 3ms: he will proclaim</li><li>Hiphil pf 1cs: I threw</li><li>Hiphil ptc ms: throwing</li><li>Hiphil wayyiqtol 3ms: and he separated</li><li>Hiphil impv ms, lengthened: listen!</li></ol>"],
["Translate","<ol class=\"heb-list\"><li>וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ</li><li>שִׁמְעוּ שָׁמַיִם וְהַאֲזִינִי אֶרֶץ</li><li>הַקְשִׁיבָה לְקוֹל שַׁוְעִי מַלְכִּי וֵאלֹהָי כִּי־אֵלֶיךָ אֶתְפַּלָּל</li></ol>","<ol><li>\"God separated the light from the darkness\" (Gen 1:4).</li><li>\"Hear, O heavens, and give ear, O earth\" (Isa 1:2).</li><li>\"Listen to the sound of my cry, my King and my God, for to you I pray\" (Ps 5:3; 5:2 in English). אֶתְפַּלָּל is a Hithpael (Week 32).</li></ol>"],
["Make it cause","<p>For each Qal verb, write the Hiphil 3ms perfect and its meaning: שָׁמַע, זָכַר, קָרַב, שָׁכַן, מָלַךְ, לָבַשׁ.</p>","<p>הִשְׁמִיעַ proclaim · הִזְכִּיר remind, mention · הִקְרִיב offer · הִשְׁכִּין make dwell, settle · הִמְלִיךְ make king · הִלְבִּישׁ clothe</p>"]]});

window.WEEKS.push({n:30,title:"The Hiphil: weak verbs",bbh:"Part 3 · The derived stems",drill:"",
goal:"Recognize Hiphil forms of I-י, I-נ, hollow, III-ה and I-guttural verbs, the most common weak forms in the Bible.",
grammar:`
<h4>The classes</h4>
<table class="stack"><thead><tr><th>Class</th><th>Clue</th><th style="text-align:right">Examples</th></tr></thead><tbody>
<tr><td><b>I-י</b> (once I-ו)</td><td><b>הוֹ</b>, <b>יוֹ</b>, <b>מוֹ</b></td><td class="h">הוֹצִיא brought out · הוֹשִׁיעַ saved · הוֹדִיעַ made known · יוֹשִׁיעַ he will save · מוֹשִׁיעַ savior</td></tr>
<tr><td><b>true I-י</b></td><td><b>הֵי</b></td><td class="h">הֵיטִיב he did good</td></tr>
<tr><td><b>I-נ</b></td><td>dagesh in the 2nd letter</td><td class="h">הִגִּיד told · הִצִּיל rescued · הִכָּה struck · יַגִּיד he will tell · וַיַּךְ and he struck</td></tr>
<tr><td><b>hollow</b></td><td><b>הֵ</b>, <b>יָ</b>, <b>מֵ</b> + two root letters</td><td class="h">הֵקִים raised up · הֵשִׁיב brought back · הֵבִיא brought · יָבִיא he will bring · מֵבִיא bringing</td></tr>
<tr><td><b>III-ה</b></td><td>endings <b>ָה</b> / <b>ֶה</b>; short wayyiqtol</td><td class="h">הֶעֱלָה brought up · הִרְבָּה multiplied · יַרְבֶּה · וַיֶּרֶב</td></tr>
<tr><td><b>I-guttural</b></td><td><b>הֶ</b> + composite sheva</td><td class="h">הֶעֱמִיד set up · הֶאֱמִין believed · יַאֲמִין</td></tr>
</tbody></table>

<h4>Look-alikes</h4>
<ul>
<li><b>וַיַּעַל</b> can be Qal ("he went up") or Hiphil ("he offered up"). If it has an object, such as an offering, it's Hiphil.</li>
<li><b>וַיָּשֶׁב</b> (Hiphil, "he brought back") vs. <b>וַיָּשָׁב</b> (Qal, "he returned"): one vowel.</li>
<li><b>הִכָּה</b> "he struck" (Hiphil of נָכָה) has no Qal at all.</li>
</ul>

<h4>Believe and save</h4>
<p>Two of the Bible's central words are weak Hiphils. <b>הֶאֱמִין</b> "believe, trust" (from א־מ־ן): <b>וְהֶאֱמִן בַּיהוָה וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה</b> "And he believed in the LORD, and he counted it to him as righteousness" (Gen 15:6), quoted in Romans 4:3. And <b>הוֹשִׁיעַ</b> "save" (from י־שׁ־ע), the root of the names Joshua, Isaiah, and Jesus (Yeshua).</p>

<h4>In real verses</h4>
<ul>
<li>Exodus 20:2 <b>אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם</b> "who brought you out of the land of Egypt."</li>
<li>Psalm 136:1 <b>הוֹדוּ לַיהוָה כִּי־טוֹב</b> "Give thanks to the LORD, for he is good."</li>
<li>Psalm 3:8 <b>קוּמָה יְהוָה הוֹשִׁיעֵנִי אֱלֹהַי</b> "Arise, O LORD! Save me, O my God!"</li>
<li>Isaiah 43:11 <b>אָנֹכִי אָנֹכִי יְהוָה וְאֵין מִבַּלְעָדַי מוֹשִׁיעַ</b> "I, even I, am the LORD, and besides me there is no savior."</li>
</ul>`,
vocab:[
["נָכָה","strike, smite, kill (Hiphil: הִכָּה)","nakhah"],
["נָגַד","tell, declare (Hiphil: הִגִּיד)","nagad · נֶגֶד before"],
["יָשַׁע","save, deliver (Hiphil: הוֹשִׁיעַ)","yashaʿ · Yeshua, Joshua, Isaiah"],
["נָצַל","rescue, deliver (Hiphil: הִצִּיל)","natsal"],
["נוּחַ","rest; (Hiphil) give rest, set down","nuach · Noah"],
["יָדָה","give thanks, praise, confess (Hiphil)","yadah · Judah"],
["יָרָה","throw, shoot; (Hiphil) teach","yarah · תּוֹרָה instruction"],
["רָבָה","be many; (Hiphil) multiply","ravah · Gen 1:28"],
["פָּרָה","be fruitful","parah · פְּרוּ וּרְבוּ"],
["יָטַב","be good; (Hiphil) do good, do well","yatav"],
["יָכַח","decide, rebuke, reason (Hiphil)","yakhach · Isa 1:18"],
["נָטַע","plant","nataʿ"],
["יְשׁוּעָה","salvation, deliverance","yeshuʿah"],
["תְּשׁוּעָה","deliverance, victory","teshuʿah"],
["תּוֹדָה","thanksgiving, thank offering","todah · today 'thank you'"],
["מְנוּחָה","rest, resting place","menuchah · Ps 23:2"],
["מַכָּה","blow, wound, plague","makkah"],
["נוּף","wave, brandish (Hiphil)","nuph"],
["תְּנוּפָה","wave offering","tenuphah"],
["מוֹרֶה","teacher; early rain","moreh · from יָרָה"]],
hw:[
["Name the root","<ol class=\"heb-list\"><li>הוֹצִיא</li><li>הִגִּיד</li><li>הֵבִיא</li><li>וַיַּךְ</li><li>הוֹשִׁיעַ</li><li>הֵשִׁיב</li><li>הֶעֱלָה</li><li>מוֹשִׁיעַ</li><li>הִצִּיל</li><li>הוֹדוּ</li></ol>","<ol><li>י־צ־א, he brought out</li><li>נ־ג־ד, he told</li><li>ב־ו־א, he brought</li><li>נ־כ־ה, and he struck</li><li>י־שׁ־ע, he saved</li><li>שׁ־ו־ב, he brought back</li><li>ע־ל־ה, he brought up, offered</li><li>י־שׁ־ע, savior</li><li>נ־צ־ל, he rescued</li><li>י־ד־ה, give thanks! (impv mp)</li></ol>"],
["Qal or Hiphil?","<ol class=\"heb-list\"><li>יָצָא · הוֹצִיא</li><li>שָׁב · הֵשִׁיב</li><li>בָּא · הֵבִיא</li><li>וַיָּשָׁב · וַיָּשֶׁב</li></ol>","<ol><li>he went out · he brought out</li><li>he returned · he brought back</li><li>he came · he brought</li><li>and he returned (Qal) · and he brought back (Hiphil)</li></ol>"],
["Translate","<ol class=\"heb-list\"><li>וְהֶאֱמִן בַּיהוָה וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה</li><li>אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם מִבֵּית עֲבָדִים</li><li>הוֹדוּ לַיהוָה כִּי־טוֹב כִּי לְעוֹלָם חַסְדּוֹ</li><li>אָנֹכִי אָנֹכִי יְהוָה וְאֵין מִבַּלְעָדַי מוֹשִׁיעַ</li></ol>","<ol><li>\"And he believed in the LORD, and he counted it to him as righteousness\" (Gen 15:6). וְהֶאֱמִן is a Hiphil perfect with וְ.</li><li>\"who brought you out of the land of Egypt, out of the house of slavery\" (Exod 20:2). הוֹצֵאתִיךָ = Hiphil pf 1cs + \"you.\"</li><li>\"Give thanks to the LORD, for he is good, for his steadfast love endures forever\" (Ps 136:1).</li><li>\"I, even I, am the LORD, and besides me there is no savior\" (Isa 43:11).</li></ol>"],
["Psalm 136","<p>Read Psalm 136 aloud in Hebrew. The refrain כִּי לְעוֹלָם חַסְדּוֹ repeats 26 times. List every Hiphil you find in verses 10–16.</p>","<p>v. 10 לְמַכֵּה (ptc of נ־כ־ה with לְ: to him who struck) · v. 11 וַיּוֹצֵא (י־צ־א: and he brought out) · v. 16 לְמוֹלִיךְ (ה־ל־ך: to him who led). Verse 13 לְגֹזֵר is Qal (\"to him who divided\"), and verse 15 וְנִעֵר is Piel (\"and he shook off\").</p>"]]});

window.WEEKS.push({n:31,title:"The Hophal",bbh:"Part 3 · The derived stems",drill:"",
goal:"Recognize the Hophal (the passive of the Hiphil) by its ָ / ֻ / וּ prefix vowel, and translate it as a passive.",
grammar:`
<h4>The form</h4>
<p>The Hophal is the Hiphil turned passive. The prefix has an <b>o</b> or <b>u</b> vowel, the last root letter has <b>ַ</b>, and there is no imperative.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">Strong pattern</th><th style="text-align:right">Weak examples</th></tr></thead><tbody>
<tr><td>Perfect 3ms</td><td class="h">הָקְטַל</td><td class="h">הוּרַד he was brought down · הֻגַּד it was told</td></tr>
<tr><td>Imperfect 3ms</td><td class="h">יָקְטַל</td><td class="h">יוּמַת he shall be put to death · יוּבָל he is led</td></tr>
<tr><td>Participle ms</td><td class="h">מָקְטָל</td><td class="h">מֻכֵּה struck (Isa 53:4)</td></tr>
</tbody></table>
<p>In the strong verb the first vowel is <b>ָ</b> pronounced "o" (qamets chatuf): <b>הָקְטַל</b> "hoq-tal." I-י and hollow verbs use <b>וּ</b>: <b>הוּרַד</b>, <b>יוּמַת</b>. I-נ verbs use <b>ֻ</b> with a dagesh: <b>הֻגַּד</b>, <b>מֻכֵּה</b>.</p>

<h4>What it means</h4>
<p>The passive of the Hiphil: <b>הֵבִיא</b> "he brought" → <b>הוּבָא</b> "he was brought"; <b>הֵמִית</b> "he put to death" → <b>הוּמַת</b> "he was put to death."</p>
<div class="note">The Hophal is the rarest of the seven stems, with about 420 occurrences. Most of them come from weak verbs, so you'll recognize them by <b>הוּ</b>, <b>יוּ</b> and <b>מֻ</b>.</div>

<h4>"He shall surely be put to death"</h4>
<p>The law codes use the phrase <b>מוֹת יוּמָת</b> again and again: a Qal infinitive absolute plus a Hophal imperfect. Exodus 21:12 <b>מַכֵּה אִישׁ וָמֵת מוֹת יוּמָת</b> "Whoever strikes a man so that he dies shall surely be put to death."</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 39:1 <b>וְיוֹסֵף הוּרַד מִצְרָיְמָה</b> "Now Joseph had been brought down to Egypt."</li>
<li>Isaiah 53:7 <b>כַּשֶּׂה לַטֶּבַח יוּבָל</b> "like a lamb that is led to the slaughter."</li>
<li>Isaiah 53:4 <b>וַאֲנַחְנוּ חֲשַׁבְנֻהוּ נָגוּעַ מֻכֵּה אֱלֹהִים וּמְעֻנֶּה</b> "yet we esteemed him stricken, smitten by God, and afflicted." Three passives: a Qal passive participle, a Hophal participle, and a Pual participle.</li>
<li>Isaiah 14:15 <b>אַךְ אֶל־שְׁאוֹל תּוּרָד</b> "But you are brought down to Sheol."</li>
</ul>`,
vocab:[
["קִיר","wall (of a house)","qir"],
["גַּג","roof","gag"],
["דֶּלֶת","door","delet · the letter ד"],
["מְזוּזָה","doorpost","mezuzah · Deut 6:9"],
["בְּרִיחַ","bar, bolt","beriach"],
["מִטָּה","bed, couch","mittah"],
["חֶדֶר","room, inner chamber","cheder"],
["עֲלִיָּה","upper room","ʿaliyyah · today 'immigration to Israel'"],
["חַלּוֹן","window","challon"],
["בְּאֵר","well","beʾer · Beersheba"],
["בּוֹר","pit, cistern, dungeon","bor · Gen 37:24"],
["אוֹצָר","treasure, storehouse","ʾotsar"],
["גַּן","garden","gan · גַּן עֵדֶן"],
["סַף","threshold, doorway","saph"],
["יְסוֹד","foundation","yesod"],
["אֶרֶז","cedar","ʾerez"],
["בְּרוֹשׁ","cypress, juniper","berosh"],
["גֹּרֶן","threshing floor","goren · Ruth 3"],
["מַעֲלָה","step, stair, ascent","maʿalah · שִׁיר הַמַּעֲלוֹת Song of Ascents"],
["שְׁאוֹל","Sheol, the grave, the realm of the dead","sheʾol"]],
hw:[
["Active or passive?","<p>Hiphil or Hophal? Translate.</p><ol class=\"heb-list\"><li>הוֹרִיד</li><li>הוּרַד</li><li>הֵבִיא</li><li>הוּבָא</li><li>הִכָּה</li><li>מֻכֵּה</li><li>יָמִית</li><li>יוּמַת</li></ol>","<ol><li>Hiphil: he brought down</li><li>Hophal: he was brought down</li><li>Hiphil: he brought</li><li>Hophal: he was brought</li><li>Hiphil: he struck</li><li>Hophal ptc: struck</li><li>Hiphil impf: he will put to death</li><li>Hophal impf: he will be put to death</li></ol>"],
["Read Isaiah 53:4–7","<p>Read the verses with a lexicon. List every passive verb (Niphal, Pual, Hophal, or Qal passive participle) and translate it.</p>","<p>v. 4 נָגוּעַ (Qal pass. ptc: stricken), מֻכֵּה (Hophal ptc: smitten), מְעֻנֶּה (Pual ptc: afflicted) · v. 5 מְחֹלָל (Polal ptc: pierced), מְדֻכָּא (Pual ptc: crushed), נִרְפָּא (Niphal: we are healed) · v. 7 נִגַּשׂ (Niphal: he was oppressed), נַעֲנֶה (Niphal ptc: afflicted), יוּבָל (Hophal: he is led), נֶאֱלָמָה (Niphal: she is silent). The prophet heaps up passives: everything is done <i>to</i> the servant.</p>"],
["Translate","<ol class=\"heb-list\"><li>וְיוֹסֵף הוּרַד מִצְרָיְמָה</li><li>מַכֵּה אִישׁ וָמֵת מוֹת יוּמָת</li><li>כַּשֶּׂה לַטֶּבַח יוּבָל</li></ol>","<ol><li>\"Now Joseph had been brought down to Egypt\" (Gen 39:1). The noun comes first: a disjunctive clause that resumes the story after Gen 38.</li><li>\"Whoever strikes a man so that he dies shall surely be put to death\" (Exod 21:12).</li><li>\"Like a lamb that is led to the slaughter\" (Isa 53:7). Philip explains this verse to the Ethiopian in Acts 8:32–35.</li></ol>"],
["Around the house","<p>Label ten things in your home with sticky notes in Hebrew from this week's list and earlier ones (דֶּלֶת, חַלּוֹן, מִטָּה, שֻׁלְחָן, כִּסֵּא, נֵר, קִיר, גַּג, מְזוּזָה, בַּיִת). Say each word when you pass it this week.</p>",""]]});

window.WEEKS.push({n:32,title:"The Hithpael",bbh:"Part 3 · The derived stems",drill:"",
goal:"Recognize the Hithpael, including its letter swaps and the special verb הִשְׁתַּחֲוָה, and translate it as reflexive, reciprocal or repeated action.",
grammar:`
<h4>The form: הִתְ + Piel shape</h4>
<p>The Hithpael adds <b>הִתְ</b> (or <b>יִתְ</b>, <b>מִתְ</b>) to a root that is doubled like the Piel.</p>
<table><thead><tr><th>Form</th><th style="text-align:right">Example</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Perfect 2mp (with וְ)</td><td class="h">וְהִתְקַדִּשְׁתֶּם</td><td>and you shall sanctify yourselves (Lev 11:44)</td></tr>
<tr><td>Imperfect 1cs</td><td class="h">אֶתְפַּלָּל</td><td>I pray (Ps 5:3)</td></tr>
<tr><td>Wayyiqtol 3ms</td><td class="h">וַיִּתְהַלֵּךְ</td><td>and he walked (Gen 5:22)</td></tr>
<tr><td>Wayyiqtol 3fs</td><td class="h">וַתִּתְפַּלֵּל</td><td>and she prayed (1 Sam 1:10)</td></tr>
<tr><td>Imperative mp</td><td class="h">הִתְיַצְּבוּ</td><td>stand firm! (Exod 14:13)</td></tr>
<tr><td>Participle ms</td><td class="h">מִתְהַלֵּךְ</td><td>walking about (Gen 3:8)</td></tr>
</tbody></table>

<h4>Letter swaps</h4>
<ul>
<li>Before <b>ס</b>, <b>שׂ</b>, <b>שׁ</b> the ת and the first root letter swap places: <b>וָאֶשְׁתַּמֵּר</b> "I kept myself" (Ps 18:24), not וָאֶתְשַׁמֵּר.</li>
<li>Before <b>צ</b> they swap and ת becomes ט: <b>נִּצְטַדָּק</b> "shall we clear ourselves" (Gen 44:16).</li>
<li>Before <b>ד</b>, <b>ט</b>, <b>ת</b> the ת assimilates: <b>וְהִטַּהֲרוּ</b> "and purify yourselves" (Gen 35:2).</li>
</ul>

<h4>What it means</h4>
<ul>
<li><b>Reflexive</b>: <b>הִתְקַדֵּשׁ</b> "sanctify oneself," <b>הִתְחַבֵּא</b> "hide oneself."</li>
<li><b>Repeated or back-and-forth</b>: <b>הִתְהַלֵּךְ</b> "walk about, walk to and fro, live."</li>
<li><b>Reciprocal</b>: "look at one another."</li>
<li><b>Pretending</b>: <b>וְהִתְחָל</b> "and pretend to be sick" (2 Sam 13:5).</li>
<li><b>Prayer</b>: <b>הִתְפַּלֵּל</b> "pray," the source of <b>תְּפִלָּה</b> "prayer."</li>
</ul>

<h4>Bowing down: הִשְׁתַּחֲוָה</h4>
<p>"Bow down, worship" is <b>הִשְׁתַּחֲוָה</b>, used about 170 times. Older grammars took it as a Hithpael of שׁ־ח־ה. Most now see it as a rare stem, the <b>Hishtaphel</b>, of the root ח־ו־ה. Either way, learn its forms as a word: <b>וַיִּשְׁתַּחוּ</b> "and he bowed down" (Gen 24:26), <b>וְנִשְׁתַּחֲוֶה</b> "and we will worship" (Gen 22:5).</p>

<h4>In real verses</h4>
<ul>
<li>Genesis 5:22 <b>וַיִּתְהַלֵּךְ חֲנוֹךְ אֶת־הָאֱלֹהִים</b> "Enoch walked with God."</li>
<li>Genesis 3:8 <b>וַיִּתְחַבֵּא הָאָדָם וְאִשְׁתּוֹ מִפְּנֵי יְהוָה אֱלֹהִים</b> "The man and his wife hid themselves from the presence of the LORD God."</li>
<li>1 Samuel 1:27 <b>אֶל־הַנַּעַר הַזֶּה הִתְפַּלָּלְתִּי</b> "For this child I prayed." Hannah.</li>
<li>Exodus 14:13 <b>אַל־תִּירָאוּ הִתְיַצְבוּ וּרְאוּ אֶת־יְשׁוּעַת יְהוָה</b> "Fear not; stand firm, and see the salvation of the LORD."</li>
</ul>`,
vocab:[
["פָּלַל","pray (Hithpael: הִתְפַּלֵּל)","palal · תְּפִלָּה prayer"],
["חָוָה","bow down, worship (הִשְׁתַּחֲוָה)","chavah"],
["יָצַב","stand firm, take a stand (Hithpael)","yatsav"],
["אָבַל","mourn","ʾaval"],
["אֵבֶל","mourning","ʾevel"],
["חָבָא","hide (Niphal, Hithpael)","chavaʾ"],
["צוֹם","fast, fasting; (verb צוּם) to fast","tsom · יוֹם צוֹם"],
["חָגַר","gird, put on a belt","chagar"],
["שַׂק","sackcloth, sack","saq"],
["אֵפֶר","ashes","ʾepher · Gen 18:27"],
["דִּמְעָה","tears","dimʿah"],
["בְּכִי","weeping","bekhi"],
["סָפַד","mourn, lament, wail","saphad · הֶסְפֵּד eulogy"],
["נָדַר","vow, make a vow","nadar"],
["נֶדֶר","vow","neder · כָּל נִדְרֵי Kol Nidre"],
["קִינָה","lament, dirge","qinah"],
["תְּחִנָּה","supplication, plea for favor","techinnah · from חָנַן"],
["עָתַר","pray, entreat","ʿatar"],
["כָּרַע","kneel, bow down","karaʿ · Ps 95:6"],
["שָׁוַע","cry for help","shavaʿ · שַׁוְעִי my cry (Ps 5:3)"]],
hw:[
["Parse","<ol class=\"heb-list\"><li>וַיִּתְהַלֵּךְ</li><li>מִתְהַלֵּךְ</li><li>אֶתְפַּלָּל</li><li>הִתְיַצְבוּ</li><li>וַיִּשְׁתַּחוּ</li><li>וָאֶשְׁתַּמֵּר</li><li>וְהִטַּהֲרוּ</li><li>וַיִּתְחַבֵּא</li></ol>","<ol><li>Hithpael wayyiqtol 3ms of ה־ל־ך: and he walked</li><li>Hithpael ptc ms: walking about</li><li>Hithpael impf 1cs of פ־ל־ל: I pray</li><li>Hithpael impv mp of י־צ־ב: stand firm!</li><li>Hishtaphel wayyiqtol 3ms of ח־ו־ה: and he bowed down</li><li>Hithpael wayyiqtol 1cs of שׁ־מ־ר (ת and שׁ swapped): and I kept myself</li><li>Hithpael impv mp of ט־ה־ר (ת assimilated): purify yourselves</li><li>Hithpael wayyiqtol 3ms of ח־ב־א: and he hid himself</li></ol>"],
["Translate","<ol class=\"heb-list\"><li>וַיִּתְהַלֵּךְ חֲנוֹךְ אֶת־הָאֱלֹהִים</li><li>אֶל־הַנַּעַר הַזֶּה הִתְפַּלָּלְתִּי</li><li>אַל־תִּירָאוּ הִתְיַצְבוּ וּרְאוּ אֶת־יְשׁוּעַת יְהוָה</li><li>וַאֲנִי וְהַנַּעַר נֵלְכָה עַד־כֹּה וְנִשְׁתַּחֲוֶה וְנָשׁוּבָה אֲלֵיכֶם</li></ol>","<ol><li>\"Enoch walked with God\" (Gen 5:22).</li><li>\"For this child I prayed\" (1 Sam 1:27).</li><li>\"Fear not; stand firm, and see the salvation of the LORD\" (Exod 14:13).</li><li>\"I and the boy will go over there and worship and come back to you\" (Gen 22:5). Abraham says <i>we</i> will come back.</li></ol>"],
["The whole verb system","<p>Fill in a 7 × 5 chart (stems × perfect 3ms, imperfect 3ms, imperative ms, infinitive construct, participle ms) for ק־ט־ל from memory. Then do it again for שׁ־מ־ר and check every form.</p>","<p>See the chart in Week 23 for ק־ט־ל. For שׁ־מ־ר: Qal שָׁמַר יִשְׁמֹר שְׁמֹר שְׁמֹר שֹׁמֵר · Niphal נִשְׁמַר יִשָּׁמֵר הִשָּׁמֵר הִשָּׁמֵר נִשְׁמָר · Piel שִׁמֵּר יְשַׁמֵּר שַׁמֵּר שַׁמֵּר מְשַׁמֵּר · Pual שֻׁמַּר יְשֻׁמַּר — — מְשֻׁמָּר · Hiphil הִשְׁמִיר יַשְׁמִיר הַשְׁמֵר הַשְׁמִיר מַשְׁמִיר · Hophal הָשְׁמַר יָשְׁמַר — הָשְׁמַר מָשְׁמָר · Hithpael הִשְׁתַּמֵּר יִשְׁתַּמֵּר הִשְׁתַּמֵּר הִשְׁתַּמֵּר מִשְׁתַּמֵּר (with the letter swap). Many of these forms don't occur in the Bible; the exercise trains the patterns.</p>"],
["Pray in Hebrew","<p>Write a short prayer in Hebrew of three or four lines using at least four verbs from Weeks 23–32, such as הוֹשִׁיעֵנִי, לַמְּדֵנִי, שָׁמְרֵנִי, הוֹדוּ. Read it aloud.</p>",""]]});

window.WEEKS.push({n:33,title:"Hollow and geminate verbs in every stem",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Recognize hollow (II-ו/י) and geminate (II = III) verbs in every stem, and tell them apart from III-ה verbs when only two root letters show.",
grammar:`
<h4>Two letters on the page</h4>
<p>Hollow and geminate verbs often show only two root letters. The vowel pattern tells you which stem you're in.</p>
<table class="stack"><thead><tr><th>Stem</th><th style="text-align:right">Hollow: קוּם</th><th style="text-align:right">Geminate: סָבַב</th></tr></thead><tbody>
<tr><td>Qal perfect</td><td class="h">קָם</td><td class="h">סָבַב</td></tr>
<tr><td>Qal imperfect · wayyiqtol</td><td class="h">יָקוּם · וַיָּקָם</td><td class="h">יָסֹב · וַיָּסָב</td></tr>
<tr><td>Niphal</td><td class="h">נָכוֹן (from כּוּן)</td><td class="h">נָסַב</td></tr>
<tr><td>Polel / Poel (= Piel)</td><td class="h">קוֹמֵם</td><td class="h">סוֹבֵב</td></tr>
<tr><td>Hiphil perfect · imperfect</td><td class="h">הֵקִים · יָקִים</td><td class="h">הֵסֵב · יָסֵב</td></tr>
<tr><td>Hophal</td><td class="h">הוּקַם</td><td class="h">הוּסַב</td></tr>
<tr><td>Hithpolel (= Hithpael)</td><td class="h">הִתְקוֹמֵם</td><td class="h">הִתְבּוֹנֵן (from בִּין)</td></tr>
</tbody></table>

<h4>Which root is it?</h4>
<p>When you see <b>שׁב</b> with a וַ in front, there are three candidates:</p>
<ul>
<li><b>וַיָּשָׁב</b> "and he returned": Qal of שׁוּב (hollow), with <b>ָ</b> under the prefix.</li>
<li><b>וַיֵּשֶׁב</b> "and he sat, dwelt": Qal of יָשַׁב (I-י), with <b>ֵ</b>.</li>
<li><b>וַיָּשֶׁב</b> "and he brought back": Hiphil of שׁוּב.</li>
</ul>
<p>A useful rule: a long <b>ָ</b> under the imperfect prefix points to a hollow or geminate root. A <b>ֵ</b> points to I-י. A doubled letter with no visible middle root letter points to a geminate.</p>

<h4>Geminate tips</h4>
<ul>
<li>A dagesh appears in the second letter when an ending is added: <b>סַבּוֹתִי</b>, <b>חַנֵּנִי</b> "be gracious to me" (from חָנַן).</li>
<li>The linking vowel <b>וֹ</b> before consonant endings in the perfect (<b>סַבּוֹתָ</b>) and <b>ֶי</b> in the imperfect (<b>תְּסֻבֶּינָה</b>) are geminate signs.</li>
<li><b>וַיִּסֹּב</b> (with a doubled ס) is another Qal wayyiqtol pattern for geminates.</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>Psalm 51:3 <b>חָנֵּנִי אֱלֹהִים כְּחַסְדֶּךָ</b> "Have mercy on me, O God, according to your steadfast love" (geminate imperative + "me").</li>
<li>Ruth 1:6 <b>וַתָּקָם הִיא וְכַלֹּתֶיהָ וַתָּשָׁב מִשְּׂדֵי מוֹאָב</b> "Then she arose with her daughters-in-law to return from the fields of Moab."</li>
<li>Psalm 25:2 <b>בְּךָ בָטַחְתִּי אַל־אֵבוֹשָׁה</b> "In you I trust; let me not be put to shame."</li>
</ul>`,
vocab:[
["בּוֹשׁ","be ashamed","bosh"],
["בֹּשֶׁת","shame","boshet · Ish-bosheth"],
["גּוּר","sojourn, live as a foreigner","gur · גֵּר stranger"],
["לוּן","lodge, spend the night; grumble","lun · Ruth 1:16"],
["חוּל","writhe, tremble; be in labor","chul"],
["רִיב","strive, contend; dispute, lawsuit","riv · verb and noun"],
["נוּעַ","shake, wander, totter","nuaʿ · Gen 4:12"],
["מוֹט","totter, slip, be moved","mot · בַּל־תִּמּוֹט"],
["רוּעַ","shout, raise a battle cry","ruaʿ · Josh 6:20"],
["גִּיל","rejoice, be glad","gil"],
["שִׁית","put, set, place","shit · Seth (Gen 4:25)"],
["קָלַל","be slight; (Piel) curse","qalal · geminate · קְלָלָה curse"],
["אָרַר","curse","ʾarar · geminate · אָרוּר cursed"],
["תָּמַם","be complete, finished","tamam · geminate · תָּמִים"],
["שָׁמֵם","be desolate, appalled","shamem · geminate · שְׁמָמָה desolation"],
["שָׁדַד","devastate, destroy","shadad · geminate"],
["חָתַת","be shattered, dismayed","chatat · geminate · Josh 1:9"],
["פָּרַר","break, annul","parar · geminate · הֵפֵר בְּרִית break a covenant"],
["בָּזַז","plunder, spoil","bazaz · geminate"],
["מָדַד","measure","madad · geminate · מִדָּה measure"]],
hw:[
["Three roots, one look","<p>Give the root and translate:</p><ol class=\"heb-list\"><li>וַיָּשָׁב</li><li>וַיֵּשֶׁב</li><li>וַיָּשֶׁב</li><li>וַיָּקָם</li><li>וַיָּסָב</li><li>הֵקִים</li><li>חָנֵּנִי</li><li>נָכוֹן</li></ol>","<ol><li>שׁ־ו־ב Qal: and he returned</li><li>י־שׁ־ב Qal: and he sat</li><li>שׁ־ו־ב Hiphil: and he brought back</li><li>ק־ו־ם Qal: and he arose</li><li>ס־ב־ב Qal: and he turned</li><li>ק־ו־ם Hiphil: he raised up</li><li>ח־נ־ן Qal impv + \"me\": be gracious to me</li><li>כ־ו־ן Niphal: established</li></ol>"],
["Stem chart for שׁוּב","<p>Write the Qal and Hiphil of שׁוּב: perfect 3ms, imperfect 3ms, wayyiqtol 3ms, imperative ms, participle ms.</p>","<p>Qal: שָׁב · יָשׁוּב · וַיָּשָׁב · שׁוּב · שָׁב. Hiphil: הֵשִׁיב · יָשִׁיב · וַיָּשֶׁב · הָשֵׁב · מֵשִׁיב.</p>"],
["Translate","<ol class=\"heb-list\"><li>חָנֵּנִי אֱלֹהִים כְּחַסְדֶּךָ</li><li>בְּךָ בָטַחְתִּי אַל־אֵבוֹשָׁה</li><li>וַתָּקָם הִיא וְכַלֹּתֶיהָ וַתָּשָׁב מִשְּׂדֵי מוֹאָב</li></ol>","<ol><li>\"Have mercy on me, O God, according to your steadfast love\" (Ps 51:3; 51:1 in English).</li><li>\"In you I trust; let me not be put to shame\" (Ps 25:2).</li><li>\"She arose with her daughters-in-law and returned from the fields of Moab\" (Ruth 1:6). Both verbs are hollow wayyiqtols.</li></ol>"],
["Shout and fall","<p>Read Joshua 6:20 in Hebrew with a lexicon. Find the forms of רוּעַ and נָפַל, and parse them.</p>","<p>וַיָּרַע (Hiphil wayyiqtol 3ms of רוּעַ: and the people shouted), וַיִּתְקְעוּ (Qal wayyiqtol 3mp of תָּקַע: and they blew), וַיָּרִיעוּ (Hiphil wayyiqtol 3mp of רוּעַ: and they shouted), וַתִּפֹּל (Qal wayyiqtol 3fs of נָפַל: and the wall fell).</p>"]]});

window.WEEKS.push({n:34,title:"The hardest verbs",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Recognize the forms of the doubly weak and irregular verbs that fill the Bible: נָתַן, לָקַח, הָלַךְ, הָיָה, חָיָה, נָשָׂא, יָצָא, בּוֹא, נָטָה, נָכָה, רָאָה, יָרֵא.",
grammar:`
<h4>Twelve verbs worth memorizing</h4>
<p>A dozen common verbs have two weak letters or their own quirks. Learn their key forms as words, the way you learned "went" and "was" in English.</p>
<table class="stack"><thead><tr><th>Verb</th><th style="text-align:right">Imperfect / wayyiqtol</th><th style="text-align:right">Imperative · infinitive</th></tr></thead><tbody>
<tr><td><b>נָתַן</b> give (I-נ, III-נ)</td><td class="h">יִתֵּן · וַיִּתֵּן</td><td class="h">תֵּן · תֵּת (לָתֵת)</td></tr>
<tr><td><b>לָקַח</b> take (like I-נ)</td><td class="h">יִקַּח · וַיִּקַּח</td><td class="h">קַח · קַחַת (לָקַחַת)</td></tr>
<tr><td><b>הָלַךְ</b> go (like I-י)</td><td class="h">יֵלֵךְ · וַיֵּלֶךְ</td><td class="h">לֵךְ · לֶכֶת (לָלֶכֶת)</td></tr>
<tr><td><b>הָיָה</b> be (III-ה)</td><td class="h">יִהְיֶה · וַיְהִי</td><td class="h">הֱיֵה · הֱיוֹת (לִהְיוֹת)</td></tr>
<tr><td><b>חָיָה</b> live (III-ה, I-guttural)</td><td class="h">יִחְיֶה · וַיְחִי</td><td class="h">חֲיֵה · חֲיוֹת</td></tr>
<tr><td><b>נָשָׂא</b> lift (I-נ, III-א)</td><td class="h">יִשָּׂא · וַיִּשָּׂא</td><td class="h">שָׂא · שְׂאֵת (לָשֵׂאת)</td></tr>
<tr><td><b>יָצָא</b> go out (I-י, III-א)</td><td class="h">יֵצֵא · וַיֵּצֵא</td><td class="h">צֵא · צֵאת (לָצֵאת)</td></tr>
<tr><td><b>בּוֹא</b> come (hollow, III-א)</td><td class="h">יָבוֹא · וַיָּבֹא</td><td class="h">בּוֹא · בּוֹא (לָבוֹא)</td></tr>
<tr><td><b>נָטָה</b> stretch (I-נ, III-ה)</td><td class="h">יִטֶּה · וַיֵּט</td><td class="h">נְטֵה · נְטוֹת</td></tr>
<tr><td><b>נָכָה</b> strike (Hiphil only)</td><td class="h">יַכֶּה · וַיַּךְ</td><td class="h">הַךְ · הַכּוֹת</td></tr>
<tr><td><b>רָאָה</b> see (III-ה, II-guttural)</td><td class="h">יִרְאֶה · וַיַּרְא</td><td class="h">רְאֵה · רְאוֹת</td></tr>
<tr><td><b>יָרֵא</b> fear (I-י, III-א)</td><td class="h">יִירָא · וַיִּירָא</td><td class="h">יְרָא · יִרְאָה</td></tr>
</tbody></table>

<h4>Look-alikes to watch</h4>
<ul>
<li><b>וַיַּרְא</b> "and he saw" vs <b>וַיִּירָא</b> "and he feared" vs <b>וַיֵּרָא</b> "and he appeared."</li>
<li><b>וַיֵּט</b> "and he stretched out" (נָטָה) vs <b>וַיַּךְ</b> "and he struck" (נָכָה): both lose two root letters.</li>
<li><b>בָּאתָ</b> "you came" keeps the quiet א; <b>בָּא</b> can be "he came" or "coming."</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>Genesis 5:5 <b>וַיִּהְיוּ כָּל־יְמֵי אָדָם אֲשֶׁר־חַי תְּשַׁע מֵאוֹת שָׁנָה וּשְׁלֹשִׁים שָׁנָה וַיָּמֹת</b> "All the days that Adam lived were 930 years, and he died."</li>
<li>Genesis 22:13 <b>וַיִּשָּׂא אַבְרָהָם אֶת־עֵינָיו וַיַּרְא</b> "Abraham lifted up his eyes and looked."</li>
<li>Exodus 14:21 <b>וַיֵּט מֹשֶׁה אֶת־יָדוֹ עַל־הַיָּם</b> "Then Moses stretched out his hand over the sea."</li>
</ul>`,
vocab:[
["עָזַב","leave, abandon, forsake","ʿazav · Ps 22:2 עֲזַבְתָּנִי"],
["חָשַׁב","think, plan, count, reckon","chashav · Gen 15:6"],
["פָּנָה","turn, face","panah · פָּנִים face"],
["הָפַךְ","turn, overturn, change","haphakh"],
["מָאַס","reject, despise","maʾas"],
["חָפֵץ","delight in, desire","chaphets"],
["אָסַר","bind, imprison, harness","ʾasar"],
["יָבֵשׁ","be dry, dry up","yavesh · יַבָּשָׁה dry land"],
["תָּקַע","blow (a horn); drive in, pitch (a tent)","taqaʿ"],
["עָרַךְ","arrange, set in order, line up","ʿarakh"],
["אָחַז","seize, grasp, hold","ʾachaz · Ahaz"],
["פָּרַשׂ","spread out","paras"],
["תָּפַשׂ","seize, lay hold of, handle","taphas"],
["כָּשַׁל","stumble, totter","kashal"],
["קָרַע","tear, rend","qaraʿ"],
["נָצַר","guard, keep, watch","natsar · נֵצֶר branch (Isa 11:1) is a different root"],
["יָצַר","form, shape, fashion","yatsar · Gen 2:7 · יוֹצֵר potter"],
["חָדַל","cease, stop, leave off","chadal"],
["פָּדָה","ransom, redeem","padah"],
["רָצָה","be pleased with, accept","ratsah · רָצוֹן favor"]],
hw:[
["Which verb?","<ol class=\"heb-list\"><li>וַיִּתֵּן</li><li>וַיִּקַּח</li><li>וַיֵּלֶךְ</li><li>וַיְחִי</li><li>וַיִּשָּׂא</li><li>וַיֵּט</li><li>וַיַּךְ</li><li>וַיִּירָא</li><li>וַיַּרְא</li><li>לָשֵׂאת</li></ol>","<ol><li>נ־ת־ן: and he gave</li><li>ל־ק־ח: and he took</li><li>ה־ל־ך: and he went</li><li>ח־י־ה: and he lived</li><li>נ־שׂ־א: and he lifted</li><li>נ־ט־ה: and he stretched out</li><li>נ־כ־ה: and he struck</li><li>י־ר־א: and he feared</li><li>ר־א־ה: and he saw</li><li>נ־שׂ־א: to lift, to carry</li></ol>"],
["Infinitives with ת","<p>Give the root of each infinitive and translate: לָתֵת, לָקַחַת, לָלֶכֶת, לָצֵאת, לָשֶׁבֶת, לָדַעַת, לָרֶדֶת, לָשֵׂאת.</p>","<p>נ־ת־ן to give · ל־ק־ח to take · ה־ל־ך to go · י־צ־א to go out · י־שׁ־ב to sit · י־ד־ע to know · י־ר־ד to go down · נ־שׂ־א to carry</p>"],
["Translate","<ol class=\"heb-list\"><li>וַיִּשָּׂא אַבְרָהָם אֶת־עֵינָיו וַיַּרְא</li><li>וַיֵּט מֹשֶׁה אֶת־יָדוֹ עַל־הַיָּם</li><li>וַיִּהְיוּ כָּל־יְמֵי אָדָם אֲשֶׁר־חַי תְּשַׁע מֵאוֹת שָׁנָה וּשְׁלֹשִׁים שָׁנָה וַיָּמֹת</li></ol>","<ol><li>\"Abraham lifted up his eyes and looked\" (Gen 22:13).</li><li>\"Moses stretched out his hand over the sea\" (Exod 14:21).</li><li>\"All the days that Adam lived were nine hundred and thirty years, and he died\" (Gen 5:5).</li></ol>"],
["Psalm 22:2","<p>Translate Psalm 22:2 (22:1 in English) and parse the verb. Where is it quoted in the New Testament?</p><p class=\"h\">אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי</p>","<p>\"My God, my God, why have you forsaken me?\" עֲזַבְתָּנִי = Qal pf 2ms of עָזַב + \"me.\" Jesus cries these words from the cross, in Aramaic form, in Matthew 27:46 and Mark 15:34.</p>"]]});

window.WEEKS.push({n:35,title:"Parsing anything",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Parse any verb in the Bible with a fixed six-step method, including forms with prefixes, suffixes and two visible root letters.",
grammar:`
<h4>The six steps</h4>
<ol>
<li><b>Strip the front</b>: וְ / וַ, the article, prepositions (בְּ כְּ לְ מִן), the question הֲ.</li>
<li><b>Strip the back</b>: pronoun suffixes (נִי ךָ וֹ הוּ הּ נוּ כֶם ם).</li>
<li><b>Find the person</b>: perfect endings (תָּ תִּי נוּ וּ …), imperfect prefixes (א י ת נ), or noun endings for participles.</li>
<li><b>Find the stem</b> with the Week 23 clues: הִתְ, נִ / dagesh after the prefix, doubled middle letter, ה / ַ prefix + ִי, ֻ / ָ prefix.</li>
<li><b>Rebuild the root</b>: if only two letters remain, use the table below.</li>
<li><b>Check the lexicon</b>: does that root exist in that stem, with a meaning that fits?</li>
</ol>

<h4>Only two root letters? Try these</h4>
<table class="stack"><thead><tr><th>You see</th><th>Try</th><th style="text-align:right">Example</th></tr></thead><tbody>
<tr><td>Dagesh in the first visible letter after the prefix</td><td>I-נ (or לָקַח)</td><td class="h">יִפֹּל ← נ־פ־ל</td></tr>
<tr><td><b>ֵ</b> under the prefix, two letters</td><td>I-י, or הָלַךְ</td><td class="h">יֵשֵׁב ← י־שׁ־ב</td></tr>
<tr><td><b>הוֹ / יוֹ / נוֹ</b> before two letters</td><td>I-י (Hiphil or Niphal)</td><td class="h">הוֹצִיא ← י־צ־א</td></tr>
<tr><td><b>ָ</b> under the prefix, or <b>וּ / וֹ / ִי</b> between two letters</td><td>hollow</td><td class="h">יָקוּם ← ק־ו־ם</td></tr>
<tr><td>Ending <b>ֶה / ָה / ִיתִי / וֹת</b>, or a short form with no ending</td><td>III-ה</td><td class="h">וַיִּבֶן ← ב־נ־ה</td></tr>
<tr><td>Doubled letter with a וֹ or ֶי linking vowel</td><td>geminate</td><td class="h">סַבּוֹתִי ← ס־ב־ב</td></tr>
<tr><td><b>ֹא</b> at the start of an imperfect</td><td>I-א (אָמַר אָכַל אָבַד אָבָה אָפָה)</td><td class="h">יֹאמַר ← א־מ־ר</td></tr>
</tbody></table>

<h4>A worked example</h4>
<p><b>וַיֹּצִאֻהוּ</b> (Gen 19:16): strip <b>וַ</b> (wayyiqtol) and <b>הוּ</b> ("him"). Left: <b>יֹּצִאֻ</b> = prefix <b>י</b> + <b>ֹ</b> + צ + א + plural <b>וּ</b> (written <b>ֻ</b> before the suffix). Only two root letters show, צ and א, and the prefix has an <b>o</b> vowel: the table says I-י Hiphil (<b>יוֹ</b>, here spelled without the ו). Root י־צ־א, Hiphil "bring out." So: Hiphil wayyiqtol 3mp + 3ms suffix, "and they brought him out." The angels lead Lot out of Sodom.</p>

<h4>Keep a parsing card</h4>
<p>Write the six steps and the table on a card and keep it in your Bible. Use it until you don't need it.</p>`,
vocab:[
["אָבָה","be willing, consent","ʾavah · usually with לֹא: 'refuse'"],
["תָּעָה","wander, go astray","taʿah · Isa 53:6"],
["בָּלַע","swallow, engulf","balaʿ · Jonah 2:1"],
["בָּגַד","act treacherously, betray","bagad · not בֶּגֶד garment"],
["סָלַח","forgive, pardon","salach · סְלִיחָה forgiveness"],
["צָעַק","cry out","tsaʿaq · also זָעַק"],
["פָּעַל","do, make, work","paʿal · the model root"],
["יָצַק","pour, cast (metal)","yatsaq"],
["בָּקַע","split, cleave, break open","baqaʿ · Gen 22:3"],
["חָרַם","devote to destruction, ban","charam · חֵרֶם"],
["פָּרַץ","break out, break through","parats · Perez"],
["נָשַׂג","reach, overtake","nasag"],
["נָגַף","strike, smite (with plague)","nagaph"],
["סָמַךְ","lean, lay (hands) on, support","samakh · Lev 1:4"],
["שָׁבָה","take captive","shavah · שְׁבִי captivity"],
["רָצַח","murder","ratsach · Exod 20:13"],
["צָפָה","watch, keep watch; overlay","tsaphah · צֹפֶה watchman"],
["פָּגַע","meet, encounter; plead","pagaʿ · Ruth 1:16"],
["עָצַר","restrain, hold back, shut up","ʿatsar"],
["נָהַג","drive, lead","nahag"]],
hw:[
["Parse with the six steps","<p>Write out each step:</p><ol class=\"heb-list\"><li>וַיִּשְׁלָחֵהוּ</li><li>וְהוֹשַׁעְתִּיךָ</li><li>לְהַצִּילוֹ</li><li>וַתֵּלַדְנָה</li><li>יְבָרֶכְךָ</li><li>וַיַּעֲלֵהוּ</li><li>הִתְהַלֶּךְ</li><li>וַיִּטַּע</li></ol>","<ol><li>וַ + יִּשְׁלָחֵ + הוּ: Qal wayyiqtol 3ms of שׁ־ל־ח + him: and he sent him</li><li>וְ + הוֹשַׁעְתִּי + ךָ: Hiphil weqatal 1cs of י־שׁ־ע + you: and I will save you</li><li>לְ + הַצִּיל + וֹ: Hiphil inf. cstr. of נ־צ־ל + him: to rescue him</li><li>וַ + תֵּלַדְנָה: Qal wayyiqtol 3fp of י־ל־ד: and they (f) bore</li><li>יְבָרֶכְ + ךָ: Piel impf/jussive 3ms of ב־ר־ך + you: may he bless you</li><li>וַ + יַּעֲלֵ + הוּ: Hiphil wayyiqtol 3ms of ע־ל־ה + him: and he brought him up</li><li>Hithpael impv ms of ה־ל־ך: walk!</li><li>וַ + יִּטַּע: Qal wayyiqtol 3ms of נ־ט־ע (I-נ): and he planted</li></ol>"],
["Parse Genesis 22:9–10","<p>Parse every verb:</p><p class=\"h\">וַיָּבֹאוּ אֶל־הַמָּקוֹם אֲשֶׁר אָמַר־לוֹ הָאֱלֹהִים וַיִּבֶן שָׁם אַבְרָהָם אֶת־הַמִּזְבֵּחַ וַיַּעֲרֹךְ אֶת־הָעֵצִים וַיַּעֲקֹד אֶת־יִצְחָק בְּנוֹ וַיָּשֶׂם אֹתוֹ עַל־הַמִּזְבֵּחַ מִמַּעַל לָעֵצִים · וַיִּשְׁלַח אַבְרָהָם אֶת־יָדוֹ וַיִּקַּח אֶת־הַמַּאֲכֶלֶת לִשְׁחֹט אֶת־בְּנוֹ</p>","<p>וַיָּבֹאוּ Qal wayyiqtol 3mp of בּוֹא · אָמַר Qal pf 3ms · וַיִּבֶן Qal wayyiqtol 3ms of ב־נ־ה (short) · וַיַּעֲרֹךְ Qal wayyiqtol 3ms of ע־ר־ך · וַיַּעֲקֹד Qal wayyiqtol 3ms of ע־ק־ד (the Akedah verb) · וַיָּשֶׂם Qal wayyiqtol 3ms of שִׂים · וַיִּשְׁלַח Qal wayyiqtol 3ms of שׁ־ל־ח · וַיִּקַּח Qal wayyiqtol 3ms of ל־ק־ח · לִשְׁחֹט Qal inf. cstr. of שׁ־ח־ט with לְ, \"to slaughter.\"</p>"],
["Speed parsing","<p>Open any chapter of Genesis. Set a timer for ten minutes and parse as many verbs as you can, checking each with an interlinear afterward. Record how many you got right. Repeat weekly and watch the number grow.</p>",""],
["Forgiveness","<p>Translate Psalm 130:4 and parse the verb.</p><p class=\"h\">כִּי־עִמְּךָ הַסְּלִיחָה לְמַעַן תִּוָּרֵא</p>","<p>\"But with you there is forgiveness, that you may be feared.\" תִּוָּרֵא = Niphal impf 2ms of י־ר־א (the old ו returns as וָּ, Week 25).</p>"]]});

window.WEEKS.push({n:36,title:"Sentences without verbs, and word order",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Read verbless clauses, existence clauses with יֵשׁ and אַיִן, and fronted words, and explain what the word order is doing.",
grammar:`
<h4>No "is" needed</h4>
<p>Hebrew makes a full sentence from two nouns, or a noun and an adjective, with no verb: <b>יְהוָה רֹעִי</b> "The LORD is my shepherd." The time comes from context.</p>
<ul>
<li>An adjective <b>after</b> a noun describes it: <b>הָאִישׁ הַטּוֹב</b> "the good man" (it agrees in the article).</li>
<li>An adjective <b>without the article</b>, before or after a definite noun, makes a statement: <b>טוֹב הָאִישׁ</b> or <b>הָאִישׁ טוֹב</b> "the man is good."</li>
<li><b>הוּא</b> can link two nouns like "is": <b>יְהוָה הוּא הָאֱלֹהִים</b> "The LORD, he is God" (1 Kgs 18:39).</li>
</ul>

<h4>There is, there is not</h4>
<p><b>יֵשׁ</b> "there is" and <b>אַיִן</b> (construct <b>אֵין</b>) "there is not" make existence statements. With a suffix they mean "he is / he is not": <b>אֵינֶנּוּ</b> "he is not (there)." With לְ they mean "have": <b>יֶשׁ־לִי</b> "I have."</p>

<h4>Word order</h4>
<p>The normal order in a verbal clause is <b>verb – subject – object</b>: <b>בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם</b>. When something else comes first, the writer is doing something:</p>
<ul>
<li><b>Focus or contrast</b>: <b>לַיהוָה הָאָרֶץ וּמְלוֹאָהּ</b> "To the LORD belongs the earth and its fullness" (Ps 24:1): <i>to the LORD</i>, and no one else.</li>
<li><b>Background</b> (וְ + noun + verb): <b>וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ</b> "Now the earth was formless and empty" (Gen 1:2).</li>
<li><b>Hanging subject</b>: a noun stated first and picked up by a pronoun. <b>הָאִשָּׁה אֲשֶׁר נָתַתָּה עִמָּדִי הִוא נָתְנָה־לִּי</b> "The woman whom you gave to be with me, <i>she</i> gave me" (Gen 3:12). Adam puts the woman, and God who gave her, in front.</li>
</ul>

<h4>In real verses</h4>
<ul>
<li>Genesis 28:16 <b>אָכֵן יֵשׁ יְהוָה בַּמָּקוֹם הַזֶּה</b> "Surely the LORD is in this place."</li>
<li>Deuteronomy 4:35 <b>כִּי יְהוָה הוּא הָאֱלֹהִים אֵין עוֹד מִלְבַדּוֹ</b> "that the LORD is God; there is no other besides him."</li>
<li>Psalm 24:1 <b>לַיהוָה הָאָרֶץ וּמְלוֹאָהּ תֵּבֵל וְיֹשְׁבֵי בָהּ</b> "The earth is the LORD's and the fullness thereof, the world and those who dwell in it."</li>
</ul>`,
vocab:[
["לֵבָב","heart, mind","levav · fuller form of לֵב"],
["בֶּגֶד","garment, clothing","beged"],
["נְאֻם","utterance, declaration","neʾum · נְאֻם יְהוָה declares the LORD"],
["נְחֹשֶׁת","bronze, copper","nechoshet · נְחַשׁ נְחֹשֶׁת bronze serpent (Num 21:9)"],
["בַּרְזֶל","iron","barzel"],
["מִסְפָּר","number","mispar"],
["חֲצִי","half, middle","chatsi · חֲצוֹת midnight"],
["אֹרֶךְ","length","ʾorekh · אֹרֶךְ יָמִים length of days"],
["רֹחַב","breadth, width","rochav"],
["קוֹמָה","height, stature","qomah"],
["קָצֶה","end, edge, extremity","qatseh"],
["חֵלֶב","fat, best part","chelev"],
["שֶׁקֶל","shekel (a weight)","sheqel"],
["פֵּאָה","corner, side, edge","peʾah · Lev 19:9"],
["הָמוֹן","crowd, multitude, noise","hamon · Abraham 'father of a multitude' (Gen 17:5)"],
["גּוֹרָל","lot","goral · Jonah 1:7"],
["מִקְנֶה","livestock, cattle","miqneh · from קָנָה acquire"],
["עוֹף","birds, flying creatures","ʿoph"],
["כָּתֵף","shoulder, side","katheph"],
["חֵלֶק","portion, share","cheleq · Ps 16:5"]],
hw:[
["Statement or description?","<ol class=\"heb-list\"><li>הָאִישׁ הַטּוֹב</li><li>טוֹב הָאִישׁ</li><li>הַדָּבָר הַזֶּה</li><li>הַדָּבָר הַזֶּה טוֹב</li><li>יְהוָה רֹעִי</li><li>יְהוָה הוּא הָאֱלֹהִים</li></ol>","<ol><li>Description: the good man</li><li>Statement: the man is good</li><li>Description: this word, this thing</li><li>Statement: this thing is good</li><li>Statement: the LORD is my shepherd</li><li>Statement with הוּא as the link: the LORD, he is God</li></ol>"],
["Why this order?","<p>Explain the word order of each:</p><ol class=\"heb-list\"><li>וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ</li><li>לַיהוָה הָאָרֶץ וּמְלוֹאָהּ</li><li>הָאִשָּׁה אֲשֶׁר נָתַתָּה עִמָּדִי הִוא נָתְנָה־לִּי</li><li>אֶת־קֹלְךָ שָׁמַעְתִּי בַּגָּן</li></ol>","<ol><li>Background: וְ + noun + verb pauses the account to describe the setting (Gen 1:2).</li><li>Focus: the LORD, and no one else, owns the earth (Ps 24:1).</li><li>Hanging subject: Adam fronts \"the woman whom <i>you</i> gave\" and repeats it with הִוא. He shifts the blame (Gen 3:12).</li><li>The object comes first for focus: it was <i>your voice</i> I heard (Gen 3:10).</li></ol>"],
["יֵשׁ and אַיִן","<p>Translate:</p><ol class=\"heb-list\"><li>אָכֵן יֵשׁ יְהוָה בַּמָּקוֹם הַזֶּה</li><li>וְאָדָם אַיִן לַעֲבֹד אֶת־הָאֲדָמָה</li><li>אֵין עוֹד מִלְבַדּוֹ</li><li>וְהַסְּנֶה אֵינֶנּוּ אֻכָּל</li></ol>","<ol><li>\"Surely the LORD is in this place\" (Gen 28:16).</li><li>\"And there was no man to work the ground\" (Gen 2:5).</li><li>\"There is no other besides him\" (Deut 4:35).</li><li>\"And the bush was not consumed\" (Exod 3:2): אֵין + \"it.\"</li></ol>"],
["Write your own","<p>Write six verbless sentences in Hebrew about God, using words you know, such as <b>יְהוָה מַלְכִּי</b> \"the LORD is my king.\" Use at least one with הוּא, one with יֵשׁ and one with אֵין.</p>",""]]});

window.WEEKS.push({n:37,title:"Linking clauses: because, if, so that, when",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Translate the main subordinate clauses: כִּי, אֲשֶׁר, אִם, לוּ, לְמַעַן, פֶּן, טֶרֶם, עַד, כַּאֲשֶׁר, and read conditional sentences.",
grammar:`
<h4>כִּי: many jobs</h4>
<ul>
<li><b>that</b>, after seeing, knowing or saying: <b>וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב</b> "God saw that the light was good" (Gen 1:4).</li>
<li><b>because, for</b>: <b>לֹא־אִירָא רָע כִּי־אַתָּה עִמָּדִי</b> "I will fear no evil, for you are with me" (Ps 23:4).</li>
<li><b>when, if</b> in laws: <b>כִּי־תִקְנֶה עֶבֶד עִבְרִי</b> "When you buy a Hebrew servant" (Exod 21:2).</li>
<li><b>surely, indeed</b>, for emphasis.</li>
<li><b>כִּי אִם</b> "but rather, except, unless": <b>לֹא אֲשַׁלֵּחֲךָ כִּי אִם־בֵּרַכְתָּנִי</b> "I will not let you go unless you bless me" (Gen 32:27).</li>
</ul>

<h4>אֲשֶׁר and the "resumptive" pronoun</h4>
<p><b>אֲשֶׁר</b> introduces a relative clause ("who, which, that"). Hebrew often repeats the noun as a pronoun inside the clause: <b>הָאָרֶץ אֲשֶׁר אַתָּה שֹׁכֵב עָלֶיהָ</b>, literally "the land which you are lying on <i>it</i>" = "the land on which you are lying" (Gen 28:13). Drop the extra pronoun in English.</p>

<h4>Conditions</h4>
<ul>
<li><b>אִם</b> "if" for real conditions. The "then" clause often starts with a weqatal: <b>אִם־שָׁמוֹעַ תִּשְׁמְעוּ בְּקֹלִי… וִהְיִיתֶם לִי סְגֻלָּה</b> "If you will indeed obey my voice… then you shall be my treasured possession" (Exod 19:5).</li>
<li><b>לוּ</b> or <b>לוּלֵא</b> "if (only)," for unreal conditions: <b>לוּ חָפֵץ יְהוָה לַהֲמִיתֵנוּ לֹא־לָקַח מִיָּדֵנוּ עֹלָה</b> "If the LORD had wanted to kill us, he would not have accepted a burnt offering from us" (Judg 13:23).</li>
</ul>

<h4>Purpose, time and manner</h4>
<table class="stack"><tbody>
<tr><td><b>לְמַעַן</b></td><td>so that</td><td class="h">לְמַעַן יַאֲרִכֻן יָמֶיךָ that your days may be long (Exod 20:12)</td></tr>
<tr><td><b>פֶּן</b></td><td>lest, so that not</td><td class="h">פֶּן־נָפוּץ lest we be scattered (Gen 11:4)</td></tr>
<tr><td><b>טֶרֶם</b></td><td>before, not yet (+ imperfect)</td><td class="h">טֶרֶם יִהְיֶה בָאָרֶץ before it was in the land (Gen 2:5)</td></tr>
<tr><td><b>עַד אֲשֶׁר</b></td><td>until</td><td class="h">עַד אֲשֶׁר אִם־עָשִׂיתִי until I have done (Gen 28:15)</td></tr>
<tr><td><b>כַּאֲשֶׁר</b></td><td>as, just as; when</td><td class="h">כַּאֲשֶׁר דִּבֶּר אֵלָיו יְהוָה as the LORD had told him (Gen 12:4)</td></tr>
<tr><td><b>אַחֲרֵי אֲשֶׁר</b></td><td>after</td><td></td></tr>
<tr><td><b>יַעַן אֲשֶׁר</b></td><td>because</td><td></td></tr>
</tbody></table>`,
vocab:[
["טֶרֶם","before, not yet","terem · בְּטֶרֶם before"],
["אוּלַי","perhaps","ʾulay · Gen 18:24"],
["מָחָר","tomorrow","machar"],
["יוֹמָם","by day, in the daytime","yomam · יוֹמָם וָלַיְלָה day and night"],
["אַחֲרוֹן","last, later, coming after","ʾacharon · Isa 44:6"],
["בְּלִי","without, not","beli · בְּלִי מַיִם without water"],
["אֶפֶס","end; nothing; only","ʾephes · אַפְסֵי אָרֶץ ends of the earth"],
["חִנָּם","for nothing, without cause, freely","chinnam · Job 1:9"],
["עֲבוּר","for the sake of; בַּעֲבוּר so that, because of","ʿavur"],
["מוּל","in front of, opposite","mul"],
["אַיֵּה","where?","ʾayyeh · Gen 22:7"],
["אָן","where? whither? עַד־אָן how long?","ʾan · also אָנָה"],
["מָתַי","when?","matay · עַד־מָתַי how long?"],
["כָּכָה","thus, so","kakhah"],
["הוֹי","woe! ah! ho!","hoy · Isa 55:1"],
["דַּי","enough, sufficiency","day · Passover's Dayenu"],
["אֱנוֹשׁ","man, mankind (poetic)","ʾenosh · Ps 8:5"],
["גֶּבֶר","man, strong man","gever"],
["בָּחוּר","young man","bachur"],
["סְגֻלָּה","treasured possession","segullah · Exod 19:5 (25 times)"]],
hw:[
["What does כִּי do here?","<ol class=\"heb-list\"><li>וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב</li><li>לֹא־אִירָא רָע כִּי־אַתָּה עִמָּדִי</li><li>כִּי־תִקְנֶה עֶבֶד עִבְרִי</li><li>לֹא אֲשַׁלֵּחֲךָ כִּי אִם־בֵּרַכְתָּנִי</li></ol>","<ol><li>\"that\": God saw that the light was good</li><li>\"for, because\": I will fear no evil, for you are with me</li><li>\"when\" in a law: when you buy a Hebrew servant</li><li>כִּי אִם \"unless\": I will not let you go unless you bless me</li></ol>"],
["Drop the extra pronoun","<p>Translate smoothly:</p><ol class=\"heb-list\"><li>הָאָרֶץ אֲשֶׁר אַתָּה שֹׁכֵב עָלֶיהָ</li><li>הָאִישׁ אֲשֶׁר אַתְּ יוֹשֶׁבֶת עִמּוֹ</li><li>הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו</li></ol>","<ol><li>\"the land on which you are lying\" (Gen 28:13)</li><li>\"the man with whom you are sitting\"</li><li>\"the place on which you are standing\" (Exod 3:5)</li></ol>"],
["Conditions","<p>Translate, and say whether each condition is real or unreal:</p><ol class=\"heb-list\"><li>וְעַתָּה אִם־שָׁמוֹעַ תִּשְׁמְעוּ בְּקֹלִי וּשְׁמַרְתֶּם אֶת־בְּרִיתִי וִהְיִיתֶם לִי סְגֻלָּה מִכָּל־הָעַמִּים</li><li>לוּ חָפֵץ יְהוָה לַהֲמִיתֵנוּ לֹא־לָקַח מִיָּדֵנוּ עֹלָה וּמִנְחָה</li></ol>","<ol><li>Real: \"Now therefore, if you will indeed obey my voice and keep my covenant, you shall be my treasured possession among all peoples\" (Exod 19:5). Note the infinitive absolute (Week 21) and the weqatal \"then\" clause.</li><li>Unreal: \"If the LORD had wanted to kill us, he would not have accepted a burnt offering and a grain offering from us\" (Judg 13:23). Manoah's wife reasons better than Manoah.</li></ol>"],
["Read Genesis 28:15","<p>Translate and name every linking word:</p><p class=\"h\">וְהִנֵּה אָנֹכִי עִמָּךְ וּשְׁמַרְתִּיךָ בְּכֹל אֲשֶׁר־תֵּלֵךְ וַהֲשִׁבֹתִיךָ אֶל־הָאֲדָמָה הַזֹּאת כִּי לֹא אֶעֱזָבְךָ עַד אֲשֶׁר אִם־עָשִׂיתִי אֵת אֲשֶׁר־דִּבַּרְתִּי לָךְ</p>","<p>\"Behold, I am with you and will keep you wherever you go, and will bring you back to this land. For I will not leave you until I have done what I have promised you.\" Linking words: וְהִנֵּה (behold), אֲשֶׁר (where/which), כִּי (for), עַד אֲשֶׁר אִם (until), אֵת אֲשֶׁר (that which).</p>"]]});

window.WEEKS.push({n:38,title:"Speech, questions and oaths",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Read the markers of Hebrew conversation: הִנֵּה, וְעַתָּה, question words, rhetorical questions, oath formulas, prophetic formulas, and the negatives.",
grammar:`
<h4>הִנֵּה: "look!"</h4>
<p><b>הִנֵּה</b> (KJV "behold") points at something: "look," "here is," "right then." With suffixes it means "here I am": <b>הִנֵּנִי</b> (Gen 22:1). After a verb of seeing, <b>וְהִנֵּה</b> lets you see through the character's eyes: <b>וַיַּרְא וְהִנֵּה הַסְּנֶה בֹּעֵר</b> "He looked, and there was the bush, burning!" (Exod 3:2).</p>

<h4>וְעַתָּה: "so now"</h4>
<p><b>וְעַתָּה</b> turns from background to the point, often the request or command: <b>וְעַתָּה אִם־שָׁמוֹעַ תִּשְׁמְעוּ</b> "So now, if you will indeed obey…" (Exod 19:5).</p>

<h4>Questions</h4>
<ul>
<li><b>הֲ</b> on the first word makes a yes/no question: <b>הֲשֹׁמֵר אָחִי אָנֹכִי</b> (Gen 4:9).</li>
<li><b>הֲלוֹא</b> "is it not?" expects yes: "surely."</li>
<li>A question can be rhetorical: <b>הֲיִפָּלֵא מֵיְהוָה דָּבָר</b> "Is anything too hard for the LORD?" (Gen 18:14).</li>
<li>Question words: <b>מִי</b> who · <b>מָה</b> what · <b>לָמָּה</b>, <b>מַדּוּעַ</b> why · <b>אֵי</b>, <b>אַיֵּה</b> where · <b>אֵיךְ</b> how · <b>מָתַי</b> when · <b>עַד־מָתַי</b>, <b>עַד־אָנָה</b> how long.</li>
<li><b>אַיֶּכָּה</b> "Where are you?" (Gen 3:9) is אַיֵּה + "you."</li>
</ul>

<h4>Oaths</h4>
<p>An oath often leaves the curse unsaid: "May God do so to me if…" So <b>אִם</b> in an oath means "surely not," and <b>אִם־לֹא</b> or <b>כִּי</b> means "surely."</p>
<ul>
<li><b>חַי־יְהוָה</b> "As the LORD lives": Elijah, <b>חַי־יְהוָה… אִם־יִהְיֶה הַשָּׁנִים הָאֵלֶּה טַל וּמָטָר</b> "there shall be no dew or rain these years" (1 Kgs 17:1).</li>
<li><b>אִם־יְבֹאוּן אֶל־מְנוּחָתִי</b> "They shall not enter my rest" (Ps 95:11). Literally "if they enter…"</li>
<li><b>כֹּה יַעֲשֶׂה יְהוָה לִי וְכֹה יֹסִיף כִּי…</b> "May the LORD do so to me and more if anything but death parts me from you" (Ruth 1:17).</li>
</ul>

<h4>Prophetic formulas</h4>
<p><b>כֹּה אָמַר יְהוָה</b> "Thus says the LORD" opens a message. <b>נְאֻם יְהוָה</b> "declares the LORD" marks the end of a unit or a key line (Jer 29:11).</p>

<h4>Negatives</h4>
<table class="stack"><tbody>
<tr><td><b>לֹא</b></td><td>not (verbs and clauses)</td></tr>
<tr><td><b>אַל</b></td><td>don't (with jussive)</td></tr>
<tr><td><b>אֵין</b></td><td>there is not</td></tr>
<tr><td><b>בַּל</b></td><td>not (poetry)</td></tr>
<tr><td><b>בִּלְתִּי</b>, <b>לְבִלְתִּי</b></td><td>not, so as not (with infinitives)</td></tr>
<tr><td><b>טֶרֶם</b></td><td>not yet</td></tr>
</tbody></table>`,
vocab:[
["מַחֲשָׁבָה","thought, plan, scheme","machashavah · Jer 29:11"],
["רָצוֹן","favor, goodwill, will","ratson"],
["אִמְרָה","word, saying, speech","ʾimrah · Ps 119:11"],
["מִלָּה","word (mostly in Job)","millah"],
["שָׁוְא","emptiness, falsehood, in vain","shavʾ · Exod 20:7"],
["מִרְמָה","deceit, fraud","mirmah"],
["חָמָס","violence, wrong","chamas · Gen 6:11"],
["עָמָל","toil, trouble, labor","ʿamal · Eccl 1:3"],
["מוּסָר","discipline, instruction, correction","musar · Prov 1:2"],
["פַּחַד","terror, dread","pachad · פַּחַד יִצְחָק (Gen 31:42)"],
["גָּאוֹן","pride; majesty, excellence","gaʾon"],
["קִנְאָה","jealousy, zeal","qinʾah"],
["חֵפֶץ","delight, desire, matter","chephets"],
["תְּרוּעָה","shout, trumpet blast, alarm","teruʿah"],
["אֹרַח","path, way (poetic)","ʾorach"],
["נָגִיד","leader, ruler, prince","nagid"],
["מַשָּׂא","burden, load; oracle","massaʾ · from נָשָׂא"],
["אָשָׁם","guilt, guilt offering","ʾasham · Isa 53:10"],
["סֶלָה","selah (a musical or liturgical mark)","selah · 71 times in Psalms"],
["בַּל","not (poetic)","bal · Ps 93:1"]],
hw:[
["What is הִנֵּה doing?","<ol class=\"heb-list\"><li>וַיֹּאמֶר הִנֵּנִי</li><li>וַיַּרְא וְהִנֵּה הַסְּנֶה בֹּעֵר בָּאֵשׁ</li><li>הִנֵּה הָאֵשׁ וְהָעֵצִים וְאַיֵּה הַשֶּׂה לְעֹלָה</li></ol>","<ol><li>\"And he said, 'Here I am'\" (Gen 22:1): הִנֵּה + \"me.\"</li><li>\"He looked, and there was the bush, burning with fire\" (Exod 3:2): we see through Moses' eyes.</li><li>\"Here are the fire and the wood, but where is the lamb for a burnt offering?\" (Gen 22:7): Isaac pointing.</li></ol>"],
["Questions","<p>Translate, and say which expect the answer \"yes,\" which \"no,\" and which are real questions:</p><ol class=\"heb-list\"><li>אַיֶּכָּה</li><li>אֵי הֶבֶל אָחִיךָ</li><li>הֲיִפָּלֵא מֵיְהוָה דָּבָר</li><li>הֲשֹׁפֵט כָּל־הָאָרֶץ לֹא יַעֲשֶׂה מִשְׁפָּט</li></ol>","<ol><li>\"Where are you?\" (Gen 3:9): God knows; the question invites Adam to answer.</li><li>\"Where is Abel your brother?\" (Gen 4:9): the same kind of question to Cain.</li><li>\"Is anything too hard for the LORD?\" (Gen 18:14): expects \"no.\"</li><li>\"Shall not the Judge of all the earth do right?\" (Gen 18:25): expects \"yes, he shall.\"</li></ol>"],
["Oaths","<p>Translate, and explain how the oath works:</p><ol class=\"heb-list\"><li>אִם־יְבֹאוּן אֶל־מְנוּחָתִי</li><li>כֹּה יַעֲשֶׂה יְהוָה לִי וְכֹה יֹסִיף כִּי הַמָּוֶת יַפְרִיד בֵּינִי וּבֵינֵךְ</li></ol>","<ol><li>\"They shall not enter my rest\" (Ps 95:11, quoted in Hebrews 3:11). Literally \"If they enter my rest…!\" with the curse left unsaid, so אִם = \"surely not.\"</li><li>\"May the LORD do so to me and more if anything but death parts me from you\" (Ruth 1:17). Ruth binds herself with an oath in the name of Israel's God.</li></ol>"],
["Read Jeremiah 29:11","<p>Translate, and find the formula and the noun of this week's list.</p><p class=\"h\">כִּי אָנֹכִי יָדַעְתִּי אֶת־הַמַּחֲשָׁבֹת אֲשֶׁר אָנֹכִי חֹשֵׁב עֲלֵיכֶם נְאֻם־יְהוָה מַחְשְׁבוֹת שָׁלוֹם וְלֹא לְרָעָה לָתֵת לָכֶם אַחֲרִית וְתִקְוָה</p>","<p>\"For I know the plans I have for you, declares the LORD, plans for peace and not for evil, to give you a future and a hope.\" Formula: נְאֻם־יְהוָה. Nouns: מַחֲשָׁבוֹת (plans, from חָשַׁב), אַחֲרִית (Week 20), תִּקְוָה (Week 27). Note the context: a letter to exiles who would wait seventy years (29:10).</p>"]]});

window.WEEKS.push({n:39,title:"Reading Ruth 1",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Read the whole of Ruth chapter 1 in Hebrew with a lexicon, parse every verb, and follow how the chapter is built around the word \"return.\"",
grammar:`
<h4>How to read a chapter</h4>
<ol>
<li>Read the chapter in English first, so you know the story.</li>
<li>Read the Hebrew aloud, one verse at a time.</li>
<li>Mark the verbs. Parse each one with the six steps (Week 35).</li>
<li>Look up only the words you can't work out. Write them on cards.</li>
<li>Translate in your own words, then compare with a good English version.</li>
<li>Read the whole Hebrew chapter aloud again without stopping.</li>
</ol>

<h4>The shape of Ruth 1</h4>
<p>The root <b>שׁוּב</b> "return" appears twelve times in this chapter. Naomi urges her daughters-in-law to <i>return</i> to Moab; Ruth insists on <i>returning</i> with Naomi to a land she has never lived in. The chapter opens with famine in Bethlehem, the "house of bread," and ends with the barley harvest beginning (1:22).</p>

<h4>Grammar to watch for</h4>
<ul>
<li><b>Feminine plural forms</b>, rare elsewhere: <b>וַתֵּלַכְנָה</b> "and they (f) went" (1:7), <b>לֵכְנָה שֹּׁבְנָה</b> "go, return" (1:8), <b>וַתִּבְכֶּינָה</b> "and they wept" (1:9).</li>
<li><b>Masculine forms for women</b>: <b>עִמָּכֶם</b> "with you" (1:8) and <b>לָהֶם</b> (1:11) use masculine suffixes, a feature of spoken Hebrew.</li>
<li><b>A jussive as a wish</b>: <b>יַעַשׂ יְהוָה עִמָּכֶם חֶסֶד</b> "May the LORD deal kindly with you" (1:8). The word <b>חֶסֶד</b> is the theme of the book.</li>
<li><b>Ketiv and qere</b>: in 1:8 the consonants in the text read יעשה but the margin says to read <b>יַעַשׂ</b>. You'll learn about this in Week 50.</li>
<li><b>A pun on names</b>: <b>נָעֳמִי</b> "pleasant" asks to be called <b>מָרָא</b> "bitter" (1:20).</li>
</ul>`,
vocab:[
["לָקַט","glean, gather","laqat · Ruth 2"],
["שְׂעֹרָה","barley","seʿorah · Ruth 1:22"],
["חִטָּה","wheat","chittah"],
["קָצִיר","harvest","qatsir"],
["מַר","bitter, bitterness","mar · Ruth 1:13, 20"],
["נָשַׁק","kiss","nashaq · Ruth 1:9"],
["דָּבַק","cling, stick to, hold fast","davaq · Ruth 1:14; Gen 2:24"],
["דָּגָן","grain","dagan"],
["תִּירוֹשׁ","new wine","tirosh · דָּגָן וְתִירוֹשׁ grain and new wine"],
["זַיִת","olive, olive tree","zayit"],
["תְּאֵנָה","fig, fig tree","teʾenah"],
["גֶּפֶן","vine","gephen · פְּרִי הַגָּפֶן"],
["דְּבַשׁ","honey","devash · זָבַת חָלָב וּדְבָשׁ"],
["חָלָב","milk","chalav"],
["מַצָּה","unleavened bread","matsah"],
["סֹלֶת","fine flour","solet"],
["מַאֲכָל","food","maʾakhal"],
["תְּבוּאָה","produce, yield, harvest","tevuʾah"],
["אֵיפָה","ephah (a dry measure, roughly 20–35 liters; estimates vary)","ʾephah · Ruth 2:17"],
["שַׁדַּי","Shaddai, the Almighty","shaddai · Ruth 1:20–21; אֵל שַׁדַּי"]],
hw:[
["Verses 1–5: the setting","<p>Translate Ruth 1:1–5 and parse every wayyiqtol.</p><p class=\"h\">וַיְהִי בִּימֵי שְׁפֹט הַשֹּׁפְטִים וַיְהִי רָעָב בָּאָרֶץ וַיֵּלֶךְ אִישׁ מִבֵּית לֶחֶם יְהוּדָה לָגוּר בִּשְׂדֵי מוֹאָב הוּא וְאִשְׁתּוֹ וּשְׁנֵי בָנָיו</p>","<p>\"In the days when the judges judged, there was a famine in the land, and a man from Bethlehem in Judah went to sojourn in the fields of Moab, he and his wife and his two sons. The man's name was Elimelech, his wife's name Naomi, and his two sons' names Mahlon and Chilion, Ephrathites from Bethlehem in Judah. They came to the fields of Moab and stayed there. Then Elimelech, Naomi's husband, died, and she was left with her two sons. They took Moabite wives, one named Orpah and the other Ruth, and they lived there about ten years. Then both Mahlon and Chilion also died, and the woman was left without her two boys and her husband.\"</p><p>Wayyiqtols: וַיְהִי ×2, וַיֵּלֶךְ (ה־ל־ך), וַיָּבֹאוּ (בּוֹא), וַיִּהְיוּ (הָיָה), וַיָּמָת (מוּת), וַתִּשָּׁאֵר (Niphal of שׁ־א־ר), וַיִּשְׂאוּ (נ־שׂ־א: \"took\" wives), וַיֵּשְׁבוּ (י־שׁ־ב), וַיָּמוּתוּ (מוּת), וַתִּשָּׁאֵר.</p>"],
["Verses 6–14: return!","<p>Translate 1:6–14. Count the forms of שׁוּב and parse each.</p>","<p>Forms of שׁוּב in 6–14: וַתָּשָׁב (v. 6, Qal wayyiqtol 3fs), לָשׁוּב (v. 7, inf.), שֹׁבְנָה (v. 8, impv fp), נָשׁוּב (v. 10, impf 1cp), שֹׁבְנָה (v. 11), שֹׁבְנָה (v. 12). Sample translation of v. 8–9: \"Then Naomi said to her two daughters-in-law, 'Go, return each of you to her mother's house. May the LORD deal kindly with you, as you have dealt with the dead and with me. May the LORD grant that you find rest, each in the house of her husband.' Then she kissed them, and they lifted up their voices and wept.\"</p>"],
["Verses 15–18: Ruth's vow","<p>Translate 1:15–18 and memorize verses 16–17 in Hebrew.</p>","<p>\"She said, 'See, your sister-in-law has gone back to her people and to her gods; return after your sister-in-law.' But Ruth said, 'Do not urge me to leave you or to turn back from following you. For where you go I will go, and where you lodge I will lodge. Your people shall be my people, and your God my God. Where you die I will die, and there I will be buried. May the LORD do so to me and more if anything but death parts me from you.' When Naomi saw that she was determined to go with her, she said no more to her.\" מִתְאַמֶּצֶת (v. 18) is a Hithpael participle of אָמֵץ: \"making herself strong,\" determined.</p>"],
["Verses 19–22: Naomi comes home","<p>Translate 1:19–22. What is the wordplay in verses 20–21?</p>","<p>\"So the two of them went on until they came to Bethlehem. When they came to Bethlehem, the whole town was stirred because of them, and the women said, 'Is this Naomi?' She said to them, 'Do not call me Naomi; call me Mara, for the Almighty has dealt very bitterly with me. I went away full, and the LORD has brought me back empty. Why call me Naomi, when the LORD has testified against me and the Almighty has brought calamity on me?' So Naomi returned, and Ruth the Moabite her daughter-in-law with her, who returned from the fields of Moab. And they came to Bethlehem at the beginning of the barley harvest.\" Wordplay: נָעֳמִי \"pleasant\" vs מָרָא \"bitter\" (from מַר); מְלֵאָה \"full\" vs רֵיקָם \"empty.\" Yet she is not empty: Ruth is with her.</p>"]]});

window.WEEKS.push({n:40,title:"Reading Jonah 1",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Read Jonah chapter 1 in Hebrew, parse every verb, and see how the narrator uses repeated words (down, great, fear) to tell the story.",
grammar:`
<h4>The story's key words</h4>
<ul>
<li><b>יָרַד</b> "go down": Jonah goes <i>down</i> to Joppa (1:3), <i>down</i> into the ship (1:3), <i>down</i> into its hold (1:5). In chapter 2 he goes <i>down</i> to the roots of the mountains (2:7). Running from God is a descent.</li>
<li><b>גָּדוֹל</b> "great": a great city (1:2), a great wind (1:4), a great storm (1:4, 12), a great fear (1:10, 16), a great fish (2:1).</li>
<li><b>יָרֵא</b> "fear": the sailors fear (1:5), Jonah says he fears the LORD (1:9), the sailors fear greatly (1:10), and at last they fear the LORD with a great fear and worship him (1:16). The pagans end up doing what the prophet only claims to do.</li>
</ul>

<h4>Grammar to watch for</h4>
<ul>
<li><b>Hiphil of טוּל</b> "hurl": the LORD hurls a wind (1:4), the sailors hurl the cargo (1:5) and finally Jonah (1:12, 15).</li>
<li><b>A personified ship</b>: <b>וְהָאֳנִיָּה חִשְּׁבָה לְהִשָּׁבֵר</b> "and the ship thought about breaking up" (1:4): a Piel of חָשַׁב with a Niphal infinitive.</li>
<li><b>Cohortatives</b>: <b>לְכוּ וְנַפִּילָה גוֹרָלוֹת וְנֵדְעָה</b> "Come, let us cast lots, so we may know" (1:7).</li>
<li><b>The participle of ongoing action with הָלַךְ</b>: <b>כִּי הַיָּם הוֹלֵךְ וְסֹעֵר</b> "for the sea was growing more and more stormy" (1:11, 13).</li>
<li><b>Jonah's confession</b> (1:9) is a verbless clause with the object fronted: <b>עִבְרִי אָנֹכִי וְאֶת־יְהוָה… אֲנִי יָרֵא</b> "I am a Hebrew, and it is the LORD… whom I fear."</li>
</ul>`,
vocab:[
["אֳנִיָּה","ship","ʾoniyyah · Jonah 1:3"],
["תְּהוֹם","the deep, the abyss","tehom · Gen 1:2; Jonah 2:6"],
["גַּל","wave; heap","gal · Jonah 2:4"],
["אִי","coast, island, coastland","ʾi · pl. אִיִּים"],
["תֵּבֵל","world, inhabited earth","tevel · Ps 24:1"],
["כּוֹכָב","star","kokhav"],
["צֵל","shade, shadow","tsel · Jonah 4:5"],
["רֵיחַ","scent, smell, aroma","reach · רֵיחַ נִיחֹחַ pleasing aroma"],
["עָב","cloud, thick cloud","ʿav"],
["יוֹנָה","dove","yonah · Jonah's name"],
["דָּג","fish","dag · also דָּגָה · Jonah 2:1"],
["עֵשֶׂב","grass, plants","ʿesev · Gen 1:11"],
["שֹׁרֶשׁ","root","shoresh · Isa 11:10"],
["צָמַח","sprout, spring up","tsamach · צֶמַח branch"],
["תּוֹלָע","worm; crimson","toleaʿ · also תּוֹלַעַת · Jonah 4:7"],
["קָדִים","east; east wind","qadim · Jonah 4:8"],
["חָמַל","pity, spare","chamal"],
["רָעַשׁ","quake, shake","raʿash · רַעַשׁ earthquake"],
["שָׁטַף","overflow, flood, rinse","shataph"],
["צִפּוֹר","bird","tsippor · Zipporah"]],
hw:[
["Verses 1–6: running away","<p>Translate Jonah 1:1–6 and list every form of יָרַד.</p>","<p>\"The word of the LORD came to Jonah son of Amittai: 'Arise, go to Nineveh, that great city, and call out against it, for their evil has come up before me.' But Jonah rose to flee to Tarshish from the presence of the LORD. He went down to Joppa and found a ship going to Tarshish. He paid its fare and went down into it, to go with them to Tarshish, away from the presence of the LORD. But the LORD hurled a great wind at the sea, and there was a great storm on the sea, and the ship was about to break up. The sailors were afraid, and each cried out to his god. They hurled the cargo that was in the ship into the sea to lighten it for them. But Jonah had gone down into the inner part of the ship, had lain down, and was fast asleep. The captain came to him and said, 'What do you mean, sleeper? Arise, call out to your god! Perhaps the god will give a thought to us, so that we do not perish.'\" יָרַד: וַיֵּרֶד ×2 (v. 3), יָרַד (v. 5). The captain repeats God's words: קוּם קְרָא.</p>"],
["Verses 7–10: the lot falls","<p>Translate 1:7–10. Count the questions the sailors ask Jonah in verse 8.</p>","<p>\"They said to one another, 'Come, let us cast lots, that we may know on whose account this evil has come on us.' So they cast lots, and the lot fell on Jonah. Then they said to him, 'Tell us, on whose account has this evil come on us? What is your occupation? Where do you come from? What is your country? And of what people are you?' He said to them, 'I am a Hebrew, and I fear the LORD, the God of heaven, who made the sea and the dry land.' Then the men were exceedingly afraid and said to him, 'What is this that you have done?' For the men knew that he was fleeing from the presence of the LORD, because he had told them.\" Five questions in verse 8; Jonah answers only the last.</p>"],
["Verses 11–16: into the sea","<p>Translate 1:11–16 and parse the Hiphil forms.</p>","<p>\"They said to him, 'What shall we do to you, that the sea may quiet down for us?' For the sea was growing more and more stormy. He said to them, 'Pick me up and hurl me into the sea; then the sea will quiet down for you, for I know it is because of me that this great storm has come upon you.' Nevertheless the men rowed hard to get back to dry land, but they could not, for the sea grew more and more stormy against them. Then they called out to the LORD, 'O LORD, let us not perish for this man's life, and do not lay on us innocent blood, for you, O LORD, have done as it pleased you.' So they picked up Jonah and hurled him into the sea, and the sea ceased from its raging. Then the men feared the LORD exceedingly, and they offered a sacrifice to the LORD and made vows.\" Hiphils: וַהֲטִילֻנִי (v. 12, impv + me, טוּל), לְהָשִׁיב (v. 13, שׁוּב: to bring [the ship] back), וַיְטִלֻהוּ (v. 15, wayyiqtol 3mp + him).</p>"],
["Who fears whom?","<p>Write a paragraph comparing Jonah's words in 1:9 with the sailors' actions in 1:16. What is the narrator saying?</p>","<p>Jonah says <b>אֶת־יְהוָה… אֲנִי יָרֵא</b> \"I fear the LORD,\" while running from him. The sailors end with <b>וַיִּירְאוּ… יִרְאָה גְדוֹלָה אֶת־יְהוָה וַיִּזְבְּחוּ־זֶבַח… וַיִּדְּרוּ נְדָרִים</b>: they fear the LORD, sacrifice, and vow. The outsiders worship while the prophet sleeps. The theme returns in chapters 3–4 with Nineveh.</p>"]]});

window.WEEKS.push({n:41,title:"Reading Jonah 3–4",bbh:"Part 4 · Mastery and syntax",drill:"",
goal:"Read Jonah 3–4 in Hebrew, follow the book's ending (a question with no answer), and connect Jonah 4:2 to God's self-description in Exodus 34:6.",
grammar:`
<h4>A second chance</h4>
<p>Chapter 3 opens exactly like chapter 1: <b>וַיְהִי דְבַר־יְהוָה אֶל־יוֹנָה שֵׁנִית</b> "The word of the LORD came to Jonah a second time." This time Jonah goes. His whole sermon is five Hebrew words: <b>עוֹד אַרְבָּעִים יוֹם וְנִינְוֵה נֶהְפָּכֶת</b> "Forty more days, and Nineveh will be overturned" (3:4). The Niphal participle <b>נֶהְפָּכֶת</b> can also mean "turned around, changed," which is exactly what happens.</p>

<h4>The creed Jonah quotes</h4>
<p>In 4:2 Jonah complains with words from Exodus 34:6, God's own description of himself to Moses: <b>כִּי אַתָּה אֵל־חַנּוּן וְרַחוּם אֶרֶךְ אַפַּיִם וְרַב־חֶסֶד וְנִחָם עַל־הָרָעָה</b> "for you are a gracious and merciful God, slow to anger and abounding in steadfast love, and relenting from disaster." He knew God would forgive, and that is why he ran.</p>

<h4>Grammar to watch for</h4>
<ul>
<li><b>וַיְמַן</b> "and he appointed" (Piel of מָנָה, short wayyiqtol), three times in chapter 4: a plant, a worm, an east wind. God prepares each step of the lesson, as he prepared the fish (2:1).</li>
<li><b>הַהֵיטֵב חָרָה לָךְ</b> "Is it right for you to be angry?" (4:4, 9): הֲ + Hiphil infinitive absolute of יָטַב used as an adverb.</li>
<li><b>מִי־יוֹדֵעַ</b> "Who knows?" (3:9): the king of Nineveh hopes without presuming.</li>
<li><b>The final question</b> (4:10–11) begins with a contrast: <b>אַתָּה חַסְתָּ… וַאֲנִי לֹא אָחוּס</b> "You pitied the plant… and should I not pity Nineveh?" The book ends there. The reader has to answer.</li>
</ul>`,
vocab:[
["אֲרִי","lion","ʾari · also אַרְיֵה"],
["כְּפִיר","young lion","kephir"],
["כֶּלֶב","dog","kelev · Caleb"],
["נָחָשׁ","serpent, snake","nachash · Gen 3:1"],
["שֶׂה","sheep or goat, lamb","seh · Gen 22:7"],
["עֵגֶל","calf","ʿegel · עֵגֶל הַזָּהָב the golden calf"],
["אָתוֹן","female donkey","ʾaton · Num 22; Zech 9:9"],
["עֵדֶר","flock, herd","ʿeder"],
["שָׂעִיר","male goat; hairy","saʿir · Lev 16"],
["צַוָּאר","neck","tsavvaʾr"],
["יָרֵךְ","thigh, hip; side","yarekh · Gen 32:26"],
["מָתְנַיִם","waist, loins","motnayim · dual"],
["אֶצְבַּע","finger","ʾetsbaʿ · אֶצְבַּע אֱלֹהִים (Exod 8:15)"],
["צֵלָע","rib, side","tselaʿ · Gen 2:21"],
["עֹרֶף","back of the neck","ʿoreph · קְשֵׁה־עֹרֶף stiff-necked"],
["חֵיק","bosom, lap","cheq"],
["כִּלְיָה","kidney; inmost being","kilyah · usually plural"],
["מֵעֶה","inward parts, bowels; heart","meʿeh · Jonah 2:1"],
["חוּס","pity, have compassion","chus · Jonah 4:10–11"],
["אֶרֶךְ","long, slow (to anger)","ʾerekh · אֶרֶךְ אַפַּיִם slow to anger"]],
hw:[
["Jonah 3: Nineveh turns","<p>Translate Jonah 3:1–10. Find every form of שׁוּב.</p>","<p>Sample of vv. 4–6, 9–10: \"Jonah began to go into the city, a day's walk, and he called out, 'Forty more days, and Nineveh will be overturned!' And the people of Nineveh believed God. They called a fast and put on sackcloth, from the greatest of them to the least. When the word reached the king of Nineveh, he rose from his throne, took off his robe, covered himself with sackcloth, and sat in ashes… 'Who knows? God may turn and relent, and turn from his fierce anger, so that we do not perish.' When God saw what they did, how they turned from their evil way, God relented of the disaster he had said he would do to them, and he did not do it.\" שׁוּב: וְיָשֻׁבוּ (v. 8), יָשׁוּב and וְשָׁב (v. 9), שָׁבוּ (v. 10). Note וַיַּאֲמִינוּ (v. 5), the Hiphil of א־מ־ן from Week 30.</p>"],
["Jonah 4:1–4: the complaint","<p>Translate 4:1–4 and compare 4:2 with Exodus 34:6.</p><p class=\"h\">יְהוָה יְהוָה אֵל רַחוּם וְחַנּוּן אֶרֶךְ אַפַּיִם וְרַב־חֶסֶד וֶאֱמֶת</p>","<p>\"But it was very evil to Jonah, and he was angry. He prayed to the LORD and said, 'O LORD, is this not what I said while I was still in my own country? That is why I hurried to flee to Tarshish. For I knew that you are a gracious and merciful God, slow to anger and abounding in steadfast love, and relenting from disaster. So now, O LORD, please take my life from me, for it is better for me to die than to live.' And the LORD said, 'Is it right for you to be angry?'\" Exodus 34:6: \"The LORD, the LORD, a God merciful and gracious, slow to anger, and abounding in steadfast love and faithfulness.\" Jonah swaps \"and faithfulness\" for \"relenting from disaster,\" the very thing that angers him. Joel 2:13 uses the same ending.</p>"],
["Jonah 4:5–11: the plant","<p>Translate 4:5–11 and parse every form of וַיְמַן.</p>","<p>וַיְמַן (vv. 6, 7, 8) = Piel wayyiqtol 3ms of מ־נ־ה (short form): \"and he appointed.\" Translation of vv. 10–11: \"The LORD said, 'You pitied the plant, for which you did not labor and which you did not make grow, which came into being in a night and perished in a night. And should I not pity Nineveh, that great city, in which there are more than 120,000 people who do not know their right hand from their left, and also many animals?'\"</p>"],
["Your ending","<p>The book ends with God's question. Write a paragraph answering it as Jonah, and then a paragraph on what the book teaches about God's mercy to outsiders. Read Matthew 12:39–41 and Luke 11:29–32 for how Jesus uses Jonah.</p>",""]]});

window.WEEKS.push({n:42,title:"How Hebrew poetry works: parallel lines",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Divide a verse of poetry into its lines, and describe how the second line echoes, contrasts with, or carries forward the first.",
grammar:`
<h4>Poetry is a third of the Bible</h4>
<p>Psalms, Proverbs, Job, the Song of Songs, Lamentations and most of the prophets are poetry. Hebrew poetry doesn't rhyme and has no strict meter. Its main feature is <b>parallelism</b>: a verse usually has two (sometimes three) short lines, and the second line answers the first.</p>

<h4>Three ways lines relate</h4>
<ul>
<li><b>Echo</b> (synonymous): the second line says the same thing in other words. <b>הַשָּׁמַיִם מְסַפְּרִים כְּבוֹד־אֵל / וּמַעֲשֵׂה יָדָיו מַגִּיד הָרָקִיעַ</b> "The heavens declare the glory of God, / and the sky proclaims the work of his hands" (Ps 19:2).</li>
<li><b>Contrast</b> (antithetic): the second line gives the opposite. <b>בֵּן חָכָם יְשַׂמַּח־אָב / וּבֵן כְּסִיל תּוּגַת אִמּוֹ</b> "A wise son makes a glad father, / but a foolish son is his mother's grief" (Prov 10:1). Common in Proverbs.</li>
<li><b>Carry forward</b> (synthetic): the second line completes or builds on the first.</li>
</ul>

<h4>"A, and what's more, B"</h4>
<p>Scholars such as James Kugel and Robert Alter showed that the second line is rarely a mere copy. It usually sharpens the first: more specific, more vivid, more intense. Ask of every pair: <i>what does line B add?</i> In Isaiah 1:3, the ox knows its owner, the donkey (a dumber animal) knows its master's <i>feeding trough</i>, but Israel does not know.</p>

<h4>Find the line break</h4>
<p>The Masoretic accent <b>atnach</b> (֑), a small caret under a word, usually marks the end of the first half of a verse (Week 49). Look for it, and the two halves usually appear.</p>

<h4>In real verses</h4>
<ul>
<li>Isaiah 1:3 <b>יָדַע שׁוֹר קֹנֵהוּ וַחֲמוֹר אֵבוּס בְּעָלָיו / יִשְׂרָאֵל לֹא יָדַע עַמִּי לֹא הִתְבּוֹנָן</b> "The ox knows its owner, and the donkey its master's crib; / Israel does not know, my people do not understand."</li>
<li>Amos 5:24 <b>וְיִגַּל כַּמַּיִם מִשְׁפָּט / וּצְדָקָה כְּנַחַל אֵיתָן</b> "But let justice roll down like waters, / and righteousness like an ever-flowing stream."</li>
<li>Psalm 1:6 <b>כִּי־יוֹדֵעַ יְהוָה דֶּרֶךְ צַדִּיקִים / וְדֶרֶךְ רְשָׁעִים תֹּאבֵד</b> "For the LORD knows the way of the righteous, / but the way of the wicked will perish."</li>
</ul>`,
vocab:[
["בָּרָא","create (only God is the subject in this sense)","baraʾ · Gen 1:1"],
["מָרוֹם","height, on high","marom · בַּמָּרוֹם"],
["נֵצַח","perpetuity, forever; glory","netsach · לָנֶצַח forever"],
["עֶלְיוֹן","Most High; upper","ʿelyon · אֵל עֶלְיוֹן (Gen 14:18)"],
["רִנָּה","ringing cry, shout of joy","rinnah"],
["רָנַן","shout for joy, sing aloud","ranan"],
["מָעוֹז","stronghold, refuge","maʿoz · Ps 27:1"],
["סֶלַע","rock, cliff, crag","selaʿ · Ps 18:3"],
["גַּיְא","valley","gay · גֵּיא צַלְמָוֶת (Ps 23:4) · Gehenna"],
["יַעַר","forest, thicket","yaʿar"],
["נָוֶה","pasture, dwelling, abode","naveh · נְאוֹת (Ps 23:2)"],
["כִּנּוֹר","lyre, harp","kinnor"],
["הָדָר","splendor, majesty","hadar"],
["יָפֶה","beautiful, fair","yapheh"],
["חָסִיד","faithful one, godly; loyal","chasid · from חֶסֶד"],
["יָקָר","precious, costly, rare","yaqar"],
["גָּבֹהַּ","high, tall; proud","gavoah"],
["קָשֶׁה","hard, severe, stubborn","qasheh · קְשֵׁה־עֹרֶף"],
["נָקִי","innocent, clean, free from guilt","naqi · Jonah 1:14"],
["לְאֹם","people, nation (poetic)","leʾom · pl. לְאֻמִּים"]],
hw:[
["Split the lines","<p>Divide each verse into two lines and name the relationship (echo, contrast, carry forward):</p><ol class=\"heb-list\"><li>הַשָּׁמַיִם מְסַפְּרִים כְּבוֹד־אֵל וּמַעֲשֵׂה יָדָיו מַגִּיד הָרָקִיעַ</li><li>בֵּן חָכָם יְשַׂמַּח־אָב וּבֵן כְּסִיל תּוּגַת אִמּוֹ</li><li>נֵר־לְרַגְלִי דְבָרֶךָ וְאוֹר לִנְתִיבָתִי</li><li>כִּי־יוֹדֵעַ יְהוָה דֶּרֶךְ צַדִּיקִים וְדֶרֶךְ רְשָׁעִים תֹּאבֵד</li></ol>","<ol><li>Echo (Ps 19:2): heavens / sky; declare / proclaim; glory of God / work of his hands. The order is also crossed (a chiasm, Week 43).</li><li>Contrast (Prov 10:1): wise / foolish; glad father / grieving mother.</li><li>Echo (Ps 119:105): \"Your word is a lamp to my feet / and a light to my path.\"</li><li>Contrast (Ps 1:6): the LORD knows the way of the righteous / the way of the wicked perishes.</li></ol>"],
["What does line B add?","<p>For Isaiah 1:3 and Amos 5:24, write one sentence on how the second line intensifies the first.</p>","<p>Isaiah 1:3: from ox to donkey, the duller animal, and from \"owner\" to \"master's crib.\" Even a donkey knows where it is fed; then the shock: Israel doesn't know. Amos 5:24: \"waters\" become a נַחַל אֵיתָן, an \"ever-flowing stream\" that doesn't dry up in summer like most wadis. Justice should never run dry.</p>"],
["Read Psalm 19:2–7","<p>Read the passage aloud, divide each verse into lines, and translate.</p>","<p>\"The heavens declare the glory of God, and the sky proclaims his handiwork. Day to day pours out speech, and night to night reveals knowledge. There is no speech, there are no words; their voice is not heard. Yet their line goes out through all the earth, and their words to the end of the world. In them he has set a tent for the sun, which comes out like a bridegroom from his chamber, and rejoices like a strong man to run its course. Its rising is from the end of the heavens, and its circuit to their end, and nothing is hidden from its heat.\"</p>"],
["Write a couplet","<p>Write two Hebrew couplets of your own with words you know, one echo and one contrast. Example: <b>יְהוָה רֹעִי / אֱלֹהִים מָעוּזִּי</b>.</p>",""]]});

window.WEEKS.push({n:43,title:"The poet's tools",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Spot the poet's techniques: terseness and gapping, word pairs, chiasm, inclusio, wordplay, and imagery.",
grammar:`
<h4>Terseness and gapping</h4>
<p>Poetry is compact. A word stated in line A is often <b>left out</b> of line B and must be supplied: <b>יָדַע שׁוֹר קֹנֵהוּ / וַחֲמוֹר אֵבוּס בְּעָלָיו</b> "The ox knows its owner, / and the donkey [knows] its master's crib" (Isa 1:3).</p>

<h4>Word pairs</h4>
<p>Poets use fixed pairs, one word in each line: <b>שָׁמַיִם / אֶרֶץ</b>, <b>יוֹם / לַיְלָה</b>, <b>צֶדֶק / מִשְׁפָּט</b>, <b>חֶסֶד / אֱמֶת</b>, <b>שָׁמַע / הֶאֱזִין</b>, <b>אִישׁ / אָדָם</b>. Psalm 85:11 puts four in one verse: <b>חֶסֶד־וֶאֱמֶת נִפְגָּשׁוּ / צֶדֶק וְשָׁלוֹם נָשָׁקוּ</b> "Steadfast love and faithfulness meet; / righteousness and peace kiss each other."</p>

<h4>Chiasm: A B / B' A'</h4>
<p>The order of line A is reversed in line B, like an X (the Greek letter chi). Genesis 9:6: <b>שֹׁפֵךְ</b> (sheds) <b>דַּם</b> (blood) <b>הָאָדָם</b> (of man) / <b>בָּאָדָם</b> (by man) <b>דָּמוֹ</b> (his blood) <b>יִשָּׁפֵךְ</b> (shall be shed). The punishment mirrors the crime. Chiasm can also shape whole passages.</p>

<h4>Inclusio: the frame</h4>
<p>A poem may begin and end with the same words. Psalm 8 opens and closes with <b>יְהוָה אֲדֹנֵינוּ מָה־אַדִּיר שִׁמְךָ בְּכָל־הָאָרֶץ</b> "O LORD, our Lord, how majestic is your name in all the earth!" (8:2, 10). Everything in between, including humanity's place in creation, sits inside God's majesty.</p>

<h4>Wordplay</h4>
<p>Isaiah 5:7 ends with a bitter pun: God looked for <b>מִשְׁפָּט</b> (justice) but found <b>מִשְׂפָּח</b> (bloodshed), for <b>צְדָקָה</b> (righteousness) but heard <b>צְעָקָה</b> (an outcry). The words sound almost the same; the meanings are opposite.</p>

<h4>Imagery</h4>
<p>God as shepherd, rock, fortress, light; people as grass, sheep, trees by water. Ask what a picture meant to an ancient Israelite: a <b>סֶלַע</b> was a cliff you could hide in; a shepherd walked ahead and fought off lions.</p>`,
vocab:[
["שָׂחַק","laugh, play, mock","sachaq · also צָחַק (Isaac)"],
["הָמָה","roar, murmur, be in turmoil","hamah · Ps 46:7"],
["רָגַז","tremble, quake; be agitated","ragaz"],
["חָרַד","tremble, be afraid","charad · חֲרֵדִים Haredim"],
["כָּלַם","be humiliated, put to shame","kalam"],
["חָרַשׁ","be silent; plow, devise","charash"],
["צָפַן","hide, treasure up","tsaphan · Ps 119:11"],
["טָמַן","hide, bury","taman"],
["כָּחַד","hide; (Hiphil) destroy","kachad"],
["יָלַל","howl, wail","yalal"],
["נָקַם","avenge, take vengeance","naqam"],
["קָנָא","be jealous, zealous","qanaʾ · אֵל קַנָּא jealous God"],
["גָּבַהּ","be high, exalted; be proud","gavah"],
["רָפָה","sink, relax, let go","raphah · הַרְפּוּ (Ps 46:11)"],
["זָרָה","scatter, winnow","zarah"],
["נָדַח","drive away, banish, scatter","nadach"],
["הָרַס","tear down, overthrow","haras"],
["נָתַץ","pull down, break down","natats"],
["יָסַד","found, establish","yasad · יְסוֹד foundation"],
["נָחָה","lead, guide","nachah · יַנְחֵנִי (Ps 23:3)"]],
hw:[
["Supply the gap","<p>What word must be supplied in the second line?</p><ol class=\"heb-list\"><li>יָדַע שׁוֹר קֹנֵהוּ וַחֲמוֹר אֵבוּס בְּעָלָיו</li><li>נֵר־לְרַגְלִי דְבָרֶךָ וְאוֹר לִנְתִיבָתִי</li><li>וְיִגַּל כַּמַּיִם מִשְׁפָּט וּצְדָקָה כְּנַחַל אֵיתָן</li></ol>","<ol><li>יָדַע \"knows\": the donkey [knows] its master's crib.</li><li>דְבָרֶךָ \"your word\" [is] a light to my path.</li><li>וְיִגַּל \"let [it] roll\": and [let] righteousness [roll] like an ever-flowing stream.</li></ol>"],
["Draw the X","<p>Write Genesis 9:6a as a chiasm (A B C / C' B' A') and say what the shape means.</p><p class=\"h\">שֹׁפֵךְ דַּם הָאָדָם בָּאָדָם דָּמוֹ יִשָּׁפֵךְ</p>","<p>A שֹׁפֵךְ (sheds) · B דַּם (blood) · C הָאָדָם (of man) / C' בָּאָדָם (by man) · B' דָּמוֹ (his blood) · A' יִשָּׁפֵךְ (shall be shed). The sentence turns back on itself: what the killer does comes back on him. The verse goes on: \"for in the image of God he made man.\"</p>"],
["Hear the pun","<p>Read Isaiah 5:7 aloud. Write the two word pairs and translate the verse.</p><p class=\"h\">וַיְקַו לְמִשְׁפָּט וְהִנֵּה מִשְׂפָּח לִצְדָקָה וְהִנֵּה צְעָקָה</p>","<p>מִשְׁפָּט / מִשְׂפָּח and צְדָקָה / צְעָקָה. \"He looked for justice, but behold, bloodshed; for righteousness, but behold, an outcry!\" The vineyard song (5:1–7) ends with the vine's \"fruit\" named in sound-alike words.</p>"],
["Find the frame","<p>Read Psalm 8 in Hebrew. Translate verses 2, 5 and 10, and say how the frame shapes verse 5.</p>","<p>v. 2 and v. 10: \"O LORD, our Lord, how majestic is your name in all the earth!\" v. 5: \"What is man that you are mindful of him, and the son of man that you care for him?\" <b>מָה־אֱנוֹשׁ כִּי־תִזְכְּרֶנּוּ וּבֶן־אָדָם כִּי תִפְקְדֶנּוּ</b>. Human dignity (vv. 6–9) is real, but it is framed by God's majesty, not the other way around. Hebrews 2:6–9 reads the psalm of Jesus.</p>"]]});

window.WEEKS.push({n:44,title:"The grammar of poetry",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Read the features that make poetry look different from prose: fewer \"prose particles,\" old suffixes like מוֹ, poetic prepositions, rare words, and verb forms used freely for past and present.",
grammar:`
<h4>Fewer small words</h4>
<p>Poetry often drops the "prose particles": the article <b>הַ</b>, the object marker <b>אֵת</b>, and the relative <b>אֲשֶׁר</b>. You supply them in English. <b>אֵשֶׁת־חַיִל מִי יִמְצָא</b> "A woman of valor, who can find?" (Prov 31:10) has none of them.</p>

<h4>Old forms poets keep</h4>
<table class="stack"><tbody>
<tr><td><b>מוֹ</b> for "them, their"</td><td class="h">מוֹסְרוֹתֵימוֹ their bonds · עֲבֹתֵימוֹ their cords (Ps 2:3) · יְכַסְיֻמוּ (the deeps) covered them (Exod 15:5)</td></tr>
<tr><td>a linking <b>וֹ</b> or <b>ִי</b> on nouns</td><td class="h">חַיְתוֹ־אֶרֶץ beasts of the earth (Gen 1:24)</td></tr>
<tr><td>longer prepositions</td><td class="h">כְּמוֹ like · בְּמוֹ in · לְמוֹ to · אֱלֵי to · עֲלֵי on</td></tr>
<tr><td>poetic negatives</td><td class="h">בַּל · בְּלִי · אַל</td></tr>
<tr><td>poetic nouns</td><td class="h">אֱנוֹשׁ man · אֱלוֹהַּ God · אֹרַח path · אִמְרָה word · מִלָּה word · גֶּבֶר man</td></tr>
</tbody></table>

<h4>Verb forms are freer</h4>
<p>In poetry the imperfect often describes past events, and the perfect can describe the present or future. Exodus 15:5 uses an imperfect for the Egyptians' past drowning: <b>תְּהֹמֹת יְכַסְיֻמוּ יָרְדוּ בִמְצוֹלֹת כְּמוֹ־אָבֶן</b> "The deeps covered them; they went down into the depths like a stone." Translate by context, not by form.</p>

<h4>The "prophetic perfect"</h4>
<p>Prophets often speak of the future in the perfect, as if it were already done: <b>הָעָם הַהֹלְכִים בַּחֹשֶׁךְ רָאוּ אוֹר גָּדוֹל</b> "The people who walked in darkness have seen a great light" (Isa 9:1).</p>

<h4>In real verses</h4>
<ul>
<li>Deuteronomy 32:1 <b>הַאֲזִינוּ הַשָּׁמַיִם וַאֲדַבֵּרָה / וְתִשְׁמַע הָאָרֶץ אִמְרֵי־פִי</b> "Give ear, O heavens, and I will speak; / and let the earth hear the words of my mouth."</li>
<li>Job 3:3 <b>יֹאבַד יוֹם אִוָּלֶד בּוֹ / וְהַלַּיְלָה אָמַר הֹרָה גָבֶר</b> "Let the day perish on which I was born, / and the night that said, 'A man is conceived.'"</li>
</ul>`,
vocab:[
["מָשִׁיחַ","anointed one, messiah","mashiach · from מָשַׁח"],
["חֶבֶל","cord, rope; region, portion","chevel · Ps 16:6"],
["טַבַּעַת","ring, signet ring","tabbaʿat"],
["מִשְׁקָל","weight","mishqal"],
["לוּחַ","tablet, board, plank","luach · לֻחֹת הַבְּרִית"],
["כּוֹס","cup","kos · Ps 23:5"],
["סֻכָּה","booth, hut, shelter","sukkah · Jonah 4:5"],
["שִׂמְלָה","garment, cloak","simlah · also שַׂלְמָה"],
["לְבוּשׁ","clothing, garment","levush"],
["מִשְׁכָּב","bed, lying down","mishkav"],
["מוֹשָׁב","seat, dwelling, settlement","moshav · Ps 1:1"],
["רְחוֹב","open square, street","rechov"],
["אַרְמוֹן","citadel, fortress, palace","ʾarmon"],
["מִבְצָר","fortress, fortified city","mivtsar"],
["אוּלָם","porch, vestibule","ʾulam"],
["לִשְׁכָּה","room, chamber (in the Temple)","lishkah"],
["מְעָרָה","cave","meʿarah · Machpelah (Gen 23)"],
["צַד","side","tsad"],
["אָחוֹר","back, behind; backward","ʾachor"],
["פְּנִימִי","inner","penimi"]],
hw:[
["Add the particles","<p>Translate, adding the articles, object markers and relatives English needs:</p><ol class=\"heb-list\"><li>אֵשֶׁת־חַיִל מִי יִמְצָא</li><li>יֹאבַד יוֹם אִוָּלֶד בּוֹ</li><li>תְּהֹמֹת יְכַסְיֻמוּ</li></ol>","<ol><li>\"A woman of valor, who can find [her]?\" (Prov 31:10)</li><li>\"Let the day perish [on which] I was born\" (Job 3:3): no אֲשֶׁר.</li><li>\"The deeps covered them\" (Exod 15:5): an imperfect for a past event, with the old suffix מוּ.</li></ol>"],
["Old suffixes","<p>Parse and translate Psalm 2:3:</p><p class=\"h\">נְנַתְּקָה אֶת־מוֹסְרוֹתֵימוֹ וְנַשְׁלִיכָה מִמֶּנּוּ עֲבֹתֵימוֹ</p>","<p>נְנַתְּקָה: Piel cohortative 1cp of נ־ת־ק \"let us tear apart.\" מוֹסְרוֹתֵימוֹ: \"their bonds\" with the poetic suffix ־ֵימוֹ. וְנַשְׁלִיכָה: Hiphil cohortative 1cp of שׁ־ל־ך \"and let us cast off.\" עֲבֹתֵימוֹ \"their cords.\" \"Let us tear apart their bonds and cast away their cords from us.\" The kings rebel against the LORD and his anointed (מְשִׁיחוֹ, 2:2).</p>"],
["Read Psalm 2:1–7","<p>Translate with a lexicon. Who is speaking in each verse?</p>","<p>vv. 1–2 the narrator: \"Why do the nations rage and the peoples plot in vain? The kings of the earth set themselves, and the rulers take counsel together, against the LORD and against his anointed.\" v. 3 the kings: \"Let us tear apart their bonds.\" vv. 4–5 the narrator: \"He who sits in the heavens laughs; the Lord mocks them. Then he speaks to them in his wrath.\" v. 6 the LORD: \"I have set my king on Zion, my holy hill.\" v. 7 the king: \"I will tell of the decree: the LORD said to me, 'You are my son; today I have begotten you.'\" Acts 13:33 and Hebrews 1:5 apply v. 7 to Jesus.</p>"],
["Prose or poetry?","<p>Compare Exodus 14 (prose) and Exodus 15 (poetry), which tell the same event. List three differences in the Hebrew.</p>","<p>Examples: chapter 14 is full of wayyiqtols and אֵת; chapter 15 has few of either. Chapter 15 uses old forms (יְכַסְיֻמוּ, כְּמוֹ). Chapter 15 runs in parallel lines (\"Your right hand, O LORD, glorious in power, / your right hand, O LORD, shatters the enemy,\" 15:6), with images (\"they sank like lead,\" 15:10).</p>"]]});

window.WEEKS.push({n:45,title:"Reading Psalms 1 and 23",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Read Psalms 1 and 23 in Hebrew from start to finish, explain their structure, and know the main psalm headings.",
grammar:`
<h4>The book of Psalms</h4>
<p>Its Hebrew name is <b>תְּהִלִּים</b> "praises." It has 150 psalms in five books (1–41, 42–72, 73–89, 90–106, 107–150), each ending with a blessing. Psalms 1 and 2 form the doorway: the way of the Torah and the reign of God's anointed.</p>

<h4>Headings</h4>
<table class="stack"><tbody>
<tr><td class="h">מִזְמוֹר לְדָוִד</td><td>a psalm of / for / belonging to David (לְ is open to several readings)</td></tr>
<tr><td class="h">לַמְנַצֵּחַ</td><td>to the choirmaster, director (Piel ptc of נָצַח)</td></tr>
<tr><td class="h">שִׁיר הַמַּעֲלוֹת</td><td>a song of ascents (Pss 120–134), sung going up to Jerusalem</td></tr>
<tr><td class="h">מַשְׂכִּיל · מִכְתָּם · תְּפִלָּה</td><td>maskil (a teaching or skilled psalm), miktam (meaning uncertain), prayer</td></tr>
<tr><td class="h">סֶלָה</td><td>a musical or liturgical mark of uncertain meaning, perhaps a pause</td></tr>
</tbody></table>
<p>In Hebrew Bibles the heading is verse 1, so verse numbers often run one ahead of English.</p>

<h4>Psalm 1: two ways</h4>
<p>Verse 1 moves step by step into sin: <i>walk</i> in the counsel of the wicked, <i>stand</i> in the way of sinners, <i>sit</i> in the seat of scoffers. The righteous person is like a tree <b>שָׁתוּל</b> "transplanted" by streams; the wicked are like <b>מֹץ</b> "chaff." The poem opens with <b>א</b> (אַשְׁרֵי) and ends with <b>ת</b> (תֹּאבֵד): the whole alphabet, all of life.</p>

<h4>Psalm 23: shepherd and host</h4>
<p>Verses 1–4 picture the LORD as shepherd: green pastures, still waters, right paths, the dark valley. Halfway through, the speaker stops speaking <i>about</i> God and speaks <i>to</i> him: <b>כִּי־אַתָּה עִמָּדִי</b> "for you are with me" (v. 4). Verses 5–6 picture the LORD as host: a table, oil, an overflowing cup. And the speaker isn't chased by enemies but by <b>טוֹב וָחֶסֶד</b>, "goodness and steadfast love" (v. 6).</p>`,
vocab:[
["נָצַח","lead, direct (Piel); be enduring","natsach · לַמְנַצֵּחַ"],
["שׁוֹפָר","ram's horn, trumpet","shophar"],
["נֶסֶךְ","drink offering","nesekh"],
["נִיחֹחַ","soothing, pleasing (aroma)","nichoach · רֵיחַ נִיחֹחַ"],
["מַעֲשֵׂר","tithe, tenth","maʿaser"],
["עִשָּׂרוֹן","tenth part (of an ephah)","ʿissaron"],
["פֶּסַח","Passover, Passover lamb","pesach"],
["טֻמְאָה","uncleanness, impurity","tumʾah"],
["צָרַעַת","skin disease (traditionally 'leprosy')","tsaraʿat"],
["נְבֵלָה","carcass, corpse","nevelah"],
["שָׁחַט","slaughter","shachat"],
["בָּמָה","high place, shrine; height","bamah"],
["מַצֵּבָה","standing stone, pillar","matsevah"],
["פֶּסֶל","carved image, idol","pesel · Exod 20:4"],
["גִּלּוּל","idol (contemptuous: 'dung-thing')","gillul · mostly in Ezekiel"],
["זָנָה","commit sexual immorality; be unfaithful","zanah"],
["נָאַף","commit adultery","naʾaph · Exod 20:14"],
["עָרֵל","uncircumcised","ʿarel"],
["מִגְרָשׁ","pasture land, open land","migrash"],
["מִזְרָק","bowl, basin (for sprinkling)","mizraq · from זָרַק"]],
hw:[
["Psalm 1","<p>Translate Psalm 1 and mark the three verbs of verse 1.</p><p class=\"h\">אַשְׁרֵי־הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים וּבְדֶרֶךְ חַטָּאִים לֹא עָמָד וּבְמוֹשַׁב לֵצִים לֹא יָשָׁב</p>","<p>\"Blessed is the man who does not walk in the counsel of the wicked, nor stand in the way of sinners, nor sit in the seat of scoffers; but his delight is in the Torah of the LORD, and on his Torah he meditates day and night. He is like a tree transplanted by streams of water, that yields its fruit in its season, and its leaf does not wither; in all that he does, he prospers. Not so the wicked: they are like chaff that the wind drives away. Therefore the wicked will not stand in the judgment, nor sinners in the congregation of the righteous. For the LORD knows the way of the righteous, but the way of the wicked will perish.\" Verbs of v. 1: הָלַךְ, עָמָד (pausal form), יָשָׁב.</p>"],
["Psalm 23","<p>Translate Psalm 23 and parse every verb with a suffix.</p>","<p>\"A psalm of David. The LORD is my shepherd; I shall not lack. He makes me lie down in green pastures; he leads me beside quiet waters. He restores my soul. He guides me in paths of righteousness for his name's sake. Even though I walk through the valley of deep darkness, I will fear no evil, for you are with me; your rod and your staff, they comfort me. You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows. Surely goodness and steadfast love shall pursue me all the days of my life, and I shall dwell in the house of the LORD for length of days.\" Verbs + suffix: יַרְבִּיצֵנִי (Hiphil of רָבַץ), יְנַהֲלֵנִי (Piel of נָהַל), יַנְחֵנִי (Hiphil of נָחָה), יְנַחֲמֻנִי (Piel of נָחַם), יִרְדְּפוּנִי (Qal of רָדַף).</p>"],
["The turn","<p>Where does Psalm 23 switch from \"he\" to \"you\"? Why there?</p>","<p>At verse 4: <b>כִּי־אַתָּה עִמָּדִי</b> \"for you are with me.\" In the darkest valley the psalmist stops describing God and speaks to him. The phrase sits at the exact center: after the heading, 26 Hebrew words come before it and 26 after.</p>"],
["Memorize","<p>Memorize Psalm 23 in Hebrew this week. Say it aloud each morning.</p>",""]]});

window.WEEKS.push({n:46,title:"Psalms of lament and praise",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Read Psalms 22 and 121 in Hebrew, trace the turn from lament to praise, and recognize acrostic poems.",
grammar:`
<h4>The shape of a lament</h4>
<p>About a third of the Psalms are laments. Most move through the same stages:</p>
<ol>
<li><b>Address and complaint</b>: "My God, why…?" "How long?"</li>
<li><b>Trust</b>: "Yet you are holy…"</li>
<li><b>Petition</b>: "Do not be far from me. Save me!"</li>
<li><b>The turn</b>: often sudden, as if an answer has come.</li>
<li><b>Praise and vow</b>: "I will tell of your name to my brothers."</li>
</ol>

<h4>Psalm 22</h4>
<p>It opens <b>אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי</b> "My God, my God, why have you forsaken me?" (v. 2), words Jesus prayed on the cross (Matt 27:46). The turn comes in a single word at the end of verse 22: <b>עֲנִיתָנִי</b> "you have answered me!" From there the psalm becomes praise that spreads to the whole congregation, the ends of the earth, the dead, and generations yet unborn (vv. 23–32). The last line is <b>כִּי עָשָׂה</b> "for he has done it."</p>

<h4>Acrostics</h4>
<p>Some poems start each line or stanza with the next letter of the alphabet: Psalms 25, 34, 111, 112, 119, 145, Proverbs 31:10–31, and Lamentations 1–4. Psalm 119 has 22 stanzas of 8 verses, every verse of a stanza beginning with the same letter. The form says: this covers everything from א to ת.</p>

<h4>Psalm 121: a song of ascents</h4>
<p>A pilgrim looks up at the hills on the road to Jerusalem and asks where help comes from. The answer turns on the verb <b>שָׁמַר</b> "keep," six times in eight verses (Week 22).</p>`,
vocab:[
["חָרַף","taunt, reproach, scorn","charaph · חֶרְפָּה"],
["כְּלִמָּה","humiliation, disgrace","kelimmah"],
["קְלָלָה","curse","qelalah"],
["עָוֶל","injustice, wrong","ʿavel"],
["שְׁמָמָה","desolation, waste","shemamah"],
["שַׁמָּה","horror, waste","shammah"],
["חָרְבָּה","ruin, waste place","chorbah"],
["גּוֹלָה","exile, exiles","golah"],
["שְׁבִי","captivity, captives","shevi"],
["שְׁבוּת","captivity; fortunes","shevut · שׁוּב שְׁבוּת restore the fortunes"],
["נָטַשׁ","leave, forsake, abandon","natash"],
["אָרַב","lie in wait, ambush","ʾarav"],
["גָּזַל","rob, seize","gazal"],
["גָּנַב","steal","ganav · Exod 20:15"],
["רָבַץ","lie down, stretch out","ravats · Ps 23:2"],
["בָּעַר","burn, consume; be brutish","baʿar · Exod 3:2"],
["יָצַת","kindle, set on fire","yatsat"],
["מָחָה","wipe out, blot out","machah · Gen 7:23"],
["נָכַר","recognize (Hiphil: הִכִּיר)","nakhar · Gen 42:8"],
["מָרָה","rebel, be rebellious","marah"]],
hw:[
["Map Psalm 22","<p>Read Psalm 22 in English and Hebrew. Mark the five stages of a lament with verse numbers.</p>","<p>Complaint vv. 2–3 · Trust vv. 4–6 · Complaint again vv. 7–9 · Trust vv. 10–11 · Petition and complaint vv. 12–22a · The turn v. 22b עֲנִיתָנִי · Praise vv. 23–32. (Verse numbers are Hebrew; subtract one for most English Bibles.)</p>"],
["Translate the turn","<p>Translate Psalm 22:22–23:</p><p class=\"h\">הוֹשִׁיעֵנִי מִפִּי אַרְיֵה וּמִקַּרְנֵי רֵמִים עֲנִיתָנִי · אֲסַפְּרָה שִׁמְךָ לְאֶחָי בְּתוֹךְ קָהָל אֲהַלְלֶךָּ</p>","<p>\"Save me from the mouth of the lion, and from the horns of the wild oxen you have answered me! I will tell of your name to my brothers; in the midst of the congregation I will praise you.\" Hebrews 2:12 quotes v. 23 as the words of Christ.</p>"],
["Psalm 121","<p>Translate all eight verses of Psalm 121.</p>","<p>\"A song of ascents. I lift up my eyes to the hills. From where will my help come? My help comes from the LORD, maker of heaven and earth. He will not let your foot slip; your keeper will not slumber. Behold, the keeper of Israel will neither slumber nor sleep. The LORD is your keeper; the LORD is your shade at your right hand. The sun will not strike you by day, nor the moon by night. The LORD will keep you from all evil; he will keep your life. The LORD will keep your going out and your coming in from this time forth and forevermore.\"</p>"],
["Alphabet","<p>Read Psalm 34 in Hebrew and write down the first letter of each verse from v. 2. Which letter is missing? What is added at the end?</p>","<p>The ו line is missing (v. 6 starts with ה, v. 7 with ז). After ת (v. 22) an extra line beginning with פ is added (v. 23): <b>פּוֹדֶה יְהוָה נֶפֶשׁ עֲבָדָיו</b> \"The LORD redeems the life of his servants.\" Psalm 25 has the same extra פ line.</p>"]]});

window.WEEKS.push({n:47,title:"Prophetic poetry: Isaiah",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Read Isaiah 40:1–11 and 52:13–53:12 in Hebrew, recognize prophetic forms (woe oracle, lawsuit, messenger formula), and follow the Servant poem.",
grammar:`
<h4>Prophetic forms</h4>
<ul>
<li><b>Messenger formula</b>: <b>כֹּה אָמַר יְהוָה</b> "Thus says the LORD," then the message.</li>
<li><b>Woe oracle</b>: <b>הוֹי</b> + participle: "Woe to those who call evil good" (Isa 5:20).</li>
<li><b>Lawsuit</b> (<b>רִיב</b>): God takes his people to court, with heaven and earth as witnesses: <b>שִׁמְעוּ שָׁמַיִם וְהַאֲזִינִי אֶרֶץ</b> (Isa 1:2).</li>
<li><b>Salvation oracle</b>: <b>אַל־תִּירָא</b> "Do not fear," then the reason (Isa 41:10).</li>
</ul>

<h4>Isaiah 40: comfort</h4>
<p>After 39 chapters of judgment, Isaiah 40 opens with a double command: <b>נַחֲמוּ נַחֲמוּ עַמִּי</b> "Comfort, comfort my people." A voice calls to prepare a road in the wilderness (v. 3, quoted of John the Baptist in all four Gospels). People are grass, but <b>וּדְבַר־אֱלֹהֵינוּ יָקוּם לְעוֹלָם</b> "the word of our God will stand forever" (v. 8). The chapter ends with the image of a shepherd carrying the lambs in his arms (v. 11).</p>

<h4>The fourth Servant Song (52:13–53:12)</h4>
<p>The poem has five stanzas of about three verses each. God speaks first and last (52:13–15; 53:11–12); in between, a "we" confesses (53:1–6) and then tells of the servant's death and burial (53:7–10). Notice:</p>
<ul>
<li>The <b>passives</b> you learned in Weeks 24–31: he is despised, pierced, crushed, struck, led.</li>
<li>The <b>pronoun contrast</b>: <b>הוּא</b> "he" against <b>אֲנַחְנוּ</b> "we": "<i>Our</i> griefs <i>he</i> bore" (53:4).</li>
<li>The word <b>אָשָׁם</b> "guilt offering" (53:10).</li>
<li>The New Testament quotes this poem many times: Acts 8:32–35, 1 Peter 2:22–25, Matthew 8:17.</li>
</ul>`,
vocab:[
["עֲרָבָה","desert plain, the Arabah","ʿaravah · Isa 40:3"],
["עֶרְוָה","nakedness, shame","ʿervah"],
["נְעוּרִים","youth (time of life)","neʿurim · always plural"],
["טַף","little children","taph"],
["פִּילֶגֶשׁ","concubine, secondary wife","pilegesh"],
["הָרָה","conceive, become pregnant","harah · Isa 7:14 הָרָה"],
["יָנַק","suck, nurse","yanaq · Isa 53:2 כַּיּוֹנֵק like a young plant"],
["גְּדוּד","raiding band, troop","gedud"],
["חֲנִית","spear","chanit"],
["מֶרְכָּבָה","chariot","merkavah · Ezekiel's throne-chariot"],
["אוֹפָן","wheel","ʾophan · Ezek 1"],
["מִשְׁנֶה","second, double, copy","mishneh · Deuteronomy = מִשְׁנֵה הַתּוֹרָה"],
["מַחֲלֹקֶת","division, course (of priests)","machaloqet"],
["פְּקֻדָּה","visitation, oversight, punishment","pequddah"],
["מְאוּמָה","anything (with negative: nothing)","meʾumah · Gen 22:12"],
["מָחֳרָת","the next day","mochorat · מִמָּחֳרָת"],
["תּוֹלְדוֹת","generations, family history","toledot · Gen 2:4"],
["מִין","kind, species","min · לְמִינֵהוּ after its kind"],
["יַרְכָה","far end, remote part, rear","yarkah · Jonah 1:5"],
["יָהַב","give! come! (imperative)","yahav · הָבָה (Gen 11:4)"]],
hw:[
["Isaiah 40:1–8","<p>Translate Isaiah 40:1–8.</p>","<p>\"Comfort, comfort my people, says your God. Speak tenderly to Jerusalem, and cry to her that her warfare is ended, that her iniquity is pardoned, that she has received from the LORD's hand double for all her sins. A voice cries: 'In the wilderness prepare the way of the LORD; make straight in the desert a highway for our God. Every valley shall be lifted up, and every mountain and hill made low; the uneven ground shall become level, and the rough places a plain. And the glory of the LORD shall be revealed, and all flesh shall see it together, for the mouth of the LORD has spoken.' A voice says, 'Cry!' And I said, 'What shall I cry?' All flesh is grass, and all its beauty like the flower of the field. The grass withers, the flower fades, when the breath of the LORD blows on it; surely the people are grass. The grass withers, the flower fades, but the word of our God will stand forever.\"</p>"],
["Isaiah 53:3–6","<p>Translate, and underline every \"we/our\" and every \"he/his.\"</p>","<p>\"He was despised and rejected by men, a man of sorrows and acquainted with sickness; and as one from whom people hide their faces he was despised, and we esteemed him not. Surely he has borne our sicknesses and carried our sorrows; yet we esteemed him stricken, smitten by God, and afflicted. But he was pierced for our transgressions; he was crushed for our iniquities; upon him was the punishment that brought us peace, and with his wounds we are healed. All we like sheep have gone astray; we have turned, each one, to his own way; and the LORD has laid on him the iniquity of us all.\" Note the first and last word of v. 6 in Hebrew: כֻּלָּנוּ \"all of us.\"</p>"],
["Find the form","<p>Name the prophetic form of each: Isaiah 1:2; Isaiah 5:20; Isaiah 41:10; Amos 1:3.</p>","<p>Isaiah 1:2 lawsuit (heaven and earth summoned) · Isaiah 5:20 woe oracle (הוֹי) · Isaiah 41:10 salvation oracle (אַל־תִּירָא) · Amos 1:3 messenger formula (כֹּה אָמַר יְהוָה).</p>"],
["Isaiah 52:7","<p>Translate, and find where Paul quotes it.</p><p class=\"h\">מַה־נָּאווּ עַל־הֶהָרִים רַגְלֵי מְבַשֵּׂר מַשְׁמִיעַ שָׁלוֹם מְבַשֵּׂר טוֹב מַשְׁמִיעַ יְשׁוּעָה אֹמֵר לְצִיּוֹן מָלַךְ אֱלֹהָיִךְ</p>","<p>\"How beautiful on the mountains are the feet of him who brings good news, who announces peace, who brings good news of happiness, who announces salvation, who says to Zion, 'Your God reigns.'\" Romans 10:15. מְבַשֵּׂר (Piel ptc of ב־שׂ־ר) is \"one who brings good news\"; the Greek translation uses the verb behind \"gospel.\"</p>"]]});

window.WEEKS.push({n:48,title:"Wisdom poetry: Proverbs and Job",bbh:"Part 5 · Hebrew poetry",drill:"",
goal:"Read short proverbs and the opening of God's speech in Job 38 in Hebrew, and explain how wisdom literature teaches.",
grammar:`
<h4>The מָשָׁל</h4>
<p>A proverb is a <b>מָשָׁל</b>: a comparison, a saying that sets two things side by side. Most proverbs are two-line contrasts (Week 42). They are generalizations, not promises: Proverbs 26:4 says "Answer not a fool according to his folly," and 26:5 says "Answer a fool according to his folly." Wisdom means knowing which fits the moment.</p>

<h4>The motto</h4>
<p><b>יִרְאַת יְהוָה רֵאשִׁית דָּעַת / חָכְמָה וּמוּסָר אֱוִילִים בָּזוּ</b> "The fear of the LORD is the beginning of knowledge; / fools despise wisdom and instruction" (Prov 1:7). The same idea frames Proverbs 9:10, Job 28:28 and Psalm 111:10.</p>

<h4>The cast of characters</h4>
<table class="stack"><tbody>
<tr><td class="h">חָכָם</td><td>the wise</td></tr>
<tr><td class="h">פֶּתִי</td><td>the naive, the simple (can still learn)</td></tr>
<tr><td class="h">כְּסִיל · אֱוִיל</td><td>the fool, stubborn and self-confident</td></tr>
<tr><td class="h">לֵץ</td><td>the scoffer, who mocks correction</td></tr>
<tr><td class="h">עָצֵל</td><td>the sluggard</td></tr>
</tbody></table>

<h4>Job 38: God answers</h4>
<p>After 35 chapters of argument, the LORD speaks <b>מִן הַסְּעָרָה</b> "out of the whirlwind." He gives no explanation of Job's suffering. Instead he asks questions: <b>אֵיפֹה הָיִיתָ בְּיָסְדִי־אָרֶץ</b> "Where were you when I laid the foundation of the earth?" (38:4). The poetry is some of the richest in the Bible, full of rare words. A lexicon is your friend here.</p>

<h4>In real verses</h4>
<ul>
<li>Proverbs 3:5–6 <b>בְּטַח אֶל־יְהוָה בְּכָל־לִבֶּךָ וְאֶל־בִּינָתְךָ אַל־תִּשָּׁעֵן / בְּכָל־דְּרָכֶיךָ דָעֵהוּ וְהוּא יְיַשֵּׁר אֹרְחֹתֶיךָ</b> "Trust in the LORD with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight."</li>
<li>Job 38:7 <b>בְּרָן־יַחַד כּוֹכְבֵי בֹקֶר וַיָּרִיעוּ כָּל־בְּנֵי אֱלֹהִים</b> "when the morning stars sang together and all the sons of God shouted for joy."</li>
</ul>`,
vocab:[
["כְּסִיל","fool","kesil"],
["אֱוִיל","fool","ʾevil · Prov 1:7"],
["אִוֶּלֶת","folly","ʾivvelet"],
["לֵץ","scoffer, mocker","lets · Ps 1:1"],
["עָצֵל","lazy; sluggard","ʿatsel · Prov 6:6"],
["פֶּתִי","simple, naive person","peti · Ps 19:8"],
["מָשָׁל","proverb, saying, comparison","mashal · מִשְׁלֵי Proverbs"],
["יָסַר","discipline, correct, instruct","yasar · מוּסָר"],
["מַעֲלָל","deed, practice","maʿalal"],
["צָרַף","refine, smelt, test","tsaraph"],
["קָצֵר","be short; harvest, reap","qatser · two roots"],
["מָשַׁךְ","draw, drag, prolong","mashakh"],
["פָּשַׁט","strip off, raid, spread out","pashat"],
["קָשַׁר","bind, tie; conspire","qashar"],
["חָבַשׁ","bind up, saddle","chavash · Gen 22:3; Isa 61:1"],
["כּוּל","contain, hold, sustain","kul · 1 Kgs 8:27"],
["עָצוּם","mighty, numerous","ʿatsum"],
["חָרָשׁ","craftsman, engraver","charash"],
["מְזִמָּה","purpose, plan; discretion","mezimmah"],
["תּוּשִׁיָּה","sound wisdom, success","tushiyyah"]],
hw:[
["Translate the motto","<ol class=\"heb-list\"><li>יִרְאַת יְהוָה רֵאשִׁית דָּעַת חָכְמָה וּמוּסָר אֱוִילִים בָּזוּ</li><li>תְּחִלַּת חָכְמָה יִרְאַת יְהוָה וְדַעַת קְדֹשִׁים בִּינָה</li><li>הֵן יִרְאַת אֲדֹנָי הִיא חָכְמָה וְסוּר מֵרָע בִּינָה</li></ol>","<ol><li>\"The fear of the LORD is the beginning of knowledge; fools despise wisdom and instruction\" (Prov 1:7).</li><li>\"The fear of the LORD is the beginning of wisdom, and the knowledge of the Holy One is understanding\" (Prov 9:10).</li><li>\"Behold, the fear of the Lord, that is wisdom, and to turn away from evil is understanding\" (Job 28:28).</li></ol>"],
["Two proverbs that disagree","<p>Translate Proverbs 26:4–5 and explain how both can be true.</p><p class=\"h\">אַל־תַּעַן כְּסִיל כְּאִוַּלְתּוֹ פֶּן־תִּשְׁוֶה־לּוֹ גַם־אָתָּה · עֲנֵה כְסִיל כְּאִוַּלְתּוֹ פֶּן־יִהְיֶה חָכָם בְּעֵינָיו</p>","<p>\"Do not answer a fool according to his folly, lest you also be like him. Answer a fool according to his folly, lest he be wise in his own eyes.\" Each gives a real risk: sinking to the fool's level, or leaving his folly unchallenged. Placing them side by side teaches that wisdom is judgment, not a rule book.</p>"],
["Job 38:1–7","<p>Translate with a lexicon.</p>","<p>\"Then the LORD answered Job out of the whirlwind and said: 'Who is this who darkens counsel by words without knowledge? Gird up your loins like a man; I will question you, and you shall make it known to me. Where were you when I laid the foundation of the earth? Tell me, if you have understanding. Who set its measurements, surely you know? Or who stretched the line upon it? On what were its bases sunk, or who laid its cornerstone, when the morning stars sang together and all the sons of God shouted for joy?'\"</p>"],
["Proverbs 31","<p>Read Proverbs 31:10–31, an acrostic. Write the first letter of each verse and one quality of the אֵשֶׁת חַיִל for each.</p>",""]]});

window.WEEKS.push({n:49,title:"The accent marks and pause forms",bbh:"Part 6 · Toward fluency",drill:"",
goal:"Know what the small accent marks in a Hebrew Bible do, find the main break in any verse, and recognize words that change shape at a pause.",
grammar:`
<h4>The extra marks</h4>
<p>Open a printed Hebrew Bible and you will see more marks than the vowels you learned. These are the <b>accents</b> (Hebrew <b>טְעָמִים</b>, "tastes"). The Masoretes, Jewish scholars who copied and marked the text between about AD 600 and 1000, added them. The accents do three jobs at once:</p>
<ol>
<li>They show which syllable is <b>stressed</b>.</li>
<li>They work like <b>punctuation</b>, dividing each verse into halves, then quarters, and so on.</li>
<li>They give the <b>melody</b> for chanting the text in the synagogue.</li>
</ol>
<p>So far this course has printed Hebrew without them, to keep it clean. Here is Genesis 1:1 with every accent:</p>
<p class="h" style="font-size:1.5em">בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃</p>

<h4>Two accents to learn first</h4>
<table class="stack"><tbody>
<tr><td><b>Silluq</b> <span class="h">הָאָֽרֶץ׃</span></td><td>A small upright line under the stressed syllable of the <b>last word</b> of the verse, followed by <b>׃</b> (sof pasuq, "end of verse"). Think of it as the period.</td></tr>
<tr><td><b>Atnach</b> <span class="h">אֱלֹהִ֑ים</span></td><td>A small ^ shape under a word. It marks the <b>main break</b> in the middle of the verse. Think of it as a semicolon.</td></tr>
</tbody></table>
<p>In Genesis 1:1 the atnach splits the verse: "In the beginning God created ‖ the heavens and the earth." In poetry the atnach usually marks the end of the first line (Week 42).</p>

<h4>Joining and dividing accents</h4>
<p>Each accent is either <b>dividing</b> (a pause, like a comma) or <b>joining</b> (keep going, this word belongs with the next). You don't need to memorize all of them. Just know that atnach and silluq are the biggest pauses, and that the accents show how the Masoretes understood each verse.</p>

<h4>Pause forms</h4>
<p>At a strong pause (mostly atnach and silluq), a word is said more slowly, and its vowels often get longer. This is called a <b>pausal form</b>. Don't let it confuse you when you look a word up:</p>
<table class="stack"><tbody>
<tr><td>normal</td><td>at a pause</td><td></td></tr>
<tr><td class="h">אֶרֶץ</td><td class="h">אָרֶץ</td><td>Gen 1:1, last word</td></tr>
<tr><td class="h">עָמַד</td><td class="h">עָמָד</td><td>Ps 1:1, at the atnach</td></tr>
<tr><td class="h">אֶחְסַר</td><td class="h">אֶחְסָר</td><td>Ps 23:1 "I shall not lack," last word</td></tr>
<tr><td class="h">אַתָּה</td><td class="h">אָתָּה</td><td>Prov 26:4, last word</td></tr>
</tbody></table>
<p>The rule of thumb: an <b>a</b> vowel (patach) or <b>e</b> vowel (segol) in the stressed syllable often becomes a long <b>ā</b> (qamets) at a pause.</p>

<h4>The meteg</h4>
<p>A short upright line beside a vowel (not at the end of a verse) is usually a <b>meteg</b>, "bridle." It marks a secondary stress and tells you a qamets there is a long ā, not the short o. It is not an accent of meaning.</p>`,
vocab:[
["שָׁלֹשׁ","three (with feminine nouns)","shalosh · with m. nouns שְׁלֹשָׁה"],
["אַרְבַּע","four (with feminine nouns)","ʾarbaʿ"],
["חָמֵשׁ","five (with feminine nouns)","chamesh"],
["שֵׁשׁ","six (with feminine nouns)","shesh · also 'fine linen'"],
["תֵּשַׁע","nine (with feminine nouns)","teshaʿ"],
["עַשְׁתֵּי","eleven (in עַשְׁתֵּי עָשָׂר)","ʿashtey"],
["חֲמִשִּׁים","fifty","chamishshim"],
["שִׁשִּׁים","sixty","shishshim"],
["שִׁבְעִים","seventy","shivʿim"],
["שְׁמֹנִים","eighty","shemonim"],
["תִּשְׁעִים","ninety","tishʿim"],
["רִבּוֹ","ten thousand","ribbo · also רְבָבָה"],
["שְׁלִישִׁי","third","shelishi · יוֹם הַשְּׁלִישִׁי"],
["רְבִיעִי","fourth","reviʿi"],
["חֲמִישִׁי","fifth","chamishi"],
["שִׁשִּׁי","sixth","shishshi · Gen 1:31"],
["שְׁמִינִי","eighth","shemini"],
["תְּשִׁיעִי","ninth","teshiʿi"],
["עֲשִׂירִי","tenth","ʿasiri"],
["שִׁלְשֹׁם","the day before yesterday; formerly","shilshom · תְּמוֹל שִׁלְשֹׁם 'before'"]],
hw:[
["Find the break","<p>In each verse, find the word with the atnach (֑) and translate the two halves:</p><ol class=\"heb-list\"><li>בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃</li><li>מִזְמ֥וֹר לְדָוִ֑ד יְהוָ֥ה רֹ֝עִ֗י לֹ֣א אֶחְסָֽר׃</li></ol>","<ol><li>Break after אֱלֹהִ֑ים: \"In the beginning God created ‖ the heavens and the earth.\"</li><li>Break after לְדָוִ֑ד: \"A psalm of David ‖ The LORD is my shepherd; I shall not lack.\" The heading is the first half.</li></ol>"],
["Spot the pause forms","<p>Give the normal form of each pausal word: <span class=\"h\">הָאָֽרֶץ · עָמָד · אֶחְסָֽר · אָתָּה</span></p>","<p>הָאֶרֶץ · עָמַד · אֶחְסַר · אַתָּה.</p>"],
["Count in Hebrew","<p>Translate these verses:</p><ol class=\"heb-list\"><li>וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם הַשִּׁשִּׁי</li><li>וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי</li></ol>","<ol><li>\"And there was evening and there was morning, the sixth day\" (Gen 1:31). Only day six gets the article.</li><li>\"…a fourth day\" (Gen 1:19).</li></ol>"],
["Listen","<p>Find a recording of Genesis 1 chanted with the traditional melody (search \"Genesis 1 Torah cantillation\"). Follow along in a Hebrew Bible and notice the longer pause at each atnach and silluq.</p>",""]]});

window.WEEKS.push({n:50,title:"How we got the Hebrew text, and the tools to read it",bbh:"Part 6 · Toward fluency",drill:"",
goal:"Explain where the printed Hebrew Bible comes from, handle the notes in its margins (ketiv and qere), and know which reference books to reach for.",
grammar:`
<h4>From scroll to printed page</h4>
<ul>
<li>The books were first written in Hebrew <b>consonants only</b>. Readers knew the vowels by tradition.</li>
<li>The <b>Dead Sea Scrolls</b> (copied about 250 BC to AD 68, found from 1947 on) include parts of every book of the Hebrew Bible except Esther. The Great Isaiah Scroll is a complete Isaiah more than a thousand years older than the next-oldest copy, and it is very close to the later text.</li>
<li>The <b>Septuagint</b> (LXX) is the Greek translation, begun with the Torah in the 3rd century BC. The New Testament writers often quote it.</li>
<li>The <b>Masoretes</b> (about AD 600–1000, mainly in Tiberias, Galilee) added the vowel points, the accents (Week 49), and notes in the margins called the <b>Masorah</b>. Their name comes from <b>מָסֹרֶת</b>, "tradition."</li>
<li>The <b>Aleppo Codex</b> (about AD 930) and the <b>Leningrad Codex</b> (AD 1008/1009) are the oldest complete or nearly complete Masoretic Bibles. The Leningrad Codex is the base of the standard scholarly editions and of the Hebrew text used on this site.</li>
</ul>

<h4>Written one way, read another: ketiv and qere</h4>
<p>The Masoretes would not change a single consonant of the text, even where they believed the reading should differ. So they left the written consonants in place, called the <b>ketiv</b> (כְּתִיב, "written"), and put the vowels of the word to be read, the <b>qere</b> (קְרֵי, "read"), on them, with the qere's consonants in the margin.</p>
<p>Example, Ruth 1:8: the text has <b>יעשה</b> (ketiv, "may he do"), but the margin says read <b>יַעַשׂ</b> (qere, the short "jussive" form, "may he do," Week 18). The meaning is the same; the form differs.</p>
<p><b>Perpetual qere.</b> Some words are always read differently, with no margin note:</p>
<ul>
<li><b>יְהוָה</b>, the divine name, is read <b>אֲדֹנָי</b> "the Lord." Its vowel points come from that word, which is why it looks unpronounceable. Where אֲדֹנָי stands right next to it, it is pointed <b>יֱהֹוִה</b> and read <b>אֱלֹהִים</b>. English Bibles print "the LORD" in small capitals.</li>
<li><b>יְרוּשָׁלַםִ</b> Jerusalem is written without a yod but read <i>Yerushalayim</i>.</li>
<li>In the Torah, <b>הוא</b> is often written for "she" and pointed <b>הִוא</b>, read <b>הִיא</b>.</li>
</ul>

<h4>When copies differ: textual criticism</h4>
<p>Comparing the Masoretic Text, the Dead Sea Scrolls and the Septuagint is called <b>textual criticism</b>. Most differences are tiny (spelling, a missing "and"). A few matter. A famous one: Deuteronomy 32:8 says God divided the nations "according to the number of the <b>sons of Israel</b>" (MT, <b>בְּנֵי יִשְׂרָאֵל</b>). A Dead Sea Scroll (4QDeut<sup>j</sup>) reads "sons of God" (<b>בני אלוהים</b>), and the Septuagint has a matching reading. Many scholars think "sons of God" is the older reading; it connects to the divine council of Psalm 82.</p>

<h4>Your toolkit</h4>
<table class="stack"><tbody>
<tr><td><b>Hebrew Bible</b></td><td><i>Biblia Hebraica Stuttgartensia</i> (BHS), or the newer <i>Biblia Hebraica Quinta</i> (BHQ, in progress). Notes at the bottom list variant readings. A "reader's edition" adds glosses for rare words: the best way to read daily.</td></tr>
<tr><td><b>Lexicons</b> (dictionaries)</td><td><b>BDB</b> (Brown–Driver–Briggs, 1906; free online; arranged by root), <b>HALOT</b> (the standard modern one), Holladay (a concise edition, good for students).</td></tr>
<tr><td><b>Grammars</b></td><td>Gesenius–Kautzsch–Cowley (GKC), Joüon–Muraoka, Waltke–O'Connor (syntax). Use them to look things up, not to read straight through.</td></tr>
<tr><td><b>Concordance</b></td><td>Lists every place a word appears, so you can study how it is used. Bible software does this instantly.</td></tr>
</tbody></table>`,
vocab:[
["כַּאֲשֶׁר","as, just as; when","kaʾasher · Ruth 1:8"],
["אוֹ","or","ʾo"],
["הֵן","behold; if","hen · Job 28:28"],
["חַיִּים","life (plural in form)","chayyim · עֵץ הַחַיִּים tree of life"],
["הִשְׁתַּחֲוָה","bow down, worship","hishtachavah · Week 32"],
["שָׂבַע","be satisfied, have plenty","savaʿ · not שָׁבַע swear"],
["רָעַע","be bad, be displeasing","raʿaʿ · וַיֵּרַע (Jonah 4:1)"],
["עֹשֶׁר","riches, wealth","ʿosher"],
["עַוְלָה","injustice, wickedness","ʿavlah"],
["כִּכָּר","round district; loaf; talent (weight)","kikkar · כִּכַּר הַיַּרְדֵּן"],
["אֲחֻזָּה","possession, property","ʾachuzzah · Gen 23:4"],
["יְאֹר","the Nile; river, stream","yeʾor · Exod 1:22"],
["מִדָּה","measure, measurement; size","middah"],
["מְדִינָה","province, district","medinah · Esther"],
["נָקָה","be clean, innocent; (Piel) acquit","naqah · Exod 34:7"],
["זוּב","flow, gush","zuv · זָבַת חָלָב וּדְבָשׁ"],
["בָּלַל","mix, mingle; confuse","balal · Gen 11:9 Babel"],
["פָּרָשׁ","horseman; horse","parash"],
["חֲצֹצְרָה","trumpet (metal)","chatsotsrah · Num 10:2"],
["לוּ","if only; if (unreal condition)","lu · Week 37"]],
hw:[
["Ketiv and qere","<p>In Ruth 1:8 the text reads <span class=\"h\">יעשה יַעַשׂ</span>. Which is the ketiv and which the qere? Parse the qere.</p>","<p>יעשה is the ketiv (written consonants, a full imperfect). יַעַשׂ is the qere (what is read): Qal jussive 3ms of ע־שׂ־ה, \"may he do.\" Third-he verbs drop the ה in the short jussive form (Week 18).</p>"],
["Deuteronomy 32:8","<p>Translate the Masoretic Text and say what the Dead Sea Scroll reading changes.</p><p class=\"h\">בְּהַנְחֵל עֶלְיוֹן גּוֹיִם בְּהַפְרִידוֹ בְּנֵי אָדָם יַצֵּב גְּבֻלֹת עַמִּים לְמִסְפַּר בְּנֵי יִשְׂרָאֵל</p>","<p>\"When the Most High gave the nations their inheritance, when he divided humankind, he fixed the borders of the peoples according to the number of the sons of Israel.\" With \"sons of God,\" the nations are numbered by heavenly beings, and verse 9 then contrasts them: \"But the LORD's portion is his people, Jacob his allotted inheritance.\" Note the infinitives construct with בְּ \"when\" (Week 20).</p>"],
["Use a lexicon","<p>Look up <span class=\"h\">חֶסֶד</span> in BDB (free online). Write down the root it is listed under and three of its English senses.</p>","<p>BDB lists it under the root ח־ס־ד with senses such as goodness, kindness, faithfulness, lovingkindness. Notice how much a lexicon entry says compared with a one-word flashcard.</p>"],
["Perpetual qere","<p>How is each word read aloud? <span class=\"h\">יְהוָה · יְרוּשָׁלַםִ · הִוא</span> (in Genesis)</p>","<p>Adonai (the LORD) · Yerushalayim · hi (she).</p>"]]});

window.WEEKS.push({n:51,title:"A first look at Biblical Aramaic",bbh:"Part 6 · Toward fluency",drill:"",
goal:"Know which parts of the Old Testament are in Aramaic, recognize its most common differences from Hebrew, and read Daniel 2:20 and 7:13.",
grammar:`
<h4>Hebrew's sister language</h4>
<p>Aramaic is a close relative of Hebrew, written in the same alphabet. It became the common language of the Near East under the Assyrian and Persian empires, and Jews spoke it after the exile. Jesus spoke Aramaic: <i>talitha koum</i> (Mark 5:41), <i>Abba</i> (Mark 14:36). About 270 verses of the Old Testament are Aramaic:</p>
<ul>
<li>Daniel 2:4b–7:28</li>
<li>Ezra 4:8–6:18 and 7:12–26</li>
<li>Jeremiah 10:11 (one verse)</li>
<li>Genesis 31:47 (two words: <b>יְגַר שָׂהֲדוּתָא</b> "heap of witness," Laban's name for the place Jacob calls גַּלְעֵד)</li>
</ul>
<p>Daniel 2:4 even announces the switch: "Then the Chaldeans spoke to the king in Aramaic," <b>אֲרָמִית</b>, and the text changes language right there.</p>

<h4>What looks different</h4>
<table class="stack"><tbody>
<tr><td><b>"The" is a suffix</b>, <b>ָא</b>, not a prefix</td><td class="h">מֶלֶךְ king → מַלְכָּא the king · אֱלָהּ god → אֱלָהָא God</td></tr>
<tr><td><b>"Who, which, of"</b> is <b>דִּי</b> (Hebrew אֲשֶׁר)</td><td class="h">שְׁמֵהּ דִּי־אֱלָהָא the name of God</td></tr>
<tr><td><b>Plurals</b> end in <b>ִין</b> (Hebrew ִים)</td><td class="h">מַלְכִין kings · אֱלָהִין gods</td></tr>
<tr><td><b>Some sounds shift</b></td><td>Hebrew זָהָב gold = Aramaic <b>דְּהַב</b> · Hebrew אֶרֶץ earth = <b>אֲרַע</b> · Hebrew שָׁלֹשׁ three = <b>תְּלָת</b></td></tr>
<tr><td><b>"Not"</b> is <b>לָא</b>; <b>"there is"</b> is <b>אִיתַי</b> (Hebrew יֵשׁ)</td><td class="h">הֵן אִיתַי אֱלָהַנָא if our God exists (Dan 3:17)</td></tr>
<tr><td><b>Verbs</b> work like Hebrew: a perfect, an imperfect, stems, participles</td><td>but there is no wayyiqtol. Stories use the perfect and participles.</td></tr>
</tbody></table>
<p>Most of the Hebrew you know carries over. The standard next textbook is <i>Basics of Biblical Aramaic</i> (Van Pelt), which follows the same method as your Hebrew book.</p>

<h4>In real verses</h4>
<ul>
<li>Daniel 2:20 <b>לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ מִן־עָלְמָא וְעַד־עָלְמָא</b> "Blessed be the name of God from age to age."</li>
<li>Daniel 7:13 <b>וַאֲרוּ עִם־עֲנָנֵי שְׁמַיָּא כְּבַר אֱנָשׁ אָתֵה הֲוָה</b> "and behold, with the clouds of heaven there came one like a son of man." Jesus's favorite title for himself, "the Son of Man," echoes this verse (Mark 14:62).</li>
<li>Daniel 5:25 <b>מְנֵא מְנֵא תְּקֵל וּפַרְסִין</b>, the writing on the wall: weights or coins, which Daniel reads as "numbered, weighed, divided."</li>
</ul>`,
vocab:[
["דִּי","who, which, that; of (Aramaic)","di · = Hebrew אֲשֶׁר"],
["אֱלָהּ","God, god (Aramaic)","ʾelah · אֱלָהָא"],
["לָא","not (Aramaic)","la"],
["אֲמַר","say (Aramaic)","ʾamar"],
["הֲוָא","be, become (Aramaic)","hava · = Hebrew הָיָה"],
["דְּנָה","this (Aramaic)","denah"],
["אֱדַיִן","then (Aramaic)","ʾedayin · בֵּאדַיִן"],
["מַלְכוּ","kingdom, reign (Aramaic)","malku"],
["יְדַע","know (Aramaic)","yeda"],
["קֳדָם","before, in front of (Aramaic)","qodam"],
["שָׁמַיִן","heaven (Aramaic)","shamayin · emphatic שְׁמַיָּא"],
["פְּשַׁר","interpretation (Aramaic)","peshar · Dan 2; Qumran pesher"],
["חֲזָה","see, behold (Aramaic)","chazah"],
["קֳבֵל","in front of; because of (Aramaic)","qovel · כָּל־קֳבֵל דְּנָה because of this"],
["עֲבַד","do, make (Aramaic)","ʿavad"],
["יְהַב","give (Aramaic)","yehav"],
["אֱנָשׁ","man, mankind (Aramaic)","ʾenash · בַר אֱנָשׁ son of man"],
["טְעֵם","decree, command; report (Aramaic)","teʿem"],
["חֵלֶם","dream (Aramaic)","chelem · חֶלְמָא"],
["אִיתַי","there is (Aramaic)","ʾitay · = Hebrew יֵשׁ"]],
hw:[
["Hebrew or Aramaic?","<p>Say which language each phrase is in and translate:</p><ol class=\"heb-list\"><li>מַלְכָּא לְעָלְמִין חֱיִי</li><li>יְהוָה מֶלֶךְ עוֹלָם וָעֶד</li><li>כְּבַר אֱנָשׁ</li><li>דִּי־אֱלָהּ שְׁמַיָּא</li></ol>","<ol><li>Aramaic (Dan 2:4): \"O king, live forever!\" Look for the ־ָא \"the\" and the plural ־ִין.</li><li>Hebrew (Ps 10:16): \"The LORD is king forever and ever.\"</li><li>Aramaic (Dan 7:13): \"like a son of man.\"</li><li>Aramaic (Ezra 7:12): \"of the God of heaven.\"</li></ol>"],
["Daniel 2:20","<p>Translate the whole verse. Find דִּי three times.</p><p class=\"h\">עָנֵה דָנִיֵּאל וְאָמַר לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ מִן־עָלְמָא וְעַד־עָלְמָא דִּי חָכְמְתָא וּגְבוּרְתָא דִּי לֵהּ־הִיא</p>","<p>\"Daniel answered and said: Blessed be the name of God from age to age, for wisdom and might belong to him.\" דִּי means \"of\" (the name of God), then \"for/because,\" then \"which\" (that are his). Note חָכְמְתָא and גְּבוּרְתָא, Hebrew words you know with the Aramaic ־ָא \"the.\"</p>"],
["Jeremiah 10:11","<p>Why might one verse in Jeremiah be in Aramaic? Translate it with the vocabulary list.</p><p class=\"h\">כִּדְנָה תֵּאמְרוּן לְהוֹם אֱלָהַיָּא דִּי־שְׁמַיָּא וְאַרְקָא לָא עֲבַדוּ יֵאבַדוּ מֵאַרְעָא וּמִן־תְּחוֹת שְׁמַיָּא אֵלֶּה</p>","<p>\"Thus you shall say to them: The gods who did not make the heavens and the earth shall perish from the earth and from under the heavens.\" It is a message for the nations, so it is given in their common language. Notice two spellings of \"earth\" in one verse: אַרְקָא (older) and אַרְעָא.</p>"],
["Read Daniel 3:16–18","<p>With a lexicon, translate the three young men's answer to Nebuchadnezzar.</p>","<p>\"Shadrach, Meshach and Abednego answered and said to the king: O Nebuchadnezzar, we have no need to answer you in this matter. If our God whom we serve is able to deliver us from the burning fiery furnace and from your hand, O king, he will deliver us. But if not, be it known to you, O king, that we will not serve your gods or worship the golden image that you have set up.\"</p>"]]});

window.WEEKS.push({n:52,title:"Becoming a fluent reader",bbh:"Part 6 · Toward fluency",drill:"",
goal:"Have a plan to keep reading every day, know the rest of the Bible's common words through the fluency packs, and know what comes next.",
grammar:`
<h4>What "fluent" means here</h4>
<p>Fluency in Biblical Hebrew means you can read a chapter of narrative with only occasional help, and work through poetry with a lexicon at hand. Nobody speaks Biblical Hebrew today, so reading is the goal. You now know every major form of the noun and the verb. What is left is mostly <b>vocabulary</b> and <b>time in the text</b>.</p>

<h4>Where your vocabulary stands</h4>
<p>The 52 weekly lists teach about 1,000 words. Because a few hundred words do most of the work, that already covers roughly nine of every ten words in the Hebrew Bible (not counting names and one-letter prefixes). The <b>fluency packs</b> below hold every other word used 10 times or more: about 700 more words in six decks, plus a small pack for Aramaic. Learn them a little each day and most pages will need few lookups.</p>
<p>The glosses in the packs are short dictionary glosses, adapted from the public-domain Brown–Driver–Briggs lexicon and checked by hand. A one-line gloss is a starting point. When a word matters in a verse, look it up properly.</p>

<h4>A daily routine (about 30 minutes)</h4>
<ol>
<li><b>10 minutes of flashcards</b> in Anki: the weekly decks first, then one fluency pack at a time.</li>
<li><b>15 minutes of reading</b>: read a passage aloud, then translate it. Use a reader's edition so you don't lose time on rare words.</li>
<li><b>5 minutes of review</b>: reread yesterday's passage without help. Rereading is how reading becomes fast.</li>
</ol>

<h4>A reading path</h4>
<table class="stack"><tbody>
<tr><td>1. Easy narrative</td><td>Ruth (all 4 chapters), Jonah (all 4), Genesis 37–50 (Joseph)</td></tr>
<tr><td>2. More narrative</td><td>1 Samuel 1–3 and 17, Esther, Genesis 1–25</td></tr>
<tr><td>3. Law and speech</td><td>Exodus 19–24, Deuteronomy 5–11</td></tr>
<tr><td>4. Poetry</td><td>Psalms (start with 1, 8, 19, 23, 51, 121, 139), then Proverbs 1–9</td></tr>
<tr><td>5. Prophets</td><td>Isaiah 40–55, Amos, Micah</td></tr>
<tr><td>6. The hardest</td><td>Job, Hosea, the Song of Songs</td></tr>
</tbody></table>

<h4>What comes next</h4>
<p>The site's roadmap continues with <b>Biblical Aramaic</b> (Week 51 was the preview) and then <b>Koine Greek</b>, the language of the New Testament. Your Hebrew will help: the Greek Old Testament (the Septuagint) translates the Hebrew you can now read, and the New Testament quotes it constantly.</p>`,
vocab:[
["מֶלַח","salt","melach · בְּרִית מֶלַח"],
["שָׂרִיד","survivor","sarid"],
["בֹּשֶׂם","spice, perfume, balsam","bosem"],
["נָדִיב","willing, generous; noble","nadiv · Ps 51:14"],
["תָּלָה","hang","talah · Gen 40:22"],
["כֻּתֹּנֶת","tunic, long shirt","kuttonet · Joseph's robe"],
["כָּזָב","lie, falsehood","kazav"],
["יָעַד","appoint; (Niphal) meet by appointment","yaʿad · אֹהֶל מוֹעֵד"],
["חָבַר","join, unite, be allied","chavar · Hebron"],
["בָּרָד","hail","barad · the seventh plague"],
["זִמָּה","wicked plan, lewdness","zimmah"],
["לָבָן","white","lavan · Laban"],
["בָּחַן","test, examine","bachan · Ps 139:23"],
["מָנַע","withhold, hold back","manaʿ · Ps 84:12"],
["דָּמָה","be like, resemble","damah · דְּמוּת likeness"],
["דָּמַם","be silent, still","damam · Ps 37:7"],
["שָׁפֵל","be low, be brought low","shaphel · Isa 40:4"],
["עַתּוּד","male goat; leader","ʿattud"],
["קִרְיָה","town, city","qiryah · Kiriath-jearim"],
["סִיר","pot; thorn","sir · Eccl 7:6"]],
hw:[
["Start the packs","<p>Open the <a href=\"#flashcards\">Flashcards</a> tab and find the group <b>Hebrew fluency vocabulary</b>. Download Pack 1 for Anki and learn about 15 new cards a day. Pack 1 has the most frequent words; finish it before moving on.</p>",""],
["Read Ruth 2","<p>Read Ruth chapter 2 in Hebrew and translate it. Mark each word you had to look up. If it was in a pack, add a star to that card in Anki.</p>","<p>Check yourself against any modern translation (ESV, NRSV, NJPS). The chapter is about Ruth gleaning in Boaz's field: notice חֶסֶד again in 2:20, and Boaz's blessing in 2:12.</p>"],
["Make a reading plan","<p>Pick a passage from step 1 of the reading path, and set a daily time. Write it down where you'll see it.</p>",""],
["Look back","<p>Go back to the first verse you read in this course, Genesis 1:1, <span class=\"h\">בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ</span>, and parse every word, including the accents. Then read Psalm 23 aloud from memory.</p>","<p>בְּרֵאשִׁית: preposition בְּ + noun \"beginning\" · בָּרָא: Qal perfect 3ms \"he created\" · אֱלֹהִים \"God\" (with atnach: the main break) · אֵת object marker · הַשָּׁמַיִם \"the heavens\" · וְאֵת \"and\" + object marker · הָאָרֶץ \"the earth\" (pausal form of אֶרֶץ, with silluq).</p>"]]});

// Fluency packs (Week 52): every remaining word used 10+ times; glosses adapted from BDB and checked by hand
window.DECKS=(window.DECKS||[]).concat([{"id": "fl1", "g": "Hebrew fluency vocabulary", "name": "Fluency pack 1 · words used 23–148 times", "cards": [["כִּי אִם", "but rather; except, unless", "used 148 times"], ["יָחְדָּו", "together", "used 98 times"], ["אֶדֶן", "base, socket", "used 57 times"], ["יְרִיעָה", "curtain, tent cloth", "used 54 times"], ["קֶרֶשׁ", "board, frame (of the tabernacle)", "used 51 times"], ["תְּכֵלֶת", "blue-violet wool, tekhelet", "used 49 times"], ["צָרַר", "be hostile (ptc. צֹרֵר enemy); bind up; be in distress", "used 47 times"], ["דִּין", "judge, plead someone's cause; judgment, legal cause", "used 45 times"], ["מָנָה", "count, number; appoint; portion, share", "used 42 times"], ["בָּצַר", "gather grapes; (ptc. בָּצוּר) fortified", "used 38 times"], ["אַרְגָּמָן", "purple wool", "used 38 times"], ["שִׂיחַ", "meditate; complain; complaint, musing", "used 34 times"], ["יְמָנִי", "Benjaminite; right-hand", "used 33 times"], ["רַבְשָׁקֵה", "Rabshakeh (an Assyrian officer's title)", "used 32 times"], ["טַבָּח", "cook; guard", "used 32 times"], ["רִמּוֹן", "pomegranate", "used 32 times"], ["עֻמָּה", "beside, alongside (לְעֻמַּת)", "used 32 times"], ["צְבִי", "beauty, glory; gazelle", "used 32 times"], ["רִיק", "empty out; draw (a sword); emptiness, in vain", "used 31 times"], ["נִדָּה", "menstrual impurity; impurity", "used 29 times"], ["עָלַם", "hide, conceal", "used 28 times"], ["בָּשַׁל", "boil, cook; ripen", "used 28 times"], ["פֶּחָה", "governor", "used 28 times"], ["פְּלֵיטָה", "escape; remnant, survivors", "used 28 times"], ["שִׁקּוּץ", "detestable thing (an idol)", "used 28 times"], ["מְעִיל", "robe", "used 28 times"], ["חָלַף", "pass on, pass away; change", "used 28 times"], ["נָדַד", "flee, wander", "used 28 times"], ["שָׂכָר", "wages, reward", "used 28 times"], ["רְכוּשׁ", "property, goods", "used 28 times"], ["סוּף", "reeds (יַם סוּף the Red Sea, \"Sea of Reeds\")", "used 28 times"], ["אָוָה", "desire, crave", "used 28 times"], ["שִׁטָּה", "acacia", "used 28 times"], ["תֵּבָה", "ark (Noah's ark; baby Moses' basket)", "used 28 times"], ["חֹמֶר", "clay, mortar; homer (a dry measure); heap", "used 28 times"], ["מוֹצָא", "going out; source, spring; what is spoken", "used 27 times"], ["מְסִלָּה", "highway, raised road", "used 27 times"], ["שְׁמוּעָה", "report, news", "used 27 times"], ["בְּלִיַּעַל", "worthlessness, wickedness (בְּנֵי בְלִיַּעַל worthless men)", "used 27 times"], ["אַדִּיר", "mighty, majestic", "used 27 times"], ["נֵבֶל", "harp; skin jar", "used 27 times"], ["מוֹקֵשׁ", "snare, trap", "used 27 times"], ["חָקַר", "search out, examine", "used 27 times"], ["שָׂטָן", "adversary, accuser; the Satan", "used 27 times"], ["שׂוּשׂ", "rejoice, exult", "used 27 times"], ["נָתַק", "tear away, snap; draw away", "used 27 times"], ["לִיץ", "scoff; (Hiphil ptc. מֵלִיץ) interpreter", "used 27 times"], ["נְקָמָה", "vengeance", "used 27 times"], ["יוֹבֵל", "ram's horn; jubilee (year)", "used 27 times"], ["פָּרַד", "separate, divide", "used 26 times"], ["מַסֵּכָה", "cast image, molten idol", "used 26 times"], ["יָרֵחַ", "moon", "used 26 times"], ["מָצוֹר", "siege, siegeworks", "used 26 times"], ["מַגֵּפָה", "plague", "used 26 times"], ["הוֹן", "wealth", "used 26 times"], ["עָנָו", "humble, meek", "used 26 times"], ["עֶזְרָה", "help", "used 26 times"], ["טוּר", "row, course", "used 26 times"], ["נְדָבָה", "freewill offering; willingness", "used 26 times"], ["יָגֵעַ", "toil; grow weary", "used 26 times"], ["נֶשֶׁר", "eagle, vulture", "used 26 times"], ["שָׁלַף", "draw (a sword)", "used 25 times"], ["נֵזֶר", "crown; consecration (of a Nazirite)", "used 25 times"], ["חָצַב", "hew, quarry, cut out", "used 25 times"], ["דְּמוּת", "likeness (Gen 1:26)", "used 25 times"], ["חִיצוֹן", "outer", "used 25 times"], ["מָרַד", "rebel", "used 25 times"], ["נוּד", "wander; shake (the head) in sympathy", "used 25 times"], ["בַּז", "plunder, spoil", "used 25 times"], ["נָאַץ", "spurn, despise", "used 25 times"], ["עֲגָלָה", "cart, wagon", "used 25 times"], ["אָפָה", "bake", "used 25 times"], ["שַׁחַר", "dawn", "used 25 times"], ["עָשָׁן", "smoke", "used 25 times"], ["פָּרַח", "sprout, bud; break out", "used 25 times"], ["טָרַף", "tear (as prey)", "used 25 times"], ["פָּתָה", "entice, deceive; be simple", "used 25 times"], ["פִּתְאֹם", "suddenly", "used 25 times"], ["פָּלַט", "escape; (Piel) deliver", "used 25 times"], ["פַּח", "trap, snare", "used 25 times"], ["הָגָה", "moan, growl; meditate (Ps 1:2)", "used 25 times"], ["שֹׁד", "destruction, violence", "used 25 times"], ["מָסָךְ", "screen, curtain", "used 25 times"], ["מִשְׁחָה", "anointing; portion", "used 25 times"], ["תּוֹצָאָה", "limit, outer edge; source (Prov 4:23)", "used 25 times"], ["חֹשֶׁן", "breastpiece (of the high priest)", "used 25 times"], ["חֳלִי", "sickness", "used 24 times"], ["מְכוֹנָה", "stand, base", "used 24 times"], ["פָּסִיל", "idol, carved image", "used 24 times"], ["כָּבָה", "go out, be quenched", "used 24 times"], ["כֹּתֶרֶת", "capital (top of a pillar)", "used 24 times"], ["מְלוּכָה", "kingship", "used 24 times"], ["עֲלִילָה", "deed, act", "used 24 times"], ["אוֹי", "woe! alas!", "used 24 times"], ["צָעִיר", "small, young, youngest", "used 24 times"], ["רוּשׁ", "be poor (ptc. רָשׁ a poor man)", "used 24 times"], ["אַרְבֶּה", "locust", "used 24 times"], ["רָדָה", "rule, have dominion (Gen 1:26)", "used 24 times"], ["תֹּם", "completeness, integrity", "used 24 times"], ["נְשָׁמָה", "breath", "used 24 times"], ["עֲבֹת", "cord, rope", "used 24 times"], ["יָתֵד", "tent peg", "used 24 times"], ["הוֹד", "splendor, majesty", "used 24 times"], ["זִכָּרוֹן", "memorial, reminder", "used 24 times"], ["גָּוַע", "die, breathe one's last", "used 24 times"], ["אֵיד", "disaster, calamity", "used 24 times"], ["תּוֹכַחַת", "rebuke, correction", "used 24 times"], ["פִּקּוּד", "precept (Ps 119)", "used 24 times"], ["חָנֵף", "godless, profane; be polluted", "used 24 times"], ["מַעְיָן", "spring, fountain", "used 23 times"], ["חֶלְקָה", "plot of land, portion", "used 23 times"], ["צֹהַר", "noon, midday (usually צָהֳרַיִם)", "used 23 times"], ["קִיץ", "wake up (Hiphil הֵקִיץ)", "used 23 times"], ["נָזָה", "spatter, sprinkle", "used 23 times"], ["חָפַשׂ", "search; disguise oneself", "used 23 times"], ["מָבוֹא", "entrance; setting (of the sun)", "used 23 times"], ["תְּמוֹל", "yesterday; formerly", "used 23 times"]]}, {"id": "fl2", "g": "Hebrew fluency vocabulary", "name": "Fluency pack 2 · words used 19–23 times", "cards": [["שֹׁחַד", "bribe", "used 23 times"], ["כִּיֹּר", "basin, laver; pot", "used 23 times"], ["קָסַם", "practice divination", "used 23 times"], ["תְּחִלָּה", "beginning", "used 23 times"], ["יִצְהָר", "fresh olive oil", "used 23 times"], ["שֵׁכָר", "strong drink, beer", "used 23 times"], ["בַּד", "linen", "used 23 times"], ["בֶּצַע", "unjust gain", "used 23 times"], ["יָעַל", "profit, benefit", "used 23 times"], ["מְרִי", "rebellion", "used 23 times"], ["עֲטָרָה", "crown, wreath", "used 23 times"], ["תֵּימָן", "south; Teman", "used 23 times"], ["טֶרֶף", "prey, torn flesh", "used 23 times"], ["מַס", "forced labor; labor gang", "used 23 times"], ["תּוּר", "explore, spy out", "used 23 times"], ["נֹכַח", "in front of, opposite", "used 23 times"], ["מִישׁוֹר", "level ground; uprightness", "used 23 times"], ["מִקְרָא", "sacred assembly; reading", "used 23 times"], ["גָּלַח", "shave", "used 23 times"], ["חָלַץ", "draw off; rescue; equip (for war)", "used 23 times"], ["עָשִׁיר", "rich", "used 23 times"], ["בּוּז", "despise; contempt", "used 23 times"], ["שָׁעַן", "lean, rely on (Niphal)", "used 22 times"], ["זָהַר", "shine; (Hiphil) warn", "used 22 times"], ["שָׁקַף", "look down (Niphal, Hiphil)", "used 22 times"], ["נָקַב", "pierce; designate by name; curse", "used 22 times"], ["פֶּגֶר", "corpse", "used 22 times"], ["מַחְתָּה", "firepan, censer", "used 22 times"], ["גָּדַע", "cut down, hew", "used 22 times"], ["קָרָה", "happen, meet; lay beams", "used 22 times"], ["סָקַל", "stone (to death)", "used 22 times"], ["נַעַל", "sandal", "used 22 times"], ["זַעַם", "indignation, wrath", "used 22 times"], ["מַת", "men, people (plural מְתִים)", "used 22 times"], ["שָׂשׂוֹן", "joy, gladness", "used 22 times"], ["תַּעָב", "abhor (Piel); be abhorrent", "used 22 times"], ["גָּרַע", "diminish, take away", "used 22 times"], ["רֶגַע", "moment", "used 22 times"], ["כָּחַשׁ", "deny, deceive; cringe", "used 22 times"], ["מוֹלֶדֶת", "kindred; birth; homeland", "used 22 times"], ["הִין", "hin (a liquid measure, about 4 liters)", "used 22 times"], ["מִשְׁמָר", "guard, watch; custody", "used 22 times"], ["חָפַר", "dig; search out", "used 22 times"], ["דָּת", "decree, law (a Persian word)", "used 22 times"], ["רֶשֶׁת", "net", "used 22 times"], ["תַּזְנוּת", "prostitution; unfaithfulness", "used 22 times"], ["פָּשָׂה", "spread (of a skin disease)", "used 22 times"], ["פָּקַח", "open (the eyes)", "used 21 times"], ["נָתַךְ", "pour out; melt", "used 21 times"], ["תַּאֲוָה", "desire, craving", "used 21 times"], ["חָלִילָה", "far be it! (חָלִילָה לִּי)", "used 21 times"], ["צְעָקָה", "cry, outcry", "used 21 times"], ["סֶרֶן", "ruler (of a Philistine city)", "used 21 times"], ["מָסַס", "melt, dissolve", "used 21 times"], ["יָשֵׁן", "sleep; (adj.) asleep", "used 21 times"], ["שָׁגָה", "go astray, err", "used 21 times"], ["לְחִי", "jaw, cheek", "used 21 times"], ["שַׁד", "breast", "used 21 times"], ["חָמַד", "desire, covet (Exod 20:17)", "used 21 times"], ["לְבֹנָה", "frankincense", "used 21 times"], ["שָׁאַג", "roar", "used 21 times"], ["מוּשׁ", "depart, move away", "used 21 times"], ["סָחַר", "go about, trade (ptc. merchant)", "used 21 times"], ["נָתַשׁ", "uproot", "used 21 times"], ["שָׁחַח", "bow down, be bowed", "used 21 times"], ["פַּרְסָה", "hoof", "used 21 times"], ["תָּמַךְ", "grasp, hold up, support", "used 21 times"], ["סוֹד", "council; secret counsel", "used 21 times"], ["מְגִלָּה", "scroll", "used 21 times"], ["שָׁזַר", "twisted (of fine linen)", "used 21 times"], ["מְהֵרָה", "haste (מְהֵרָה quickly)", "used 20 times"], ["צָרַע", "have a skin disease", "used 20 times"], ["שָׂכַר", "hire", "used 20 times"], ["עוֹלֵל", "child", "used 20 times"], ["תַּבְנִית", "pattern, model (Exod 25:9)", "used 20 times"], ["מַעֲרָכָה", "row; battle line", "used 20 times"], ["תֹּהוּ", "emptiness, formlessness (Gen 1:2)", "used 20 times"], ["סָפָה", "sweep away; add", "used 20 times"], ["צִנָּה", "large shield", "used 20 times"], ["שְׁפֵלָה", "lowland, the Shephelah", "used 20 times"], ["תִּמֹרָה", "palm-tree ornament", "used 20 times"], ["שָׁבוּעַ", "week", "used 20 times"], ["יָחַשׂ", "be enrolled by genealogy", "used 20 times"], ["בִּקְעָה", "valley, plain", "used 20 times"], ["נָבֵל", "wither, fade (Isa 40:7)", "used 20 times"], ["אֱלִיל", "worthless thing; idol", "used 20 times"], ["שָׂגַב", "be high, be safe; (Piel) set on high", "used 20 times"], ["מַחְסֶּה", "refuge", "used 20 times"], ["נֵס", "banner, standard", "used 20 times"], ["עָרִיץ", "ruthless, violent", "used 20 times"], ["קַיִץ", "summer; summer fruit", "used 20 times"], ["נְתִיבָה", "path", "used 20 times"], ["מִקְלָט", "refuge (city of refuge)", "used 20 times"], ["יָאַל", "be willing, resolve to (Hiphil)", "used 19 times"], ["לָחַץ", "press, oppress", "used 19 times"], ["רָמַס", "trample", "used 19 times"], ["פָּלִיט", "fugitive, survivor", "used 19 times"], ["רַעֲנָן", "green, luxuriant", "used 19 times"], ["חֵל", "rampart", "used 19 times"], ["רָצַץ", "crush, oppress", "used 19 times"], ["חָצִיר", "grass", "used 19 times"], ["שָׁכַר", "be drunk", "used 19 times"], ["שָׁאַב", "draw (water)", "used 19 times"], ["שׁוֹק", "leg, thigh", "used 19 times"], ["לֶהָבָה", "flame", "used 19 times"], ["חוּשׁ", "hurry", "used 19 times"], ["מְצוּדָה", "fortress, stronghold", "used 19 times"], ["מֵישָׁר", "uprightness, level ground", "used 19 times"], ["מוּם", "blemish, defect", "used 19 times"], ["אָפִיק", "stream bed, channel", "used 19 times"], ["יָנָה", "oppress, mistreat", "used 19 times"], ["גַּאֲוָה", "pride; majesty", "used 19 times"], ["זָנַח", "reject", "used 19 times"], ["אַשְׁמָה", "guilt", "used 19 times"], ["גְּמוּל", "recompense, what one deserves", "used 19 times"], ["לָאָה", "be weary", "used 19 times"], ["יֳפִי", "beauty", "used 19 times"]]}, {"id": "fl3", "g": "Hebrew fluency vocabulary", "name": "Fluency pack 3 · words used 16–19 times", "cards": [["נֹגַהּ", "brightness", "used 19 times"], ["עֵנָב", "grape", "used 19 times"], ["חָקַק", "engrave; decree (ptc. lawgiver)", "used 19 times"], ["מֵאָז", "since, from of old", "used 19 times"], ["זְעָקָה", "cry, outcry", "used 19 times"], ["תַּחְתִּי", "lower, lowest", "used 19 times"], ["שֵׂיבָה", "gray hair; old age", "used 19 times"], ["מָאוֹר", "light, luminary (Gen 1:14)", "used 19 times"], ["שְׁגָגָה", "unintentional sin", "used 19 times"], ["סְעָרָה", "storm, whirlwind (Job 38:1)", "used 18 times"], ["זָרַח", "rise, shine (of the sun)", "used 18 times"], ["בִּכּוּרִים", "firstfruits", "used 18 times"], ["תָּכַן", "weigh, measure; be fair", "used 18 times"], ["מִסְגֶּרֶת", "border, rim; stronghold", "used 18 times"], ["סוּת", "incite, lure", "used 18 times"], ["לָעַג", "mock, deride", "used 18 times"], ["כָּלָא", "shut up, restrain", "used 18 times"], ["בָּאַשׁ", "stink", "used 18 times"], ["גָּלַל", "roll", "used 18 times"], ["אָכֵן", "surely, truly", "used 18 times"], ["מַקֵּל", "staff, rod", "used 18 times"], ["רְבָבָה", "ten thousand, myriad", "used 18 times"], ["סָכַךְ", "cover, screen", "used 18 times"], ["חֵךְ", "palate, mouth", "used 18 times"], ["נָטַף", "drip; preach", "used 18 times"], ["כַּפְתּוֹר", "knob, bulb (of the lampstand)", "used 18 times"], ["בָּרַר", "purify; choose", "used 18 times"], ["יָבַל", "bring, carry (Hiphil)", "used 18 times"], ["תַּחֲנוּן", "plea for mercy", "used 18 times"], ["דָּכָא", "crush", "used 18 times"], ["שָׁאוֹן", "roar, din", "used 18 times"], ["צַלְמָוֶת", "deep darkness (Ps 23:4)", "used 18 times"], ["נָפַץ", "shatter, dash to pieces; scatter", "used 18 times"], ["נָבָל", "foolish, a fool (Nabal)", "used 18 times"], ["גַּחֶלֶת", "coal, ember", "used 18 times"], ["נְתִינִים", "temple servants", "used 18 times"], ["כַּד", "jar", "used 18 times"], ["מָקוֹר", "spring, fountain", "used 18 times"], ["אָכְלָה", "food", "used 18 times"], ["נָקַף", "go around, surround", "used 17 times"], ["אֵיכָה", "how? how! (Lam 1:1)", "used 17 times"], ["שָׁלִישׁ", "officer; third man (in a chariot)", "used 17 times"], ["צֶלֶם", "image (Gen 1:26)", "used 17 times"], ["כָּתַת", "beat, crush", "used 17 times"], ["בִּלְעֲדֵי", "apart from, except", "used 17 times"], ["אוֹב", "medium, spirit of the dead", "used 17 times"], ["מָעוֹן", "dwelling, refuge", "used 17 times"], ["יָצַג", "set, place (Hiphil)", "used 17 times"], ["תֹּף", "tambourine", "used 17 times"], ["מוּג", "melt (in fear)", "used 17 times"], ["חָפְשִׁי", "free", "used 17 times"], ["אַבִּיר", "mighty; mighty one (of Jacob)", "used 17 times"], ["עָצָב", "idol", "used 17 times"], ["רָכַל", "go about (ptc. trader)", "used 17 times"], ["עָלַז", "exult", "used 17 times"], ["פֶּרַח", "bud, blossom", "used 17 times"], ["קָלוֹן", "shame, disgrace", "used 17 times"], ["מָכוֹן", "place, foundation", "used 17 times"], ["חִידָה", "riddle", "used 17 times"], ["תָּא", "chamber, guardroom", "used 17 times"], ["נָדַב", "volunteer, offer freely", "used 17 times"], ["מַתָּנָה", "gift", "used 17 times"], ["צָמָא", "thirst", "used 17 times"], ["סָרַר", "be stubborn, rebellious", "used 17 times"], ["חָפֵר", "be ashamed", "used 17 times"], ["נֶזֶם", "ring (nose or ear)", "used 17 times"], ["עָיֵף", "tired, faint", "used 17 times"], ["מָשׂוֹשׂ", "joy", "used 17 times"], ["מֶרְחָק", "distance, far place", "used 17 times"], ["תֶּבֶן", "straw", "used 17 times"], ["שָׂכִיר", "hired worker", "used 17 times"], ["אֵימָה", "terror, dread", "used 17 times"], ["סָגָן", "official, prefect", "used 17 times"], ["קְעָרָה", "platter, dish", "used 17 times"], ["אֶזְרָח", "native-born", "used 17 times"], ["שִׂנְאָה", "hatred", "used 17 times"], ["קָדַר", "be dark; mourn", "used 17 times"], ["רָמַשׂ", "creep, move about", "used 17 times"], ["דָּרוֹם", "south", "used 17 times"], ["מָדוֹן", "strife", "used 17 times"], ["צוּד", "hunt", "used 17 times"], ["רָקִיעַ", "sky, expanse (Gen 1:6)", "used 17 times"], ["רֶמֶשׂ", "creeping things", "used 17 times"], ["שְׂבָכָה", "latticework, network", "used 16 times"], ["אָזַר", "gird", "used 16 times"], ["חָשָׁה", "be silent", "used 16 times"], ["צֶמֶר", "wool", "used 16 times"], ["כַּרְמֶל", "orchard, garden land; Carmel", "used 16 times"], ["טָבַל", "dip", "used 16 times"], ["יֶקֶב", "winepress, wine vat", "used 16 times"], ["זוּלָה", "except, besides", "used 16 times"], ["עָשׂוֹר", "ten-stringed (harp); tenth day", "used 16 times"], ["אָמַל", "languish, wither", "used 16 times"], ["רֵיקָם", "empty-handed", "used 16 times"], ["הָמַם", "confuse, throw into panic", "used 16 times"], ["חֶמְדָּה", "desire, delight; precious thing", "used 16 times"], ["הָֽלְאָה", "further, onward", "used 16 times"], ["גְּדִי", "young goat", "used 16 times"], ["בָּעַת", "terrify (Piel)", "used 16 times"], ["מַעְגָּל", "path, track", "used 16 times"], ["עָרְלָה", "foreskin", "used 16 times"], ["עָרוֹם", "naked", "used 16 times"], ["מַטָּרָה", "guard; target", "used 16 times"], ["חָגַג", "celebrate a festival", "used 16 times"], ["נָזַל", "flow, stream", "used 16 times"], ["צִיָּה", "dry land, drought", "used 16 times"], ["מַשְׂאֵת", "lifting up; portion; signal (of smoke)", "used 16 times"], ["קַשׁ", "stubble, chaff", "used 16 times"], ["סַם", "fragrant spice (incense)", "used 16 times"], ["דְּבִיר", "inner sanctuary", "used 16 times"], ["מַכְאוֹב", "pain, suffering", "used 16 times"], ["רָגַם", "stone (to death)", "used 16 times"], ["רַךְ", "tender, soft", "used 16 times"], ["כָּרָה", "dig", "used 16 times"], ["מַרְפֵּא", "healing, remedy", "used 16 times"], ["בָּצַע", "cut off; make (unjust) gain", "used 16 times"], ["פֵּשֶׁת", "flax, linen", "used 16 times"]]}, {"id": "fl4", "g": "Hebrew fluency vocabulary", "name": "Fluency pack 4 · words used 13–16 times", "cards": [["מִשְׂגָּב", "high refuge, stronghold", "used 16 times"], ["יְגִיעַ", "labor; the fruit of labor", "used 16 times"], ["בָּלָה", "wear out", "used 16 times"], ["מִכְסֶה", "covering", "used 16 times"], ["קֶלַע", "hanging, curtain", "used 16 times"], ["נָזִיר", "Nazirite; one set apart", "used 16 times"], ["מַחֲצִית", "half", "used 16 times"], ["בִּירָה", "citadel, fortress", "used 16 times"], ["בֹּהֶן", "thumb; big toe", "used 16 times"], ["הַוָּה", "destruction; desire", "used 16 times"], ["חָצָה", "divide", "used 15 times"], ["אֲהָהּ", "alas! ah!", "used 15 times"], ["נָגַן", "play a stringed instrument", "used 15 times"], ["צֶמֶד", "pair, team; yoke", "used 15 times"], ["אֵפוֹ", "then, so", "used 15 times"], ["גָּרָה", "stir up (strife)", "used 15 times"], ["דֶּשֶׁא", "grass, green plants", "used 15 times"], ["תְּרָפִים", "household idols, teraphim", "used 15 times"], ["גָּלוּת", "exile, exiles", "used 15 times"], ["כָּלִיל", "whole, entire; whole offering", "used 15 times"], ["חֹם", "heat", "used 15 times"], ["תֹּאַר", "form, shape, appearance (Isa 53:2)", "used 15 times"], ["עָצַב", "hurt, grieve", "used 15 times"], ["קָדַד", "bow (the head)", "used 15 times"], ["גָּזַז", "shear", "used 15 times"], ["עָטָה", "wrap oneself, cover", "used 15 times"], ["שׁוּשַׁן", "lily", "used 15 times"], ["עֲרָפֶל", "thick darkness", "used 15 times"], ["עָרָה", "lay bare, pour out", "used 15 times"], ["סוּפָה", "storm wind", "used 15 times"], ["מְחִיר", "price", "used 15 times"], ["רֹמַח", "spear", "used 15 times"], ["פָּרַע", "let go, let loose", "used 15 times"], ["טָהֳרָה", "purification", "used 15 times"], ["מֶמְשָׁלָה", "rule, dominion (Gen 1:16)", "used 15 times"], ["עָרַץ", "tremble; terrify", "used 15 times"], ["עֵקֶב", "because of; reward, end", "used 15 times"], ["רִשְׁעָה", "wickedness", "used 15 times"], ["פָּצָה", "open (the mouth)", "used 15 times"], ["שִׁבֹּלֶת", "ear of grain; Shibboleth", "used 15 times"], ["שָׁעָה", "look, gaze", "used 15 times"], ["גְּעָרָה", "rebuke", "used 15 times"], ["תַּנּוּר", "oven", "used 15 times"], ["מִבְטָח", "trust, confidence", "used 15 times"], ["מֹאזֵן", "scales, balances", "used 15 times"], ["זוּ", "who, which (poetic)", "used 15 times"], ["דָּגָה", "fish", "used 15 times"], ["דֶּשֶׁן", "fatness; fat ashes", "used 15 times"], ["סַל", "basket", "used 15 times"], ["שֶׁרֶץ", "swarming creatures", "used 15 times"], ["מוּר", "change, exchange", "used 15 times"], ["צָמַת", "put an end to, destroy", "used 15 times"], ["אַמְתַּחַת", "sack", "used 15 times"], ["אֵזוֹר", "belt, loincloth", "used 14 times"], ["לוּלֵא", "if not, unless", "used 14 times"], ["נָשָׁה", "lend; be a creditor", "used 14 times"], ["רֵיק", "empty, vain", "used 14 times"], ["מָרַר", "be bitter", "used 14 times"], ["קֶמַח", "flour", "used 14 times"], ["פֶּרֶד", "mule", "used 14 times"], ["חָכָה", "wait, wait for", "used 14 times"], ["קְבֻרָה", "grave, burial", "used 14 times"], ["דּוּשׁ", "tread, thresh", "used 14 times"], ["קָצַץ", "cut off", "used 14 times"], ["אָנַף", "be angry", "used 14 times"], ["שְׁאֵלָה", "request", "used 14 times"], ["כְּהֻנָּה", "priesthood", "used 14 times"], ["פַּת", "piece, morsel (of bread)", "used 14 times"], ["עָכַר", "trouble, bring disaster on", "used 14 times"], ["טוּל", "hurl, throw (Jonah 1:4)", "used 14 times"], ["פָּגַשׁ", "meet", "used 14 times"], ["מִכְשׁוֹל", "stumbling block", "used 14 times"], ["דֶּגֶל", "banner, standard", "used 14 times"], ["תֹּר", "turtledove", "used 14 times"], ["פּוּחַ", "breathe, blow", "used 14 times"], ["תָּם", "complete, blameless", "used 14 times"], ["סוּג", "turn back, move away", "used 14 times"], ["גָּעַר", "rebuke", "used 14 times"], ["לַפִּיד", "torch", "used 14 times"], ["פְּעֻלָּה", "work, deed; wages", "used 14 times"], ["יְרֻשָּׁה", "possession, inheritance", "used 14 times"], ["מַעֲרָב", "west", "used 14 times"], ["רָוָה", "drink one's fill, be soaked", "used 14 times"], ["מִסְפֵּד", "mourning, wailing", "used 14 times"], ["לָוָה", "borrow; join", "used 14 times"], ["תַּנִּין", "sea monster, serpent", "used 14 times"], ["צִיץ", "blossom, flower; plate (on the priest's turban)", "used 14 times"], ["שָׁוָה", "be equal, be like", "used 14 times"], ["דַּק", "thin, fine", "used 14 times"], ["יָגוֹן", "grief, sorrow", "used 14 times"], ["נְגִינָה", "stringed music; song", "used 14 times"], ["יַבָּשָׁה", "dry land (Jonah 1:9)", "used 14 times"], ["עֲדִי", "ornaments, jewelry", "used 14 times"], ["פָּרַס", "break (bread); divide", "used 14 times"], ["תַּחַשׁ", "fine leather (meaning uncertain)", "used 14 times"], ["מָחַץ", "strike through, shatter", "used 14 times"], ["בְּכֹרָה", "birthright (Gen 25:31)", "used 14 times"], ["צַעַד", "step", "used 14 times"], ["גְּאֻלָּה", "redemption, right of redemption", "used 14 times"], ["גָּבִיעַ", "cup, goblet (Gen 44:2)", "used 14 times"], ["שָׁרַץ", "swarm, teem", "used 14 times"], ["שְׂאֵת", "dignity, exaltation; swelling", "used 14 times"], ["נֶתֶק", "scab, itch (a skin disease)", "used 14 times"], ["סָתַם", "stop up, shut up", "used 13 times"], ["חָבַק", "embrace", "used 13 times"], ["חָמַם", "be warm", "used 13 times"], ["גָּזַר", "cut, divide; decree", "used 13 times"], ["פְּנִימָה", "inside, inward", "used 13 times"], ["יֶרַח", "month; moon", "used 13 times"], ["מִבְחָר", "the choicest, best", "used 13 times"], ["אָֽנָּא", "please! ah!", "used 13 times"], ["שְׁחִין", "boil, sore", "used 13 times"], ["דָּקַק", "crush, pulverize", "used 13 times"], ["אָרַג", "weave", "used 13 times"], ["פָּקִיד", "overseer, officer", "used 13 times"], ["רָעַם", "thunder", "used 13 times"], ["שִׁכֹּר", "drunk; a drunkard", "used 13 times"]]}, {"id": "fl5", "g": "Hebrew fluency vocabulary", "name": "Fluency pack 5 · words used 11–13 times", "cards": [["עָלַל", "deal with, act severely; glean", "used 13 times"], ["מֵצַח", "forehead", "used 13 times"], ["תַּעַר", "razor; sheath", "used 13 times"], ["יְשִׁימוֹן", "wasteland, desert", "used 13 times"], ["גְּוִיָּה", "body, corpse", "used 13 times"], ["עָקֵב", "heel", "used 13 times"], ["מַחְמָד", "desirable, precious thing", "used 13 times"], ["מִרְעֶה", "pasture", "used 13 times"], ["טִיט", "mud, clay", "used 13 times"], ["מְצִלְתַּיִם", "cymbals", "used 13 times"], ["תַּחְתּוֹן", "lower, lowest", "used 13 times"], ["מַשְׁקֶה", "cupbearer; drink", "used 13 times"], ["שְׂרֵפָה", "burning", "used 13 times"], ["חַנּוּן", "gracious (Exod 34:6)", "used 13 times"], ["רַחוּם", "compassionate (Exod 34:6)", "used 13 times"], ["קַל", "light, swift", "used 13 times"], ["קֵן", "nest", "used 13 times"], ["פָּאַר", "glorify, beautify", "used 13 times"], ["זֵד", "arrogant, insolent", "used 13 times"], ["אָסִיר", "prisoner", "used 13 times"], ["חֹר", "noble", "used 13 times"], ["בָּחִיר", "chosen one", "used 13 times"], ["עָטַף", "grow faint, be feeble", "used 13 times"], ["רָבַב", "be many", "used 13 times"], ["יָלִיד", "born (יְלִיד בַּיִת slave born in the house)", "used 13 times"], ["כֶּשֶׂב", "lamb (variant of כֶּבֶשׂ)", "used 13 times"], ["אֵיתָן", "ever-flowing, enduring (Amos 5:24)", "used 13 times"], ["תּוֹשָׁב", "resident alien, sojourner", "used 13 times"], ["בַּר", "grain", "used 13 times"], ["יְבוּל", "produce, harvest", "used 13 times"], ["מַחְסוֹר", "need, poverty", "used 13 times"], ["זָמַם", "plan, purpose (often evil)", "used 13 times"], ["גְּדוּלָּה", "greatness", "used 13 times"], ["כֶּסֶל", "loins; confidence; folly", "used 13 times"], ["מְשׁוּבָה", "turning away, apostasy", "used 13 times"], ["צְפַרְדֵּעַ", "frogs", "used 13 times"], ["וָו", "hook, peg (of the tabernacle)", "used 13 times"], ["נֵתַח", "piece (of a sacrifice)", "used 13 times"], ["צָחַק", "laugh (Isaac's name)", "used 13 times"], ["גַּב", "back; mound", "used 13 times"], ["צַיִד", "game (hunted animals); provisions", "used 13 times"], ["בָּרִיא", "fat", "used 13 times"], ["מַבּוּל", "the flood (Gen 6–9)", "used 13 times"], ["מַשְׂכִּיל", "maskil (a psalm heading)", "used 13 times"], ["אַדֶּרֶת", "cloak, mantle (Elijah's); glory", "used 12 times"], ["דֹּב", "bear", "used 12 times"], ["כַּר", "lamb, ram; pasture", "used 12 times"], ["חֲלִיפָה", "change (of clothes)", "used 12 times"], ["נֶשֶׁף", "twilight", "used 12 times"], ["זְנוּנִים", "harlotry, unfaithfulness", "used 12 times"], ["גֻּלְגֹּלֶת", "skull; head (counting people)", "used 12 times"], ["לַחַץ", "oppression", "used 12 times"], ["רַגְלִי", "on foot; foot soldier", "used 12 times"], ["קַו", "measuring line", "used 12 times"], ["בִּי", "please, pardon me (בִּי אֲדֹנִי)", "used 12 times"], ["עָקָר", "barren", "used 12 times"], ["מְהוּמָה", "panic, confusion", "used 12 times"], ["נְצִיב", "garrison; governor; pillar", "used 12 times"], ["עֶגְלָה", "heifer", "used 12 times"], ["צֵידָה", "provisions (for a journey)", "used 12 times"], ["מָתוֹק", "sweet", "used 12 times"], ["הָרָר", "mountain (poetic)", "used 12 times"], ["תָּמָר", "palm tree; Tamar", "used 12 times"], ["שׁוֹאָה", "ruin, storm", "used 12 times"], ["שָׁרַק", "whistle, hiss (in scorn)", "used 12 times"], ["לַהַב", "flame; blade", "used 12 times"], ["חָפָה", "cover", "used 12 times"], ["שִׁבְיָה", "captivity", "used 12 times"], ["מִקְצֹעַ", "corner", "used 12 times"], ["קָצִין", "commander, ruler", "used 12 times"], ["גַּנָּה", "garden", "used 12 times"], ["שִׁירָה", "song (Exod 15:1)", "used 12 times"], ["סָעַד", "support, sustain", "used 12 times"], ["חָרַץ", "decide, determine", "used 12 times"], ["תַּן", "jackal", "used 12 times"], ["בּוּס", "trample", "used 12 times"], ["סָכַן", "be of use, benefit", "used 12 times"], ["אָנַח", "groan, sigh", "used 12 times"], ["שָׁחַר", "seek (early), look for", "used 12 times"], ["שָׁקַד", "watch, be awake", "used 12 times"], ["עָזַז", "be strong, prevail", "used 12 times"], ["קוֹץ", "thorn, thornbush", "used 12 times"], ["טֶבַח", "slaughter", "used 12 times"], ["חֵקֶר", "searching, what can be searched out", "used 12 times"], ["הֶאָח", "aha!", "used 12 times"], ["מָרַט", "pull out (hair); polish", "used 12 times"], ["נָפַח", "breathe, blow", "used 12 times"], ["סָלַל", "build up (a road); exalt", "used 12 times"], ["מוֹטָה", "yoke bar", "used 12 times"], ["זָעַם", "be indignant, curse", "used 12 times"], ["מַסַּע", "setting out, journey", "used 12 times"], ["נָשַׁךְ", "bite", "used 12 times"], ["נֶשֶׁךְ", "interest (on a loan)", "used 12 times"], ["יָחִיד", "only, only one (Gen 22:2)", "used 12 times"], ["רָבַע", "square; lie down with (an animal)", "used 12 times"], ["מִצְנֶפֶת", "turban (of the high priest)", "used 12 times"], ["רִקְמָה", "embroidery, colorful cloth", "used 12 times"], ["עָמִית", "neighbor, fellow", "used 12 times"], ["בַּהֶרֶת", "bright spot (on the skin)", "used 12 times"], ["הָדַף", "push, thrust", "used 11 times"], ["מִשְׁעֶנֶת", "staff (Ps 23:4)", "used 11 times"], ["עֲצָרָה", "solemn assembly", "used 11 times"], ["חוֹחַ", "thorn, bramble", "used 11 times"], ["קֶסֶם", "divination", "used 11 times"], ["שָׁסָה", "plunder", "used 11 times"], ["סֹלְלָה", "siege ramp", "used 11 times"], ["תִּיכוֹן", "middle", "used 11 times"], ["יִדְּעֹנִי", "spiritist, one who consults spirits", "used 11 times"], ["מַשְׁחִית", "destroyer; destruction", "used 11 times"], ["מַד", "garment", "used 11 times"], ["שַׁוְעָה", "cry for help", "used 11 times"], ["הֲלֹם", "here, hither", "used 11 times"], ["זָדוֹן", "arrogance", "used 11 times"], ["מְרַאֲשָׁוֹת", "place at the head (of a sleeper)", "used 11 times"], ["גְּדֵרָה", "wall, sheepfold", "used 11 times"], ["טָבַח", "slaughter, butcher", "used 11 times"], ["דָּקַר", "pierce", "used 11 times"]]}, {"id": "fl6", "g": "Hebrew fluency vocabulary", "name": "Fluency pack 6 · words used 10–11 times", "cards": [["חָרַר", "be hot, burn", "used 11 times"], ["נָעִים", "pleasant, lovely", "used 11 times"], ["סַפִּיר", "lapis lazuli, sapphire", "used 11 times"], ["עֲרֵמָה", "heap", "used 11 times"], ["לָבִיא", "lion", "used 11 times"], ["שׁוֹט", "whip", "used 11 times"], ["שׁוּל", "hem, skirt (of a robe)", "used 11 times"], ["פִּתּוּחַ", "engraving", "used 11 times"], ["חָלָץ", "loins, waist", "used 11 times"], ["שׁוּט", "roam, go to and fro", "used 11 times"], ["נָגַח", "gore, push", "used 11 times"], ["קָדְקֹד", "crown of the head", "used 11 times"], ["קָרְחָה", "baldness", "used 11 times"], ["גָּדֵר", "wall", "used 11 times"], ["שָׁמִיר", "thorns; diamond, flint", "used 11 times"], ["גַּלְגַּל", "wheel; whirlwind", "used 11 times"], ["זָנָב", "tail", "used 11 times"], ["מוֹרָא", "fear, terror; awesome deed", "used 11 times"], ["לְבֵנָה", "brick", "used 11 times"], ["גָּזִית", "cut stone", "used 11 times"], ["חָשַׂף", "strip off, lay bare", "used 11 times"], ["אֲנָחָה", "groaning, sighing", "used 11 times"], ["צֶאֱצָא", "offspring, descendants", "used 11 times"], ["אֶתְנַן", "a prostitute's wage", "used 11 times"], ["מוֹסָדָה", "foundation", "used 11 times"], ["בְּמוֹ", "in (poetic)", "used 11 times"], ["כָּנַס", "gather", "used 11 times"], ["צוּק", "press, oppress", "used 11 times"], ["דָּשֵׁן", "be fat", "used 11 times"], ["רָקַע", "stamp, beat out, spread out", "used 11 times"], ["לָהַט", "blaze, set ablaze", "used 11 times"], ["מְחִתָּה", "terror, ruin", "used 11 times"], ["שֶׁקֶץ", "detestable thing", "used 11 times"], ["פֶּטֶר", "firstborn (that which opens the womb)", "used 11 times"], ["אוֹדָה", "cause (עַל־אוֹדוֹת because of)", "used 11 times"], ["פָּתִיל", "cord, thread", "used 11 times"], ["מְצוֹלָה", "the depths (of the sea)", "used 11 times"], ["גֵּרָה", "cud", "used 11 times"], ["חָמֵץ", "leavened bread", "used 11 times"], ["אָרַשׂ", "betroth", "used 11 times"], ["עִקֵּשׁ", "crooked, perverse", "used 11 times"], ["עָוַת", "bend, make crooked", "used 11 times"], ["נָבַע", "bubble up, pour forth", "used 11 times"], ["מָגוֹר", "place of sojourning", "used 11 times"], ["חַרְטֹם", "magician", "used 11 times"], ["שַׁבָּתוֹן", "solemn rest", "used 11 times"], ["שֹׁהַם", "onyx (a precious stone)", "used 11 times"], ["זַךְ", "pure", "used 11 times"], ["יֹתֶרֶת", "lobe (of the liver)", "used 11 times"], ["עָרוּם", "shrewd, crafty (Gen 3:1)", "used 11 times"], ["חֲמוֹת", "mother-in-law (Ruth 1:14)", "used 11 times"], ["טוּחַ", "smear, plaster", "used 11 times"], ["חָפַז", "hurry, be alarmed", "used 10 times"], ["שָׁמַט", "let drop, release", "used 10 times"], ["בֶּדֶק", "breach, crack", "used 10 times"], ["גָּדַר", "build a wall", "used 10 times"], ["כֶּלֶא", "confinement, prison", "used 10 times"], ["קָמָה", "standing grain", "used 10 times"], ["שַׁאֲנָן", "at ease, secure", "used 10 times"], ["נָחֵת", "go down; press down", "used 10 times"], ["מִקְרֶה", "chance, what happens (Ruth 2:3)", "used 10 times"], ["מַצָּב", "station, garrison", "used 10 times"], ["טָבַע", "sink", "used 10 times"], ["עָוָה", "do wrong; bend", "used 10 times"], ["מְצָד", "stronghold", "used 10 times"], ["קַדְמֹנִי", "ancient, eastern", "used 10 times"], ["נָאוֶה", "lovely, fitting", "used 10 times"], ["רַעְיָה", "beloved, companion (Song of Songs)", "used 10 times"], ["עֶרֶשׂ", "couch, bed", "used 10 times"], ["מְעֹנָה", "den, dwelling", "used 10 times"], ["אֲפֵלָה", "darkness", "used 10 times"], ["נָהַל", "lead, guide (Ps 23:2)", "used 10 times"], ["אִגֶּרֶת", "letter", "used 10 times"], ["חֶמְאָה", "curds, butter", "used 10 times"], ["גְּבוּלָה", "border, territory", "used 10 times"], ["דָּחָה", "push, thrust down", "used 10 times"], ["כַּבִּיר", "mighty, great", "used 10 times"], ["בַּלָּהָה", "terror, calamity", "used 10 times"], ["אוּץ", "hurry, urge", "used 10 times"], ["פַּחַת", "pit", "used 10 times"], ["בָּדָד", "alone, in isolation", "used 10 times"], ["פֶּלֶג", "stream, channel (Ps 1:3)", "used 10 times"], ["פֶּרֶא", "wild donkey", "used 10 times"], ["מָקַק", "rot, waste away", "used 10 times"], ["יָעֵף", "be weary", "used 10 times"], ["שְׁפִי", "bare hill", "used 10 times"], ["נְחוּשָׁה", "bronze, copper", "used 10 times"], ["מִסְתָּר", "hiding place", "used 10 times"], ["צָמֵא", "be thirsty", "used 10 times"], ["מַרְעִית", "pasture, flock", "used 10 times"], ["עָנֹג", "be delicate; delight oneself (Hithpael)", "used 10 times"], ["מִקְשָׁה", "hammered work", "used 10 times"], ["תְּמוּנָה", "form, likeness (Exod 20:4)", "used 10 times"], ["אֵזוֹב", "hyssop", "used 10 times"], ["קִנְיָן", "possession, property", "used 10 times"], ["פָּזַר", "scatter", "used 10 times"], ["פֶּלֶךְ", "district; spindle", "used 10 times"], ["זִיד", "boil, act presumptuously", "used 10 times"], ["מִמְכָּר", "sale, merchandise", "used 10 times"], ["גָּלָל", "because of (בִּגְלַל)", "used 10 times"], ["יָחַם", "be in heat; conceive", "used 10 times"], ["בְּתוּלִים", "evidence of virginity", "used 10 times"], ["עֵירֹם", "naked", "used 10 times"], ["שְׁרִירוּת", "stubbornness (of heart)", "used 10 times"], ["תַּהְפֻּכָה", "perversity", "used 10 times"], ["יִתְרוֹן", "advantage, profit (Ecclesiastes)", "used 10 times"], ["גָּעַשׁ", "shake, quake", "used 10 times"], ["עַפְעַף", "eyelid", "used 10 times"], ["גָּעַל", "abhor, loathe", "used 10 times"], ["שָׁתַל", "transplant (Ps 1:3)", "used 10 times"], ["נָגַר", "pour out; flow", "used 10 times"], ["קֶרֶס", "clasp, hook", "used 10 times"], ["פָּרַק", "tear off, rescue", "used 10 times"], ["רְמִיָּה", "deceit; slackness", "used 10 times"], ["יָקַץ", "wake up", "used 10 times"]]}, {"id": "fl7", "g": "Hebrew fluency vocabulary", "name": "Aramaic pack · every other Aramaic word used 10+ times", "cards": [["שׂוּם", "set, place, make (a decree) (Aramaic)", "used 26 times"], ["אַנְתָּה", "you (m. sg.) (Aramaic)", "used 25 times"], ["דְּהַב", "gold (Aramaic)", "used 23 times"], ["אֲרַע", "earth, ground (Aramaic)", "used 22 times"], ["עָלַם", "age, eternity (לְעָלְמִין forever) (Aramaic)", "used 20 times"], ["פַּרְזֶל", "iron (Aramaic)", "used 20 times"], ["חֵיוָא", "animal, beast (Aramaic)", "used 20 times"], ["עִלַּי", "Most High (Aramaic)", "used 18 times"], ["עֲלַל", "go in, enter (Aramaic)", "used 17 times"], ["צְלֵם", "image, statue (Aramaic)", "used 17 times"], ["נוּר", "fire (Aramaic)", "used 17 times"], ["חַד", "one; a, an (Aramaic)", "used 14 times"], ["אִלֵּךְ", "these (Aramaic)", "used 14 times"], ["דָּת", "law, decree (Aramaic)", "used 14 times"], ["חַכִּים", "wise man (Aramaic)", "used 14 times"], ["שָׁלְטָן", "dominion, rule (Aramaic)", "used 14 times"], ["כְּעַן", "now (Aramaic)", "used 13 times"], ["דֵּךְ", "that (Aramaic)", "used 13 times"], ["גַּו", "midst, inside (Aramaic)", "used 13 times"], ["שַׂגִּיא", "great, much (Aramaic)", "used 13 times"], ["עִדָּן", "time; year (Dan 7:25) (Aramaic)", "used 13 times"], ["אֲנָה", "I (Aramaic)", "used 13 times"], ["קַדִּישׁ", "holy; holy one (Aramaic)", "used 13 times"], ["הִמּוֹ", "they (Aramaic)", "used 12 times"], ["נְפַק", "go out, come out (Aramaic)", "used 12 times"], ["רְמָא", "throw, cast (Aramaic)", "used 12 times"], ["בְּעָא", "seek, ask (Aramaic)", "used 12 times"], ["חֱזוּ", "vision (Aramaic)", "used 12 times"], ["סְגִד", "bow down, worship (Aramaic)", "used 12 times"], ["זְמַן", "time, appointed time (Aramaic)", "used 11 times"], ["תְּלָת", "three (Aramaic)", "used 11 times"], ["שַׁלִּיט", "ruling, ruler (Aramaic)", "used 10 times"], ["פֶּחָה", "governor (Aramaic)", "used 10 times"], ["פְּלַח", "serve, worship (Aramaic)", "used 10 times"], ["דְּקַק", "break in pieces (Aramaic)", "used 10 times"], ["גֹּב", "pit, den (of lions) (Aramaic)", "used 10 times"], ["אַרְיֵה", "lion (Aramaic)", "used 10 times"]]}]);

// Plain-English glossary shown under the weekly lesson list
window.GLOSS=[
["Root","The three consonants that carry a word's basic meaning. מֶלֶךְ king, מָלַךְ he reigned and מַלְכוּת kingdom all share the root מ־ל־ך. (Week 3)"],
["Gloss","A short English meaning for a Hebrew word, as on a flashcard."],
["Prefix, suffix","Small pieces attached to the front (prefix) or end (suffix) of a word. Hebrew joins words like \"and,\" \"the,\" \"in\" and \"my\" directly onto other words."],
["Article","The word \"the.\" In Hebrew it is הַ joined to the front of a word. (Week 5)"],
["Dagesh","A dot inside a letter. It can change the sound (בּ b, ב v) or show that the letter is doubled. (Week 1)"],
["Sheva","Two dots stacked under a letter, as in בְּ: either a very quick \"uh\" or no vowel at all. (Week 2)"],
["Guttural","The \"throat letters\" א ה ח ע (and often ר). They can't be doubled and prefer \"a\" vowels, which explains many spelling changes."],
["Construct chain","Two or more nouns joined to mean \"X of Y\": דְּבַר יְהוָה \"the word of the LORD.\" The first noun often shortens. (Week 10)"],
["Pronoun suffix","An ending that means my, your, his, her, our, their: סוּסִי my horse. On a verb it means me, you, him: שְׁלָחַנִי he sent me. (Weeks 9, 19)"],
["Parse","To identify every part of a verb form: stem, form (perfect, imperfect and so on), person, gender, number and root. Like taking an engine apart to see what each piece does. (Week 35)"],
["Person, gender, number","Who does the action: 1st person = I/we, 2nd = you, 3rd = he/she/they. Hebrew verbs also show masculine or feminine, and singular or plural."],
["Stem","One of seven verb patterns that change a root's meaning in regular ways, for example simple, passive, intensive or causing someone to act. Also called a binyan, \"building.\" (Week 23)"],
["Qal","The simple stem: שָׁבַר \"he broke.\" Most verbs are Qal. (Weeks 13–22)"],
["Niphal","Usually the passive or reflexive of the Qal: נִשְׁבַּר \"it was broken.\" (Weeks 24–25)"],
["Piel, Pual","Piel often makes a verb stronger or causes a state: שִׁבֵּר \"he smashed.\" Pual is its passive: \"it was smashed.\" (Weeks 26–28)"],
["Hiphil, Hophal","Hiphil usually means to cause someone to do something: הִמְלִיךְ \"he made (someone) king.\" Hophal is its passive. (Weeks 29–31)"],
["Hithpael","Usually reflexive (doing it to oneself) or back-and-forth: הִתְהַלֵּךְ \"he walked about.\" (Week 32)"],
["Perfect","A verb form made with endings: שָׁמַרְתִּי \"I kept.\" Usually a completed action, often translated with the English past. (Weeks 13–14)"],
["Imperfect","A verb form made with prefixes: יִשְׁמֹר \"he will keep.\" Usually an action not yet completed: future, repeated or possible. (Weeks 15–16)"],
["Wayyiqtol","The imperfect joined to וַ, the main verb of stories: וַיֹּאמֶר \"and he said.\" It moves a story forward in the past. (Week 17)"],
["Weqatal","The perfect joined to וְ, usually continuing a future or a command: \"and you shall…\" (Week 17)"],
["Imperative","A command: שְׁמַע \"hear!\" (Week 18)"],
["Cohortative","A wish or resolve in the first person: \"let me…, let us…\" נֵלְכָה \"let us go.\" (Week 18)"],
["Jussive","A wish or mild command in the third person: \"let him…, may he…\" יְהִי אוֹר \"let there be light.\" (Week 18)"],
["Infinitive construct","A verb used like a noun or with \"to\": לִשְׁמֹר \"to keep,\" בְּשָׁמְעוֹ \"when he heard.\" (Week 20)"],
["Infinitive absolute","A fixed verb form often placed next to the same verb for emphasis: מוֹת תָּמוּת \"you shall surely die.\" (Week 21)"],
["Participle","A verb used like an adjective or noun, \"-ing\" or \"one who\": שֹׁמֵר \"keeping, a keeper.\" (Week 22)"],
["Abbreviations","Parsing uses short labels. The number is the person (1 = I/we, 2 = you, 3 = he/she/they), then m (masculine), f (feminine) or c (common, both), then s (singular) or p (plural). So 3ms = \"he,\" 1cp = \"we,\" 2fs = \"you\" (one woman). Also pf = perfect, impf = imperfect, impv = imperative, inf = infinitive, ptc = participle."],
["I-נ, III-ה and so on","Names for kinds of weak verbs. The Roman numeral says which root letter is weak (I = first, II = second, III = third), and the Hebrew letter says which letter it is. נָפַל is I-נ (first letter נ); בָּנָה is III-ה (last letter ה)."],
["Hollow verb","A verb whose middle root letter is ו or י, which usually doesn't show: קוּם \"arise,\" שִׂים \"put.\" (Week 14)"],
["Geminate verb","A verb whose second and third root letters are the same: סָבַב \"go around.\" Often one of the pair drops out. (Week 14)"],
["Assimilation","When one letter, usually נ, merges into the next letter and leaves only a dagesh: instead of נָתַנְתִּי, Hebrew writes נָתַתִּי \"I gave.\" (Week 6)"],
["Compensatory lengthening","A guttural or ר can't be doubled, so the vowel before it gets longer instead: בֵּרַךְ \"he blessed,\" not בִּרַּךְ. (Week 27)"],
["Strong and weak verbs","A strong verb keeps all three root letters in every form. A weak verb has a letter (often א, ה, ו, י, נ or a guttural) that drops out or changes, so its forms look different. (Weeks 14, 16, 33–34)"],
["Verbless clause","A sentence with no verb, where English adds \"is\" or \"was\": יְהוָה רֹעִי \"The LORD [is] my shepherd.\" (Week 36)"],
["Parallelism","The heart of Hebrew poetry: a second line echoes, contrasts with or builds on the first. (Week 42)"],
["Chiasm","A mirror pattern, A B / B′ A′, where the second half repeats the first in reverse order. (Week 43)"],
["Masoretes","Jewish scholars (about AD 600–1000) who added the vowel points, accents and margin notes to the Hebrew text. (Week 50)"],
["Accents","Small marks that show stress, act as punctuation and give the chant melody. (Week 49)"],
["Pausal form","A word said at a strong pause, often with a longer vowel: אָרֶץ for אֶרֶץ. (Week 49)"],
["Ketiv and qere","\"Written\" and \"read\": where the Masoretes kept the written consonants but marked a different reading. (Week 50)"],
["Septuagint (LXX)","The ancient Greek translation of the Hebrew Bible, begun in the 3rd century BC. (Week 50)"],
["Aramaic","A sister language of Hebrew, used in parts of Daniel and Ezra and spoken by Jesus. (Week 51)"]];
