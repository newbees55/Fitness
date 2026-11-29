/* FITNESS OS V2 — language layer (English / Bahasa Melayu) */
(function (G) {
  'use strict';
  const FOS = (G.FOS = G.FOS || {});
  const dict = {};
  FOS.addStrings = o => Object.assign(dict, o);
  FOS.lang = () => (FOS.Store && FOS.Store.state && FOS.Store.state.settings.lang) || (/^ms/i.test(navigator.language || '') ? 'ms' : 'en');
  FOS.t = (k, v) => {
    const e = dict[k];
    let s = e ? e[FOS.lang() === 'ms' ? 1 : 0] || e[0] : k;
    if (v) Object.keys(v).forEach(x => (s = s.split('{' + x + '}').join(v[x])));
    return s;
  };
  FOS.has = k => !!dict[k];
  FOS.keys = () => Object.keys(dict);
  // Localised helpers for data
  FOS.pick = pair => (pair ? pair[FOS.lang() === 'ms' ? 1 : 0] : '');
  FOS.exName = e => (e ? (FOS.lang() === 'ms' ? e.ms || e.en : e.en) : '');
  FOS.exNameAlt = e => (e ? (FOS.lang() === 'ms' ? e.en : e.ms || '') : '');
  FOS.mName = id => { const m = FOS.Data.MUSCLES[id]; return m ? (FOS.lang() === 'ms' ? m.ms : m.en) : id; };
  FOS.eqName = id => FOS.pick(FOS.Data.EQUIPMENT[id]) || id;

  FOS.addStrings({
    appName: ['FITNESS OS', 'FITNESS OS'],
    home: ['Home', 'Utama'], workout: ['Workout', 'Latihan'], library: ['Library', 'Pustaka'], progress: ['Progress', 'Kemajuan'], profile: ['Profile', 'Profil'],
    more: ['More', 'Lagi'], back: ['Back', 'Kembali'], close: ['Close', 'Tutup'], save: ['Save', 'Simpan'], cancel: ['Cancel', 'Batal'], delete: ['Delete', 'Padam'], edit: ['Edit', 'Edit'],
    add: ['Add', 'Tambah'], remove: ['Remove', 'Buang'], done: ['Done', 'Selesai'], yes: ['Yes', 'Ya'], no: ['No', 'Tidak'], ok: ['OK', 'OK'], start: ['Start', 'Mula'], stop: ['Stop', 'Henti'],
    search: ['Search', 'Cari'], all: ['All', 'Semua'], none: ['None', 'Tiada'], today: ['Today', 'Hari ini'], date: ['Date', 'Tarikh'], time: ['Time', 'Masa'], duration: ['Duration', 'Tempoh'],
    min: ['min', 'min'], sec: ['sec', 'saat'], kg: ['kg', 'kg'], km: ['km', 'km'], cm: ['cm', 'cm'], reps: ['reps', 'ulangan'], sets: ['sets', 'set'], set: ['Set', 'Set'], rest: ['Rest', 'Rehat'],
    notes: ['Notes', 'Nota'], name: ['Name', 'Nama'], saved: ['Saved', 'Disimpan'], deleted: ['Deleted', 'Dipadam'], added: ['Added', 'Ditambah'], undo: ['Undo', 'Buat asal'],
    confirm: ['Confirm', 'Sahkan'], areYouSure: ['Are you sure?', 'Adakah anda pasti?'], noData: ['No data yet', 'Belum ada data'], optional: ['optional', 'pilihan'],
    mon: ['Mon', 'Isn'], tue: ['Tue', 'Sel'], wed: ['Wed', 'Rab'], thu: ['Thu', 'Kha'], fri: ['Fri', 'Jum'], sat: ['Sat', 'Sab'], sun: ['Sun', 'Ahd'],
    goodMorning: ['Good morning', 'Selamat pagi'], goodAfternoon: ['Good afternoon', 'Selamat tengah hari'], goodEvening: ['Good evening', 'Selamat petang'], goodNight: ['Good night', 'Selamat malam'],
    kcal: ['kcal', 'kcal'], g: ['g', 'g'], ml: ['ml', 'ml'], total: ['Total', 'Jumlah'], avg: ['Average', 'Purata'], best: ['Best', 'Terbaik'], week: ['Week', 'Minggu'], month: ['Month', 'Bulan'],
    offlineReady: ['Ready to work offline', 'Sedia berfungsi luar talian'], updateReady: ['A new version is ready – reload to update', 'Versi baharu tersedia – muat semula untuk kemas kini'],
    sevenD: ['7 days', '7 hari'], thirtyD: ['30 days', '30 hari'], ninetyD: ['90 days', '90 hari'], sixM: ['6 months', '6 bulan'], allTime: ['All time', 'Sepanjang masa'],
    mapView: ['Muscle map', 'Peta otot'], coach: ['Coach', 'Jurulatih'], nutrition: ['Nutrition', 'Pemakanan'], recovery: ['Recovery', 'Pemulihan'], schedule: ['Schedule', 'Jadual'], cardio: ['Cardio', 'Kardio'],
    body: ['Body', 'Badan'], builder: ['Workout builder', 'Pembina latihan'], explore: ['Explore', 'Teroka'], secondaryNav: ['More sections', 'Bahagian lain']
  });
})(window);
