const { db, sign } = require('./_lib');
module.exports = async (req, res) => {
  const { nim, kode } = req.body || {};
  const r = await db('peserta?nim=eq.' + encodeURIComponent(nim) + '&kode=eq.' + encodeURIComponent(kode) + '&select=nim,nama,terkunci');
  const [p] = await r.json();
  if (!p) return res.status(401).json({ error: 'NIM atau kode salah' });
  res.json({ token: sign(p.nim), nim: p.nim, nama: p.nama, terkunci: p.terkunci });
};
