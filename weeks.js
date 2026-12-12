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
