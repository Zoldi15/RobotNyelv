# RobotNyelv

A **RobotNyelv** egy saját tervezésű, ANTLR4-gyel elemzett mininyelv, amellyel egy virtuális robot mozgása és néhány további művelete írható le. A projekt a forráskódot feldolgozza, absztrakt szintaxisfát (AST) épít belőle, szemantikai szabályokat ellenőriz, majd a programot végrehajtja egy egyszerű szimulált környezetben.

## Követelmények

- Node.js 16 vagy újabb
- Java futtatókörnyezet az ANTLR parserkódjának újragenerálásához

A normál futtatáshoz a generált parser fájljai már a repository-ban vannak; a Java és az ANTLR JAR csak akkor kell, ha a grammatikából újra szeretnéd generálni őket.

## Telepítés és futtatás

```bash
npm install
```

Az alapértelmezett példa futtatása:

```bash
npm start
```

Egy forrásfájl futtatása:

```bash
npm start -- examples/main.robot
```

A parancssori kapcsolók:

```text
--tree             Az ANTLR elemzési fa és az AST kiírása
--max-steps N      Maximális végrehajtási lépésszám (alapértelmezés: 10000)
--svg FILE         A robot útvonalának SVG-fájlba mentése
--eval "KÓD"       A megadott forráskód közvetlen futtatása
```

Például:

```bash
npm start -- --eval "turn right 90deg; move forw 2; move left 1;" --tree --svg utvonal.svg
```

A tesztek futtatása:

```bash
npm test
```

A parser újragenerálása a `Robot.g4` nyelvtanból:

```bash
npm run generate
```

## A nyelv röviden

A program utasítások sorozata. Az utasításokat pontosvessző zárja; a pontosvessző után közvetlenül megadható egy késleltetés ezredmásodpercben. Az ismétlés a `repeat` vagy rövid `rep` kulcsszóval adható meg. A zárójelek utasításblokkot jelölnek.

```robot
// Egysoros megjegyzés
turn right 90deg;
move forw 2;100
(move left 1; turn left 45deg;) repeat 2;
look up 10deg;
crouch down;
jump;
```

A nyelvtan rövid alakokat is elfogad, például `trn`, `mv`, `lk`, `jmp`, `rep`, `r`, `f` és `d`. A távolságot igénylő `move` parancs számot, a `turn` és `look` pedig fokban megadott szöget vár. A `crouch` iránya `up` vagy `down`; a `jump` nem vesz fel paramétert.

Pontosvesszős időzítésre példa: `move forw 2;100` — a `;100` a parancs után 100 ms késleltetést ad meg. Ismétlésre példa: `move forw 1 repeat 3;` — a mozgás háromszor hajtódik végre. Az ismétlésszám elhagyása a nyelvtan szerint korlátlan ismétlést jelent; ezt a szimulátor lépéskorláttal állítja meg.

A megjegyzések formái:

```robot
// A sor végéig tartó megjegyzés
\\ Többsoros megjegyzés \\
```

## A feldolgozás menete

1. Az ANTLR által generált lexer tokenekre bontja a bemenetet, kiszűrve a szóközöket és megjegyzéseket.
2. A generált parser a `Robot.g4` nyelvtana alapján ellenőrzi a program szerkezetét, és elemzési fát készít.
3. Az `ast.js` az elemzési fát tömör, a végrehajtáshoz megfelelő AST-vé alakítja.
4. A `semantic.js` ellenőrzi a nyelvtani szabályokon túlmutató megszorításokat, például az irányok és mértékegységek helyességét.
5. Az `interpreter.js` bejárja az AST-t és módosítja a virtuális robot állapotát.
6. A `main.js` összefogja a feldolgozást, kezeli a parancssort, és megjeleníti a naplót, a végállapotot, illetve igény szerint az AST-t és az SVG útvonalat.

A szintaktikai elemzési fa az ANTLR konkrét szerkezeti eredménye. Az AST ennek egyszerűsített változata: például `Program`, `Motion` és `Block` csomópontokat tartalmaz. Az interpreter ezt a fát járja be; nem pusztán a bemenet elfogadása vagy elutasítása történik.

## Fontos fájlok

### `Robot.g4`

Az ANTLR4 nyelvtan forrásfájlja. Kétféle szabályt tartalmaz:

- **Parser-szabályok**, például `program`, `statement`, `commandStmt`, `blockStmt`, `motion` és `repeatClause`: meghatározzák, milyen sorrendben és milyen szerkezetben állhatnak az utasítások.
- **Lexer-szabályok**, például `TURN`, `MOVE`, `INT`, `DEG_FLOAT`, `END`, `LINE_COMMENT` és `WS`: leírják, hogyan ismerhetők fel a kulcsszavak, irányok, számok, mértékek, utasításvégek, megjegyzések és szóközök.

A `statement*` ismétlődő utasítássorozatot, a `commandStmt | blockStmt` választást, a `repeatClause?` opcionális ismétlési részt, a zárójelezett `block` pedig összetett, egymásba ágyazható szerkezetet tesz lehetővé. A grammatikát az ANTLR dolgozza fel, és ebből készülnek a JavaScript lexer-, parser- és visitorfájlok.

### `ast.js`

Az AST építője. Az ANTLR által generált `RobotVisitor` osztályból származik, és az elemzési fa csomópontjait egyszerű JavaScript-objektumokká alakítja. A rövid és hosszú kulcsszavakat közös belső alakra normalizálja (például `trn` → `turn`, `f` → `forw`), feldolgozza a mértékeket, valamint hozzáadja az ismétlésszámot, a késleltetést és a forrásbeli sor-/oszlopadatokat. Az AST-t a szemantikai ellenőrző és az interpreter használja.

### `semantic.js`

Az AST szemantikai ellenőrzője. A szintaktikailag helyes programban is lehetnek értelmetlen parancsok, ezért ellenőrzi például, hogy egy művelet a megfelelő irányt használja-e, a mérték pozitív-e, illetve a szögmértéket fokként adták-e meg. A beágyazott blokkokat is bejárja, és a hibákat sor- és oszlopinformációval adja vissza. Hiba esetén a főprogram nem indítja el a szimulációt.

### `interpreter.js`

Az AST-alapú interpreter. A virtuális robot kezdeti állapota az origó (`x = 0`, `y = 0`), nulla irány- és fejállás, `up` guggolási állapot és nulla eltelt idő. A `turn` módosítja az irányt, a `move` trigonometria segítségével frissíti a koordinátákat, a `look` a fej dőlését vagy elfordulását, a `crouch` a guggolási állapotot, a `jump` pedig naplózott műveletként jelenik meg. A blokkok és ismétlések az AST csomópontjainak rekurzív végrehajtásával működnek. Az eredmény végrehajtási naplót, végállapotot és útvonalpontokat tartalmaz. A lépéskorlát az olyan végtelen ismétlések ellen véd, amelyekhez nem tartozik véges ismétlésszám.

### `main.js`

A parancssori belépési pont és az egyes feldolgozási fázisok összekötője. Beolvassa a fájlt vagy az `--eval` argumentum kódját, létrehozza az ANTLR lexert és parsert, és külön kezeli a lexikális, szintaktikai, illetve szemantikai hibákat. Sikeres ellenőrzés után meghívja az interprettert, kiírja a naplót és a végállapotot, opcionálisan megjeleníti az elemzési fát és az AST-t, illetve SVG-be menti az útvonalat. Importáláskor nem indít CLI-futtatást, ezért a modul tesztekből is használható.

### `antlr-4.13.2-complete.jar`

Az ANTLR 4.13.2 eszköz futtatható JAR-állománya. A `npm run generate` ezt indítja el Java-val, hogy a `Robot.g4` alapján előállítsa a `generated/` könyvtár JavaScript lexer-, parser- és visitorfájljait. A JAR **parsergenerátor**, nem a program futtatókörnyezete: a kész JavaScript-alkalmazás a Node.js alatt, az npm `antlr4` futtatókönyvtárát használva fut.

## Egyéb kapcsolódó fájlok

- `generated/`: az ANTLR által generált lexer, parser és visitor; általában a `Robot.g4` módosítása után kell újragenerálni.
- `tree.js`: az elemzési fa és az AST ember által olvasható kiírását segíti.
- `trace.js`: a szimulált útvonalból SVG-t készít.
- `tests.js`: a helyes és hibás bemenetek tesztjeit futtatja.
- `examples/`: példa RobotNyelv-programok.
- `package.json`: npm-parancsok és futásidejű függőségek.

## Hibakezelés és tesztelés

A lexer és a parser hibái külön kategóriában jelennek meg; a szemantikai hibákhoz a program forráshelyet is megad. A program szándékosan nem hajtja végre azokat a bemeneteket, amelyek nem mennek át a szemantikai ellenőrzésen.

A teljes tesztkészlet futtatása:

```bash
npm test
```

A tesztek a helyes programok eredményeit és a hibás bemenetek elutasítását vizsgálják. A tényleges sikerességi összesítést a futtatás írja ki; eredményt itt nem rögzítünk előre, mert az a kód aktuális állapotától függ.

## Megjegyzések

A `node_modules/` könyvtárat nem szükséges verziókezelni vagy kézzel kezelni; a függőségeket az `npm install` telepíti a `package.json` és a lockfájl alapján. A parserkód újragenerálásakor ügyelj arra, hogy a használt ANTLR eszköz verziója megegyezzen a JavaScript futtatókönyvtár verziójával (4.13.2).
