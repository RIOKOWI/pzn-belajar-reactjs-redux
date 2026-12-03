# ReactJS Redux
[https://docs.google.com/presentation/d/1BZzs5mGeEU6HIOZgRoAd3b2eDq9Oy8OBPnFN0lcf-iY](https://docs.google.com/presentation/d/1BZzs5mGeEU6HIOZgRoAd3b2eDq9Oy8OBPnFN0lcf-iY)


# Pengenalan
## Global State Management
- Sebelumnya, kita sudah belajar tentang State Management di React, untuk manajemen data di dalam komponen
- Kita juga sudah belajar tentang Context, yang digunakan untuk manajemen data dari komponen parent ke child
- Lantas bagaimana jika kita ada kebutuhan membuat data (state) yang memang ingin bisa diakses secara global? Yang artinya bisa diakses dari manapun, komponen manapun, bahkan jika berbeda parent sama sekali. Layaknya Global State Management
- Jawabannya, kita butuh bantuan sebuah tempat untuk menyimpan State tersebut, atau kita sebut Store

## Redux
- Redux adalah Store library untuk menyimpan State
- Redux membolehkan kita menyimpan state dan diakses dari komponen atau halaman manapun
- Ini menjadikan manajamen state di multi komponen akan jadi lebih mudah menggunakan Redux
- Redux adalah project opensource yang populer untuk Global State Management
- [https://redux.js.org/](https://redux.js.org/)

## Diagram Store
[https://docs.google.com/presentation/d/1BZzs5mGeEU6HIOZgRoAd3b2eDq9Oy8OBPnFN0lcf-iY/edit?slide=id.g322aea68c0d_0_66#slide=id.g322aea68c0d_0_66](https://docs.google.com/presentation/d/1BZzs5mGeEU6HIOZgRoAd3b2eDq9Oy8OBPnFN0lcf-iY/edit?slide=id.g322aea68c0d_0_66#slide=id.g322aea68c0d_0_66)

---

# Setup

```
npm install react-router
npm install @reduxjs/toolkit
npm install react-redux
```
- Saat ingin menggunakan Redux, kita harus membuat Provider terlebih dahulu
- Caranya aplikasi yang kita buat, bisa kita bungkus dalam komponen Provider milik Redux
- Selanjutnya ada parameter yang wajib kita buat, yaitu store, tapi itu akan kita bahas di materi selanjutnya

contoh di file :
- [src\main.jsx](src\main.jsx)

---

# Store
## Store
- Store merupakan tempat dimana data State disimpan
- Saat menggunakan Redux, kita perlu membuat Store terlebih dahulu
- Nanti data State yang kita buat, akan kita masukkan kedalam Store tersebut
- Untuk membuat Store, kita bisa menggunakan function configureStore()
- [https://redux-toolkit.js.org/api/configureStore](https://redux-toolkit.js.org/api/configureStore)

contoh di file :
- []()
