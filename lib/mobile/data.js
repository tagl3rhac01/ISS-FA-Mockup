// Single source of truth for the demo dataset.
// Mirrors the Stitch "ISS Fixed Asset Manager" mobile screens.
// Ported verbatim from App A n/server/data.js.

export const user = {
  name: 'Jatin',
  initials: 'JT',
  role: 'Asset Verifier',
};

export const cycle = {
  title: 'H1 FY26 Asset Count',
  subtitle: 'Verification cycle in progress',
  closes: 'Closes 31 Jul',
  percent: 38,
  verified: 19,
  total: 50,
};

export const counters = {
  toVerify: 31,
  myApprovals: 3,
};

export const assets = [
  {
    id: 'FS-FA-CE-03342',
    name: 'Cleaning Machine',
    status: 'Pending',
    customer: 'Emerson Asia Pacific',
    serial: 'SN-992-XC-2023',
    jobTask: 'Monthly Physical Inventory',
    jobNo: 'JT-03342',
    location: 'Floor 2, Zone B',
    due: 'Due in 4d',
    taskDescription:
      'Verify presence, condition, and tag integrity. Update location if equipment has been moved from designated bay.',
    plOwner: 'Facility Operations - North',
    customerFull: 'Enterprise Logistics Hub',
    netBookValue: 'S$ 1,535.37',
    hasVerificationPhoto: false,
  },
  {
    id: 'FS-FA-IT-08921',
    name: 'Laptop Latitude 5420',
    status: 'Delegated',
    customer: 'Grundfos (Singapore)',
    serial: 'SN-5420-DL-2022',
    jobTask: 'Monthly Physical Inventory',
    jobNo: 'JT-08921',
    location: 'Level 4, IT Store',
    due: 'Due in 9d',
    taskDescription:
      'Confirm the asset tag is legible and the device is assigned to the recorded custodian.',
    plOwner: 'IT Services - Central',
    customerFull: 'Grundfos (Singapore) Pte Ltd',
    netBookValue: 'S$ 812.00',
    hasVerificationPhoto: false,
  },
];

export const verifyList = [
  {
    id: 'ASSET-4902-X',
    name: 'Precision Flow Regulator MK IV',
    status: 'Delegated',
    serial: 'SN_7721890B',
    jobNo: 'JT-99021',
    customer: 'Bayer AG - Leverkusen Facility',
  },
  {
    id: 'ASSET-5120-L',
    name: 'Induction Module - Series 5',
    status: 'Pending',
    serial: 'SN_0091224X',
    jobNo: 'JT-11054',
    customer: 'Global Logistics Partners',
  },
  {
    id: 'ASSET-3381-P',
    name: 'Pneumatic Actuator (High Press)',
    status: 'Pending',
    serial: 'SN_5511002Z',
    jobNo: 'JT-44229',
    customer: 'Merck KGaA - Darmstadt',
  },
  {
    id: 'ASSET-8872-Q',
    name: 'Voltage Switchgear Assembly',
    status: 'Pending',
    serial: 'SN_9218821F',
    jobNo: 'JT-67103',
    customer: 'Roche Diagnostics GmbH',
  },
];

export const verifyFilters = [
  { key: 'all', label: 'All', count: 31 },
  { key: 'pending', label: 'Pending' },
  { key: 'delegated', label: 'Delegated' },
  { key: 'flagged', label: 'Flagged' },
];

export const capture = {
  assetId: 'AST-8892-X',
  maxPhotos: 3,
  minPhotos: 1,
  gpsLabel: 'GPS + Timestamp Captured at Source',
  // Stands in for the handset's GPS fix. On a real device the browser's Geolocation
  // API supplies this at capture time. The server never invents coordinates: it
  // validates whatever the device sends and stamps its own receipt time alongside.
  demoFix: { lat: 1.3021, lon: 103.7681 },
  notice:
    'are write-once at the moment of capture. These parameters cannot be modified once stored in the secure audit vault.',
};

export const approvals = {
  pendingCount: 12,
  items: [
    {
      id: 'FATRF-2605-00001',
      type: 'TRANSFER',
      title: 'Laboratory Equipment Relocation',
      toBranch: 'JNJT',
      netBookValue: 'S$ 14,200.00',
      requester: { name: 'Marcus Thorne', role: 'Operations Manager', initials: 'MT' },
    },
    {
      id: 'FADIS-9921-0042',
      type: 'DISPOSAL',
      flag: '>S$25K',
      title: 'IT Infrastructure Lifecycle Refresh',
      description:
        'Batch sell-off of decommissioned server racks and localized storage units from HQ-A1.',
      policyWarning: {
        lead: 'High-value disposal. This request routes to',
        routes: ['Segment Director', 'Country CFO'],
        tail: 'for final clearance.',
      },
      submitted: 'Submitted 2h ago',
      docs: '3 docs',
    },
  ],
};

export const approvalTabs = ['All Items', 'Transfers', 'Disposals'];
