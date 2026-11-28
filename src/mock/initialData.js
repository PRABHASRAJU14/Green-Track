export const PLANTATION_TYPES = [
  {
    id: 'palm-oil',
    name: 'Palm Oil',
    code: 'PALM',
    icon: '🌴',
    image: '/images/palm-oil.jpg',
    description: 'High-yield Elaeis guineensis palms for oil production',
    defaultVariety: 'Tenera (DxP)',
    harvestSeason: 'Year-round (Peak: Jun-Sep)',
    idealSoil: 'Deep clay loam, well-drained',
    avgLifespan: '25-30 years',
    color: '#15803d'
  },
  {
    id: 'coconut',
    name: 'Coconut',
    code: 'COCO',
    icon: '🥥',
    image: '/images/coconut.jpg',
    description: 'Cocos nucifera palms for fresh nuts, copra, and water',
    defaultVariety: 'Tall Hybrid / Dwarf Green',
    harvestSeason: 'Every 45-60 days',
    idealSoil: 'Coastal sandy loam',
    avgLifespan: '60-80 years',
    color: '#0d9488'
  },
  {
    id: 'mango',
    name: 'Mango',
    code: 'MANGO',
    icon: '🥭',
    image: '/images/mango.jpg',
    description: 'Mangifera indica tropical fruit orchards',
    defaultVariety: 'Alphonso / Kensington Pride',
    harvestSeason: 'Summer (May-Aug)',
    idealSoil: 'Well-drained alluvial loam',
    avgLifespan: '40-50 years',
    color: '#d97706'
  },
  {
    id: 'orange',
    name: 'Orange',
    code: 'ORAN',
    icon: '🍊',
    image: '/images/orange.jpg',
    description: 'Citrus sinensis groves for fresh fruit and juice',
    defaultVariety: 'Valencia / Washington Navel',
    harvestSeason: 'Autumn to Winter',
    idealSoil: 'Silty loam, slightly acidic',
    avgLifespan: '30-40 years',
    color: '#ea580c'
  },
  {
    id: 'apple',
    name: 'Apple',
    code: 'APPL',
    icon: '🍎',
    image: '/images/apple.jpg',
    description: 'Malus domestica temperate orchard trees',
    defaultVariety: 'Fuji / Honeycrisp / Gala',
    harvestSeason: 'Late Summer to Autumn',
    idealSoil: 'Deep loamy soil with rich organic matter',
    avgLifespan: '35-50 years',
    color: '#dc2626'
  },
  {
    id: 'other',
    name: 'Other',
    code: 'OTHR',
    icon: '🌳',
    image: '/images/banana.jpg',
    description: 'Custom plantation types (Banana, Teak, Rubber, Coffee, etc.)',
    defaultVariety: 'General Variety',
    harvestSeason: 'Seasonal',
    idealSoil: 'Adaptable soil',
    avgLifespan: 'Varies',
    color: '#16a34a'
  }
];

export const CROP_CODES = {
  'Palm Oil': 'PALM',
  'Coconut': 'COCO',
  'Mango': 'MANGO',
  'Orange': 'ORAN',
  'Apple': 'APPL',
  'Other': 'OTHR'
};

export function getCropCode(plantationType) {
  if (!plantationType) return 'TREE';
  return CROP_CODES[plantationType] || plantationType.slice(0, 4).toUpperCase();
}

export function generateNextTreeId(plantationType, existingTrees = []) {
  const code = getCropCode(plantationType);
  const prefix = `GT-${code}-`;

  let maxSeq = 0;
  existingTrees.forEach(tree => {
    const tag = tree.tagId || '';
    if (tag.startsWith(prefix)) {
      const numPart = tag.replace(prefix, '');
      const parsed = parseInt(numPart, 10);
      if (!isNaN(parsed) && parsed > maxSeq) {
        maxSeq = parsed;
      }
    }
  });

  const nextSeq = maxSeq + 1;
  const padded = String(nextSeq).padStart(4, '0');
  return `${prefix}${padded}`;
}

export const INITIAL_PLANTATIONS = [
  {
    id: 'PL-101',
    name: 'Green Valley Palm Estate',
    type: 'Palm Oil',
    icon: '🌴',
    location: 'Sector 4, North Block',
    area: '45 Acres',
    treeCount: 140,
    soilType: 'Deep Clay Loam',
    yearPlanted: 2019,
    status: 'Active',
    manager: 'John Davis',
    notes: 'Primary oil palm cultivation block with automated irrigation.'
  },
  {
    id: 'PL-102',
    name: 'Coastal Breeze Coconut Grove',
    type: 'Coconut',
    icon: '🥥',
    location: 'Coastal Zone B',
    area: '30 Acres',
    treeCount: 95,
    soilType: 'Sandy Loam',
    yearPlanted: 2020,
    status: 'Active',
    manager: 'Sarah Jenkins',
    notes: 'High yield coastal coconut palms for fresh water and copra.'
  },
  {
    id: 'PL-103',
    name: 'Sunshine Hill Mango Orchard',
    type: 'Mango',
    icon: '🥭',
    location: 'Highland Slope A',
    area: '25 Acres',
    treeCount: 80,
    soilType: 'Red Alluvial Soil',
    yearPlanted: 2021,
    status: 'Active',
    manager: 'John Davis',
    notes: 'Premium export-quality mango trees under drip fertigation.'
  },
  {
    id: 'PL-104',
    name: 'Citrus Haven Orange Farm',
    type: 'Orange',
    icon: '🍊',
    location: 'East Plain 2',
    area: '20 Acres',
    treeCount: 110,
    soilType: 'Silty Loam',
    yearPlanted: 2022,
    status: 'Active',
    manager: 'Markus Vance',
    notes: 'Valencia and Navel orange grove with organic mulch cover.'
  },
  {
    id: 'PL-105',
    name: 'Alpine Ridge Apple Orchard',
    type: 'Apple',
    icon: '🍎',
    location: 'North Slope Valley',
    area: '18 Acres',
    treeCount: 125,
    soilType: 'Rich Organic Loam',
    yearPlanted: 2020,
    status: 'Active',
    manager: 'Elena Rostova',
    notes: 'High-density trellis apple trees with hail protection netting.'
  }
];

export const INITIAL_TREES = [
  // Palm Oil Trees (GT-PALM-0001, GT-PALM-0002, GT-PALM-0003)
  {
    id: 'TREE-PO-001',
    tagId: 'GT-PALM-0001',
    plantationId: 'PL-101',
    plantationName: 'Green Valley Palm Estate',
    plantationType: 'Palm Oil',
    variety: 'Tenera (DxP)',
    plantedDate: '2019-03-15',
    growthStage: 'Mature Productive',
    healthStatus: 'Critical',
    heightMeters: 3.4,
    canopyDiameterMeters: 6.2,
    soilPh: 6.2,
    blockNumber: 'Block A-1',
    rowNumber: 3,
    positionInRow: 12,
    lastInspected: '2026-12-10',
    notes: 'Showing severe frond discoloration in upper crown. Fungicide treatment required.',
    inspectionHistory: [
      {
        id: 'insp-po1-4',
        date: '2026-12-10',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 3.4,
        healthStatus: 'Critical',
        notes: 'Crown fronds showing severe chlorosis and fungal spots. Immediate treatment scheduled.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-po1-3',
        date: '2026-11-15',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 3.3,
        healthStatus: 'Needs Care',
        notes: 'Mild yellowing detected on lower fronds. Applied potassium fertilizer booster.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-po1-2',
        date: '2026-10-12',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 3.3,
        healthStatus: 'Healthy',
        notes: 'Steady trunk growth and healthy frond expansion.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-po1-1',
        date: '2026-09-08',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 3.2,
        healthStatus: 'Healthy',
        notes: 'Baseline post-monsoon inspection. Excellent canopy health.',
        inspector: 'John Davis'
      }
    ],
    healthLogs: [
      { id: 'hl-1', date: '2026-12-10', inspector: 'John Davis', status: 'Critical', observation: 'Severe chlorosis detected.', action: 'Scheduled treatment' },
      { id: 'hl-2', date: '2026-11-15', inspector: 'Sarah Jenkins', status: 'Needs Care', observation: 'Mild leaf yellowing.', action: 'Potassium applied' },
      { id: 'hl-3', date: '2026-10-12', inspector: 'John Davis', status: 'Healthy', observation: 'Good canopy condition.', action: 'Routine check' },
      { id: 'hl-4', date: '2026-09-08', inspector: 'John Davis', status: 'Healthy', observation: 'Excellent baseline status.', action: 'Initial entry' }
    ],
    yieldLogs: [
      { id: 'yl-1', date: '2026-08-20', weightKg: 28.5, quality: 'Grade A', harvester: 'Team Alpha', notes: 'Fresh fruit bunch weight optimal.' },
      { id: 'yl-2', date: '2026-07-02', weightKg: 26.0, quality: 'Grade A', harvester: 'Team Alpha', notes: 'Standard harvest round.' }
    ]
  },
  {
    id: 'TREE-PO-002',
    tagId: 'GT-PALM-0002',
    plantationId: 'PL-101',
    plantationName: 'Green Valley Palm Estate',
    plantationType: 'Palm Oil',
    variety: 'Tenera (DxP)',
    plantedDate: '2019-03-15',
    growthStage: 'Mature Productive',
    healthStatus: 'Harvest Ready',
    heightMeters: 5.1,
    canopyDiameterMeters: 6.5,
    soilPh: 6.0,
    blockNumber: 'Block A-1',
    rowNumber: 3,
    positionInRow: 13,
    lastInspected: '2026-12-12',
    notes: '3 ripe fruit bunches ready for cutting.',
    inspectionHistory: [
      {
        id: 'insp-po2-4',
        date: '2026-12-12',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 5.1,
        healthStatus: 'Harvest Ready',
        notes: 'Multiple loose fruits detected on ground ring. Ready for harvest.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-po2-3',
        date: '2026-11-10',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 5.0,
        healthStatus: 'Healthy',
        notes: 'Bunch formation maturing evenly.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-po2-2',
        date: '2026-10-08',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 4.9,
        healthStatus: 'Healthy',
        notes: 'Robust vegetative frond expansion.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-po2-1',
        date: '2026-09-05',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 4.8,
        healthStatus: 'Healthy',
        notes: 'Good frond color, zero pest indicators.',
        inspector: 'John Davis'
      }
    ],
    healthLogs: [
      { id: 'hl-5', date: '2026-12-12', inspector: 'John Davis', status: 'Harvest Ready', observation: 'Fruit bunches ripe.', action: 'Scheduled harvest' }
    ],
    yieldLogs: [
      { id: 'yl-3', date: '2026-07-15', weightKg: 31.0, quality: 'Grade A', harvester: 'Team Alpha', notes: 'High yield harvest.' }
    ]
  },
  {
    id: 'TREE-PO-003',
    tagId: 'GT-PALM-0003',
    plantationId: 'PL-101',
    plantationName: 'Green Valley Palm Estate',
    plantationType: 'Palm Oil',
    variety: 'Tenera (DxP)',
    plantedDate: '2020-04-10',
    growthStage: 'Productive',
    healthStatus: 'Needs Care',
    heightMeters: 3.9,
    canopyDiameterMeters: 5.4,
    soilPh: 5.6,
    blockNumber: 'Block B-2',
    rowNumber: 7,
    positionInRow: 4,
    lastInspected: '2026-12-08',
    notes: 'Showing nutrient deficiency signs on upper crown.',
    inspectionHistory: [
      {
        id: 'insp-po3-4',
        date: '2026-12-08',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 3.9,
        healthStatus: 'Needs Care',
        notes: 'Chlorosis observed in fronds 5-9. Soil test requested & NPK boost applied.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-po3-3',
        date: '2026-11-06',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 3.8,
        healthStatus: 'Needs Care',
        notes: 'Slight yellowing detected in upper fronds.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-po3-2',
        date: '2026-10-04',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 3.7,
        healthStatus: 'Healthy',
        notes: 'Normal frond growth.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-po3-1',
        date: '2026-09-02',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 3.6,
        healthStatus: 'Healthy',
        notes: 'Baseline health inspection clean.',
        inspector: 'John Davis'
      }
    ],
    healthLogs: [
      { id: 'hl-6', date: '2026-12-08', inspector: 'Sarah Jenkins', status: 'Needs Care', observation: 'Chlorosis in upper crown.', action: 'NPK boost applied' }
    ],
    yieldLogs: [
      { id: 'yl-4', date: '2026-06-25', weightKg: 19.5, quality: 'Grade B', harvester: 'Team Beta', notes: 'Slightly smaller bunch size.' }
    ]
  },

  // Coconut Trees (GT-COCO-0001, GT-COCO-0002)
  {
    id: 'TREE-CO-001',
    tagId: 'GT-COCO-0001',
    plantationId: 'PL-102',
    plantationName: 'Coastal Breeze Coconut Grove',
    plantationType: 'Coconut',
    variety: 'Malayan Green Dwarf',
    plantedDate: '2020-02-14',
    growthStage: 'Mature Productive',
    healthStatus: 'Healthy',
    heightMeters: 6.2,
    canopyDiameterMeters: 5.8,
    soilPh: 6.8,
    blockNumber: 'Coastal Strip 1',
    rowNumber: 1,
    positionInRow: 5,
    lastInspected: '2026-12-14',
    notes: 'Robust nut setting with sweet water profile.',
    inspectionHistory: [
      {
        id: 'insp-co1-4',
        date: '2026-12-14',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 6.2,
        healthStatus: 'Healthy',
        notes: 'Crown density thick, crown clean. Regular organic mulching.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-co1-3',
        date: '2026-11-14',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 6.1,
        healthStatus: 'Healthy',
        notes: 'Healthy nut clusters developing.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-co1-2',
        date: '2026-10-12',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 6.0,
        healthStatus: 'Healthy',
        notes: 'Strong frond crown structure.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-co1-1',
        date: '2026-09-10',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 5.9,
        healthStatus: 'Healthy',
        notes: 'Post-rain inspection clean.',
        inspector: 'Sarah Jenkins'
      }
    ],
    healthLogs: [
      { id: 'hl-7', date: '2026-12-14', inspector: 'Sarah Jenkins', status: 'Healthy', observation: 'Crown clean and full.', action: 'Mulching' }
    ],
    yieldLogs: [
      { id: 'yl-5', date: '2026-08-10', weightKg: 42.0, quality: 'Grade A', harvester: 'Coastal Crew', notes: '35 fresh tender coconuts harvested.' },
      { id: 'yl-6', date: '2026-06-18', weightKg: 38.0, quality: 'Grade A', harvester: 'Coastal Crew', notes: '32 coconuts harvested.' }
    ]
  },
  {
    id: 'TREE-CO-002',
    tagId: 'GT-COCO-0002',
    plantationId: 'PL-102',
    plantationName: 'Coastal Breeze Coconut Grove',
    plantationType: 'Coconut',
    variety: 'West Coast Tall',
    plantedDate: '2020-02-14',
    growthStage: 'Mature Productive',
    healthStatus: 'Harvest Ready',
    heightMeters: 7.5,
    canopyDiameterMeters: 6.4,
    soilPh: 6.6,
    blockNumber: 'Coastal Strip 1',
    rowNumber: 1,
    positionInRow: 6,
    lastInspected: '2026-12-11',
    notes: 'Heavy clusters of mature dry coconuts ready for harvesting.',
    inspectionHistory: [
      {
        id: 'insp-co2-4',
        date: '2026-12-11',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 7.5,
        healthStatus: 'Harvest Ready',
        notes: 'Nut clusters brown and full. Assigned tree climber.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-co2-3',
        date: '2026-11-09',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 7.4,
        healthStatus: 'Healthy',
        notes: 'Nuts maturing nicely.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-co2-2',
        date: '2026-10-07',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 7.3,
        healthStatus: 'Healthy',
        notes: 'Canopy clean and disease-free.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-co2-1',
        date: '2026-09-04',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 7.2,
        healthStatus: 'Healthy',
        notes: 'Baseline check completed.',
        inspector: 'John Davis'
      }
    ],
    healthLogs: [
      { id: 'hl-8', date: '2026-12-11', inspector: 'Sarah Jenkins', status: 'Harvest Ready', observation: 'Mature clusters ready.', action: 'Climber assigned' }
    ],
    yieldLogs: [
      { id: 'yl-7', date: '2026-07-05', weightKg: 45.0, quality: 'Grade A', harvester: 'Coastal Crew', notes: 'Copra harvest round.' }
    ]
  },

  // Mango Trees (GT-MANGO-0001)
  {
    id: 'TREE-MG-001',
    tagId: 'GT-MANGO-0001',
    plantationId: 'PL-103',
    plantationName: 'Sunshine Hill Mango Orchard',
    plantationType: 'Mango',
    variety: 'Alphonso',
    plantedDate: '2021-06-10',
    growthStage: 'Productive',
    healthStatus: 'Healthy',
    heightMeters: 3.5,
    canopyDiameterMeters: 4.2,
    soilPh: 6.5,
    blockNumber: 'Slope Block M',
    rowNumber: 2,
    positionInRow: 3,
    lastInspected: '2026-12-13',
    notes: 'Post-harvest pruning completed. Strong vegetative shoot flush.',
    inspectionHistory: [
      {
        id: 'insp-mg1-4',
        date: '2026-12-13',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 3.5,
        healthStatus: 'Healthy',
        notes: 'New flush of copper-colored leaves looking healthy. Micronutrient spray done.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-mg1-3',
        date: '2026-11-11',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 3.4,
        healthStatus: 'Healthy',
        notes: 'Pruning cut sites healing well.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-mg1-2',
        date: '2026-10-09',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 3.3,
        healthStatus: 'Healthy',
        notes: 'Vegetative growth flush active.',
        inspector: 'Sarah Jenkins'
      },
      {
        id: 'insp-mg1-1',
        date: '2026-09-06',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 3.2,
        healthStatus: 'Healthy',
        notes: 'Baseline health inspection clean.',
        inspector: 'John Davis'
      }
    ],
    healthLogs: [
      { id: 'hl-9', date: '2026-12-13', inspector: 'John Davis', status: 'Healthy', observation: 'New leaf flush healthy.', action: 'Micronutrient spray' }
    ],
    yieldLogs: [
      { id: 'yl-8', date: '2026-06-01', weightKg: 52.0, quality: 'Grade A Export', harvester: 'Orchard Team', notes: 'Peak season harvest.' }
    ]
  },

  // Orange Trees (GT-ORAN-0001)
  {
    id: 'TREE-OR-001',
    tagId: 'GT-ORAN-0001',
    plantationId: 'PL-104',
    plantationName: 'Citrus Haven Orange Farm',
    plantationType: 'Orange',
    variety: 'Valencia Late',
    plantedDate: '2022-01-20',
    growthStage: 'Productive',
    healthStatus: 'Healthy',
    heightMeters: 2.7,
    canopyDiameterMeters: 3.1,
    soilPh: 6.4,
    blockNumber: 'East Row 1',
    rowNumber: 1,
    positionInRow: 8,
    lastInspected: '2026-12-15',
    notes: 'Abundant fruit set, uniform size development.',
    inspectionHistory: [
      {
        id: 'insp-or1-4',
        date: '2026-12-15',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 2.7,
        healthStatus: 'Healthy',
        notes: 'Fruit color turning light green-yellow. Drip irrigation scheduled.',
        inspector: 'Markus Vance'
      },
      {
        id: 'insp-or1-3',
        date: '2026-11-13',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 2.6,
        healthStatus: 'Healthy',
        notes: 'Fruit swelling stage progressing normally.',
        inspector: 'Markus Vance'
      },
      {
        id: 'insp-or1-2',
        date: '2026-10-10',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 2.5,
        healthStatus: 'Healthy',
        notes: 'No citrus leaf miner activity found.',
        inspector: 'John Davis'
      },
      {
        id: 'insp-or1-1',
        date: '2026-09-08',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 2.4,
        healthStatus: 'Healthy',
        notes: 'Baseline citrus tree check clean.',
        inspector: 'Markus Vance'
      }
    ],
    healthLogs: [
      { id: 'hl-10', date: '2026-12-15', inspector: 'Markus Vance', status: 'Healthy', observation: 'Fruit color transition active.', action: 'Irrigation scheduled' }
    ],
    yieldLogs: []
  },

  // Apple Trees (GT-APPL-0001)
  {
    id: 'TREE-AP-001',
    tagId: 'GT-APPL-0001',
    plantationId: 'PL-105',
    plantationName: 'Alpine Ridge Apple Orchard',
    plantationType: 'Apple',
    variety: 'Honeycrisp',
    plantedDate: '2020-11-05',
    growthStage: 'Mature Productive',
    healthStatus: 'Harvest Ready',
    heightMeters: 3.1,
    canopyDiameterMeters: 2.8,
    soilPh: 6.7,
    blockNumber: 'Trellis A',
    rowNumber: 5,
    positionInRow: 15,
    lastInspected: '2026-12-16',
    notes: 'Deep red blush, crisp texture. Harvest in progress.',
    inspectionHistory: [
      {
        id: 'insp-ap1-4',
        date: '2026-12-16',
        month: 'December',
        year: '2026',
        monthYear: 'December 2026',
        heightMeters: 3.1,
        healthStatus: 'Harvest Ready',
        notes: 'Color blush 85%, firmness optimal. Hand picking active.',
        inspector: 'Elena Rostova'
      },
      {
        id: 'insp-ap1-3',
        date: '2026-11-14',
        month: 'November',
        year: '2026',
        monthYear: 'November 2026',
        heightMeters: 3.0,
        healthStatus: 'Healthy',
        notes: 'Fruit color developing well under hail nets.',
        inspector: 'Elena Rostova'
      },
      {
        id: 'insp-ap1-2',
        date: '2026-10-12',
        month: 'October',
        year: '2026',
        monthYear: 'October 2026',
        heightMeters: 2.9,
        healthStatus: 'Healthy',
        notes: 'Fruit sizing on track for grade A classification.',
        inspector: 'Elena Rostova'
      },
      {
        id: 'insp-ap1-1',
        date: '2026-09-09',
        month: 'September',
        year: '2026',
        monthYear: 'September 2026',
        heightMeters: 2.8,
        healthStatus: 'Healthy',
        notes: 'Pre-harvest check clean. No scab or pest damage.',
        inspector: 'Elena Rostova'
      }
    ],
    healthLogs: [
      { id: 'hl-11', date: '2026-12-16', inspector: 'Elena Rostova', status: 'Harvest Ready', observation: 'Color blush optimal.', action: 'Hand picking' }
    ],
    yieldLogs: [
      { id: 'yl-11', date: '2026-09-16', weightKg: 24.5, quality: 'Premium Red', harvester: 'Elena Rostova', notes: 'First picker pass.' }
    ]
  }
];

export const DEMO_USER = {
  name: 'Farmer Joe Miller',
  email: 'joe.miller@greentrack.farm',
  role: 'Farm Owner & Administrator',
  avatar: '👨‍🌾',
  location: 'Green Track Agro Valley'
};
