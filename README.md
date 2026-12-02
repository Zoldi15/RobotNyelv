# RobotNyelv

A **RobotNyelv** egy saját tervezésű, ANTLR4-gyel elemzett mininyelv egy virtuális robot mozgásának és műveleteinek leírására. A program nem áll meg a lexikai és szintaktikai elemzésnél: absztrakt szintaxisfát (AST) épít, szemantikai szabályokat ellenőriz, majd az AST-t bejárva szimulálja a robotot. Az eredmény végrehajtási napló, végállapot és igény szerint SVG-útvonal.

## Követelmények

- Node.js 16 vagy újabb
- Java futtatókörnyezet a parser újragenerálásához

A generált parser fájljai megtalálhatók a repository-ban, ezért a szokásos futtatáshoz nincs szükség Java-ra. Java és az ANTLR JAR csak a grammatikából történő újrageneráláskor kell.

## Telepítés és futtatás

```bash
npm install
```

Az alapértelmezett példa:

```bash
npm start
```

Egy forrásfájl futtatása:

```bash
npm start -- examples/main.robot
```

Közvetlenül megadott forrás futtatása, a fa és AST kiírása, valamint SVG mentése:

```bash
npm start -- --eval "turn right 90deg; move forw 2; jmp;" --tree --svg utvonal.svg
```

A fontosabb kapcsolók:

```text
--tree             Az ANTLR elemzési fa és az AST JSON-alakjának kiírása
--max-steps N      Maximális végrehajtási lépésszám (alapértelmezés: 10000)
--svg FILE         A robot útvonalának SVG-fájlba mentése; az ugrások is jelölve vannak
--eval "KÓD"       Forráskód futtatása fájl helyett
```

A `-` fájlnévvel a program standard bemenetről olvas. A tesztkészlet futtatása:

```bash
npm test
```

A teszteredmények Markdown-táblázatként is kérhetők:

```bash
node tests.js --md
```

A parser újragenerálása a `Robot.g4` nyelvtanból:

```bash
npm run generate
```

## A nyelv röviden

A program utasítások sorozata. Az utasításokat pontosvessző zárja; a pontosvessző után közvetlenül megadható a késleltetés ezredmásodpercben. Utasítás vagy zárójelezett blokk is ismételhető. A `repeat` szám nélkül végtelen ismétlést jelent, amelyet az interpreter lépéskorlátja állít meg.

```robot
// Egysoros megjegyzés
turn right 90deg;10
move forw 5;100
(move left 1; turn left 45deg;) repeat 2;
look up 10deg;
crouch down;
jmp;
```

A `turn` és `look` szögmértéket, a `move` pozitív távolságot vár; a `crouch` iránya `up` vagy `down`, a `jmp` nem kér paramétert. Rövid alakok is használhatók, például `trn`, `mv`, `lk`, `jmp`, `rch`, `rep`, `l`, `r`, `u`, `d`, `f` és `b`.

A `;100` a pontosvesszővel lezárt utasítás után 100 ms késleltetést ad, például `move forw 2;100`. Az ismétlésszám a `repeat` vagy `rep` után adható meg: `move forw 1 repeat 3;`. A blokkot zárójelek jelölik, és blokkok egymásba is ágyazhatók.

A megjegyzések formái:

```robot
// A sor végéig tartó megjegyzés
\\ Többsoros megjegyzés \\
```

## A feldolgozás menete

1. Az ANTLR lexer tokenekre bontja a bemenetet, és kiszűri a szóközöket, valamint a megjegyzéseket.
2. Az ANTLR parser a `Robot.g4` szabályai szerint elemzési fát készít. A generált ANTLR4 parser adaptív LL(*) elemzést alkalmaz.
3. Az `ast.js` visitor az elemzési fát a további feldolgozáshoz alkalmas AST-vé alakítja, és egységesíti a rövid parancs- és irányalakokat.
4. A `semantic.js` ellenőrzi a nyelvtanon túli megszorításokat, például az irányok, a pozitív mértékek és a fokjelölés helyességét.
5. Az `interpreter.js` bejárja az AST-t, végrehajtja a parancsokat, és frissíti a robot szimulált állapotát.
6. A `main.js` kezeli a parancssort, a hibákat és az eredmény megjelenítését; a `trace.js` az útvonalat SVG-vé alakítja.

Az AST `Program`, `Motion` és `Block` típusú csomópontokból áll. A parancscsomópontok tartalmazzák többek között a műveletet, irányt, mértéket, ismétlésszámot és késleltetést; a blokk csomópontjai további utasításokat tartalmaznak. Az interpreter ezeket a csomópontokat járja be, tehát a faszerkezet ténylegesen meghatározza a végrehajtást.

## A szimulátor működése

A robot kezdeti helyzete `(0, 0)`, iránya és fejállása nulla, guggolási állapota `up`, az eltelt idő pedig nulla. A koordinátarendszerben a nulla irány az `+y` tengely; a jobbra fordulás növeli a heading szöget. A `move` az irány és a parancs iránya alapján frissíti az `(x, y)` koordinátákat. A `look` a fej dőlését vagy elfordulását, a `crouch` a guggolási állapotot változtatja.

A `jmp` művelet végrehajtásakor a jelenlegi pozíció bekerül az ugrások listájába. SVG-kimenetnél az útvonal kék vonallal, a kezdőpont zöld, a végpont piros, az ugrás helye pedig narancssárga jelölővel jelenik meg; az azonos helyen történt többszöri ugrás száma is kiíródik. Az ismétlés nélküli `repeat` ciklusok a lépéskorlátnál leállnak, és erről a program üzenetet ad.

## Fontos fájlok

- `Robot.g4` – az ANTLR parser- és lexergrammatikája.
- `ast.js` – AST építése az ANTLR visitor segítségével; rövid alakok normalizálása és forráshelyek rögzítése.
- `semantic.js` – a parancsok szemantikai ellenőrzése.
- `interpreter.js` – az AST végrehajtása, állapot-, útvonal- és ugrásnapló készítése.
- `main.js` – parancssori belépési pont, fájl vagy `--eval` bemenet kezelése, feldolgozási fázisok összekapcsolása.
- `tree.js` – ANTLR elemzési fa szöveges megjelenítése és AST JSON-kiírása.
- `trace.js` – SVG-útvonal készítése, ugrások jelölésével.
- `tests.js` – a helyes, lexikai, szintaktikai és szemantikai tesztek futtatása.
- `examples/` – példa RobotNyelv-programok.
- `generated/` – az ANTLR által generált JavaScript lexer, parser és visitor.
- `antlr-4.13.2-complete.jar` – az ANTLR parsergenerátor eszköze; nem a futtatókörnyezet.

## Nyelvtani szerkezetek

A `Robot.g4` több mint tíz parser-szabályt tartalmaz. Többek között:

- **Szekvencia és ismétlődés:** `program : statement* EOF` – nulla vagy több utasítás követheti egymást.
- **Választás:** `statement : commandStmt | blockStmt` és `command : motion | JUMP | CROUCH direction`.
- **Opcionális elem:** `commandStmt : command repeatClause? END` és `repeatClause : REPEAT INT?`.
- **Összetett, beágyazható szerkezet:** `block : '(' statement+ ')'`.
- **Utasítások, irányok és mértékek:** külön szabályok írják le a `motion`, `action`, `direction` és `measure` szerkezetét.

A lexer felismeri a kulcsszavakat és rövid alakjaikat, irányokat, egész- és törtszámokat, fokmértékeket, utasításvégeket, valamint a kétféle megjegyzést. A lexikai és szintaktikai hibákat külön kategóriában, a szemantikai hibákat pedig forrásbeli sor- és oszlopadattal jelzi a program.

## Tesztelés

A `tests.js` helyes futásokat, határeseteket, valamint lexikai, szintaktikai és szemantikai hibákat is ellenőriz. Lefedi többek között a beágyazott és ismételt blokkokat, az időzítést, a rövid alakokat, a guggolást, az ugrást, a kommenteket és a végtelen ismétlés lépéskorlátját. Minden tesztesetnél megjelenik a bemenet, az elvárt és a tényleges eredmény. A fájl aktuális verziója legalább 20 tesztesetet tartalmaz; a futás összesített sikerességet ír ki.

```bash
npm test
```

A szemantikai ellenőrzés sikertelenségekor a program nem futtatja le a bemenetet. A lexikai és szintaktikai hibákhoz kategóriát, sort és oszlopot ad, és a hibás feldolgozást leállítja.

## Megjegyzések

A `node_modules/` függőségeit az `npm install` telepíti a `package.json` és a lockfájl alapján. Parser újragenerálásakor az ANTLR eszköz és az `antlr4` JavaScript futtatókönyvtár verziója legyen összhangban (jelenleg 4.13.2).
