// DSD new.xlsx / Project Register A2:B31, K2:L31. Totals rebuilt and matched K33:L35.
// Tuple format: [vCPU, RAM GB, SSD GB]. Shared capacity counted once per environment.
const DSD = [
  {"no": "1, 3, 9, 11", "name": "Host bersama 1: SQ-BCA Travel Fair, Hermes, Galileo Rewards (GRS), Olympus (KPI Dashboard)", "dev": [4, 8, 100], "stg": [4, 8, 100]},
  {"no": "2", "name": "Garuda PLP (GA PLP)", "dev": [4, 8, 100], "stg": [4, 16, 100]},
  {"no": "4", "name": "IRIS (GIP Instance), DEV gabungan", "dev": [4, 8, 80], "stg": [2, 8, 60]},
  {"no": "5", "name": "IRIS (ATI Instance), DEV ikut GIP", "dev": [0, 0, 0], "stg": [2, 8, 60]},
  {"no": "6", "name": "LCCS", "dev": [2, 8, 60], "stg": [4, 8, 80]},
  {"no": "7", "name": "Agrodana MT4 Stop Control (Linux)", "dev": [2, 4, 40], "stg": [2, 8, 60]},
  {"no": "7", "name": "Agrodana MT4 Stop Control (Windows)", "dev": [2, 4, 60], "stg": [2, 4, 60], "win": true},
  {"no": "8", "name": "Timkado Travelcast", "dev": [2, 4, 40], "stg": [2, 8, 40]},
  {"no": "10", "name": "Argus / ATI One", "dev": [2, 8, 60], "stg": [2, 8, 60]},
  {"no": "12", "name": "FlyKoto v2.0", "dev": [2, 4, 40], "stg": [2, 4, 40]},
  {"no": "13", "name": "ATI Website (tanpa server ATI)", "dev": [0, 0, 0], "stg": [0, 0, 0]},
  {"no": "14, 15", "name": "Host bersama 2: ETM AU, ETM NZ", "dev": [2, 4, 40], "stg": [2, 4, 40]},
  {"no": "16", "name": "PULSE", "dev": [2, 4, 40], "stg": [2, 4, 40]},
  {"no": "17", "name": "Themis (SQ Fare Filing Automation)", "dev": [2, 4, 40], "stg": [2, 4, 40]},
  {"no": "18", "name": "Muse", "dev": [2, 4, 60], "stg": [2, 4, 60]},
  {"no": "19", "name": "RAGnosis", "dev": [2, 8, 60], "stg": [4, 8, 60]},
  {"no": "20", "name": "Arkon", "dev": [2, 8, 60], "stg": [2, 8, 60]},
  {"no": "21", "name": "Scribe", "dev": [2, 4, 60], "stg": [2, 8, 60]},
  {"no": "22", "name": "FlyNotify", "dev": [2, 4, 40], "stg": [2, 8, 60]},
  {"no": "23, 24, 25", "name": "Host bersama 3: PH Maverick, PH Odessy, PH Argonauts", "dev": [2, 4, 40], "stg": [2, 4, 40]},
  {"no": "26", "name": "Astraea (2 VM STAGING)", "dev": [4, 16, 100], "stg": [8, 32, 200]},
  {"no": "27", "name": "TBA 27 (placeholder)", "dev": [2, 4, 40], "stg": [2, 8, 60]},
  {"no": "28", "name": "TBA 28 (placeholder)", "dev": [2, 4, 40], "stg": [2, 8, 60]},
  {"no": "29", "name": "TBA 29 (placeholder)", "dev": [2, 4, 40], "stg": [2, 8, 60]},
  {"no": "30", "name": "TBA 30 (placeholder)", "dev": [2, 4, 40], "stg": [2, 8, 60]},
];

// Project Register B39:B42, K39:L42. No DEV/STAGING allocation in the source.
const DSD_REFERENCE = [
  { name: 'Falcon', status: 'Diarsipkan' },
  { name: 'Fulan - A Virtual Team', status: 'Belum ada estimasi' },
  { name: 'ATI Platform', status: 'Belum ada estimasi' },
  { name: 'Mercury', status: 'Belum ada estimasi' },
];

// CPU ladder, 5th Gen Xeon Scalable (LGA4677), fits Dell R760 / HPE DL380 Gen11 / Lenovo SR650 V3.
// First rung with enough cores wins. ponytail: fixed ladder, not a price optimiser; add SKUs when vendors quote others.
const CPUS = [
  { sockets: 1, sku: 'Intel Xeon Silver 4510', cores: 12, ghz: '2.4 / 4.1', tdp: 150, mem: 'DDR5-4400' },
  { sockets: 1, sku: 'Intel Xeon Silver 4514Y', cores: 16, ghz: '2.0 / 3.4', tdp: 150, mem: 'DDR5-4400' },
  { sockets: 2, sku: 'Intel Xeon Silver 4510', cores: 12, ghz: '2.4 / 4.1', tdp: 150, mem: 'DDR5-4400' },
  { sockets: 2, sku: 'Intel Xeon Silver 4514Y', cores: 16, ghz: '2.0 / 3.4', tdp: 150, mem: 'DDR5-4400' },
  { sockets: 2, sku: 'Intel Xeon Gold 6542Y', cores: 24, ghz: '2.9 / 4.1', tdp: 250, mem: 'DDR5-5200 (verify)' },
  { sockets: 2, sku: 'Intel Xeon Gold 6548Y+', cores: 32, ghz: '2.5 / 4.1', tdp: 250, mem: 'DDR5-5200' },
];
const DIMM_GB = [16, 32, 64];
// SR650 V3 standard independent mode, identical population per CPU. See README.
// ponytail: compare validated homogeneous layouts, not all OEM combinations or prices.
const LENOVO_DIMMS = { '6x32': [6, 32, 6], '12x16': [12, 16, 8], '8x16': [8, 16, 8], '4x32': [4, 32, 4], '8x32': [8, 32, 8] };
const DRIVE_TB = { RI: [1.92, 3.84, 7.68], MU: [1.6, 3.2, 6.4] }; // RI = read-intensive ~1 DWPD, MU = mixed-use ~3 DWPD
const LENOVO_SATA_960 = { RI: '4XB7B09968', MU: '4XB7B09973' };
function driveSizesFor(brand, cls, iface) {
  return brand === 'lenovo' && iface === 'SATA' ? [0.96, ...DRIVE_TB[cls]] : DRIVE_TB[cls];
}
const GPUS = {
  none: null,
  L4: { name: 'NVIDIA L4 24 GB (PCIe, 72 W, passive)', w: 72 },
  L40S: { name: 'NVIDIA L40S 48 GB (PCIe, 350 W, passive, needs GPU enablement kit)', w: 350 },
};
// Platform names verified on OEM pages/listings; items marked (verify) need vendor P/N confirmation.
const PLAT = {
  dell: {
    model: 'Dell PowerEdge R760 (2U rack, 2-socket, 4th/5th Gen Xeon Scalable)',
    raid: { SATA: 'Dell PERC H755 (8 GB NV cache, SAS/SATA)', SAS: 'Dell PERC H755 (8 GB NV cache, SAS/SATA)', NVMe: 'Dell PERC H965i (8 GB NV cache, NVMe/SAS/SATA)' },
    boot: 'Dell BOSS-N1, 2 x 480 GB M.2 NVMe, hardware RAID 1, rear hot-swap',
    bmc: 'iDRAC9 Enterprise licence, dedicated 1GbE management port',
    psu: [800, 1100, 1400], tpm: 'TPM 2.0 v3', rails: 'ReadyRails sliding rails + cable management arm',
    warranty: '3 years ProSupport, next business day onsite (Keep Your Hard Drive optional)',
  },
  hpe: {
    model: 'HPE ProLiant DL380 Gen11 (2U rack, 2-socket, 4th/5th Gen Xeon Scalable)',
    raid: { SATA: 'HPE MR408i-o Gen11 (4 GB cache, OCP, tri-mode)', SAS: 'HPE MR408i-o Gen11 (4 GB cache, OCP, tri-mode)', NVMe: 'HPE MR408i-o Gen11 (4 GB cache, OCP, tri-mode)' },
    boot: 'HPE NS204i-u Gen11 boot device, 2 x 480 GB M.2 NVMe, hardware RAID 1, hot-plug',
    bmc: 'HPE iLO 6 Advanced licence, dedicated 1GbE management port',
    psu: [800, 1000, 1600], tpm: 'TPM 2.0 (built in)', rails: 'Easy Install rail kit + cable management arm',
    warranty: '3 years HPE Tech Care Essential (or Foundation Care NBD)',
    note: 'DL380 Gen11 end of sale April 2028 per eosl.ai citing HPE (INFERRED, confirm with HPE).',
  },
  lenovo: {
    model: 'Lenovo ThinkSystem SR650 V3 (2U rack, 2-socket, 4th/5th Gen Xeon Scalable)',
    raid: { SATA: 'ThinkSystem RAID 940-8i 4GB Flash PCIe Gen4 12Gb', SAS: 'ThinkSystem RAID 940-8i 4GB Flash PCIe Gen4 12Gb', NVMe: 'ThinkSystem RAID 940-8i 4GB Flash (tri-mode, verify NVMe backplane)' },
    boot: 'ThinkSystem M.2 RAID boot adapter, 2 x 480 GB M.2 NVMe, RAID 1 (verify kit P/N)',
    bmc: 'XClarity Controller 2 (XCC2) with Platinum upgrade (verify tier), dedicated 1GbE port',
    psu: [750, 1100, 1800], tpm: 'TPM 2.0 (built in)', rails: 'ThinkSystem toolless slide rail kit + cable management arm',
    warranty: '3 years Premier Support, next business day onsite',
  },
};
const ALT = { dell: 'HPE DL380 Gen11 or Lenovo SR650 V3', hpe: 'Dell R760 or Lenovo SR650 V3', lenovo: 'Dell R760 or HPE DL380 Gen11' };
const FORMAT_FACTOR = 0.93; // Planning allowance for metadata/format; units stay decimal (1 TB = 1000 GB).

const DEFAULTS = {
  growth: 20, hostRam: 8, reserveCores: 2, storageGrowth: 10, snap: 5, fill: 85, nic: '25', brand: 'lenovo',
  dev: { ramMax: 90, dimms: '8x32', ratio: 2.5, raid: '10', cls: 'RI', driveTB: 0.96, iface: 'SATA', gpu: 'none' },
  stg: { ramMax: 96, dimms: '8x16', ratio: 2, raid: '10', cls: 'MU', driveTB: 0.96, iface: 'SATA', gpu: 'none' },
};

function totals(rows, env) {
  const t = { vcpu: 0, ram: 0, ssd: 0, win: 0 };
  for (const r of rows) {
    const [v, m, s] = r[env];
    t.vcpu += v; t.ram += m; t.ssd += s;
    if (r.win && v > 0) t.win++;
  }
  return t;
}

function pickMem(needGB, sockets, maxUse = 100) {
  // Balanced population only: every channel filled equally (8 channels per socket), 1 DIMM per channel first.
  for (const dpc of [1, 2]) {
    const n = 8 * sockets * dpc;
    const size = DIMM_GB.find(g => g * n * maxUse / 100 >= needGB);
    if (size) return { n, size, gb: n * size, dpc, channels: 8 * sockets };
  }
  return null;
}

function drivesFor(needGB, raid, driveTB) {
  const d = Math.ceil(needGB / (driveTB * 1000 * FORMAT_FACTOR)); // data drives needed
  const n = raid === '10' ? Math.max(4, 2 * d) : raid === '5' ? Math.max(3, d + 1) : Math.max(4, d + 2);
  const dataDrives = raid === '10' ? n / 2 : raid === '5' ? n - 1 : n - 2;
  return { n, usableTB: +(dataDrives * driveTB).toFixed(2) };
}

function sizeEnv(t, p, e) {
  const g = 1 + p.growth / 100;
  const threads = Math.ceil((t.vcpu * g) / e.ratio) + p.reserveCores * 2;
  const cores = Math.ceil(threads / 2); // Hyper-Threading: 2 threads per core
  const cpu = CPUS.find(c => c.cores * c.sockets >= cores);
  if (!cpu) return { error: `Needs ${cores} physical cores, above the largest single-server rung (64 cores). Raise the overcommit ratio or split the workload.` };
  const ramNeed = Math.ceil(t.ram * g + p.hostRam);
  let mem;
  if (e.dimms && e.dimms !== 'auto') {
    const layout = p.brand === 'lenovo' && Object.hasOwn(LENOVO_DIMMS, e.dimms) && LENOVO_DIMMS[e.dimms];
    if (!layout) return { error: 'Selected DIMM layout has not been validated for this server.' };
    const [perSocket, size, activeChannels] = layout;
    const n = perSocket * cpu.sockets, gb = n * size;
    if (gb * e.ramMax / 100 < ramNeed) {
      return { error: `RAM: ${ramNeed} GB required; ${gb} GB installed allows ${(gb * e.ramMax / 100).toFixed(1)} GB at ${e.ramMax}%. Pick more RAM or review the utilization limit.` };
    }
    mem = { n, size, gb, dpc: Math.ceil(perSocket / activeChannels), channels: activeChannels * cpu.sockets, part: size === 16 ? '4X77A88087' : '4X77A88051' };
  } else mem = pickMem(ramNeed, cpu.sockets, e.ramMax);
  if (!mem) return { error: `Needs ${ramNeed} GB RAM, above ${cpu.sockets * 16 * 64} GB for this CPU count.` };
  if (!driveSizesFor(p.brand, e.cls, e.iface)?.includes(e.driveTB)) return { error: 'Selected SSD capacity is not available for this platform, drive class, and interface.' };
  const ssdNeed = Math.ceil((t.ssd * (1 + (p.storageGrowth ?? p.growth) / 100) * (1 + p.snap / 100)) / (p.fill / 100));
  const st = drivesFor(ssdNeed, e.raid, e.driveTB);
  if (st.n > 24) return { error: `Needs ${st.n} drives, above a 24-bay chassis. Pick larger drives.` };
  const physCores = cpu.cores * cpu.sockets;
  const usableThreads = physCores * 2 - p.reserveCores * 2;
  return {
    t, threads, cores, cpu, physCores, ramNeed, mem, ssdNeed, st,
    bays: st.n <= 6 ? 8 : st.n <= 14 ? 16 : 24,
    effRatio: usableThreads > 0 ? +(t.vcpu / usableThreads).toFixed(2) : 0,
    ramUse: Math.round(ramNeed / mem.gb * 1000) / 10,
  };
}

// ponytail: rough power budget (TDP + 8 W/DIMM + 10 W/drive + GPU + 150 W board/fans); vendor power calculator is final.
function watts(r, e) {
  return r.cpu.tdp * r.cpu.sockets + 8 * r.mem.n + 10 * (r.st.n + 2) + (GPUS[e.gpu] ? GPUS[e.gpu].w : 0) + 150;
}

function bom(r, e, p, env) {
  const P = PLAT[p.brand], c = r.cpu, w = watts(r, e);
  const psu = P.psu.find(x => x >= w * 1.2) || P.psu[P.psu.length - 1];
  const raidName = { '10': 'RAID 10 (striped mirrors)', '5': 'RAID 5 (single parity)', '6': 'RAID 6 (dual parity)' }[e.raid];
  const cls = e.cls === 'RI' ? 'read-intensive (~1 DWPD)' : 'mixed-use (~3 DWPD)';
  const ssdPart = p.brand === 'lenovo' && e.iface === 'SATA' && e.driveTB === 0.96 ? LENOVO_SATA_960[e.cls] : null;
  const winCores = Math.max(16, r.physCores);
  const rows = [
    ['Purpose', env === 'dev' ? 'DEV hypervisor host (Proxmox VE), physically separate from STAGING' : 'STAGING hypervisor host (Proxmox VE), physically separate from DEV'],
    ['Platform', P.model],
    ['Alternative', ALT[p.brand] + ' with equivalent capacity and SSD endurance'],
    ['CPU', `${c.sockets} x ${c.sku} (${c.cores} cores / ${c.cores * 2} threads each, ${c.ghz} GHz, ${c.tdp} W, ${c.mem})${c.sockets === 1 ? '; second socket empty, upgrade path' : ''}${p.brand === 'lenovo' && c.sku === 'Intel Xeon Silver 4514Y' ? '. Lenovo option kit P/N 4XG7A91454.' : ''}`],
    ['CPU total', `${r.physCores} cores / ${r.physCores * 2} threads (need ${r.cores} cores / ${r.threads} threads)`],
    ['Memory', `${r.mem.n} x ${r.mem.size} GB DDR5 RDIMM ECC = ${r.mem.gb} GB; ${r.mem.n / c.sockets} DIMMs per CPU, ${r.mem.channels / c.sockets}/8 channels active per CPU, up to ${r.mem.dpc} DIMMs per channel.${r.mem.part ? ` Quote Lenovo P/N ${r.mem.part} or validated equivalent.` : ''} VM allocation ${r.t.ram} GB; ${r.ramNeed} GB with reserves (${r.ramUse}% of installed RAM).${r.ramNeed > r.mem.gb * .9 ? ' Tight RAM margin; confirm peak usage before purchase.' : ''}`],
    ['Boot', P.boot + ' (hypervisor OS only)'],
    ['Chassis bays', `${r.bays} x 2.5in front bays (${r.st.n} populated, ${r.bays - r.st.n} free for growth)${ssdPart ? ', SAS/SATA hot-swap backplane' : ''}`],
    ['VM data drives', `${r.st.n} x ${e.driveTB} TB enterprise ${e.iface} SSD, ${cls}, hot-plug.${ssdPart ? ` Quote Lenovo P/N ${ssdPart} or validated equivalent.` : ''}`],
    ['RAID', `${raidName}, ${r.st.usableTB} TB after RAID, before formatting.`],
    ['Storage sizing', `${r.t.ssd} GB VM allocation; +${p.storageGrowth ?? p.growth}% growth, +${p.snap}% snapshots, ${p.fill}% datastore fill limit. Minimum ${r.ssdNeed} GB after format; sizing assumes ${Math.round(100 * (1 - FORMAT_FACTOR))}% formatting allowance.`],
    ['RAID controller', P.raid[e.iface] + (ssdPart ? ' (P/N 4Y37A09728)' : '') + ', hardware RAID with cache protection'],
    ['Network (data)', `1 x dual-port ${p.nic === '25' ? '10/25GbE SFP28' : '10GbE SFP+'} adapter (OCP 3.0 or PCIe, e.g. ${p.nic === '25' ? 'Broadcom 57414 / Intel E810-XXV' : 'Broadcom 57412 / Intel X710'}) + optics or DAC to match switch`],
    ['Network (other)', '2 x 1GbE RJ45 (LOM or adapter) for management/backup VLAN'],
    ['Management', P.bmc],
    ['GPU', GPUS[e.gpu] ? GPUS[e.gpu].name : 'None in baseline; quote separately if local inference is in scope'],
    ['Power', `2 x ${psu} W Platinum hot-plug PSU, redundant 1+1 (estimated load ~${w} W)`],
    ['Security', P.tpm + ', Secure Boot, chassis intrusion switch, locking bezel'],
    ['Rack', P.rails],
    ['Warranty', P.warranty],
    ['Software', `Proxmox VE (subscription optional). ${r.t.win ? `Quote Windows Server 2025 Standard separately; ${winCores} core licences under physical-core licensing; confirm terms and CALs.` : 'No Windows VM in this scenario.'}`],
  ];
  if (P.note) rows.push(['Lifecycle', P.note]);
  return rows;
}

function size(rows, p) {
  return { dev: sizeEnv(totals(rows, 'dev'), p, p.dev), stg: sizeEnv(totals(rows, 'stg'), p, p.stg) };
}

if (typeof module !== 'undefined') module.exports = { DSD, DSD_REFERENCE, CPUS, DRIVE_TB, driveSizesFor, GPUS, PLAT, LENOVO_DIMMS, bom, watts, DEFAULTS, totals, pickMem, drivesFor, sizeEnv, size };



