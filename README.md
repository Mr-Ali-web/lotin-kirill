# Lotin ↔ Kirill

O'zbek tilidagi matnni lotin va kirill yozuvlari o'rtasida o'giruvchi kichik vosita: CLI, kutubxona va brauzer sahifasi.

## Ishga tushirish

```bash
# CLI
node cli.js cyr "O'zbekiston — mening vatanim!"
node cli.js lat "Ўзбекистон — менинг ватаним!"
echo "Toshkent shahri" | node cli.js cyr

# Brauzer sahifasi
npm start            # http://localhost:4173

# Testlar
npm test
```

## Qoidalar

- `o'` → `ў`, `g'` → `ғ`, `sh` → `ш`, `ch` → `ч`
- `yo` → `ё`, `yu` → `ю`, `ya` → `я` (`yo'` → `йў` istisno)
- `q` → `қ`, `x` → `х`, `h` → `ҳ`
- Teskari yo'nalishda ham xuddi shu qoidalar amal qiladi
- Katta harflar saqlanadi: `O'ZBEKISTON` ↔ `ЎЗБЕКИСТОН`

## Tuzilma

- `src/translit.js` — asosiy mantiq (brauzer va Node uchun)
- `cli.js` — buyruq qatori vositasi
- `index.html` — brauzer interfeysi
- `test/translit.test.js` — testlar (`node --test`)
