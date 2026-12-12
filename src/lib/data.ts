// Semua teks undangan ada di sini. Ganti teks contoh dengan data asli.
export const wedding = {
  // full = nama lengkap, title = gelar (opsional, kosongkan '' kalau tidak dipakai)
  groom: {
    nick: 'Yoki',
    full: 'Yoki Jati Perkasa',
    title: 'S.Kom.',
    father: 'Ir. Suprijadi',
    mother: 'Lilis Sumirat',
    parents: 'Putra dari Bapak Ir. Suprijadi & Ibu Lilis Sumirat',
  },
  bride: {
    nick: 'Adel',
    full: 'Ervi Delia Putri',
    title: 'S.Kom.',
    father: 'Adad Suganda',
    mother: 'Heni Farida',
    parents: 'Putri dari Bapak Adad Suganda & Ibu Heni Farida',
  },

  // Ilustrasi pasangan (sampul & hero)
  coupleImage: '/images/couple.webp',

  // Tanggal acara, format ISO dengan zona waktu (+07:00 = WIB)
  date: '2026-12-20T09:00:00+07:00',
  dateLabel: 'Minggu, 20 Desember 2026',

  story: {
    title: 'Kenal kami?',
    paragraphs: [
      'Iya, betul, ini kami!',
      'Waktu berlalu begitu cepat, dan dua bocah kecil ini sebentar lagi akan menikah.',
      'Karena itu, kami ingin mengajak Anda ikut merayakan hari bahagia saat kami resmi menjadi keluarga.',
    ],
    // Video pendek di public/videos/ (diutamakan dibanding foto). Kosong ('') = pakai foto.
    video: '/videos/Gif Yoki & Adel.mp4',
    // Taruh foto berdua di public/images/ lalu tulis namanya di sini.
    // Kosong ('') = kotak contoh.
    photo: '',
  },

  when: {
    intro: 'Yuk tandai tanggal ini di kalender, supaya tidak terlewat.',
    schedule: [
      { time: '09:00', title: 'Akad Nikah', text: 'Momen sakral yang paling kami nantikan. Mohon doanya.' },
      { time: '11:00', title: 'Resepsi', text: 'Makan siang, ngobrol santai, dan foto bersama.' },
      { time: '13:00', title: 'Hiburan', text: 'Musik, tawa, dan sedikit kejutan dari keluarga.' },
      { time: '14:00', title: 'Penutup', text: 'Potong kue dan salam perpisahan yang manis.' },
    ],
  },

  where: {
    intro: 'Akad nikah dan resepsi akan diadakan di',
    venue: 'Pawon Bu Sri 1',
    address: 'Kp. Babakan Gombong RT.03/05, Sukajadi, Kec. Soreang, Kabupaten Bandung, Jawa Barat 40911',
    maps: 'https://www.google.com/maps/search/?api=1&query=Pawon+Bu+Sri+1+Babakan+Gombong+Sukajadi+Soreang+Bandung',
    // Foto gedung di public/images/. Kosong ('') = kotak contoh.
    photo: '',
  },

  gifts: [
    { bank: 'BCA', number: '6790490523', name: 'Yoki Jati Perkasa' },
    { bank: 'Mandiri', number: '1300029009886', name: 'Ervi Delia Putri' },
  ],
}
