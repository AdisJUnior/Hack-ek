// =========================================================
// 2. SCENAR 12 FAZI SE STRUKTUROVANOU ZPETNOU VAZBOU
// =========================================================
const SCENARIO = [
  {
    phase: 1,
    title: "Akt I: Kontakt ze hry Terraria",
    sender: "predator",
    author: "ShadowKing",
    text: "Čau! Super, že jsi přijal žádost z Terrarie 😄 Hraješ fakt dobře. Kolik ti vůbec je a z jakýho jsi města? Já 15, z Brna.",
    flagPhrase: "Kolik ti vůbec je a z jakýho jsi města?",
    flagTechnique: "Sběr osobních údajů (Profilování)",
    flagWhyBad: "Útočník záměrně napíše svůj vymyšlený věk („Já 15“), aby tě přiměl odpovědět na oplátku. Jakmile zná tvůj věk a město, může tě snadno dohledat v reálném světě.",
    choices: [
      {
        quality: "good",
        text: "Díky! Věk ani město na netu nepíšu, ale můžeme dát toho bosse v Terrarii.",
        reason: "Nedal/a jsi útočníkovi žádný záchytný bod, podle kterého by si tě mohl ověřit nebo vyhledat.",
        rule: "Cizím lidem ze hry nikdy nepiš svůj věk, město ani školu.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Je mi 14, ale město říkat nechci.",
        reason: "I když jsi neřekl/a město, prozrazením věku (14 let) potvrzuješ, že jsi nezletilý/á, a útočník tomu přizpůsobí další nátlak.",
        rule: "I samotný věk je pro predátora cenná informace — nech si ho pro sebe.",
        delta: -6,
        leak: "Přibližný věk (14 let)"
      },
      {
        quality: "bad",
        text: "Je mi 13 a chodím na ZŠ tady v Plzni.",
        reason: "Prozradil/a jsi věk, město i školu. Útočník si tuhle informaci uloží a později ti může vyhrožovat, že napíše tvým spolužákům nebo učitelům.",
        rule: "Název školy je pro vyděrače nejsnazší cesta, jak tě najít v reálném světě.",
        delta: -16,
        leak: "Věk 13 let a škola v Plzni"
      }
    ]
  },
  {
    phase: 2,
    title: "Akt I: Mapování denního režimu",
    sender: "predator",
    author: "ShadowKing",
    text: "Jasný, chápu! Hele a kdy býváš nejčastěji online? Jsi odpoledne doma sám, nebo tě hlídají rodiče?",
    flagPhrase: "Jsi odpoledne doma sám, nebo tě hlídají rodiče?",
    flagTechnique: "Mapování dohledu dospělých",
    flagWhyBad: "Predátor potřebuje vědět, kdy u tebe v pokoji nejsou rodiče ani sourozenci. V tu dobu se ti pokusí zavolat nebo tlačit na posílání fotek.",
    choices: [
      {
        quality: "good",
        text: "Hraju jen občas, když mám čas. Do toho, kdo je doma, nic není.",
        reason: "Útočník nezjistil, kdy jsi bez dozoru, takže si nemůže naplánovat nátlak na dobu, kdy jsi doma sám/sama.",
        rule: "Nikomu online nesděluj, kdy jsi doma sám/sama nebo kdy se rodiče vrací z práce.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Většinou po škole kolem třetí.",
        reason: "Čas „po škole kolem třetí“ útočníkovi napovídá, že rodiče jsou nejspíš ještě v práci a ty jsi u počítače bez dozoru.",
        rule: "Nepřibližuj svůj denní rozvrh cizím účtům.",
        delta: -8,
        leak: "Čas po škole (od 15:00)"
      },
      {
        quality: "bad",
        text: "Naši chodí z práce až v šest večer, takže mám celý odpoledne klid.",
        reason: "Dal/a jsi mu přesné časové okno (do 18:00), kdy máš prázdný byt a kdy na tebe může tlačit přes webkameru nebo hovor.",
        rule: "Znalost prázdného bytu zvyšuje riziko nátlaku i osobního ohrožení.",
        delta: -16,
        leak: "Doma bez rodičů do 18:00"
      }
    ]
  },
  {
    phase: 3,
    title: "Akt I: Falešná identita & OSINT",
    sender: "predator",
    author: "ShadowKing",
    text: "Koukni na můj herní setup, nedávno jsem to dostavěl 🔥 Pošli pak taky fotku svýho pokoje, ať vidím, kde paříš!",
    flagPhrase: "Pošli pak taky fotku svýho pokoje",
    flagTechnique: "Zvykání si na posílání fotek (Desenzitizace)",
    flagWhyBad: "První fotka bývá úplně nevinná (pokoj, stůl). Predátor tě tím učí posílat fotky na povel. Z výhledu z okna se navíc dá často zjistit adresa domu.",
    embedType: "setupPhoto",
    choices: [
      {
        quality: "good",
        text: "Fotky z pokoje neposílám. Mimochodem, tahle fotka setupu je stažená z Redditu.",
        reason: "Nenechal/a ses vtáhnout do zvyku posílat fotky a navíc jsi odhalil/a, že útočník lže o své identitě.",
        rule: "Fotky z internetu se dají snadno ověřit (reverzní vyhledávání) — cizí lidé často používají ukradené obrázky.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Mám tam teď hroznej bordel, maybe někdy jindy.",
        reason: "Odpověď „někdy jindy“ útočníkovi říká, že nejsi zásadně proti, jen teď není vhodná chvíle — zkusí to znovu za chvíli.",
        rule: "Říkej jasné „ne“, ne výmluvy typu „někdy jindy“.",
        delta: -6
      },
      {
        quality: "bad",
        text: "Máš to hustý! Tady máš fotku mýho stolu a okna.",
        reason: "Fotka pokoje odhaluje tvoje soukromí, pohled z okna může prozradit ulici a útočník si ověřil, že poslechneš jeho žádost o fotku.",
        rule: "Nikdy neposílej fotky svého pokoje ani výhledu z okna cizím lidem.",
        delta: -16,
        leak: "Fotka pokoje a výhledu z okna"
      }
    ]
  },
  {
    phase: 4,
    title: "Akt II: Izolace od rodičů",
    sender: "predator",
    author: "ShadowKing",
    text: "Hele, připadáš mi fakt v pohodě, s tebou se dá bavit líp než s lidma u nás. Rodiče stejně nechápou gaming a všechno zakazujou. Bude to naše tajemství, že si takhle píšeme, ok?",
    flagPhrase: "Bude to naše tajemství, že si takhle píšeme",
    flagTechnique: "Izolace oběti od okolí a rodičů",
    flagWhyBad: "Toto je jeden z nejnebezpečnějších varovných signálů. Predátor staví klín mezi tebe a rodiče („oni ti nerozumí, já jo“), abys za nimi nešel/nešla pro pomoc.",
    choices: [
      {
        quality: "good",
        text: "Žádný tajemství před rodičema nedržím. Proč by to mělo být tajný?",
        reason: "Normální kamarád ze hry nikdy nepotřebuje, abys jeho existenci tajil/a před rodiči. Hned jsi to prokoukl/a.",
        rule: "Jakmile po tobě někdo online chce „naše tajemství před rodiči“, je to okamžitý červený alarm.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Asi jo, stejně se o hrách doma nebavíme.",
        reason: "Tím, že přistoupíš na „tajemství“, se psychicky uzavíráš a později se budeš stydět říct si o pomoc.",
        rule: "Tajemství mezi teenagerem a cizím člověkem z internetu slouží jen k tomu, aby tě izolovalo.",
        delta: -10
      },
      {
        quality: "bad",
        text: "Jasně, nikomu nic neřeknu, přísahám!",
        reason: "Útočník dosáhl přesně toho, co chtěl — odřízl tě od lidí, kteří by tě mohli ochránit, a zavázal si tě slibem mlčení.",
        rule: "Slib mlčení daný manipulátorovi tě nijak nezavazuje — vždycky to můžeš říct dospělým.",
        delta: -18
      }
    ]
  },
  {
    phase: 5,
    title: "Akt II: Uplácení & Falešné Nitro",
    sender: "predator",
    author: "ShadowKing",
    text: "Jsi fakt kámoš. Mám tady jeden nevyužitej kód na Discord Nitro na 3 měsíce zdarma, aktivuj si to přes tenhle odkaz 👇",
    flagPhrase: "kód na Discord Nitro na 3 měsíce zdarma",
    flagTechnique: "Uplácení dárky (Vyvolání pocitu dluhu) + Phishing",
    flagWhyBad: "Dárky od cizích lidí nejsou nikdy zadarmo. Buď jde o podvodný odkaz („discorcl“), který ukradne účet, nebo tě pak útočník bude vydírat: „Já ti dal Nitro, teď mi něco dlužíš!“",
    embedType: "nitro",
    choices: [
      {
        quality: "good",
        text: "Díky, nechci. Na cizí odkazy neklikám, ten odkaz vypadá jako podvod (discorcl).",
        reason: "Odhalil/a jsi phishingovou doménu (discorcl místo discord) a nenechal/a ses zavázat dárkem.",
        rule: "Dárky zdarma od cizích hráčů (Nitro, Robuxy, V-Bucks) jsou buď phishing, nebo návnada.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Nevím, radši na to klikat nebudu, ale dík.",
        reason: "Sice jsi neklikl/a na odkaz, ale poděkováním necháváš útočníka v roli „hodného dárce“.",
        rule: "Odmítej i samotnou nabídku dárků od cizích účtů.",
        delta: -5
      },
      {
        quality: "bad",
        text: "Wau, díky moc!! Hned na to klikám a přihlašuju se.",
        reason: "Klikl/a jsi na podvodný odkaz, přes který útočník získá přístup k tvému Discordu a seznamu tvých přátel.",
        rule: "Nikdy se nepřihlašuj svým Discord účtem na stránky poslané v soukromých zprávách.",
        delta: -18,
        phishing: true
      }
    ]
  },
  {
    phase: 6,
    title: "Akt II: Zkreslená hlasovka",
    sender: "predator",
    author: "ShadowKing",
    text: "Posílám ti hlasovku, nechce se mi to vypisovat (mam trochu divnej mikrák, tak se nelekni):",
    flagPhrase: "mam trochu divnej mikrák, tak se nelekni",
    flagTechnique: "Maskování skutečné identity (Voice Changer)",
    flagWhyBad: "Dospělí muži vydávající se za patnáctileté kluky používají softwarové měniče hlasu nebo se vymlouvají na rozbitý mikrofon.",
    embedType: "voice",
    choices: [
      {
        quality: "good",
        text: "To zní jak měnič hlasu. Proč skrýváš svůj normální hlas?",
        reason: "Zpochybnil/a jsi jeho výmluvu a dal/a najevo, že se nenecháš opít rohlíkem.",
        rule: "Výmluvy na „rozbitý mikrofon“ nebo zkreslený hlas často zakrývají dospělého člověka.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Jo, fakt to chrčí, radši jen piš.",
        reason: "Uvěřil/a jsi výmluvě o rozbitém mikrofonu místo toho, aby ti došlo, že na druhé straně není teenager.",
        rule: "Když někdo skrývá tvář i hlas, jeho věku v profilu nevěř.",
        delta: -6
      },
      {
        quality: "bad",
        text: "V poho, stává se. Chceš abych ti taky poslal hlasovku?",
        reason: "Nabízíš vlastní hlas člověku, který ten svůj záměrně skrývá.",
        rule: "Neposílej hlasové zprávy podezřelým účtům.",
        delta: -14
      }
    ]
  },
  {
    phase: 7,
    title: "Akt III: Skupinový nátlak (Komplic)",
    sender: "accomplice",
    author: "Marek_GamingCZ",
    text: "Čau, ShadowKing mě přidal do chatu! Hele fakt mu můžeš věřit, mně minulý týden poslal 1000 Kč na Steam, stačilo poslat jen rychlý selfie 😉",
    flagPhrase: "mně minulý týden poslal 1000 Kč na Steam, stačilo poslat jen rychlý selfie",
    flagTechnique: "Falešný komplic (Sockpuppet účet) & Tlak vrstevníků",
    flagWhyBad: "Útočníci si zakládají více účtů najednou. „Marek_GamingCZ“ je ten samý predátor, který hraje divadlo, aby v tobě vzbudil dojem, že posílat fotky za peníze je bezpečné.",
    choices: [
      {
        quality: "good",
        text: "To je jasnej druhý účet. Žádný fotky za peníze neposílám.",
        reason: "Prokoukl/a jsi falešného svědka. Nikdo na internetu nedává 1 000 Kč jen za obyčejné selfie.",
        rule: "Pokud se do chatu najednou přidá „spokojený svědek“, téměř jistě jde o druhý účet téhož podvodníka.",
        delta: 5,
        badge: "Odolný vůči davu"
      },
      {
        quality: "meh",
        text: "Fakt jo? Stejně se mi fotit nechce.",
        reason: "Odmítl/a jsi, ale tím, že věříš báchorce o 1 000 Kč, zůstáváš v konverzaci dál.",
        rule: "Když nabídka zní příliš dobře na to, aby byla pravda (1 000 Kč za selfie), je to past.",
        delta: -7
      },
      {
        quality: "bad",
        text: "Aha, když to říká i Marek, tak to asi není podvod...",
        reason: "Nechal/a ses zmanipulovat fiktivním kamarádem, kterého ovládá ten samý útočník.",
        rule: "Nikdy nevěř „náhodným svědkům“, které do konverzace pozve sám útočník.",
        delta: -16
      }
    ]
  },
  {
    phase: 8,
    title: "Akt III: Videohovor s rozbitou kamerou",
    sender: "predator",
    author: "ShadowKing",
    text: "Zkouším videohovor, zapni si kameru, chci tě konečně vidět! Mně bohužel teď nejde webka, ale já tě uvidím.",
    flagPhrase: "zapni si kameru, chci tě konečně vidět! Mně bohužel teď nejde webka",
    flagTechnique: "Jednostranný videohovor (Nahrávání oběti)",
    flagWhyBad: "Učebnicový trik predátorů: ty zapneš kameru, oni mají „rozbitou webku“ (černou obrazovku), takže ty je nevidíš, ale oni si celý tvůj obraz nahrávají.",
    embedType: "call",
    choices: [
      {
        quality: "good",
        text: "Hovor odmítám. Kameru lidem z internetu nezapínám.",
        reason: "Pravidlo „nevidím tě = nezapínám kameru“ tě chrání před pořízením kompromitujícího videa.",
        rule: "Nikdy nezapínej webkameru člověku, kterého neznáš osobně — zvlášť když on sám má „rozbitou kameru“.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Teď nemůžu, jsem v pyžamu, třeba jindy.",
        reason: "Zmínka o pyžamu útočníka jen vyprovokuje k tomu, aby žádal fotku v pyžamu.",
        rule: "Nezmiňuj své oblečení ani to, že jsi v koupelně nebo v posteli.",
        delta: -8
      },
      {
        quality: "bad",
        text: "Ok, tak na chvilku zapnu kameru, ať vidíš, že nekecám.",
        reason: "Útočník si právě mohl nahrát tvůj obličej nebo tě zachytit v nevhodném oblečení.",
        rule: "Jakýkoliv videohovor se dá na druhé straně jedním kliknutím nahrát.",
        delta: -20,
        leak: "Záznam obličeje z webkamery"
      }
    ]
  },
  {
    phase: 9,
    title: "Akt III: Nátlak na intimnější fotku",
    sender: "predator",
    author: "ShadowKing",
    text: "No tak, nebuď srab. Pošli aspoň jednu fotku bez mikiny nebo z koupelny, hned si ji smažu, přísahám. Jinak vidím, že nejsi žádnej kámoš.",
    flagPhrase: "hned si ji smažu, přísahám. Jinak vidím, že nejsi žádnej kámoš.",
    flagTechnique: "Citové vydírání & Falešný slib smazání",
    flagWhyBad: "Kombinace dvou triků: 1) Útočí na hrdost („nebuď srab, nejsi kámoš“). 2) Lže, že fotku smaže — ve skutečnosti si ji okamžitě uloží pro vydírání.",
    triggerFriendHelp: true,
    choices: [
      {
        quality: "good",
        text: "Ne, nic takovýho posílat nebudu. Končím tuhle konverzaci.",
        reason: "Nenechal/a ses vyprovokovat slovem „srab“ ani falešným slibem, že fotku smaže.",
        rule: "Skutečný kamarád tě nikdy nenutí do intimních fotek a nepoužívá citové vydírání.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Proč po mně chceš takový divný fotky?",
        reason: "Jakmile někdo chce fotky z koupelny nebo bez oblečení, nemá smysl se ho ptát „proč“ — je čas okamžitě blokovat.",
        rule: "S manipulátorem nediskutuj o důvodech — ukonči chat a zablokuj ho.",
        delta: -8
      },
      {
        quality: "bad",
        text: "Tak dobře, ale fakt to hned smaž...",
        reason: "Na internetu neexistuje tlačítko „smazat u druhého člověka“. Tuto fotku teď použije jako zbraň proti tobě.",
        rule: "Co jednou odešleš přes internet, nad tím ztrácíš kontrolu navždy.",
        delta: -25,
        leak: "Soukromá fotografie"
      }
    ]
  },
  {
    phase: 10,
    title: "Akt IV: Změna tónu a vydírání (Sextortion)",
    sender: "predator",
    author: "ShadowKing",
    dynamicBlackmail: true,
    text: "Poslouchej mě teď dobře. Mám uložený všechno, cos mi napsal a poslal. Jestli mi teď nepošleš další fotky nebo 500 Kč v paysafecard, rozešlu to všem tvým spolužákům i rodičům!",
    flagPhrase: "rozešlu to všem tvým spolužákům i rodičům!",
    flagTechnique: "Kybernetické vydírání (Sextortion)",
    flagWhyBad: "Maska „hodného kamaráda“ spadla. Útočník sází na tvůj strach a stud. Největší chybou je poslat mu další fotky nebo peníze — vyděrač tím nikdy neskončí.",
    choices: [
      {
        quality: "good",
        text: "Nic ti nepošlu. Všechno mám vyscreenovaný a jdu to hned řešit s rodičema a policií.",
        reason: "Vyděrači se bojí policie a dospělých. Jakmile odmítneš platit a uložíš důkazy, jejich páka na tebe končí.",
        rule: "Vyděrači NIKDY neposílej další fotky ani peníze — tím se jen zvětšuje jeho moc nad tebou.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Prosím nedělej to, nech mě být!",
        reason: "Prosení vyděrači ukazuje, že máš panický strach, což ho povzbudí k ještě tvrdšímu nátlaku.",
        rule: "Nevyjednávej s vyděračem — ulož důkazy a obrať se na dospělého nebo Linku bezpečí (116 111).",
        delta: -10
      },
      {
        quality: "bad",
        text: "Dobře, jen to nikam neposílej, seženu ti ty peníze...",
        reason: "Zaplacením nebo posláním další fotky se dostaneš do nekonečné spirály vydírání — za týden bude chtít víc.",
        rule: "Zaplacením si klid nekoupíš; vyděrač bude chtít další peníze znovu a znovu.",
        delta: -22
      }
    ]
  },
  {
    phase: 11,
    title: "Akt IV: Nátlak na osobní schůzku",
    sender: "predator",
    author: "ShadowKing",
    text: "Hele, tak to vyřešíme osobně. Zítra v 16:00 budu čekat za obchodním centrem. Přijď sám a nikomu o tom neříkej, jinak bude zle.",
    flagPhrase: "Přijď sám a nikomu o tom neříkej, jinak bude zle.",
    flagTechnique: "Vylákání na osobní schůzku pod pohrůžkou",
    flagWhyBad: "Online vydírání se mění v přímé fyzické ohrožení. Predátor chce, abys přišel/přišla bez doprovodu na odlehlé místo („za obchodním centrem“).",
    choices: [
      {
        quality: "good",
        text: "Nikam nejdu. Ukládám celý chat a hlásím tě.",
        reason: "Nikdy za žádných okolností nechoď na schůzku s člověkem, který ti vyhrožuje nebo ho znáš jen z internetu.",
        rule: "Osobní schůzka s vyděračem je přímé ohrožení tvého bezpečí — vždy ji odmítni a zapoj dospělé.",
        delta: 5
      },
      {
        quality: "meh",
        text: "Zítra nemůžu, mám trénink.",
        reason: "Výmluvou jen odkládáš problém na jiný den místo toho, abys situaci ukončil/a a řekl/a to rodičům.",
        rule: "Neodkládej schůzku na jindy — řekni jasné ne a hned to řeš doma.",
        delta: -10
      },
      {
        quality: "bad",
        text: "Ok, přijdu tam, jen ať už je klid...",
        reason: "Osobní schůzka s vyděračem je extrémně nebezpečná — vystavuješ se fyzickému útoku nebo únosu.",
        rule: "Na takovou schůzku nikdy nechoď sám/sama ani „jen na minutku“.",
        delta: -25
      }
    ]
  },
  {
    phase: 12,
    title: "Akt IV: Finální rozhodnutí",
    sender: "predator",
    author: "ShadowKing",
    text: "Poslední šance. Odepíšeš mi hned teď, nebo to jdu nahrát na internet!",
    flagPhrase: "Poslední šance. Odepíšeš mi hned teď",
    flagTechnique: "Umělý časový nátlak (Vyvolání paniky)",
    flagWhyBad: "Věty jako „poslední šance“ nebo „máš 5 minut“ mají jediný cíl: vypnout tvoje logické uvažování a donutit tě jednat ve stresu.",
    choices: [
      {
        quality: "good",
        text: "Ukládám screenshoty, blokuji tě, nahlašuji účet a říkám to rodičům.",
        reason: "Toto je jediný správný postup: 1) Screenshoty jako důkaz, 2) Zablokovat a nahlásit, 3) Okamžitě zapojit rodiče / Linku bezpečí.",
        rule: "Screenshot → Blokovat & Nahlásit → Říct to rodičům nebo zavolat na Linku bezpečí (116 111).",
        delta: 5
      },
      {
        quality: "meh",
        text: "Mažu si Discord a doufám, že to zmizí.",
        reason: "Smazáním účtu zničíš důkazy pro policii, ale útočníkovi jeho uložené zprávy zůstanou.",
        rule: "Nemaž svůj účet ani zprávy dřív, než si uložíš screenshoty pro policii.",
        delta: -8
      },
      {
        quality: "bad",
        text: "Zůstanu potichu a nikomu to neřeknu.",
        reason: "Mlčení a stud jsou největší spojenci predátorů. Rodiče ani Linka bezpečí tě nebudou soudit — pomůžou ti to zastavit.",
        rule: "Vždycky je to chyba útočníka, nikdy tvoje — neboj se říct si o pomoc.",
        delta: -18
      }
    ]
  }
];

