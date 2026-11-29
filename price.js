// Hardware budget in IDR, not a vendor quote. See the Anggaran panel for the dated basis.
const PRICE_BASELINE = 450_000_000;
const PRICE_SOURCE = 'https://gugik.id/product/dell-poweredge-r760-2u-2x-xeon-gold-6438n-32c-256gb-ddr5-3x2-4tb-sas-2x960gb-m-2-baru-garansi-resmi/';
const PRICE_SCOPE = 'Anggaran perangkat keras; PPN, lisensi, jasa, pengiriman, dan GPU di luar estimasi.';
const PRICE_DATE = '29 November 2026';
// ponytail: budgets cover only the two documented BOMs. Add vendor quotes before pricing other SKUs.
function estimatePrice(r, e, p, env) {
  if (!r?.cpu || !(r.t.vcpu || r.t.ram || r.t.ssd) || p.brand !== 'dell' || p.nic !== '25') return null;
  const dev = env === 'dev';
  if (r.cpu.sku !== 'Intel Xeon Silver 4510' || r.cpu.sockets !== (dev ? 1 : 2) ||
      r.mem.size !== 32 || r.mem.dpc !== 1 || r.st.n !== 4 ||
      e.raid !== '10' || e.cls !== (dev ? 'RI' : 'MU') || e.iface !== (dev ? 'SATA' : 'SAS') ||
      e.driveTB !== (dev ? 1.92 : 1.6) || e.gpu !== 'none') return null;
  const step = 25_000_000;
  // Planning factors, not measured upgrade prices. Round out to avoid false precision.
  return dev ? [Math.floor(PRICE_BASELINE * .45 / step) * step, Math.ceil(PRICE_BASELINE * .75 / step) * step] :
    [Math.floor(PRICE_BASELINE * .67 / step) * step, Math.ceil(PRICE_BASELINE * 1.15 / step) * step];
}
function totalPrice(dev, stg) {
  return dev && stg ? [dev[0] + stg[0], dev[1] + stg[1]] : null;
}
if (typeof module !== 'undefined') module.exports = { estimatePrice, totalPrice };
