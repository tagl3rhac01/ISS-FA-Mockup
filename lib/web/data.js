// Dummy data for the ISS Fixed Asset prototype.
// Values mirror the approved Stitch mockups, padded so filters and
// pagination have enough rows to exercise.
// Ported verbatim from App B n/server/data/seed.js.

export const currentUser = {
  name: 'Jatin Chandok',
  role: 'Asset Manager',
  initials: 'JC',
  edition: 'Enterprise Edition',
};

// The screens are drawn against a register of 142 assets and 28 requests. Those
// figures are real here: the hand-written rows below are the ones visible in the
// mockups, and the remainder are generated deterministically so that every page
// the pager offers actually holds data.
const baseAssets = [
  { id: 'FA-2023-0012', description: 'Industrial CNC Milling Machine - V3', serial: 'SN-8821-X99', job: 'JOB-992-01', customer: 'Global Logistics Inc.', nbv: 128450.0, category: 'Machinery' },
  { id: 'FA-2023-0045', description: 'Server Rack Chassis - High Density', serial: 'SN-4412-Z01', job: 'JOB-102-04', customer: 'TechnoSystems Ltd.', nbv: 14200.0, category: 'IT Hardware' },
  { id: 'FA-2024-0003', description: 'Automated Welding Arm R2-D2', serial: 'SN-9900-W12', job: 'JOB-884-99', customer: 'Precision Auto Corp', nbv: 85300.5, category: 'Machinery' },
  { id: 'FA-2022-0911', description: 'Modular Clean Room Unit B7', serial: 'SN-1122-C55', job: 'JOB-211-12', customer: 'BioHealth Pharma', nbv: 245000.0, category: 'Machinery' },
  { id: 'FA-2023-1182', description: 'Spectrometer Analysis Unit', serial: 'SN-6651-S44', job: 'JOB-443-22', customer: 'University Lab Services', nbv: 9820.0, category: 'IT Hardware' },
  { id: 'FA-2023-0051', description: 'Heavy Duty Forklift - Electric', serial: 'SN-3392-F10', job: 'JOB-992-05', customer: 'Global Logistics Inc.', nbv: 42000.0, category: 'Vehicles' },
  { id: 'FA-2024-0118', description: 'Floor Scrubber Dryer XR-9', serial: 'SN-7781-D22', job: 'JOB-556-03', customer: 'Emerson Global', nbv: 18750.0, category: 'Cleaning Equip' },
  { id: 'FA-2022-0455', description: 'Dell Precision 5570 Workstation', serial: 'SN-552-XP-0012', job: 'JOB-102-08', customer: 'TechnoSystems Ltd.', nbv: 3890.0, category: 'IT Hardware' },
  { id: 'FA-2023-0777', description: 'Executive Conference Table - Oak', serial: 'SN-2245-T09', job: 'JOB-330-01', customer: 'Grundfos Pumps', nbv: 6400.0, category: 'Furniture' },
  { id: 'FA-2024-0221', description: 'Pressure Washer Industrial 3000psi', serial: 'SN-9012-P77', job: 'JOB-556-11', customer: 'Pacific Marine', nbv: 11250.0, category: 'Cleaning Equip' },
  { id: 'FA-2023-0603', description: 'Fujitsu Server Rack X102', serial: 'SN-992-JK-8821', job: 'JOB-102-15', customer: 'CloudScale Dynamics', nbv: 12450.0, category: 'IT Hardware' },
  { id: 'FA-2022-1330', description: 'Delivery Van - Refrigerated', serial: 'SN-4408-V31', job: 'JOB-992-09', customer: 'Global Logistics Inc.', nbv: 37800.0, category: 'Vehicles' },
];

const CUSTOMERS = [
  'Global Logistics Inc.', 'TechnoSystems Ltd.', 'Precision Auto Corp', 'BioHealth Pharma',
  'University Lab Services', 'Emerson Global', 'Grundfos Pumps', 'Pacific Marine',
  'Alfa Tech Ltd.', 'CloudScale Dynamics',
];

const CATALOGUE = [
  ['Cleaning Equip', ['Floor Scrubber Dryer', 'Pressure Washer Unit', 'Vacuum System', 'Steam Cleaner', 'Sweeper Ride-On']],
  ['IT Hardware', ['Server Rack Chassis', 'Network Switch 48-Port', 'Workstation Tower', 'Storage Array', 'Backup Appliance']],
  ['Machinery', ['CNC Milling Machine', 'Hydraulic Press', 'Welding Station', 'Air Compressor Unit', 'Conveyor Assembly']],
  ['Furniture', ['Conference Table', 'Ergonomic Chair Set', 'Storage Cabinet', 'Reception Desk', 'Workbench Steel']],
  ['Vehicles', ['Delivery Van', 'Electric Forklift', 'Utility Pickup', 'Pallet Truck', 'Site Buggy']],
];

// No Math.random: the register must be identical on every server start.
function generateAssets(count, startIndex) {
  return Array.from({ length: count }, (_, n) => {
    const i = startIndex + n;
    const [category, models] = CATALOGUE[i % CATALOGUE.length];
    const model = models[(i * 3) % models.length];
    const year = 2021 + (i % 4);
    const pad = (v, len) => String(v).padStart(len, '0');

    return {
      id: `FA-${year}-${pad(2000 + i * 7, 4)}`,
      description: `${model} ${String.fromCharCode(65 + (i % 26))}${(i % 9) + 1}`,
      serial: `SN-${pad(1000 + i * 37, 4)}-${String.fromCharCode(65 + (i % 26))}${pad(i % 100, 2)}`,
      job: `JOB-${pad(100 + (i % 900), 3)}-${pad(i % 24, 2)}`,
      customer: CUSTOMERS[i % CUSTOMERS.length],
      nbv: Number((1200 + ((i * 7919) % 240000) / 1.7).toFixed(2)),
      category,
    };
  });
}

export const assets = [...baseAssets, ...generateAssets(142 - baseAssets.length, baseAssets.length)];

const baseRequests = [
  { id: 'REQ-2024-001', type: 'Acquisition', assetNo: 'FA-DE-9928', description: 'Precision Laser Cutter V4', status: 'Pending Approval', approver: 'Jane Doe', approverInitials: 'JD' },
  { id: 'REQ-2024-002', type: 'Transfer', assetNo: 'FA-IT-4412', description: 'Edge Compute Server Rack B2', status: 'Pending Process', approver: 'Marcus Smith', approverInitials: 'MS' },
  { id: 'REQ-2023-892', type: 'Disposal', assetNo: 'FA-LOG-002', description: 'End-of-life Forklift T-10', status: 'Processed', approver: 'System Automator', approverInitials: null, system: true },
  { id: 'REQ-2024-005', type: 'Acquisition', assetNo: 'FA-DE-9930', description: '3D Industrial Printer 500S', status: 'Rejected', approver: 'Reviewing Authority', approverInitials: 'RA' },
  { id: 'REQ-2024-006', type: 'Transfer', assetNo: 'FA-CL-1180', description: 'Floor Scrubber Dryer XR-9', status: 'Pending Approval', approver: 'Jane Doe', approverInitials: 'JD' },
  { id: 'REQ-2024-007', type: 'Disposal', assetNo: 'FA-ME-3392', description: 'Obsolete Air Compressor Unit', status: 'Pending Process', approver: 'Marcus Smith', approverInitials: 'MS' },
  { id: 'REQ-2024-008', type: 'Transfer', assetNo: 'FA-IT-0603', description: 'Fujitsu Server Rack X102', status: 'Pending Approval', approver: 'Alex Thompson', approverInitials: 'AT' },
  { id: 'REQ-2023-880', type: 'Disposal', assetNo: 'FA-FU-0777', description: 'Damaged Reception Desk', status: 'Processed', approver: 'System Automator', approverInitials: null, system: true },
];

const REQUEST_TYPES_CYCLE = ['Acquisition', 'Transfer', 'Disposal', 'Maintenance'];
const REQUEST_STATUS_CYCLE = ['Pending Approval', 'Pending Process', 'Processed', 'Rejected'];
const APPROVERS = [
  { approver: 'Jane Doe', approverInitials: 'JD' },
  { approver: 'Marcus Smith', approverInitials: 'MS' },
  { approver: 'Alex Thompson', approverInitials: 'AT' },
  { approver: 'Reviewing Authority', approverInitials: 'RA' },
  { approver: 'System Automator', approverInitials: null, system: true },
];

function generateRequests(count, startIndex) {
  return Array.from({ length: count }, (_, n) => {
    const i = startIndex + n;
    const asset = assets[(i * 5) % assets.length];
    const status = REQUEST_STATUS_CYCLE[i % REQUEST_STATUS_CYCLE.length];
    // "Processed" rows are closed out by the automator, matching the seed rows above.
    const who = status === 'Processed' ? APPROVERS[4] : APPROVERS[i % 4];

    return {
      id: `REQ-2024-${String(100 + i * 3).padStart(3, '0')}`,
      type: REQUEST_TYPES_CYCLE[i % REQUEST_TYPES_CYCLE.length],
      assetNo: asset.id,
      description: asset.description,
      status,
      ...who,
    };
  });
}

export const requests = [...baseRequests, ...generateRequests(28 - baseRequests.length, baseRequests.length)];

export const dashboard = {
  // `tone` drives the corner tag; `iconTone` drives the icon swatch.
  // They differ on Pending Approval: blue icon, red "Urgent" tag.
  stats: [
    { key: 'draft', label: 'Draft', value: 0, tag: 'NEW', tone: 'neutral', iconTone: 'neutral' },
    { key: 'pending_approval', label: 'Pending Approval', value: 3, tag: 'Urgent', tone: 'danger', iconTone: 'blue' },
    { key: 'pending_process', label: 'Pending Process', value: 3, tone: 'info', iconTone: 'lavender' },
    { key: 'processed', label: 'Processed', value: 10, tone: 'success', iconTone: 'lavender' },
    { key: 'rejected', label: 'Rejected', value: 1, tone: 'danger', iconTone: 'danger' },
  ],
  categories: [
    { label: 'Cleaning Equip', value: 148 },
    { label: 'IT Hardware', value: 104 },
    { label: 'Machinery', value: 71 },
    { label: 'Furniture', value: 49 },
    { label: 'Vehicles', value: 32 },
  ],
  register: {
    assetCount: 404,
    netBookValue: 1840000,
    currency: 'S$',
    breakdown: [
      { label: 'Verified', pct: 62 },
      { label: 'In progress', pct: 16 },
      { label: 'Not started', pct: 22 },
    ],
  },
  recentActivity: [
    { id: 'REQ-2024-0089', type: 'Acquisition', asset: 'Dell Precision 5570', status: 'Pending Approval', owner: 'Marcus Koh (CFO)', initials: 'MK' },
    { id: 'REQ-2024-0085', type: 'Disposal', asset: 'Office Shredder X-200', status: 'Processed', owner: 'Sarah Lim (HR)', initials: 'SL' },
    { id: 'REQ-2024-0082', type: 'Transfer', asset: 'Server Rack B-12', status: 'Pending Approval', owner: 'Jasmine Ang (Ops)', initials: 'JA' },
    { id: 'REQ-2024-0079', type: 'Maintenance', asset: 'HVAC Unit Wing A', status: 'Rejected', owner: 'David Tan (Facilities)', initials: 'DT' },
  ],
};

export const newRequestDefaults = {
  requestNo: 'FATRF-2605-00008',
  requestType: 'Transfer',
  fixedAssetNo: 'FA-9928-XP',
  requestDate: '2023-11-20',
  nbv: 181.71,
  currency: 'S$',
  description: 'High-Performance Server Blade - Rack A7',
  approvalChain: [
    { tier: 1, title: 'Tier 1: PL Owner', name: 'Jonathan Wright', state: 'now', note: 'Immediate action required' },
    { tier: 2, title: 'Tier 2: Segment Director', name: 'Elena Rodriguez', state: 'conditional', note: 'Only if Net Book Value (NBV) exceeds S$ 25,000.00' },
  ],
  jobOptions: [
    'JOB-992-01 / TASK-04 (Global Logistics Inc.)',
    'JOB-102-04 / TASK-01 (TechnoSystems Ltd.)',
    'JOB-884-99 / TASK-12 (Precision Auto Corp)',
    'JOB-211-12 / TASK-07 (BioHealth Pharma)',
    'JOB-556-03 / TASK-02 (Emerson Global)',
  ],
  quotaUsed: 14,
  quotaTotal: 20,
};

export const approvals = {
  pending: [
    { id: 'REQ-882109-B', asset: 'Fujitsu Server Rack X102', serial: '992-JK-8821', transferType: 'INTER-DEPT', requestedBy: 'Sarah Jenkins', requestedByRole: 'Operations Lead', nbv: 12450.0, jnjt: 'JNJT-EU-WEST-4', customer: 'CloudScale Dynamics', effectiveDate: 'Oct 24, 2023', thresholdAlert: true },
    { id: 'REQ-882110-C', asset: 'Logitech G-Series Fleet', serial: '110-PL-4491', transferType: 'SITE EXIT', requestedBy: 'Mike Ross', requestedByRole: 'IT Specialist', nbv: 2100.45, jnjt: 'JNJT-AP-EAST-1', customer: 'TechnoSystems Ltd.', effectiveDate: 'Oct 26, 2023', thresholdAlert: false },
    { id: 'REQ-882111-D', asset: 'Dell Precision 5570', serial: '552-XP-0012', transferType: 'INTER-DEPT', requestedBy: 'Sarah Jenkins', requestedByRole: 'Operations Lead', nbv: 3890.0, jnjt: 'JNJT-EU-WEST-4', customer: 'Emerson Global', effectiveDate: 'Nov 02, 2023', thresholdAlert: false },
  ],
  jnjtOptions: ['JNJT-EU-WEST-4 (Current)', 'JNJT-AP-EAST-1', 'JNJT-US-CENTRAL-2', 'JNJT-EU-NORTH-1'],
};

export const processQueue = {
  items: [
    { id: 'REQ-2024-001', reason: 'Internal Transfer', assetNo: 'ASSET_8841', prefix: 'FS', group: 'SG_001' },
    { id: 'REQ-2024-002', reason: 'Asset Sell-Off', assetNo: 'ASSET_7720', prefix: 'ME', group: 'SG_005' },
    { id: 'REQ-2024-003', reason: 'Asset Sell-Off', assetNo: 'ASSET_1044', prefix: 'CAT', group: 'SG_004' },
  ],
  templates: [
    { id: 'sg001', icon: 'transfer', badge: 'STANDARD', tone: 'standard', title: 'Transfer Template', group: 'SG_001', description: 'Integrated transfer manifest for primary logistics hub operations.' },
    { id: 'sg005', icon: 'tag', badge: 'STANDARD', tone: 'standard', title: 'Sell-Off Template', group: 'SG_005', description: 'Liquidation summary for regional group inventory retirement.' },
    { id: 'sg004', icon: 'alert', badge: 'OVERRIDE', tone: 'override', title: 'Sell-Off Template', group: 'SG_004', description: 'Legacy format required for statutory compliance in SG_004 jurisdiction.' },
  ],
};

export const reports = {
  verificationByCustomer: [
    { label: 'Emerson', pct: 92 },
    { label: 'Grundfos', pct: 78 },
    { label: 'Alfa Tech', pct: 64 },
    { label: 'Pacific', pct: 85 },
  ],
  requestsByStatus: [
    { label: 'Processed', total: 10, tone: 'success' },
    { label: 'Pending Process', total: 3, tone: 'info' },
    { label: 'Pending Approval', total: 3, tone: 'warn' },
    { label: 'Rejected', total: 1, tone: 'danger' },
  ],
  successRate: 58,
  activityLog: [
    { id: '#REQ-9012', account: 'Emerson Global', service: 'System Calibration', timestamp: 'Oct 24, 2023 14:20', status: 'Processed' },
    { id: '#REQ-9013', account: 'Grundfos Pumps', service: 'Hardware Install', timestamp: 'Oct 24, 2023 15:05', status: 'Pending' },
    { id: '#REQ-9014', account: 'Pacific Marine', service: 'Compliance Audit', timestamp: 'Oct 24, 2023 16:45', status: 'Approval' },
    { id: '#REQ-9015', account: 'Alfa Tech Ltd.', service: 'Asset Disposal', timestamp: 'Oct 25, 2023 09:12', status: 'Processed' },
  ],
};

export const admin = {
  approvalMatrix: [
    { id: 1, requestType: 'Transfer', reason: 'Internal Asset Relocation', threshold: '≤ 25,000', tier1: 'Dept. Manager', tier2: null, tier3: null },
    { id: 2, requestType: 'Transfer', reason: 'Inter-Company Transfer', threshold: '> 25,000', tier1: 'Dept. Manager', tier2: 'Regional VP', tier3: null },
    { id: 3, requestType: 'Disposal', reason: 'Beyond-Repair / Obsolete', threshold: '> 25,000', tier1: 'Site Head', tier2: 'Asset Controller', tier3: 'Financial Director' },
    { id: 4, requestType: 'Disposal', reason: 'Sell-Off (Public Auction)', threshold: 'All Amounts', tier1: 'Asset Controller', tier2: 'Audit Team', tier3: null },
  ],
  verificationCycle: {
    name: 'FY2024 Q3 Mandatory Audit',
    status: 'ACTIVE',
    opensDate: 'Oct 01, 2023',
    closesDate: 'Dec 31, 2023',
    progress: 72,
    daysRemaining: 18,
  },
  companyGroups: [
    { assetClass: 'FS', entityCode: 'SG_001', status: 'MAPPED' },
    { assetClass: 'CAT', entityCode: 'SG_004', status: 'MAPPED' },
    { assetClass: 'ME', entityCode: 'SG_005', status: 'MAPPED' },
    { assetClass: 'IT', entityCode: 'SG_009', status: 'PENDING' },
  ],
  systemHealth: 'NOMINAL',
  dbSync: '2M AGO',
  version: 'ASSETCONTROL ENTERPRISE V2.4.0',
};

export const requestTypes = ['Acquisition', 'Transfer', 'Disposal', 'Maintenance'];
export const requestStatuses = ['Pending Approval', 'Pending Process', 'Processed', 'Rejected'];
