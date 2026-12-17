import test from "node:test";
import assert from "node:assert/strict";
import { latinToCyrillic, cyrillicToLatin } from "../src/translit.js";

test("lotin -> kirill: digraf va harflar", () => {
  assert.equal(latinToCyrillic("O'zbekiston"), "Ўзбекистон");
  assert.equal(latinToCyrillic("Toshkent shahri"), "Тошкент шаҳри");
  assert.equal(latinToCyrillic("Salom, dunyo!"), "Салом, дунё!");
  assert.equal(latinToCyrillic("yaxshi"), "яхши");
  assert.equal(latinToCyrillic("yulduz"), "юлдуз");
  assert.equal(latinToCyrillic("yomon"), "ёмон");
  assert.equal(latinToCyrillic("yo'l"), "йўл");
  assert.equal(latinToCyrillic("g'oz"), "ғоз");
  assert.equal(latinToCyrillic("ma'mur"), "маъмур");
  assert.equal(latinToCyrillic("xalq"), "халқ");
  assert.equal(latinToCyrillic("havo"), "ҳаво");
  assert.equal(latinToCyrillic("Choy ichdim"), "Чой ичдим");
  assert.equal(latinToCyrillic("She'r"), "Шеър");
});

test("lotin -> kirill: katta harflar", () => {
  assert.equal(latinToCyrillic("O'ZBEKISTON"), "ЎЗБЕКИСТОН");
  assert.equal(latinToCyrillic("SHARQ"), "ШАРҚ");
});

test("kirill -> lotin: harflar", () => {
  assert.equal(cyrillicToLatin("Ўзбекистон"), "O'zbekiston");
  assert.equal(cyrillicToLatin("Тошкент шаҳри"), "Toshkent shahri");
  assert.equal(cyrillicToLatin("Салом, дунё!"), "Salom, dunyo!");
  assert.equal(cyrillicToLatin("Чой ичдим"), "Choy ichdim");
  assert.equal(cyrillicToLatin("Шеър"), "She'r");
  assert.equal(cyrillicToLatin("ғоз"), "g'oz");
});

test("kirill -> lotin: katta harflar", () => {
  assert.equal(cyrillicToLatin("ЎЗБЕКИСТОН"), "O'ZBEKISTON");
  assert.equal(cyrillicToLatin("ШАРҚ"), "SHARQ");
});

test("aylanma konvertatsiya", () => {
  const samples = ["O'zbekiston", "Toshkent shahri", "Salom, dunyo!", "yaxshi", "yo'l", "g'oz", "ma'mur", "xalq", "havo"];
  for (const s of samples) {
    assert.equal(cyrillicToLatin(latinToCyrillic(s)), s);
  }
});
