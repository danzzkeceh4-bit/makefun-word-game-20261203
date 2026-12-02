# Rantai Kata

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/danzzkeceh4-bit/makefun-word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/danzzkeceh4-bit/makefun-word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![no network](https://img.shields.io/badge/network-none-brightgreen)](game/index.html)

Game rantai kata berbahasa Indonesia yang dimainkan 90 detik per ronde.
Ketik sebuah kata, lalu kata berikutnya **wajib diawali huruf terakhir kata
sebelumnya** — misalnya `kucing` → `gajah` → `harimau` → `ular`.

## Cara main

1. Buka `game/index.html` di desktop Chrome (atau serve folder `game/`
   dengan server statis apa pun, lalu buka `http://localhost:8080`).
2. Klik **Mulai Main**, lalu ketik kata dan tekan **Enter**.
3. Kata harus ada di kamus bawaan (500+ kata Indonesia umum), minimal
   3 huruf, belum pernah dipakai, dan diawali huruf target yang ditampilkan.
4. Skor: panjang kata × 10, plus bonus kombo saat rantai beruntunmu
   mencapai 3 kata atau lebih. Kata salah memutus kombo.
5. Saat timer 90 detik habis, lihat skor akhir, rantai terpanjang, dan
   kata terpanjangmu — lalu tekan **Main Lagi**.

Tidak butuh instalasi, tidak butuh jaringan: semua file lokal di `game/`.
