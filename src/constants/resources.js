export const resources={
 kategori:{table:'kategori_olahraga',pk:'id_kategori',fields:['nama_kategori','deskripsi'],search:['nama_kategori','deskripsi'],filters:[]},
 olahraga:{table:'olahraga',pk:'id_olahraga',fields:['id_kategori','nama_olahraga','deskripsi','status'],search:['nama_olahraga','deskripsi'],filters:['id_kategori','status']},
 aktivitas:{table:'aktivitas_olahraga',pk:'id_aktivitas',owner:'id_user',fields:['id_olahraga','tanggal','durasi_menit','intensitas','catatan'],search:['intensitas','catatan'],filters:['id_olahraga','tanggal']},
 jadwal:{table:'jadwal_olahraga',pk:'id_jadwal',owner:'id_user',fields:['id_olahraga','tanggal','waktu','status'],search:['status'],filters:['id_olahraga','tanggal','status']},
 target:{table:'target_olahraga',pk:'id_target',owner:'id_user',fields:['nama_target','target_durasi_menit','periode','tanggal_mulai','tanggal_selesai','status'],search:['nama_target','periode','status'],filters:['status','periode']}
};
export const adminOnly=new Set(['kategori','olahraga']);
