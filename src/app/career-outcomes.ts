// Counts computed from the supplied Internship Selection and Student Placement CSVs.
// Tuple format: [experience count, records in group, records with the positive outcome].
// No student IDs, individual records, or demographic fields are distributed.
type Group = readonly [count: number, total: number, outcome: number];
export type Experience = 'internships' | 'projects' | 'certifications';
type Dataset = {
  label: string;
  source: string;
  outcome: 'Selected' | 'Placed';
  groups: Record<Experience, readonly Group[]>;
};

export const careerDatasets = {
  selection: {
    label: 'Internship selection',
    source: 'Internship Selection Dataset',
    outcome: 'Selected',
    groups: {
      internships: [[0, 2481, 1776], [1, 2503, 1861], [2, 2531, 1853], [3, 2485, 1884]],
      projects: [[0, 1616, 1154], [1, 1574, 1138], [2, 1681, 1237], [3, 1714, 1261], [4, 1810, 1366], [5, 1605, 1218]],
      certifications: [[0, 1018, 724], [1, 992, 731], [2, 994, 734], [3, 1025, 744], [4, 1047, 760], [5, 972, 710], [6, 1026, 765], [7, 949, 718], [8, 954, 712], [9, 1023, 776]],
    },
  },
  placementTrain: {
    label: 'Student placement · Train',
    source: 'Student Placement Dataset · Training split',
    outcome: 'Placed',
    groups: {
      internships: [[0, 20635, 4314], [1, 15548, 6895], [2, 7165, 3992], [3, 1652, 1111]],
      projects: [[1, 139, 0], [2, 3597, 0], [3, 14152, 1065], [4, 18300, 9257], [5, 7821, 5243], [6, 991, 747]],
      certifications: [[0, 526, 0], [1, 13301, 235], [2, 25777, 12411], [3, 5396, 3666]],
    },
  },
  placementTest: {
    label: 'Student placement · Test',
    source: 'Student Placement Dataset · Test split',
    outcome: 'Placed',
    groups: {
      internships: [[0, 2318, 496], [1, 1714, 757], [2, 765, 416], [3, 203, 143]],
      projects: [[1, 19, 0], [2, 377, 0], [3, 1552, 100], [4, 2049, 1031], [5, 899, 614], [6, 104, 67]],
      certifications: [[0, 55, 0], [1, 1460, 28], [2, 2879, 1374], [3, 606, 410]],
    },
  },
} as const satisfies Record<string, Dataset>;

export type CareerDatasetKey = keyof typeof careerDatasets;
