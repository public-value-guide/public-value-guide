# Tēma 2.4 — Publiskā sektora ekonometrija un programmu izvērtēšana

**Programma, kas devusi labāku rezultātu nekā cilvēki, kuri tajā nekad nav pieteikušies, nav tas pats apgalvojums, kas programma, kura šo labāko rezultātu izraisīja, un publisko naudu nedrīkst aizstāvēt ar pirmo apgalvojumu, kamēr visi klusi domā otro.**

## Kāpēc tas ir svarīgi publiskajā vērtībā

Katru gadu publiskas institūcijas pagarina, paplašina vai atceļ programmas, balstoties rezultātu salīdzinājumā: nodarbinātības programmas dalībnieki darbu atrada ātrāk nekā nedalībnieki; papildapmācību saņēmušie skolēni ieguva augstākus vērtējumus nekā tie, kas to nesaņēma. Katrs salīdzinājums ir patiess kā apraksts un bīstams kā arguments, jo neviens pats par sevi nepasaka, vai programma izraisīja atšķirību. Cilvēki, kas piesakās nodarbinātības programmā, bieži ir motivētāki par tiem, kas nepiesakās, un papildapmācībai izraudzītos skolēnus bieži izvēlas tāpēc, ka skolotājs jau gaida, ka viņi labi reaģēs. Plaisa starp „ārstētā grupa guva labākus rezultātus“ un „ārstēšana viņiem lika gūt labākus rezultātus“ ir tieši tā plaisa, kuru aizvērt pastāv cēloņsakarības secinājumi.

Tas nav akadēmisks sīkums. Finanšu komiteja, kurai lūdz pagarināt programmas finansējumu, netieši tiek lūgta atļaut tērēt publisko naudu cēloņsakarības apgalvojumam, neatkarīgi no tā, vai kāds telpā šo vārdu lieto. Tēma 2.1 deva rezultātu ietvaru, kas nosaka, ko programmai jāmaina (sk. tēmu 2.1 — Publiskās vērtības rezultātu kartes un rezultātu ietvari); šī tēma dod metodes, kas pārbauda, vai tā to patiešām mainīja un cik lielā mērā. Gan izmaksu un ieguvumu un izmaksu efektivitātes analīzei (sk. tēmu 2.2 — Sociālo izmaksu un ieguvumu un izmaksu efektivitātes analīze), gan sociālā ieguldījumu atdevei (sk. tēmu 2.3 — Sociālā ieguldījumu atdeve un ietekmes mērīšana) vajag aizstāvamu efekta lielumu; šajā tēmā ir tas, no kurienes šis lielums nāk, vai tas, kur uzzināt, ka jau esošais skaitlis nespēj izturēt tam uzlikto svaru.

Likmes nav tikai finansiālas. Valdība, kas paplašina neefektīvu programmu, jo kļūdains izvērtējums to parādīja kā efektīvu, ir iztērējusi naudu un, bieži vēl sliktāk, izstūmusi patiesi efektīvu alternatīvu, kas nekad nedabūja iespēju; valdība, kas atceļ efektīvu programmu, jo naivs salīdzinājums to parādīja kā nederīgu, ir iznīcinājusi vērtību, ko labāk projektēts izvērtējums būtu pasargājis. Pareiza cēloņsakarības identifikācija un zināšana, kad to pareizi nevar, pati ir publiskās vērtības kompetence, nevis speciālista blakus interese.

## Pamatjēdzieni

**Cēloņsakarības secinājumi** (causal inference) ir statistikas nozare, kas noskaidro, vai un cik lielā mērā viena mainīgā izmaiņa rada citas izmaiņu, atšķirībā no tā, ka abi mainīgie vienkārši kustas kopā. Tā dod konceptuālo pamatu — kontrafaktuālu spriešanu, apstrādes un kontroles valodu, konkrētu cēloņsakarības apgalvojuma apdraudējumu katalogu —, uz ko balstās katra šīs tēmas metode. Vikipēdija: [Causal inference](https://en.wikipedia.org/wiki/Causal_inference).

**Kontrafakts** ir rezultāts, ko cilvēks vai vienība būtu piedzīvojis, ja nebūtu saņēmis programmu, un tas ir centrālais, nenovērojamais lielums, ko katra cēloņsakarības metode cenšas tuvināt: var vērot, kas notika ar dalībnieku, bet nekad, kas būtu noticis ar to pašu cilvēku bez palīdzības. Katra tālāk aprakstītā metode ir cita stratēģija ticama šī trūkstošā novērojuma aizstājēja veidošanai. **Rubina cēloņsakarības modelis**, ko galvenokārt izstrādājis statistiķis Donalds Rubins, to formalizē kā „potenciālo iznākumu“ ietvaru: katrai vienībai ir potenciālais iznākums ar apstrādi un bez tās, un cēloņsakarības efekts ir to starpība, no kuriem novēro tikai vienu. Vikipēdija: [Rubin causal model](https://en.wikipedia.org/wiki/Rubin_causal_model).

**Sajaukšanās** (confounding) rodas, kad trešais faktors ietekmē gan to, vai vienība saņem programmu, gan rezultātu, ko programmai jāmaina, liekot izskatīties, ka programma izraisīja efektu, ko patiesībā radīja sajaucošais faktors. Motivācija, iepriekšējās spējas, vietējie ekonomiskie apstākļi un mājsaimniecības labklājība ir atkārtoti sajaucēji publisko programmu izvērtēšanā, jo tie regulāri ietekmē gan to, kas pakalpojumu izmanto, gan to, kā šim cilvēkam vai vietai klājas pēc tam. Vikipēdija: [Confounding](https://en.wikipedia.org/wiki/Confounding).

**Atlases novirze** ir īpašs sajaukšanās gadījums, kas rodas no tā, kā dalībnieki vispār nonāk apstrādes grupā — pašatlase, darbinieku nosūtījums vai atbilstības noteikumi —, tā ka apstrādātās un neapstrādātās grupas sistemātiski atšķiras jau pirms programma tās skar. Nodarbinātības programma, kurā piesakās tikai motivētākie darba meklētāji, izskatīsies efektīva, pat ja nedara neko, jo salīdzināšanas grupa nekad nebija godīgs aizstājējs tam, ko dalībnieki būtu darījuši bez palīdzības. Vikipēdija: [Selection bias](https://en.wikipedia.org/wiki/Selection_bias).

**Korelācija nenozīmē cēloņsakarību** ir vispārējais brīdinājums, ko šī tēma iedarbina: divi mainīgie, kas kustas kopā, ir savienojami ar to, ka viens izraisa otru, ar pretējo, ar kopīgu cēloni vai ar sakritību, un modelis vien tos nevar atšķirt. Saldējuma pārdošana un slīkšanas nāves abas katru vasaru pieaug, nevienai neizraisot otru, jo abas dzen silts laiks; publisko programmu izvērtēšana ir pilna ar smalkākām šī paša slazda versijām. Vikipēdija: [Correlation does not imply causation](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation).

**Randomizēts kontrolēts pētījums** (RCT), politikas izvērtēšanas literatūrā saukts par **randomizētu izvērtējumu**, atbilstošās vienības nejauši piešķir apstrādes grupai, kas saņem programmu, un kontroles grupai, kas nesaņem, tā ka vidēji abas grupas atšķiras tikai ar to, vai tās apstrādātas. Nejaušināšana ir spēcīga, jo sajaukšanos atrisina vienā reizē: tā līdzsvaro gan izmērāmos, gan neizmērāmos sajaucējus, nevajagot tos iepriekš nosaukt. Vikipēdija: [Randomized controlled trial](https://en.wikipedia.org/wiki/Randomized_controlled_trial).

**Atšķirību atšķirības** (difference-in-differences, DiD) salīdzina rezultātu izmaiņu laikā apstrādātajai grupai ar izmaiņu tajā pašā periodā salīdzināšanas grupai, kas programmu nesaņēma, pieņemot, ka bez programmas abas grupas būtu sekojušas paralēlām tendencēm. Tā ir darba zirga metode, kad programma vienu jurisdikciju sasniedza agrāk nekā citu un nejaušināšana nekad nebija iespēja, jo tā var izmantot ikdienā vāktus administratīvos datus, nevis īpaši veidotu pētījumu. Vikipēdija: [Difference in differences](https://en.wikipedia.org/wiki/Difference_in_differences).

**Regresijas pārtrauktības dizains** (regression discontinuity design, RDD) izmanto programmas noteikumu, kas apstrādi piešķir, kad izmērīts rādītājs šķērso fiksētu robežu, — pabalsts, kas sākas tieši pie ienākumu sliekšņa, papildnodarbība skolēniem, kas saņēmuši tikai nedaudz zem ieskaites atzīmes, — un salīdzina rezultātus vienībām tieši virs un tieši zem tās, kas citādi ir līdzīgas. Tā kā šaurā joslā ap robežu tas, kurā pusē vienība nonāk, faktiski ir patvaļīgs, salīdzinājums tuvina lokālu randomizētu eksperimentu, nevienam neko nerandomizējot. Vikipēdija: [Regression discontinuity design](https://en.wikipedia.org/wiki/Regression_discontinuity_design).

**Instrumentālo mainīgo (IV) novērtēšana** izmanto trešo mainīgo, „instrumentu“, kas ietekmē programmas izmantošanu, bet tieši rezultātu neietekmē, izņemot caur šo izmantošanu, lai atfiltrētu apstrādes un rezultāta sakarības daļu, ko citādi piesārņotu sajaukšanās. Klasisks publiskās politikas instruments ir attālums līdz iestādei vai loterijā piešķirta vieta, kas maina līdzdalību, pats neizraisot rezultātu; metodes grūtību lielākā daļa ir aizstāvēt, ka instruments rezultātu ietekmē tikai caur programmu. Vikipēdija: [Instrumental variables estimation](https://en.wikipedia.org/wiki/Instrumental_variables_estimation).

**Dabisks eksperiments** ir situācija, kas rodas no politikas, ģeogrāfijas vai apstākļiem, nevis pētnieka dizaina, kurā daži cilvēki ir pakļauti programmai un salīdzināmi citi nav, it kā eksperiments būtu veikts, nevienam to neveicot. Politikas maiņa, kas stājas spēkā ar dzimšanas datuma robežu, robeža, kas gandrīz identiskas mājsaimniecības ieliek dažādās jurisdikcijās, vai loterija, kas normē pārlieku pieprasītu vietu, ir dabiski eksperimenti, ko pēc tam var analizēt ar RDD, IV vai DiD. Vikipēdija: [Natural experiment](https://en.wikipedia.org/wiki/Natural_experiment).

**Hotorna efekts** apzīmē risku, ka cilvēki maina uzvedību vienkārši tāpēc, ka zina, ka tiek novēroti, neatkarīgi no programmas faktiskā satura, kas var uzpūst novērtēto efektu, ja kontroles grupa netiek novērota ar tādu pašu intensitāti, — pati mērīšana var kļūt par apstrādes daļu. Vikipēdija: [Hawthorne effect](https://en.wikipedia.org/wiki/Hawthorne_effect).

**Statistiskā jauda** ir varbūtība, ka izvērtējums atklās noteikta lieluma patiesu efektu, ja tāds ir, galvenokārt atkarīga no izlases lieluma, meklētā efekta lieluma un tā, cik daudz rezultāti variē grupās. Vājas jaudas izvērtējums, kas neatrod „būtisku efektu“, bieži nav parādījis, ka programma neko nedara; tas parādījis, ka izvērtējums bija par mazu, lai pateiktu vienu vai otru, — atšķirība, ko līderi bieži palaiž garām spiedienā nonākt pie sprieduma. Vikipēdija: [Power (statistics)](https://en.wikipedia.org/wiki/Power_(statistics)).

## Labākā prakse

1. **Izvērtējuma dizainu izlemiet pirms programmas sākšanas, ne pēc tās.** Randomizētu izvērtējumu, pakāpenisku ieviešanu, kas der atšķirību atšķirībām, vai atbilstības slieksni, kas der regresijas pārtrauktības dizainam, iebūvēt no sākuma ir daudz vieglāk nekā piemontēt, kad izpilde jau sākta ad hoc.
2. **Katrā izvērtējuma uzdevumā skaidri nosauciet kontrafaktu.** Vienā teikumā pierakstiet, ar ko salīdzināt dalībniekus, — bez programmas vispār, ar iepriekšējo programmu, ar citu intervenci —, jo nenosauktā kontrafaktā parasti slēpjas asākie izvērtējumu strīdi.
3. **Vienkāršu salīdzinājumu „pirms un pēc“ uzskatiet par sākotnēju hipotēzi, nekad par secinājumu.** Rezultāti dreifē daudzu ar programmu nesaistītu iemeslu dēļ — ekonomikas cikls, sezonālie efekti, citas vienlaikus īstenotas politikas izmaiņas —, un „pirms un pēc“ dizains nevar atdalīt programmas devumu no tiem.
4. **Metodi pieskaņojiet noteikumam, kas faktiski piešķīra programmu, nevis metodei, ko vislabāk pazīstat.** Loterijā normēta programma prasa randomizēta izvērtējuma loģiku, pat ja to nekad nesaucat par pētījumu; programma, ko piešķir pēc punktu sliekšņa, prasa regresijas pārtrauktības dizainu; programma, kas vienās teritorijās ieviesta agrāk, prasa atšķirību atšķirības.
5. **Rezultātu mērījumus un analīzes plānu reģistrējiet iepriekš, pirms skatāties rezultātus.** Izlemt, kurš rezultāts skaitās „panākums“, kad redzēts, kurš izkustējās, ir labi dokumentēts ceļš uz maldīgiem pozitīviem rezultātiem, un iepriekšreģistrācija ir standarta aizsardzība.
6. **Izvērtējuma jaudu rēķiniet mazākajam efektam, kas vēl attaisnotu programmas izmaksas, nevis ērtībai.** Par mazs izvērtējums, lai atklātu politikai nozīmīgu efektu, dos neinformatīvu „būtiskas atšķirības nav“ rezultātu, ko nepareizi izlasa kā neveiksmes pierādījumu.
7. **Ziņojiet salīdzināšanas grupas raksturlielumus līdzās apstrādes grupai, ne tikai virsraksta efektu.** Ticams izvērtējums ļauj skeptiskam lasītājam pārbaudīt, ka grupas pirms apstrādes bija līdzīgas; izvērtējums, kas to slēpj, liek lasītājam līdzsvaru pieņemt uz ticību.
8. **Izvērtējumu pasūtiet no avota, kas neatkarīgs no izpildes komandas, vai, ja nevarat, norobežojiet analīzi.** Komandai, kam ir interese programmas panākumos, ir strukturāls, bieži neapzināts, stimuls neviennozīmīgus pierādījumus iztulkot programmas labā.
9. **Katrā ziņojumā atdaliet statistisko būtiskumu no praktiskā un fiskālā būtiskuma.** Precīzi novērtēts sīks efekts un neprecīzi novērtēts liels efekts ir atšķirīgi secinājumi, kas prasa atšķirīgus lēmumus, un abu sabrucināšana „būtiski“ vai „nebūtiski“ izdzēš atšķirību, kas finansējuma lēmumam patiesībā vajadzīga.
10. **Izvērtēšanai projektēšanas posmā paredziet fiksētu programmas izmaksu daļu, nevis to, kas paliek pāri.** Programma, kas pietiekami liela publiskajai vērtībai, parasti ir pietiekami liela ticama ietekmes izvērtējuma finansēšanai, un izvērtēšanas uzskatīšana par neobligātu ir veids, kā vāji pierādījumi kļūst par ikdienu.
11. **Nulles un negatīvus rezultātus publicējiet ar tādu pašu redzamību kā pozitīvus.** Pasūtīšanas vide, kas publisko tikai veiksmīgus izvērtējumus, rada atlases novirzi pašā publicēto pierādījumu bāzē, novirzot visu vēlāko „kas darbojas“ spriedumu uz optimismu.
12. **Katru pabeigtu izvērtējumu nododiet plašākajā pierādījumu bāzē, ko uztur jūsu sektors, ne tikai savā arhīvā.** Viens izvērtējums, lai cik labi projektēts, ir viens datu punkts; sistemātiska sintēze pār daudziem ir tas, kas programmas secinājumu pārvērš pārnesamās zināšanās (sk. tēmu 2.6 — Pierādījumu sintēze un kas darbojas).

## Jautājumi, ko pārrunāt ar komandu

**Ar kādu kontrafaktu mēs šo programmu patiesībā salīdzinām, un vai to esam skaļi pateikuši?** Katrs ietekmes apgalvojums ietver salīdzinājumu, bet komandas to bieži atstāj netiešu, ļaujot „šis darbojās“ klusi slīdēt starp „labāk par neko“, „labāk nekā darījām iepriekš“ un „labāk par labāko alternatīvu, ko varējām finansēt“. Palūdziet izvērtēšanas vadītājam kontrafaktu nosaukt vienā vienkāršas valodas teikumā, tad pārbaudiet, vai esošie pierādījumi patiešām atbalsta apgalvojumu par šo konkrēto salīdzinājumu. Ja godīgais kontrafakts ir „mēs nezinām, kas citādi būtu noticis“, pašreizējo ietekmes apgalvojumu uzskatiet par hipotēzi, nevis secinājumu, un apspriediet, kas vajadzīgs šīs plaisas aizvēršanai.

**Vai cilvēki vai vietas, kas izmantoja programmu, varētu sistemātiski atšķirties no tiem, kas neizmantoja, veidos, kas ietekmētu arī rezultātu?** Šis ir atlases novirzes jautājums, un to ir vērts uzdot pat tad — īpaši tad —, kad atbilde šķiet acīmredzami „nē“. Motivācija, iepriekšējie apstākļi, vietējā kapacitāte un darbinieku nosūtījumu paradumi ir izplatīti slēpti atšķirību avoti, kas rada maldinošu ietekmes novērtējumu pat ar lielu, rūpīgi izskatīgu izlasi. Ja komanda nespēj aprakstīt, kā dalībnieki nonāca programmā, tā nevar to izslēgt, un šai plaisai vajadzētu jūs satraukt vairāk nekā mazam izlases lielumam.

**Vai mūsu izvērtējuma dizains bija iebūvēts programmā vai piemontēts pēc tam, un cik tas mums maksāja?** Randomizēts izvērtējums, pakāpeniska ieviešana vai punktu atbilstības slieksnis ir daudz lētāki un ticamāki, ja plānoti pirms sākšanas, nevis rekonstruēti no tā, kādi administratīvie dati gadījās saglabāties. Pajautājiet, kādi izvērtējuma dizaina varianti tika apsvērti programmas projektēšanas posmā, un, ja neviens, uzskatiet to par procesa plaisu, kas jāaizver pirms nākamās programmas, ne tikai par šīs ierobežojumu. Apspriediet, kādiem datiem jāeksistē no pirmās dienas, lai nākamā lielā programma atbalstītu ticamu cēloņsakarības novērtējumu.

**Vai mūsu izlase ir pietiekami liela, lai atklātu zināšanas vērtu efektu, un vai mēs atpazītu vājas jaudas „efekta nav“ secinājumu, ja to redzētu?** Izvērtējums, kas ziņo par statistiski nebūtisku efektu, dažkārt pareizi saka, ka programma nedarbojas, un dažkārt tikai to, ka izvērtējums bija par mazu, lai saskatītu patiesi esošu efektu. Palūdziet analītiķiem nosaukt minimālo efekta lielumu, kura atklāšanai izvērtējums bija pietiekami jaudīgs, un salīdziniet to ar efektu, kas patiesībā attaisnotu programmas izmaksas. Ja šie divi skaitļi atrodas tālu viens no otra, „efekta nav“ secinājums var būt neinformatīvs, nevis apsūdzošs, un komandai tas skaidri jāpasaka, nevis jāļauj klusēšanu izlasīt kā neveiksmi.

**Kurš profesionāli vai reputācijas ziņā gūst, ja izvērtējums atgriežas pozitīvs, un vai tas maina, cik daudz neatkarīgas pārbaudes tam vajag?** Tā nav apsūdzība negodīgumā; tā ir atziņa, ka cilvēki, kas programmu projektējuši vai īsteno, strukturāli biežāk neviennozīmīgus rezultātus iztulko labvēlīgi, bieži nepamanot. Apspriediet, vai izvērtējumu pasūtīja, analizēja vai pārskatīja kāds no izpildes komandas neatkarīgs, un, ja ne, kā izskatītos samērīgs norobežojums šāda mēroga programmai. Mērķis ir rezultāts, kam uzticētos arī skeptiskākais finansētājs, ne tikai tāds, ko komandai ērti aizstāvēt.

**Ja šī izvērtējuma secinājums ir stabils, ko mēs faktiski darītu citādi, un vai esam gatavi to darīt?** Izvērtējums, kas pasūtīts, bet nekad nav domāts lēmuma maiņai, ir nokrituši izdevumi pienācīgas rūpības tērpā, un šo risku ir vērts nosaukt pirms rezultātu saņemšanas, ne pēc. Iepriekš apspriediet, ko attaisnotu spēcīgs pozitīvs secinājums (paplašināšanu un cik lielu) un ko izraisītu nulles vai negatīvs secinājums (pārprojektēšanu vai atcelšanu un kādā termiņā). Ja neviens telpā to nespēj atbildēt pirms rezultātu redzēšanas, izvērtējums var pildīt leģitimitātes, nevis lēmuma funkciju, un par to ir vērts būt godīgam (sk. tēmu 2.1 — Publiskās vērtības rezultātu kartes un rezultātu ietvari).

## Praksē: publiskās vērtības piemērs

Izdomāta ilustrācija. Vidēja lieluma nenosauktas valsts Nodarbinātības pakalpojumu ministrija gadu ilgi izmēģināja intensīvu konsultēšanas pakalpojumu ilgstošiem bezdarbniekiem līdzās esošajam standarta pakalpojumam. Izmēģinājuma beigās iekšējs ziņojums salīdzināja grupu, kas saņēma intensīvo konsultēšanu, ar visiem pārējiem, kas tajā pašā periodā izgāja no bezdarba: konsultētajai grupai sešos mēnešos darbā iekārtošanās rādītājs bija 38 %, pret 24 % pārējiem lietu klientiem. Ministriem teica, ka programma „darbojas“, un uz priekšu tika virzīts biznesa pamatojums tās ieviešanai visā valstī.

Pirms finansējuma apstiprināšanas finanšu komiteja uzdeva vienkāršu jautājumu: kā darba meklētāji vispār bija nonākuši konsultētajā grupā? Atbilde izrādījās ārkārtīgi svarīga. Lietu vadītāji konsultēšanas izmēģinājumā bija nosūtījuši darba meklētājus, kurus uzskatīja par „visticamāk ieguvējiem“, labi iecerētu šķirošanas lēmumu, kas faktiski jau no sākuma apstrādei bija atlasījis darbam gatavāku grupu. 38 % pret 24 % salīdzinājumu bija piesārņojusi tieši tā atlases novirze, par ko šī tēma brīdina: pilnīgi iespējams, ka konsultētā grupa būtu pārspējusi pārējos pat bez jebkādas konsultēšanas.

Nevis uz šī salīdzinājuma pamata apstiprinot vai noraidot ieviešanu, ministrijas izvērtēšanas struktūrvienība ierosināja otro posmu ar loteriju. Pieprasījums pēc konsultēšanas jau pārsniedza pieejamo vietu skaitu, tāpēc struktūrvienība nejauši sadalīja vietas starp vienlīdz atbilstošiem pretendentiem un salīdzināja darbā iekārtošanās rādītājus starp loterijas uzvarētājiem un zaudētājiem — randomizēta izvērtējuma loģikas lietojums, nevienam neliedzot pakalpojumu, ko viņš citādi būtu saņēmis. Pēc divpadsmit mēnešiem loterijas salīdzinājums parādīja mazāku, bet reālu efektu: 9 procentpunktu uzlabojumu iekārtošanā sešos mēnešos, nevis 14 punktu starpību, ko bija liekis saprast sākotnējais salīdzinājums. Ministrija izmantoja loterijā balstīto novērtējumu kopā ar pašas izmaksu datiem, lai izveidotu aizstāvamu izmaksu efektivitātes pamatojumu (sk. tēmu 2.2 — Sociālo izmaksu un ieguvumu un izmaksu efektivitātes analīze) paplašinātai, bet resursu ierobežotai ieviešanai, nevis lielākai, neīstenojamai paplašināšanai, ko būtu attaisnojis kļūdainais sākotnējais salīdzinājums.

## Četru sektoru skatījumi

### Vietējā pārvalde

Vietējās varas parasti īsteno daudzas mazas un vidējas, nevis dažas ļoti lielas programmas, kas īpaši veidotus randomizētus izvērtējumus padara dārgus attiecībā pret programmas mērogu un virza vietējos izvērtētājus uz kvazieksperimentālām metodēm, kas atkārtoti izmanto jau vāktus administratīvos datus, — atšķirību atšķirības starp pakalpojumu teritorijām, kas izmaiņu pieņēma dažādos laikos, vai regresijas pārtrauktības dizainu ap vietēju atbilstības slieksni. Robežu un jurisdikciju atšķirības, kas citur būtu traucēklis, bieži ir vietējā izvērtētāja labākais dabiskais eksperiments, jo divi kaimiņu pagasti vai rajoni var atšķirties politikā, bet būt līdzīgi vairumā citu ziņu.

### Valsts pārvalde

Valstu valdībām ir mērogs, lai finansētu īpaši veidotus randomizētus izvērtējumus, un administratīvo datu kopas, bieži sasaistītas starp nodokļu, pabalstu, veselības un izglītības reģistriem, lai ar zemām robežizmaksām veiktu ticamus kvazieksperimentālus dizainus. Šajā mērogā parasti atrodas arī „kas darbojas“ izvērtēšanas darba grupas un centralizētas izvērtēšanas vadlīnijas, piemēram, finanšu ministrijas standarta izvērtēšanas rokasgrāmata, jo tikai valsts pārvalde var attaisnot pastāvīgas izvērtēšanas infrastruktūras un kopīga metodiskā standarta fiksētās izmaksas daudzos departamentos.

### Sociālais sektors un bezpeļņas organizācijas

Bezpeļņas un nevalstiskajām organizācijām reti ir izlases lielums vai budžets, kas vajadzīgs labi jaudīgam randomizētam izvērtējumam, un to programmas bieži mainās adaptīvi, reaģējot uz pirmās līnijas darbinieku novēroto, kas sarežģī jebkuru dizainu, kas pieņem stabilu, labi definētu apstrādi. Partnerība ar akadēmisku pētniecības grupu vai specializētu izvērtēšanas starpnieku, tādu, kāds izaudzis ap randomizēto izvērtējumu kustību starptautiskajā attīstībā, bieži ir vienīgais reālais ceļš uz stingru cēloņsakarības novērtējumu, un finansētāji arvien biežāk tieši šādu ārēju partnerību prasa, pirms apņemas daudzgadu grantus.

### Daudzpusējās un starptautiskās organizācijas

Daudzpusējas institūcijas finansē programmas daudzās valstīs ar atšķirīgām datu sistēmām, administratīvo kapacitāti un ētikas pārskatīšanas normām, kas standartizētas cēloņsakarības metodes padara grūtāk vienādi piemērojamas, bet arī rada dabisku starpvalstu variāciju, kas pati var kļūt par dabisku eksperimentu, kad politiku dažas dalībvalstis pieņem agrāk par citām. Attīstības ekonomikas randomizētie izvērtējumi šajā mērogā ir bijuši īpaši ietekmīgi, radot pierādījumus, kas veidojuši starptautiskā attīstības finansējuma sadali, bet tiem ir arī dokumentēts ārējās derīguma neveiksmes risks: rezultāts, kas ir spēkā pētītajā valstī un kontekstā, automātiski nepārceļas uz citu, — atruna, ko daudzpusējo programmu dizains pārāk bieži aizklāj.

## Biežākās kļūdas

**Naivais „pirms un pēc“.** Programmu vērtē tikai, salīdzinot rezultātus pirms sākšanas ar rezultātiem pēc, bez salīdzināšanas grupas vispār, tāpēc jebkuru jau notiekošu tendenci — ekonomikas atveseļošanos, demogrāfisku pārmaiņu, atsevišķu politikas maiņu — nepareizi piedēvē programmai. Izmaksas ir pārliecinošs cēloņsakarības stāsts, kas būvēts uz dizaina, kurš faktiski nevar atšķirt programmas efektu no visa cita, kas notika tajā pašā laikā.

**Atlases novirze, kas sajaukta ar programmas efektu.** Dalībniekus, kas izvēlējās pievienoties vai tika nosūtīti, jo šķita, ka viņiem izdosies, salīdzina ar visiem pārējiem, radot ietekmes novērtējumu, kas patiesībā mēra, ko programma piesaistīja, nevis ko tā ar viņiem izdarīja. Izmaksas ir paplašināta programma, kas izskatās mazāk efektīva, dažkārt daudz mazāk, tiklīdz sasniedz mazāk pašatlasītus iedzīvotājus.

**Vājas jaudas izvērtējums, kas ziņots kā nulles secinājums.** Mazs izmēģinājums neatrod „statistiski būtisku efektu“, un to izlasa kā pierādījumu, ka programma nedarbojas, kamēr izlase patiesībā bija par mazu, lai atklātu nozīmīga lieluma efektu. Izmaksas ir abos virzienos: patiesi efektīvu programmu var atcelt, balstoties pierādījumos, kas nekad nebija spējīgi parādīt, ka tā darbojas, vai resursi pāriet uz lielāku pētījumu, kas nebūtu bijis vajadzīgs, ja sākotnējam uzdevumam būtu pareizi aprēķināta jauda.

**Lokāla novērtējuma pārnešana ārpus tā konteksta.** Regresijas pārtrauktības dizains pareizi novērtē efektu vienībām atbilstības robežas tuvumā, un instrumentālo mainīgo novērtējums pareizi novērtē efektu vienībām, kuru apstrādes statusu instruments patiešām mainīja, bet abus secinājumus pēc tam piemēro visai populācijai, it kā novērtējums būtu spēkā visur. Izmaksas ir politika, kas paplašināta, balstoties skaitlī, kas patiess bija tikai lokāli.

**Izvērtēšana kā teātris.** Izvērtējumu pasūta, lai radītu pierādījumos balstītas lēmumu pieņemšanas iespaidu, bet lēmums faktiski jau pieņemts, un neviens ticams secinājums to nebūtu mainījis. Izmaksas ir izniekots izvērtēšanas budžets un, graujošāk, lēna uzticēšanās erozija pašai izvērtēšanai, kad darbinieki pamana, ka rezultāti nekad šķietami nemaina iznākumus.

## Brieduma modelis

| Apakšdimensija | Ierosināšana | Attīstīšana | Standartizēšana | Pārvaldīšana | Orķestrēšana |
|---|---|---|---|---|---|
| Izvērtējuma dizaina izvēle attiecībā pret programmas dizainu | Izvērtējums, ja vispār, ir pēcdoma, kad izpilde sākusies | Dažas komandas dizaina variantus apsver neformāli, nekonsekventi | Standarta lēmuma ceļvedis programmas veidu pieskaņo izvērtēšanas metodei | Dizaina izvēles pārskata un apstiprina pirms sākšanas visā organizācijā | Dizaina standartus dala un salīdzina ar līdzīgām organizācijām |
| Atlases un sajaukšanās risināšana | Salīdzina, nepievēršot uzmanību grupu atšķirībām | Dažāda informētība par atlases novirzi, risināta ad hoc | Standarta apstrādes un salīdzināšanas grupu salīdzināmības pārbaudes | Salīdzināmību neatkarīgi auditē pirms rezultātu pieņemšanas | Atlases risināšanas metodes atklāti dala un uzlabo ar līdzīgiem |
| Statistiskā jauda un izlases plānošana | Izlases lielumu nosaka ērtība, nevis meklētā efekta lielums | Jaudu dažkārt apspriež, bet reti formāli aprēķina | Jaudas aprēķini ir obligāta katra izvērtēšanas plāna daļa | Vājas jaudas izvērtējumus atzīmē un vai nu nostiprina, vai pārformulē | Jaudas standartus saskaņo saistītu programmu portfelī |
| Secinājumu neatkarība un caurskatāmība | Izvērtējumus veic un iztulko tikai izpildes komanda | Iekšējs recenzents reizēm pārbauda secinājumus | Neatkarīga pārskatīšana vai norobežošana ir standarts lieliem izvērtējumiem | Neatkarīgus pozitīvus un negatīvus secinājumus publicē regulāri | Neatkarīgu izvērtēšanas kapacitāti apvieno vai dala starp organizācijām |
| Izvērtējumu secinājumi lēmumos | Secinājumus rada, bet pēc lēmuma reti pārskata | Secinājumi dažkārt informē vēlākās budžeta kārtas | Noteikts process virza secinājumus finansējuma un paplašināšanas lēmumos | Lēmumus izseko pret secinājumiem un atšķirības paskaidro | Secinājumi baro kopīgu starporganizāciju pierādījumu bāzi (sk. tēmu 2.6 — Pierādījumu sintēze un kas darbojas) |

## Kontrolsaraksts

- [ ] Katra liela programmas izvērtējuma kontrafakts nosaukts vienā vienkāršas valodas teikumā.
- [ ] Noskaidrots, kā dalībnieki nonāca apstrādes grupā, un izvērtēts, vai šis process pats varētu skaidrot rezultātu atšķirību.
- [ ] Izvērtēšanas metode (randomizēts izvērtējums, atšķirību atšķirības, regresijas pārtrauktības dizains, instrumentālie mainīgie vai dabisks eksperiments) pieskaņota faktiskajam piešķiršanas noteikumam, kur vien iespējams, pirms izpildes.
- [ ] Aprēķināta statistiskā jauda, kas vajadzīga mazākā efekta atklāšanai, kurš attaisnotu programmas izmaksas.
- [ ] Rezultātu mērījumi un analīzes plāns iepriekš reģistrēti pirms rezultātu redzēšanas.
- [ ] Apstrādes un salīdzināšanas grupu salīdzināmība ziņota līdzās virsraksta efektam.
- [ ] Izvērtējumu pasūtījusi vai pārskatījusi funkcija, kas neatkarīga no izpildes komandas.
- [ ] Katrā lēmējiem adresētā ziņojumā statistiskais būtiskums nošķirts no fiskālā un praktiskā.
- [ ] Projektēšanas posmā izvērtēšanai paredzēta fiksēta programmas izmaksu daļa.
- [ ] Nulles un negatīvie secinājumi publicēti ar tādu pašu redzamību kā pozitīvie.
- [ ] Pārbaudīts, vai pozitīvs lokāls novērtējums (no regresijas pārtrauktības dizaina vai instrumentālajiem mainīgajiem) netiek pārnests ārpus faktiski aptvertās populācijas.
- [ ] Pabeigtie izvērtējumi virzīti plašākajā sektora pierādījumu bāzē, ne tikai savā arhīvā.

## Galvenie avoti

Šīs tēmas metodiskais kodols balstās lietišķās ekonometrijas tradīcijā, kas saistīta ar Džošuu D. Angristu un Jērnu Štefanu Pišķi, un Donalda Rubina formalizētajā potenciālo iznākumu ietvarā. Randomizēto izvērtējumu kustība publiskajā politikā un attīstības ekonomikā, saistīta ar Abdula Latifa Džamīla Nabadzības rīcības laboratoriju (J-PAL) un tās akadēmisko tīklu, dod lielu daļu sektoru skatījumos minētās lietišķās prakses. Valdības izvērtēšanas standarti balstās Lielbritānijas Finanšu ministrijas Magenta Book vadlīnijās, un pierādījumu sintēzes prakse balstās Kempbela sadarbības standartos sistemātiskai pārskatīšanai sociālajā politikā (sk. tēmu 2.6 — Pierādījumu sintēze un kas darbojas).

## References

1. Causal inference — Wikipedia — https://en.wikipedia.org/wiki/Causal_inference
2. Randomized controlled trial — Wikipedia — https://en.wikipedia.org/wiki/Randomized_controlled_trial
3. Difference in differences — Wikipedia — https://en.wikipedia.org/wiki/Difference_in_differences
4. Regression discontinuity design — Wikipedia — https://en.wikipedia.org/wiki/Regression_discontinuity_design
5. Instrumental variables estimation — Wikipedia — https://en.wikipedia.org/wiki/Instrumental_variables_estimation
6. Natural experiment — Wikipedia — https://en.wikipedia.org/wiki/Natural_experiment
7. Correlation does not imply causation — Wikipedia — https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation
8. Confounding — Wikipedia — https://en.wikipedia.org/wiki/Confounding
9. Selection bias — Wikipedia — https://en.wikipedia.org/wiki/Selection_bias
10. Rubin causal model — Wikipedia — https://en.wikipedia.org/wiki/Rubin_causal_model
11. Hawthorne effect — Wikipedia — https://en.wikipedia.org/wiki/Hawthorne_effect
12. Power (statistics) — Wikipedia — https://en.wikipedia.org/wiki/Power_(statistics)
13. J-PAL (Abdul Latif Jameel Poverty Action Lab) — Massachusetts Institute of Technology — https://www.povertyactionlab.org/
14. Impact Evaluation in Practice — Paul J. Gertler, Sebastian Martinez, Patrick Premand, Laura B. Rawlings, and Christel M. J. Vermeersch, World Bank — https://www.worldbank.org/en/programs/sief-trust-fund/publication/impact-evaluation-in-practice
15. Mostly Harmless Econometrics: An Empiricist's Companion — Joshua D. Angrist and Jörn-Steffen Pischke, Princeton University Press — https://press.princeton.edu/books/paperback/9780691120355/mostly-harmless-econometrics
16. The Magenta Book — HM Treasury — https://www.gov.uk/government/publications/the-magenta-book
17. Campbell Collaboration — Campbell Collaboration — https://www.campbellcollaboration.org/
18. What Works Network — UK Cabinet Office — https://www.gov.uk/guidance/what-works-network
