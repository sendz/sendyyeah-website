---
layout: post
title: Debloat Headunit Android Orca 9988 dan Pasang Open Headunit
type: post
date: 2026-12-26 21:11:00 +07:00
published: true
categories: [android, id]
tags: [android, orca, headunit, 9988, allwiner]
authors: sendy
comments: true
description: Debloat Headunit Android Orca 9988 lama dan pasang Open Headunit untuk mengaktifkan Android Auto
---

![Android Auto dengan Google Maps](./_assets/19-android-auto-dengan-maps.jpg)

Saya membeli headunit Android merek ORCA ini di Juli 2022, saat itu yang kepikiran hanya butuh Google Maps buat 
navigasi, jadi merasa belum perlu teknologi canggih seperti Apple Carplay atau Android Auto, dan harga headunit
yang sudah dilengkapi Carplay + Android Auto harganya lebih mahal saat itu. Beberapa tahun berlalu, penyakit android 
di _device_ kentang mulai terasa, update aplikasi makan _space_ dan buka aplikasi juga makan _RAM_. Beberapa kali 
mempertimbangkan untuk beli headunit baru, entah itu Android yang RAM di atas 6GB, atau kembali ke non-Android, seperti 
Kenwood atau Sony XAV series copotan Mitsubishi Xpander Cross, sayang sekali harganya lumayan mahal, kalau ngajuin 
proposal ke istri juga belum kuat alasannya.

Head unit di mobil saya merek ORCA 9988 dengan board K2001N, chip Allwinner A23, layar 1024 x 600, dan RAM 2 GB.
Soal versi Android, CPU-Z menampilkan Android 10, tapi API level-nya 25. API 25 itu Android 7.1.1, dan sistem memang 
melaporkan 7.1.1, membingungkan tapi sering terjadi di perangkat android murahan. Dengan _storage_ cuma 16 GB, memang 
udah gak bisa diapa-apain.

<!-- truncate -->

Awalnya saya cuma ingin head unit ini nggak lemot dengan non-aktifkan beberapa aplikasi yang memang tidak pernah digunakan, 
sampai akhirnya nemu Open Headunit, Untuk menambahkan fitur Android Auto meski cuma bisa mode _wired_.

![CPU-Z tab SOC menampilkan Allwinner A23, 4 core Cortex-A7, dan GPU Mali-400 MP](./_assets/13-cpuz-soc.png)

*CPU-Z tab SOC. Chipnya terbaca Allwinner A23, 4 core Cortex-A7 di 1,20 GHz, dengan GPU Mali-400 MP.*

![CPU-Z tab DEVICE menampilkan Total RAM 2048 MB, layar 1024 x 600, dan Internal Storage 16,00 GB](./_assets/14-cpuz-device.png)

*CPU-Z tab DEVICE. Total RAM 2048 MB, resolusi 1024 x 600, Internal Storage 16,00 GB.*

![CPU-Z tab SYSTEM menampilkan Android Version 10 dan API Level 25](./_assets/15-cpuz-system.png)

*CPU-Z tab SYSTEM. Android Version tertulis 10, tapi API Level 25. API 25 itu Android 7.1.1, jadi label versinya beda dengan API-nya.*

## Debloat biar Tidak Lemot

RAM 2GB ternyata tidak cukup, meski sedikit lebih cepat dibandingkan punya teman yang RAM 1GB, tetap saja tidak segegas di perangkat mobile yang RAM 8GB. Dengan aplikasi bawaan yang tidak bisa dihapus seperti YouTube, Netflix, Spotify, kadang mereka jalan di background dengan sendirinya padahal tidak pernah dibuka, untuk _disable_ aplikasi-aplikasi itu lewat menu _Settings_ juga tidak bisa karena tombolnya _disabled_.

Sebelum eksekusi, saya backup dulu semua nama _package_, jaga-jaga biar kalau ternyata ada yang rusak, tinggal restore _package_ nya tanpa harus reset factory, dan sebisa mungkin tanpa `root` karena saya tidak mau menambah resiko _device_-nya _brick_, semua aplikasi dan paket tidak perlu saya matikan dengan `adb shell pm disable-user <package-name>`, dan `adb shell pm enable <package-name>` kalau mau kembalikan.

Masalah awal yang ada di head unit ini adalah tidak tersedianya ADB jalur kabel / USB, sudah dicoba dengan USB-A dengan USB-A, USB-A dengan USB-C, tetap tidak nyambung, dan satu-satunya jalan adalah wireless debugging lewaet Wi-Fi. Permasalahan lainnya adalah, saya harus tetap membuka layar Developer Options agar `device` di ADB tidak mendadak offline, entah itu saat saya di home screen, buka aplikasi lain, atau setelah head unit restart, jadinya harus bolak-balik ke _Developer Options_ biar ADB tetap terhubung.

![Layar Wi-Fi head unit dengan IP 192.168.1.144](./_assets/00-wifi-ip.png)

*Layar Wi-Fi head unit. IP-nya 192.168.1.144 dan MAC-nya d8:00:19:4d:a5:d3.*

### Disable Aplikasi yang Tidak Perlu

Aplikasi yang saya matikan saya bagi jadi dua batch. Batch pertama isinya bloat vendor: layanan iklan Carad, toko aplikasi Carstore, buku panduan, factory test, dan aplikasi MyCar. Batch kedua isinya YouTube, Netflix, Google Maps, dan Spotify. Total sembilan package. Selain itu, Zlink yang memang sudah disabled sejak awal saya biarkan disabled.

Yang saya pertahankan antara lain Google Play Services, GSF, keyboard bawaan, launcher, SystemUI, Bluetooth, audio DSP, CAN, radio, kamera mundur, file manager, dan semua layanan mobil yang namanya diawali `com.nwd`. OsmAnd juga saya kunci untuk tidak disentuh, termasuk data petanya yang sekitar 1 GB di `/sdcard/Android/data/net.osmand` karena sering saya gunakan untuk perjalanan jauh dengan peta _offline_.

Hasilnya, proses YouTube, Netflix, Maps, dan Spotify hilang dari daftar. Sebelum reboot, MemFree naik dari sekitar 62 MB ke 92 MB dan cache naik. Setelah reboot, GMS dan Play Store yang saya pertahankan justru aktif lebih besar, jadi angka MemFree nggak kelihatan banyak berubah. Tapi yang penting, aplikasi yang nggak dipakai sudah nggak jalan lagi di background. Saya juga tes radio, kamera mundur, Bluetooth, tombol setir, OsmAnd, Chrome, dan Play Store. Semuanya normal.

Berikut _package_ atau aplikasi yang saya matikan:

```plaintext
# Batch 1: vendor bloat
com.nwd.carad.service
com.nwd.carstore.service
com.nwd.guidebookskin
com.nwd.whole.machine
com.nwd.mycar
# Batch 2: unused media/Google
com.google.android.youtube
com.netflix.mediaclient
com.google.android.apps.maps
com.spotify.music
```

## Setup Android Auto

Selain lemot, koneksi audio dari smartphone ke headunit juga sering bermasalah karena mengandalkan koneksi Bluetooth, entah kenapa head unit android di pasaran jarang sekali tersedia koneksi AUX, ini membuat penyesalah semakin menjadi dan ingin kembali ke Kenwood atau beli Sony saja, cuma kan jadi keluar uang lagi kan?

### Pengalaman dengan AA Bridge

Sebenarnya saya pernah menggunakan [AA Bridge](https://github.com/alimorgaan/AA-Bridge) di smartphone android saya, cara kerjanya adalah menjadikan smartphone sebagai server android auto, yang kemudian ditampilkan di CarbitLink yang biasa terpasang di head unit android lawas maupun di head unit non-android. Beberapa kelebihan dan kekurangan si AA Bridge yang sudah saya gunakan sekitar sebulan ini:

**Plus**

- Bisa untuk headunit non-android, asal ada CarbitLink atau EasyConnection, bahkan ada bisa Android Auto di headunit bawaan Suzuki XL7 di [Threads](https://www.threads.com/@bangkitilhamm/post/DgUAhSVGd6x)
- Dua mode pilihan, wired dengan USB, atau wireless dengan Wi-Fi Direct
- Tidak perlu memasang aplikasi tambahan di Headunit, karena server Android Auto akan jalan di smartphone, jadi tidak nambah beban di headunit yang kurus itu

**Minus**

- Sulit untuk menyambungkan ke mode wireless, harus bolak-balik ke _Settings di Headunit -> Wi-Fi Direct -> CarbitLink -> Buka smartphone -> Buka AA Bridge -> Konek_, jadinya saya lebih sering mode wired ke USB
- Audio jalan di jalur yang berbeda, meski Android Auto sudah terhubung lewat Wi-Fi Direct maupun USB
- Smartphone sering lebih panas dan baterainya agak boros karena menjalankan Android Auto Server, 
- Ketika saya sambungkan pakai USB, ekspektasi saya baterainya tidak akan berkurang karena dapat power dari USB, nyatanya baterai tetap berkurang selama perjalanan

### Coba Aktifkan ZLink

Di Headunit ORCA 9988 lite ini sebenarnya ada ZLink, kondisinya _disabled_, saya coba aktifkan karena setahu saya di beberapa Headunit yang support Android Auto, koneknya ke ZLink ini. Tapi ternyata, muncul dialog meminta aktivasi, dan ada pesan ini, menandakan bahwa Headunit ini tidak menilik chip MFI yang diperlukan untuk Apple Carplay.

> MFI Error. The MFI chip is not detected and the CarPlay feature won't work.

Oke lah, saya juga cuma butuh Android Auto, namun setelah saya pilih _CANCEL_, saya coba aktivasi, dan ternyata tidak bisa, mungkin butuh kode aktivasi dari vendor atau bayar lisensinya.

![Zlink menampilkan layar Activation dan dialog MFI Error](./_assets//11-zlink-mfi-error.png)

*Tampilan Zlink waktu dibuka. Statusnya belum aktif dan chip MFI-nya tidak terdeteksi.*

![Layar Setting Zlink setelah dialog dibatalkan](./_assets//12-zlink-settings.png)

*Setelah dialog dibatalkan, Zlink cuma menampilkan layar Setting. Aktivasi tidak saya lanjutkan.*

Sempat juga saya coba DiPlay, aplikasi CarPlay open source yang APK-nya bisa diunduh dari GitHub dengan ukurannya sekitar 19 MB, ternyata DiPlay ini untuk Apple Carplay saja, tapi di rumah tidak ada yang pakaiiPhone. DiPlay saya _uninstall_ lagi.

### Open Headunit

Kemudian saya coba pasang [Open Headunit](https://headunit.andrerinas.com/) yang saya _download_ APK nya dari Github, sebenarnya tersedia juga di [Google Play](https://play.google.com/store/apps/details?id=com.andrerinas.headunitrevived) dengan harga Rp 66.000,- sekali bayar, karena saya tidak tahu bedanya apa antara versi Github yang tinggal download dan dari Google Play, jadinya saya pakai dari Github.

Memang agak ribet kalau belum terbiasa, download dulu ke laptop, lalu install lewat adb

```sh
adb install -r ~/Downloads/apk/open-headunit-3.5.0.apk
```

Setelah dibuka, wizard onboarding-nya saya lewati dengan setelan begini:

- Android Auto size: biarkan default
- Audio: DO IT LATER
- Auto-connect USB device: ON
- Auto-start on USB: ON
- Location: CONNECTED PHONE
- Permissions: Enable all, 5 dari 5 granted
- Ringkasan: USB, resolusi 720p, codec H.264

![Onboarding Open Headunit bagian Android Auto size](./_assets/01-open-headunit-size.png)

*Layar pengaturan ukuran Android Auto atau DPI. Saya biarkan default.*

![Onboarding Open Headunit bagian Audio](./_assets/02-open-headunit-audio.png)

*Layar Audio. Saya pilih DO IT LATER karena routing audio bisa diatur belakangan.*

![Onboarding Open Headunit bagian Location](./_assets/03-open-headunit-location.png)

*Layar Location. Saya pakai GPS dari HP, jadi pilih CONNECTED PHONE.*

![Onboarding Open Headunit bagian Enable permissions](./_assets/04-open-headunit-permissions.png)

*Layar izin. Saya tekan Enable all dan semua izin diberikan.*

![Layar utama Open Headunit setelah onboarding](./_assets/05-open-headunit-main.png)

*Layar utama Open Headunit. Tombol USB yang saya pakai untuk koneksi ke HP.*

Sambungan pertama sempat gagal karena CarbitLink tadi. Setelah CarbitLink dinetralkan, HP Sharp AQUOS Sense 9 saya colok ke USB head unit. HP-nya masuk mode Android Open Accessory. Layar Open Headunit langsung menampilkan proyeksi Android Auto. Google Maps, kartu media, dan dock aplikasi muncul di layar 1024x600.

![Android Auto wired aktif menampilkan Google Maps dan media player](./_assets/07-android-auto-connected.png)

*Android Auto wired sudah jalan di layar 1024x600. Google Maps, media player, dan dock aplikasi tampil normal.*

#### USB Conflict dengan CarbitLink

Masalah berikutnya lebih menjengkelkan. Ternyata ada aplikasi bernama CarbitLink yang sebenarnya sama dengan EasyConnect, package-nya `net.easyconn`. Setiap head unit baru nyala, dia aktif lagi dan langsung menyerobot HP lewat USB. Open Headunit jadi bilang "No USB device connected", padahal HP sudah dicolok. Saya disable package-nya, tapi setelah reboot dia di-enable ulang oleh vendor. Akhirnya saya disable dua komponen pemicunya, yaitu `UsbIntentReceiver` dan `MainActivity`. Setelah reboot, package-nya memang aktif lagi, tapi dua komponen itu tetap disabled dan prosesnya nggak jalan. Saya cukupkan sampai di situ karena ada momen layar freeze dan cuma bisa buka setting jam dari home screen. Karena khawatir kejadian lagi, saya nggak memaksakan reboot atau eksperimen tambahan.

![Open Headunit menampilkan pesan No USB device connected](./_assets/06-usb-conflict.png)

*Screenshot waktu Open Headunit belum bisa memakai USB karena HP lebih dulu dipegang CarbitLink.*

### OsmAnd di Android Auto Belum Beres

Di sini ada satu masalah, di OsmAnd yang diproyeksikan ke Android Auto, saat saya ketik alamat dengan virtual keyboard yang muncul, baru saja satu huruf dipencet OsmAnd reload, kemudian keyboard hilang dan inputnya tidak masuk.

Saya sempat curiga Open Headunit atau DPI salah. Tapi setelah saya tes mengetik di Google Maps lewat Android Auto, semuanya normal. Teks masuk, saran muncul, keyboard tetap tampil, nggak ada reload. Sesi Android Auto di head unit juga tetap terhubung selama masalah OsmAnd terjadi. Jadi kesimpulannya bukan di Open Headunit atau head unit, tapi di aplikasi OsmAnd di HP.

![OsmAnd di Android Auto menampilkan layar pencarian](./_assets/08-osmand-aa-search.png)

*Tampilan OsmAnd di Android Auto waktu masalah ketik alamat muncul. Keyboard sempat muncul, tapi setelah diketik layarnya reload.*

![Google Maps di Android Auto menampilkan keyboard](./_assets/09-gmaps-search-keyboard.png)

*Google Maps di Android Auto. Keyboard HP muncul normal waktu kolom pencarian dipilih.*

![Mengetik di Google Maps Android Auto berhasil](./_assets/10-gmaps-typing-ok.png)

*Tes ketik di Google Maps berhasil. Teks masuk, saran muncul, keyboard tetap tampil, dan nggak ada reload.*

Sementara ini saya pakai Google Maps di Android Auto untuk navigasi online, dan OsmAnd tetap di head unit untuk peta offline. Rencananya nanti saya coba update OsmAnd di HP atau ganti map rendering engine-nya antara versi OpenGL dan versi biasa. Kalau masih bermasalah, mungkin perlu ambil logcat dari HP langsung.

## Butuh Lubang USB

Tidak seperti headunit non-Android, rata-rata Headunit android yang beredar di pasaran memiliki desain yang sama, deckless (tidak memiliki deck CD/DVD/Kaset), hanya layar dan tombol _capacitive_, tidak ada port USB di depan, hanya disediakan kabel pigtail USB yang dicolok lewat belakang unitnya.

Sebelumnya, saya simpan kabel USB itu di dalam laci dashboard, karena akan jarang saya pakai pikir saya waktu itu, namun saat saya sudah mulai menggunakan AA Bridge dengan kabel, meninggalkan smartphone di dalam laci selama perjalanan mungkin bukan hal yang nyaman, dan menyimpannya di luar laci membuat kabel USB terjepit pintu laci selama perjalanan, dan sudah memakan korban 1 kabel rusak.

Ide saya adalah melubangi tombol dummy untuk airbag yang ada di dashboard Kia Rio UB, tapi sayang juga kalau harus melubangi plastik, akhirnya buka Fusion 360, desain untuk 2 lubang USB, cetak dengan bahan PETG. Meski tidak akurat, tapi lumayan lah.

![Desain lubang USB dengan Fusion 360](./_assets/16-fusion360.jpg)

*Desain USB Holder*

![Hasil cetak dengan PETG](./_assets/17-hasil-cetak-petg.jpg)

*Hasil cetak dengan bahan PETG*

## Akhirnya Selesai

Sekarang tidak perlu lagi install AA Bridge di beberapa smartphone, karena server Android Auto sudah dipasang di headunit dengan bantuan aplikasi Open Headunit.

![Pair dengan Samsung A32 yang lama nganggur](./_assets//18-pair-a32.jpg)
