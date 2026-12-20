#!/usr/bin/env node
// Hızlı tutarlılık denetimi (CI'da çalışır): metin, profil ve tarih hataları Vercel'e gitmeden yakalanır.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const grep = (re) => { try { return execSync(`git grep -nE ${JSON.stringify(re)} -- app components lib public next.config.mjs`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean); } catch { return []; } };
const hata = [];
// swaphubs.com artık terzihizmeti.com.tr ile AYNI Google profilini kullanır (cid=6436895271281342624); eski ayrı profil kalmamalı (sahip kararı, 20 Aralık 2026)
for (const l of grep('5846987472659818117|CYUmDLIgrCRREAE')) hata.push(`Eski Google profili: ${l}`);
// İşletme adı: "TERZİ Can - Antalya Tailoring Service" (eski kısa ad "TERZİ - Antalya Tailoring Service" kalmamalı)
for (const l of grep('TERZİ - Antalya Tailor')) hata.push(`Eski işletme adı: ${l}`);
// lastmod.json geçerli ve tarihler YYYY-MM-DD
const d = JSON.parse(readFileSync('lib/lastmod.json', 'utf8'));
for (const [k, v] of Object.entries(d)) if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) hata.push(`Bozuk lastmod: ${k}=${v}`);
if (hata.length) { console.error(hata.join('\n')); process.exit(1); }
console.log('kontrol tamam');
