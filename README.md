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
- [src\main.jsx](src\main.jsx)

---

# State
## State
- Setelah kita membuat Store, kita bisa mulai membuat State di Store
- Namun integrasi antara Store dan State itu dilakukan via Reducer
- Redux menggunakan konsep Slice yang merupakan kombinasi dari State dan Reducer
- Untuk membuat Slice, kita bisa menggunakan function createSlice()
- [https://redux-toolkit.js.org/api/createSlice](https://redux-toolkit.js.org/api/createSlice)
- Saat kita membuat State, kita perlu tentukan initial value (nilai awal nya)

## Tugas
- Misal kita akan membuat Slice yang digunakan untuk melakukan Counter
- Kita akan buat dengan nama counterSlice.js

## Meregistrasikan Reducer
- Setelah kita membuat State menggunakan Slice, kita perlu registrasikan Reducer dari Slice tersebut
- Saat ini mungkin kita belum membuat Reducer, nanti kita akan bahas Reducer di materi Action

## Menggunakan State
- Untuk menggunakan State yang ada di Store, kita bisa menggunakan function useSelector()
- [https://react-redux.js.org/api/hooks#useselector](https://react-redux.js.org/api/hooks#useselector)
- Kita bisa tentukan State mana yang akan kita gunakan dengan menyebutkan nama state nya yang sama dengan nama di Slice

## Immutable State
- Saat kita menggunakan State Management di React, kita diberi function untuk mengubah State nya
- Sedangkan di Redux, hal itu tidak ada
- Kita tidak diberi function untuk mengubah nilai di State
- Lantas bagaimana jika kita ingin mengubah data di State?
- Maka kita harus menggunakan Action, yang akan kita bahas di materi selanjutnya

contoh di file :
- [src\counterSlice.js](src\counterSlice.js)
- [src\main.jsx](src\main.jsx)
- [src\Counter.jsx](src\Counter.jsx)

---

# Action
## Action
- Action di Redux sebenarnya adalah Reducer, namun cara membuatnya lebih mudah
- Kita bisa membuat Action dengan cara membuat semua function Reducer di Slice
- Secara otomatis nanti kita bisa menggunakan nama function Reducer sebagai Action di Redux

## Immer Library
- Seperti yang kita tahu, bahwa React menyarankan bahwa kita harus membuat data Immutable di State
- Di materi React Dasar kita sudah belajar tentang Immer Library untuk mempermudah
- Saat kita menggunakan Redux, secara otomatis Redux menggunakan Immer Library ketika menggunakan Reducer
- Dengan begitu, kita tidak perlu lagi melakukan copy data lagi secara manual, karena hal itu sudah dilakukan otomatis oleh Immer Library

## Tugas
- Kita akan coba tambahkan beberapa Reducer di counterSlice
- increment(state) untuk melakukan increment
- decrement(state) untuk melakukan decrement

## Memanggil Action
- Setelah kita membuat Action menggunakan Reducer, selanjutnya kita bisa memanggil Action tersebut menggunakan dispatch, sama seperti Reducer biasanya
- Untuk membuat Dispatch, kita bisa menggunakan useDispatch() function
- https://react-redux.js.org/api/hooks#usedispatch
- Selanjutnya kita bisa gunakan Action yang sebelumnya sudah kita buat untuk menentukan Reducer mana yang akan kita panggil


## Action Parameter
- Pada beberapa kasus, mungkin kita ingin mengirimkan parameter di Action
- Semua parameter yang kita kirim di Action, secara otomatis dia akan disimpan di attribute payload di parameter ke 2 di Reducer
- Misal ketika kita kirim dispatch(increment(2)), maka di reducer akan menerima (state, action), dimana action akan berisi type : “counter/increment”, dan payload : 2
- Kita bisa menggunakan tipe data apapun pada payload, dari tipe data sederhana seperti number, string, atau tipe data kompleks seperti array, object dan lain-lain

## Tugas
- Sekarang kita akan coba tambahkan parameter di Action sehingga bisa increment / decrement dengan value yang dikirim

contoh di file :
- [src\counterSlice.js](src\counterSlice.js)
- [src\main.jsx](src\main.jsx)
- [src\Counter.jsx](src\Counter.jsx)

---

# Global State
## Global State
- State yang kita simpan di Store, itu bisa diakses secara global dari komponen manapun
- Untuk membuktikan bahwa State di Store itu Global
- Kita akan coba menampilkan beberapa Counter

contoh di file :
- [src\main.jsx](src\main.jsx)

---

# Selector
## Selector
- Sebelumnya, kita sudah tahu untuk mendapatkan data State, kita bisa menggunakan Selector
- Kadang-kadang, kita ingin membuat Action yang digunakan untuk mendapatkan data di State, namun sayangnya bukan seperti itu cara Reducer
- Reducer bukan digunakan untuk mendapatkan data di State
- Untuk mendapatkan data yang lebih detail misalnya, kita bisa membuat Selector secara manual
- Cara membuatnya sama seperti ketika menggunakan Actions

## Tugas
- Misal, kita akan coba tambahkan selector untuk getDoubleCounter()
- Isi selector ini adalah mengambil data counter, namun dikalikan 2

## Selector dengan Parameter
- Selector mirip seperti Action, kita bisa tambahkan parameter
- Misal kita akan tambahkan selector baru dengan menambah parameter kali nya yang bisa dikirim oleh pengguna

contoh di file :
- [src\counterSlice.js](src\counterSlice.js)
- [src\Counter.jsx](src\Counter.jsx)

---

# Tugas
## Tugas
- Sekarang kita akan membuat TodoList Management yang memiliki multi halaman
- Kita akan manage halaman menggunakan React Router
- Kita akan manage data TodoList nya menggunakan Redux

## Buat State untuk TodoList di Store
- Hal pertama yang akan kita buat adalah, State untuk todolist di Store
- TodoList ini adalah Array yang berisikan Object Todo
- Object Todo akan berisi dua attribute, id dan name
- Kita akan buat dalam file src/todoListSlice.js

## Buat Action untuk TodoList di Store
- Selanjutnya, kita akan tambahkan Action ke useTodoList
- Kita akan tambahkan beberapa Action ke useTodoList: 
- Action addTodo({name}) untuk menambah todo
- Action removeTodo({id}) untuk menghapus todo
- Action updateTodo({id, name}) untuk mengupdate todo

## Buat Selector untuk TodoList di Store
- Selanjutnya, kita akan tambahkan Selector ke useTodoList
- Selector getTodo(id) untuk mendapatkan todo

## Buat Komponen AddTodo
- Kita akan buat komponen untuk AddTodo
- Komponen ini digunakan untuk menambah data todo ke useTodoList

## Buat Komponen UpdateTodo
- Kita akan membuat komponen ListTodo
- Komponen ini digunakan untuk menampilkan daftar todo, link menuju add todo, action untuk edit todo dan hapus todo

## Buat Komponen ListTodo
- Kita akan membuat komponen ListTodo
- Komponen ini digunakan untuk menampilkan daftar todo, link menuju add todo, action untuk edit todo dan hapus todo

## Tambahkan Routing
- Terakhir, kita tambahkan routing untuk aplikasi TodoList yang sudah kita buat



contoh di file :
- [src\counterSlice.js](src\counterSlice.js)
- [src\todo\todoListStlice.js](src\todo\todoListStlice.js)
- [src\todo\AddTodo.jsx](src\todo\AddTodo.jsx)
- [src\todo\UpdateTodo.jsx](src\todo\UpdateTodo.jsx)
- [src\main.jsx](src\main.jsx)
- [src\todo\ListTodo.jsx](src\todo\ListTodo.jsx)

---
