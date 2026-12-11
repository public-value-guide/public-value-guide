# Tema 2.4 — Viešojo sektoriaus ekonometrija ir programų vertinimas

**Programa, davusi geresnį rezultatą nei niekada joje nedalyvavusieji, nėra tas pats teiginys, kaip programa, sukėlusi tą geresnį rezultatą, ir viešųjų pinigų nederėtų ginti pirmuoju teiginiu, kai visi tyliai turi omenyje antrąjį.**

## Kodėl tai svarbu viešajai vertei

Kasmet viešosios institucijos programas atnaujina, plečia ar nutraukia remdamosi rezultatų palyginimu: užimtumo programos dalyviai darbą rado greičiau nei nedalyvavusieji; korepetavimo schemos mokiniai surinko daugiau balų nei nekorepetuoti. Kiekvienas palyginimas kaip aprašymas teisingas, o kaip argumentas pavojingas, nes nė vienas pats nepasako, ar skirtumą sukėlė programa. Į užimtumo programą užsirašantys žmonės dažnai labiau motyvuoti nei neužsirašantys, o korepetavimui atrinkti mokiniai dažnai pasirenkami todėl, kad mokytojas jau tikisi gero atsako. Atotrūkis tarp „veikiamai grupei sekėsi geriau“ ir „poveikis privertė jiems sektis geriau“ yra būtent tas atotrūkis, kurį užpildyti egzistuoja priežastinė išvada.

Tai ne akademinis smulkmeniškumas. Finansų komiteto, prašomo atnaujinti programos finansavimą, netiesiogiai prašoma leisti išleisti viešuosius pinigus priežastiniam teiginiui, nesvarbu, ar kas nors kambaryje ištaria tą žodį. Tema 2.1 davė rezultatų sistemą, nurodančią, ką programa turi pakeisti (žr. temą 2.1 — Viešosios vertės rezultatų suvestinės ir rezultatų sistemos); ši tema duoda metodus, tikrinančius, ar ji iš tiesų tai pakeitė ir kiek. Sąnaudų ir naudos bei sąnaudų efektyvumo analizei (žr. temą 2.2 — Socialinės sąnaudų ir naudos bei sąnaudų efektyvumo analizės) ir socialinei investicijų grąžai (žr. temą 2.3 — Socialinė investicijų grąža ir poveikio matavimas) abiem reikia apginamo efekto dydžio; ši tema yra vieta, iš kur tas efekto dydis atsiranda, arba kur sužinote, kad jūsų turimas skaičius neatlaiko jam užkraunamo svorio.

Statomas ne tik finansinis aspektas. Vyriausybė, išplečianti neveiksmingą programą, nes dėl ydingo vertinimo ji atrodė veiksminga, iššvaistė pinigus ir, dažnai dar blogiau, išstūmė iš tiesų veiksmingą alternatyvą, niekada negavusią galimybės; vyriausybė, nutraukianti veiksmingą programą, nes naivus palyginimas parodė ją nenaudingą, sunaikino vertę, kurią geriau suprojektuotas vertinimas būtų apsaugojęs. Teisingas priežastingumo nustatymas ir žinojimas, kada jo nustatyti neįmanoma, pats yra viešosios vertės kompetencija, o ne specialisto šalutinis pomėgis.

## Pagrindinės sąvokos

**Priežastinė išvada** — statistikos šaka, siekianti nustatyti, ar ir kiek vieno kintamojo pokytis sukelia kito pokytį, skirtingai nuo atvejo, kai du kintamieji tiesiog juda kartu. Ji suteikia konceptualų pagrindą — kontrafaktinį samprotavimą, veikimo ir kontrolės kalbą, konkrečių grėsmių priežastiniam teiginiui katalogą, — kuriuo remiasi visi šios temos metodai. Vikipedija: [Priežastinė išvada](https://en.wikipedia.org/wiki/Causal_inference).

**Kontrafaktinis scenarijus** — rezultatas, kurį asmuo ar vienetas būtų patyręs negavęs programos, ir tai yra pagrindinis, nestebimas dydis, kurį mėgina aproksimuoti kiekvienas priežastinis metodas: galite stebėti, kas nutiko dalyviui, bet niekada, kas būtų nutikę tam pačiam asmeniui be pagalbos. Kiekvienas toliau aprašytas metodas yra skirtinga patikimo to trūkstamo stebėjimo pakaitalo konstravimo strategija. **Rubino priežastinis modelis**, daugiausia išplėtotas statistiko Donaldo Rubino, tai įformina kaip „galimų rezultatų“ sistemą: kiekvienas vienetas turi galimą rezultatą veikiamas ir galimą rezultatą kontrolėje, o priežastinis efektas yra jų skirtumas, iš kurių visada stebimas tik vienas. Vikipedija: [Rubino priežastinis modelis](https://en.wikipedia.org/wiki/Rubin_causal_model).

**Iškraipantis veiksnys** (confounding) atsiranda, kai trečias veiksnys veikia ir tai, ar vienetas gauna programą, ir rezultatą, kurį programa turėtų pakeisti, todėl atrodo, kad programa sukėlė efektą, kurį iš tiesų sukėlė tas veiksnys. Motyvacija, ankstesni gebėjimai, vietos ekonominės sąlygos ir namų ūkio turtas yra pasikartojantys iškraipantys veiksniai viešųjų programų vertinime, nes dažnai veikia ir kas naudojasi paslauga, ir kaip tam žmogui ar vietai sekasi vėliau. Vikipedija: [Iškraipantis veiksnys](https://en.wikipedia.org/wiki/Confounding).

**Atrankos šališkumas** — specifinis iškraipymo atvejis, kylantis iš to, kaip dalyviai apskritai atsiduria veikiamoje grupėje, — savaiminės atrankos, darbuotojų siuntimo ar tinkamumo taisyklių, — taip, kad veikiama ir neveikiama grupės sistemingai skiriasi dar prieš programai jas paliečiant. Užimtumo programa, į kurią užsirašo tik motyvuočiausi darbo ieškantys, atrodys veiksminga, net jei nieko nedaro, nes lyginamoji grupė niekada nebuvo sąžiningas pakaitalas to, ką dalyviai būtų darę be pagalbos. Vikipedija: [Atrankos šališkumas](https://en.wikipedia.org/wiki/Selection_bias).

**Koreliacija nereiškia priežastingumo** — bendras įspėjimas, kurį ši tema paverčia praktika: dviejų kintamųjų judėjimas kartu suderinamas su tuo, kad vienas sukelia kitą, atvirkščiai, bendra priežastimi ar sutapimu, o vien dėsningumas šių negali atskirti. Ledų pardavimai ir skendimo mirtys kasvasar auga, nė vienam nesukeliant kito, nes abu lemia šiltas oras; viešųjų programų vertinime pilna subtilesnių tų pačių spąstų versijų. Vikipedija: [Koreliacija nereiškia priežastingumo](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation).

**Atsitiktinės atrankos kontroliuojamas bandymas** (RCT), politikos vertinimo literatūroje vadinamas **atsitiktinės atrankos vertinimu**, tinkamus vienetus atsitiktinai priskiria veikiamai grupei, gaunančiai programą, ir kontrolinei grupei, jos negaunančiai, kad vidutiniškai grupės skirtųsi tik tuo, ar buvo veikiamos. Atsitiktinumas galingas todėl, kad iškraipymą sprendžia urmu: išlygina ir išmatuojamus, ir neišmatuojamus iškraipančius veiksnius, nereikalaudamas jų iš anksto įvardyti. Vikipedija: [Atsitiktinės atrankos kontroliuojamas bandymas](https://en.wikipedia.org/wiki/Randomized_controlled_trial).

**Skirtumų skirtumas** (DiD) lygina veikiamos grupės rezultatų pokytį laikui bėgant su programos negavusios lyginamosios grupės pokyčiu per tą patį laikotarpį, darant prielaidą, kad be programos abi grupės būtų sekusios lygiagrečiomis tendencijomis. Tai darbinis arkliukas, kai programa vieną jurisdikciją pasiekė anksčiau nei kitą, o atsitiktinė atranka niekada nebuvo įmanoma, nes jis gali naudoti reguliariai renkamus administracinius duomenis, o ne specialiai sukurtą bandymą. Vikipedija: [Skirtumų skirtumas](https://en.wikipedia.org/wiki/Difference_in_differences).

**Regresijos trūkio planas** (RDD) išnaudoja programos taisyklę, priskiriančią poveikį pagal išmatuotą balą, peržengiantį fiksuotą slenkstį, — išmoką, prasidedančią tiksliai ties pajamų riba, taisomąją klasę, skiriamą mokiniams, surinkusiems kiek mažiau už išlaikymo ribą, — ir lygina vienetų, esančių kiek aukščiau ir kiek žemiau, kurie šiaip panašūs, rezultatus. Kadangi siaurame ruože aplink slenkstį, kurioje jo pusėje atsiduria vienetas, iš esmės atsitiktinis, palyginimas aproksimuoja vietinį atsitiktinės atrankos eksperimentą niekam nieko neatsitiktinant. Vikipedija: [Regresijos trūkio planas](https://en.wikipedia.org/wiki/Regression_discontinuity_design).

**Instrumentinių kintamųjų** (IV) įvertinimas naudoja trečią kintamąjį — „instrumentą“, veikiantį dalyvavimą programoje, bet neturintį tiesioginio poveikio rezultatui, išskyrus per dalyvavimą, — kad pašalintų tą poveikio ir rezultato ryšio dalį, kurią kitaip užterštų iškraipymas. Klasikinis viešosios politikos instrumentas — atstumas iki įstaigos ar loterija paskirta vieta, keičianti dalyvavimą pati nesukeldama rezultato; didžiausia metodo sunkybė — apginti, kad instrumentas rezultatą veikia tik per programą. Vikipedija: [Instrumentinių kintamųjų įvertinimas](https://en.wikipedia.org/wiki/Instrumental_variables_estimation).

**Natūralus eksperimentas** — situacija, atsirandanti dėl politikos, geografijos ar aplinkybių, o ne tyrėjo plano, kai vieni žmonės veikiami programos, o panašūs kiti — ne, tarsi eksperimentas būtų įvykęs niekam jo nevykdžius. Nuo gimimo datos slenksčio įsigaliojantis politikos pokytis, beveik tapačius namų ūkius į skirtingas jurisdikcijas padalijanti riba ar loterija, paskirstanti vietas, kurių paklausa viršija pasiūlą, yra natūralūs eksperimentai, kuriuos tada gali analizuoti RDD, IV ar DiD. Vikipedija: [Natūralus eksperimentas](https://en.wikipedia.org/wiki/Natural_experiment).

**Hotorno efektas** įvardija riziką, kad žmonės keičia elgseną vien žinodami esą stebimi, nepriklausomai nuo programos turinio, o tai gali išpūsti įvertintą efektą, jei kontrolinė grupė stebima ne taip intensyviai, — pats matavimo veiksmas gali tapti poveikio dalimi. Vikipedija: [Hotorno efektas](https://en.wikipedia.org/wiki/Hawthorne_effect).

**Statistinė galia** — tikimybė, kad vertinimas aptiks tikrą tam tikro dydžio efektą, jei toks yra; ji daugiausia priklauso nuo imties dydžio, ieškomo efekto dydžio ir rezultatų kintamumo grupėse. Nepakankamos galios vertinimas, neradęs „reikšmingo efekto“, dažnai neparodė, kad programa nieko nedaro; parodė, kad vertinimas buvo per mažas, kad tai būtų galima pasakyti į bet kurią pusę, — skirtumą, kurio vadovai, spaudžiami priimti verdiktą, dažnai nepastebi. Vikipedija: [Statistinė galia](https://en.wikipedia.org/wiki/Power_(statistics)).

## Geriausioji praktika

1. **Vertinimo planą nuspręskite prieš programos paleidimą, o ne po jo.** Atsitiktinės atrankos vertinimą, skirtumų skirtumui tinkantį pakopinį diegimą ar regresijos trūkio planui tinkantį tinkamumo slenkstį daug lengviau įtraukti nuo pradžių, nei pritaikyti jau ad hoc pradėjus teikti.
2. **Kiekvienoje vertinimo užduotyje aiškiai nurodykite kontrafaktinį scenarijų.** Vienu sakiniu užrašykite, su kuo lyginate dalyvius — jokia programa, ankstesne programa, kita intervencija, — nes neišsakytame kontrafakte paprastai slepiasi aštriausi vertinimo ginčai.
3. **Paprastą palyginimą „prieš ir po“ laikykite pradine hipoteze, niekada išvada.** Rezultatai dreifuoja dėl daugybės su jūsų programa nesusijusių priežasčių — ekonomikos ciklo, sezoniškumo, tuo pačiu metu atėjusių kitų politikos pokyčių, — o „prieš ir po“ planas negali atskirti jūsų programos indėlio nuo jų.
4. **Metodą derinkite prie taisyklės, kuri iš tiesų priskyrė programą, o ne prie jums labiausiai pažįstamo metodo.** Loterija paskirstyta programa reikalauja atsitiktinės atrankos vertinimo logikos, net jei jos niekada nevadinsite bandymu; pagal balo slenkstį priskirta programa reikalauja regresijos trūkio plano; vienose vietovėse anksčiau nei kitose įdiegta programa — skirtumų skirtumo.
5. **Rezultatų matus ir analizės planą užregistruokite iš anksto, prieš pamatydami rezultatus.** Nuspręsti, kuris rezultatas laikomas „sėkme“, pamačius, kuris pajudėjo, yra gerai dokumentuotas kelias į klaidingai teigiamus rezultatus, o išankstinė registracija — standartinė gynyba nuo to.
6. **Vertinimo galią skaičiuokite mažiausiam efekto dydžiui, kuris dar pateisintų programos kainą, o ne patogumui.** Per mažas politikai reikšmingam efektui aptikti vertinimas duos neinformatyvų „reikšmingo skirtumo nėra“, kurį neteisingai perskaitys kaip nesėkmės įrodymą.
7. **Greta antraštinio efekto pateikite ir lyginamosios, ir veikiamos grupės savybes.** Patikimas vertinimas leidžia skeptiškam skaitytojui patikrinti, ar grupės prieš poveikį buvo panašios; slepiantis tai verčia tikėti pusiausvyra aklai.
8. **Vertinimą užsakykite iš nuo įgyvendinimo komandos nepriklausomo šaltinio arba, jei negalite, atskirkite analizę.** Programos sėkme suinteresuota komanda turi struktūrinę, dažnai nesąmoningą paskatą dviprasmiškus įrodymus aiškinti programos naudai.
9. **Kiekvienoje ataskaitoje statistinį reikšmingumą atskirkite nuo praktinio ir fiskalinio.** Tiksliai įvertintas mažytis efektas ir netiksliai įvertintas didelis yra skirtingos išvados, reikalaujančios skirtingų sprendimų, o abu sutraukus į „reikšminga“ ar „nereikšminga“, ištrinamas skirtumas, kurio finansavimo sprendimui iš tiesų reikia.
10. **Vertinimo biudžetą projektavimo etape numatykite kaip fiksuotą programos kainos dalį, o ne tai, kas liks.** Programa, pakankamai didelė viešajai vertei, paprastai pakankamai didelė finansuoti patikimą poveikio vertinimą, o laikant vertinimą pasirenkamu, silpni įrodymai tampa rutina.
11. **Nulinius ir neigiamus rezultatus skelbkite taip pat matomai kaip teigiamus.** Užsakymų aplinka, viešinanti tik sėkmingus vertinimus, sukuria atrankos šališkumą pačioje paskelbtų įrodymų bazėje, kreipdama visų vėlesnius „kas veikia“ sprendimus į optimizmą.
12. **Kiekvieną baigtą vertinimą įtraukite į platesnę sektoriaus palaikomą įrodymų bazę, ne tik į savo archyvą.** Vienas vertinimas, kad ir gerai suprojektuotas, yra vienas duomenų taškas; sistemingas daugelio apibendrinimas paverčia programos išvadą perkeliamomis žiniomis (žr. temą 2.6 — Įrodymų sintezė ir kas veikia).

## Klausimai, kuriuos verta aptarti su komanda

**Su kokiu kontrafaktu iš tiesų lyginame šią programą ir ar tai pasakėme garsiai?** Kiekvienas poveikio teiginys numano palyginimą, bet komandos dažnai jį palieka numanomą, leisdamos „tai suveikė“ tyliai slankioti tarp „geriau nei nieko“, „geriau nei darėme anksčiau“ ir „geriau nei geriausia alternatyva, kurią galėjome finansuoti“. Paprašykite vertinimo vadovo kontrafaktą išsakyti vienu aiškia kalba parašytu sakiniu, tada patikrinkite, ar turimi įrodymai iš tiesų palaiko teiginį apie būtent tą palyginimą. Jei sąžiningas kontrafaktas — „nežinome, kas būtų nutikę kitaip“, dabartinį poveikio teiginį laikykite hipoteze, o ne išvada, ir aptarkite, ko reikėtų spragai užpildyti.

**Ar šia programa pasinaudoję žmonės ar vietos galėtų sistemingai skirtis nuo nepasinaudojusių būdais, kurie veiktų ir rezultatą?** Tai atrankos šališkumo klausimas, ir verta jį kelti net tada — ypač tada, — kai atsakymas atrodo akivaizdžiai „ne“. Motyvacija, ankstesnės aplinkybės, vietos pajėgumas ir darbuotojų siuntimo įpročiai yra dažni paslėpti skirtumų šaltiniai, duodantys klaidinantį poveikio įvertį net su didele, kruopščiai atrodančia imtimi. Jei komanda negali aprašyti, kaip dalyviai atsidūrė programoje, šio paaiškinimo atmesti negali, ir ši spraga turėtų jus neraminti labiau nei maža imtis.

**Ar vertinimo planas buvo įtrauktas į programą, ar prikabintas vėliau, ir kiek tai kainavo?** Atsitiktinės atrankos vertinimas, pakopinis diegimas ar balais paremtas tinkamumo slenkstis daug pigesni ir patikimesni suplanuoti prieš paleidimą, nei atkurti iš atsitiktinai išlikusių administracinių duomenų. Paklauskite, kokie vertinimo plano variantai svarstyti programos projektavimo etape, o jei jokie, tai laikykite proceso spraga, užtaisytina prieš kitą programą, ne tik šios ribotumu. Aptarkite, kokie duomenys turėtų egzistuoti nuo pirmos dienos, kad kita svarbi programa galėtų paremti patikimą priežastinį įvertį.

**Ar mūsų imtis pakankamai didelė verto žinoti efektui aptikti ir ar atpažintume nepakankamos galios „efekto nėra“ išvadą?** Statistiškai reikšmingo efekto neradęs vertinimas kartais teisingai sako, kad programa neveikia, o kartais tik tai, kad vertinimas buvo per mažas matyti tikrai esamą efektą. Paprašykite analitikų nurodyti mažiausią efekto dydį, kuriam aptikti vertinimas turėjo galios, ir palyginkite jį su efekto dydžiu, kuris iš tiesų pateisintų programos kainą. Jei šie du skaičiai toli vienas nuo kito, „efekto nėra“ išvada gali būti neinformatyvi, o ne pasmerkianti, ir komanda tai turėtų pasakyti tiesiai, o ne leisti tylą perskaityti kaip nesėkmę.

**Kas profesiškai ar reputacijos požiūriu išlošia, jei vertinimas bus teigiamas, ir ar tai keičia, kiek nepriklausomos priežiūros reikia?** Tai ne nesąžiningumo kaltinimas; tai pripažinimas, kad programą projektavę ar vykdantys žmonės struktūriškai labiau linkę dviprasmiškus rezultatus aiškinti palankiai, dažnai to nepastebėdami. Aptarkite, ar vertinimą užsakė, analizavo ar peržiūrėjo kas nors nepriklausomas nuo įgyvendinimo komandos, o jei ne, koks proporcingas atskyrimas atrodytų tokio dydžio programai. Tikslas — rezultatas, kuriuo pasitikėtų ir jūsų skeptiškiausias finansuotojas, o ne tik kurį patogu ginti jūsų komandai.

**Jei šio vertinimo išvada tvirta, ką iš tiesų darytume kitaip ir ar pasiruošę tai daryti?** Vertinimas, užsakytas, bet niekada neketintas pakeisti sprendimo, yra negrąžinama sąnauda, aprengta rūpestingumu, ir šią riziką verta įvardyti prieš rezultatams pasirodant, o ne po to. Iš anksto aptarkite, ką pateisintų stipri teigiama išvada (plėtrą ir kokiu mastu) ir ką inicijuotų nulinė ar neigiama (perprojektavimą ar atšaukimą ir per kiek laiko). Jei niekas kambaryje negali to atsakyti prieš pamatydamas rezultatus, vertinimas gal atlieka legitimumo, o ne sprendimo funkciją, ir tai verta pripažinti sąžiningai (žr. temą 2.1 — Viešosios vertės rezultatų suvestinės ir rezultatų sistemos).

## Praktikoje: viešosios vertės pavyzdys

Išgalvota iliustracija. Vidutinio dydžio neįvardytos šalies Užimtumo paslaugų ministerija vienus metus bandė intensyvaus ugdomojo konsultavimo paslaugą ilgalaikiams bedarbiams greta esamos standartinės paslaugos. Bandymo pabaigoje vidinė ataskaita palygino intensyvų konsultavimą gavusią grupę su visais kitais tuo pačiu laikotarpiu nedarbą palikusiais: konsultuotosios grupės įsidarbinimo per šešis mėnesius rodiklis buvo 38 %, likusios bylų dalies — 24 %. Ministrams pasakyta, kad programa „suveikė“, ir pateiktas verslo atvejis ją diegti visoje šalyje.

Prieš patvirtindamas finansavimą, finansų komitetas uždavė paprastą klausimą: kaip darbo ieškantys apskritai atsidūrė konsultuojamoje grupėje? Atsakymas pasirodė labai svarbus. Bylų vadybininkai į konsultavimo bandymą buvo siuntę darbo ieškančius, jų manymu, „labiausiai turinčius iš to naudos“ — geranorišką rūšiavimo sprendimą, iš esmės nuo pat pradžių į poveikį atrinkusį labiau pasirengusią dirbti grupę. 38 % prieš 24 % palyginimas buvo užterštas būtent tuo atrankos šališkumu, apie kurį įspėja ši tema: visai tikėtina, kad konsultuojama grupė būtų pranokusi likusią bylų dalį net be jokio konsultavimo.

Užuot patvirtinęs ar atmetęs diegimą pagal tą palyginimą, ministerijos vertinimo padalinys pasiūlė antrą etapą su loterija. Konsultavimo paslaugos paklausa jau viršijo turimas vietas, tad padalinys vietas atsitiktinai paskirstė vienodai tinkamiems pareiškėjams ir palygino loterijos laimėtojų bei pralaimėtojų įsidarbinimo rodiklius — atsitiktinės atrankos vertinimo logiką, neatimant paslaugos nė iš vieno, kuris kitaip ją būtų gavęs. Po dvylikos mėnesių loterijos palyginimas parodė mažesnį, bet tikrą efektą: 9 procentinių punktų įsidarbinimo per šešis mėnesius pagerėjimą, o ne 14 punktų atotrūkį, kurį numanė pradinis palyginimas. Ministerija loterija pagrįstą įvertį kartu su savo sąnaudų duomenimis panaudojo apginamam sąnaudų efektyvumo atvejui sudaryti (žr. temą 2.2 — Socialinės sąnaudų ir naudos bei sąnaudų efektyvumo analizės) mastelį padidintam, bet išteklių ribojamam diegimui, o ne didesniam, neįgyvendinamam plėtimui, kurį būtų pateisinęs ydingas pradinis palyginimas.

## Keturi sektorių požiūriai

### Vietos valdžia

Vietos valdžia paprastai vykdo daug mažų ir vidutinių programų, o ne kelias labai dideles, todėl specialiai kuriami atsitiktinės atrankos vertinimai santykinai brangūs ir vietos vertintojus stumia prie kvazieksperimentinių metodų, panaudojančių jau renkamus administracinius duomenis, — skirtumų skirtumo tarp paslaugų teritorijų, pokytį priėmusių skirtingu laiku, ar regresijos trūkio plano apie vietos tinkamumo slenkstį. Ribų ir jurisdikcijų skirtumai, kitur būtų nepatogumas, vietos vertintojui dažnai yra geriausias natūralus eksperimentas, nes du gretimi rajonai gali skirtis politika ir likti panašūs daugeliu kitų požiūrių.

### Nacionalinė valdžia

Nacionalinės vyriausybės turi mastą finansuoti specialiai kuriamus atsitiktinės atrankos vertinimus ir administracinius duomenų rinkinius, dažnai susietus tarp mokesčių, išmokų, sveikatos ir švietimo įrašų, kad patikimus kvazieksperimentinius planus vykdytų mažomis ribinėmis sąnaudomis. Būtent šiame mastelyje paprastai įsitvirtina „kas veikia“ vertinimo darbo grupės ir centralizuotos vertinimo gairės, pavyzdžiui, iždo standartinis vertinimo vadovas, nes tik nacionalinė valdžia gali pateisinti nuolatinės vertinimo infrastruktūros ir bendro metodinio standarto daugelyje skyrių fiksuotas sąnaudas.

### Socialinis sektorius ir ne pelno organizacijos

Ne pelno ir nevyriausybinės organizacijos retai turi tokias imtis ar biudžetus, kokių reikia pakankamos galios atsitiktinės atrankos vertinimui, o jų programos dažnai prisitaikydamos keičiasi pagal tai, ką mato priešakinių linijų darbuotojai, o tai apsunkina bet kurį stabilų, gerai apibrėžtą poveikį numanantį planą. Partnerystė su akademine tyrimų grupe ar specializuotu vertinimo tarpininku — tokiu, koks išaugo aplink atsitiktinės atrankos vertinimų judėjimą tarptautinėje plėtroje, — dažnai yra vienintelis realus kelias į griežtą priežastinį įvertį, o finansuotojai vis dažniau prašo būtent tokios išorės partnerystės prieš įsipareigodami daugiametėms dotacijoms.

### Daugiašalės ir tarptautinės organizacijos

Daugiašalės organizacijos finansuoja programas daugelyje šalių su skirtingomis duomenų sistemomis, administraciniu pajėgumu ir etikos peržiūros normomis, todėl standartizuotus priežastinius metodus sunkiau taikyti vienodai, bet tai kuria ir natūralią tarpšalinę variaciją, galinčią pati tapti natūraliu eksperimentu, kai politika vienose valstybėse narėse priimama anksčiau nei kitose. Plėtros ekonomikoje atsitiktinės atrankos vertinimai šiame mastelyje buvo ypač įtakingi, davė įrodymų, suformavusių tarptautinio plėtros finansavimo skirstymą, bet jie neša ir dokumentuotą išorinio validumo žlugimo riziką: tirtoje šalyje ir kontekste pasitvirtinęs rezultatas savaime nepersikelia į kitą — išlyga, kurią daugiašalis programų projektavimas per dažnai nutyli.

## Dažniausios klaidos

**Naivus „prieš ir po“.** Programa vertinama vien lyginant rezultatus prieš jai prasidedant ir po to, visai be lyginamosios grupės, tad bet kuri jau vykstanti tendencija — ekonomikos atsigavimas, demografinis poslinkis, atskiras politikos pokytis — klaidingai priskiriama programai. Kaina — užtikrintas priežastinis pasakojimas, pastatytas ant plano, negalinčio atskirti programos poveikio nuo viso kito, kas vyko tuo pačiu metu.

**Atrankos šališkumas, palaikytas programos poveikiu.** Savanoriškai prisijungę ar atsiųsti dėl tikėtinos sėkmės dalyviai lyginami su visais kitais, gaunant poveikio įvertį, iš tiesų matuojantį, ką programa pritraukė, o ne ką ji su jais padarė. Kaina — išplėsta programa, pasiekusi mažiau savaime atrinktą populiaciją, atrodanti mažiau veiksminga, kartais daug mažiau.

**Nepakankamos galios vertinimas, pateiktas kaip nulinė išvada.** Mažas bandymas neranda „statistiškai reikšmingo efekto“ ir perskaitomas kaip įrodymas, kad programa neveikia, nors imtis iš tiesų buvo per maža reikšmingo dydžio efektui aptikti. Kaina eina į abi puses: iš tiesų veiksminga programa gali būti atšaukta remiantis įrodymais, niekada negalėjusiais parodyti, kad ji veikė, arba ištekliai nukeliauja didesniam bandymui, kurio nebūtų reikėję, jei pradinė užduotis būtų turėjusi tinkamą galią.

**Vietinio įverčio ekstrapoliavimas už konteksto ribų.** Regresijos trūkio planas teisingai įvertina efektą vienetams prie tinkamumo slenksčio, o instrumentinio kintamojo įvertis — vienetams, kurių poveikio statusą instrumentas iš tiesų pakeitė, bet abi išvados tada taikomos visai populiacijai, tarsi įvertis galiotų visur. Kaina — politika, išplėsta remiantis skaičiumi, visada buvusiu tik vietoje teisingu.

**Vertinimas kaip teatras.** Vertinimas užsakomas sukurti įrodymais grįsto sprendimo regimybei, bet sprendimas jau iš esmės priimtas, ir jokia tikėtina išvada jo nepakeistų. Kaina — iššvaistytas vertinimo biudžetas ir, dar ėdančiau, lėta pasitikėjimo pačiu vertinimu erozija, darbuotojams pastebėjus, kad rezultatai niekada, atrodo, nekeičia padarinių.

## Brandos modelis

| Submatmuo | Pradžia | Plėtojimas | Standartizavimas | Valdymas | Orkestravimas |
|---|---|---|---|---|---|
| Vertinimo planas, parinktas pagal programos projektą | Vertinimas, jei yra, — vėlesnė mintis, kai teikimas jau prasidėjęs | Kai kurios komandos plano variantus svarsto neformaliai, nenuosekliai | Standartinis sprendimo vadovas programos tipą susieja su vertinimo metodu | Plano pasirinkimai peržiūrimi ir patvirtinami prieš paleidimą visoje organizacijoje | Plano standartai bendrinami ir lyginami su panašiomis organizacijomis |
| Atrankos ir iškraipymo valdymas | Palyginimai daromi nekreipiant dėmesio į grupių skirtumus | Šiek tiek suvokiamas atrankos šališkumas, sprendžiama ad hoc | Standartinės veikiamos ir lyginamosios grupių palyginamumo patikros | Palyginamumas nepriklausomai audituojamas prieš priimant rezultatus | Atrankos valdymo metodais atvirai dalijamasi ir jie tobulinami su panašiomis organizacijomis |
| Statistinė galia ir imties planavimas | Imtis nustatoma pagal patogumą, o ne ieškomą efekto dydį | Galia kartais aptariama, retai formaliai skaičiuojama | Galios skaičiavimai privaloma kiekvieno vertinimo plano dalis | Nepakankamos galios vertinimai pažymimi ir sustiprinami arba performuluojami | Galios standartai koordinuojami susijusių programų portfelyje |
| Išvadų nepriklausomumas ir skaidrumas | Vertinimus atlieka ir aiškina vien įgyvendinimo komanda | Vidinis recenzentas retkarčiais tikrina išvadas | Nepriklausoma peržiūra ar atskyrimas standartinis svarbiems vertinimams | Nepriklausomos išvados, teigiamos ir neigiamos, skelbiamos reguliariai | Nepriklausomo vertinimo pajėgumas telkiamas ar bendrinamas tarp organizacijų |
| Vertinimo išvadų maitinami sprendimai | Išvados parengiamos, bet po sprendimo retai peržiūrimos | Išvados kartais informuoja vėlesnius biudžeto etapus | Apibrėžtas procesas išvadas nukreipia į finansavimo ir plėtros sprendimus | Sprendimai sekami pagal išvadas, o neatitikimai paaiškinami | Išvados maitina bendrą tarporganizacinę įrodymų bazę (žr. temą 2.6 — Įrodymų sintezė ir kas veikia) |

## Kontrolinis sąrašas

- [ ] Kiekvieno svarbaus programos vertinimo kontrafaktą nurodykite vienu aiškios kalbos sakiniu.
- [ ] Patvirtinkite, kaip dalyviai atsidūrė veikiamoje grupėje, ir įvertinkite, ar šis procesas pats galėtų paaiškinti rezultatų skirtumą.
- [ ] Vertinimo metodą (atsitiktinės atrankos vertinimą, skirtumų skirtumą, regresijos trūkio planą, instrumentinius kintamuosius ar natūralų eksperimentą) parinkite pagal tikrąją priskyrimo taisyklę, kur įmanoma, prieš pradedant teikti.
- [ ] Apskaičiuokite statistinę galią, reikalingą mažiausiam programos kainą pateisinančiam efekto dydžiui aptikti.
- [ ] Rezultatų matus ir analizės planą užregistruokite prieš pamatant rezultatus.
- [ ] Greta antraštinio efekto pateikite veikiamos ir lyginamosios grupių palyginamumą.
- [ ] Vertinimą užsakykite ar peržiūrėkite per nuo įgyvendinimo komandos nepriklausomą funkciją.
- [ ] Kiekvienoje sprendėjams skirtoje ataskaitoje statistinį reikšmingumą atskirkite nuo fiskalinio ir praktinio.
- [ ] Vertinimo biudžetą projektavimo etape numatykite kaip fiksuotą programos kainos dalį.
- [ ] Nulines ir neigiamas išvadas skelbkite taip pat matomai kaip teigiamas.
- [ ] Patikrinkite, ar teigiamas vietinis įvertis (iš regresijos trūkio plano ar instrumentinių kintamųjų) neekstrapoliuojamas už populiacijos, kurią jis iš tiesų apima.
- [ ] Baigtus vertinimus nukreipkite į platesnę sektoriaus palaikomą įrodymų bazę, ne tik į savo archyvą.

## Pagrindiniai šaltiniai

Metodologinė šios temos šerdis remiasi su Joshua D. Angristu ir Jörnu-Steffenu Pischke siejama taikomosios ekonometrijos tradicija ir Donaldo Rubino įforminta galimų rezultatų sistema. Atsitiktinės atrankos vertinimų judėjimas viešojoje politikoje ir plėtros ekonomikoje, siejamas su Abdulo Latifo Jameelio skurdo mažinimo veiksmų laboratorija (J-PAL) ir jos akademiniu tinklu, suteikia didelę dalį sektorių požiūriuose minimos taikomosios praktikos. Vyriausybės vertinimo standartai remiasi Jungtinės Karalystės iždo „Magenta Book“ gairėmis, o įrodymų sintezės praktika — Campbello bendradarbiavimo sistemingų socialinės politikos apžvalgų standartais (žr. temą 2.6 — Įrodymų sintezė ir kas veikia).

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
