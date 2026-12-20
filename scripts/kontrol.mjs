#!/usr/bin/env node
// Hızlı tutarlılık denetimi (CI'da çalışır): metin, profil ve tarih hataları Vercel'e gitmeden yakalanır.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const grep = (re) => { try { return execSync(`git grep -nE ${JSON.stringify(re)} -- app components lib public next.config.mjs`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean); } catch { return []; } };
const hata = [];
// swaphubs.com'un tek Google profili cid=6436895271281342624; ana profil (…2624) ve eski kısa bağlantı kalmamalı
for (const l of grep('6436895271281342624|CaC4HSUlclRZEAE')) hata.push(`Eski Google profili: ${l}`);
// İşletme adı Google profilindeki gibi: "TERZİ Can - Antalya Tailoring Service"
for (const l of grep('TERZİ Can - Antalya Tailor')) hata.push(`Eski işletme adı: ${l}`);
// lastmod.json geçerli ve tarihler YYYY-MM-DD
const d = JSON.parse(readFileSync('lib/lastmod.json', 'utf8'));
for (const [k, v] of Object.entries(d)) if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) hata.push(`Bozuk lastmod: ${k}=${v}`);
if (hata.length) { console.error(hata.join('\n')); process.exit(1); }
console.log('kontrol tamam');
