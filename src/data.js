// All data below is FICTIONAL demo data. No real people, hospitals or inventory.
export const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
export const COMPONENTS = ['Whole blood', 'Red blood cells', 'Platelets', 'Plasma']
export const URGENCY = ['Immediate', 'Within 1 hour', 'Within 24 hours', 'Scheduled']
// recipient -> donor groups that are commonly compatible (red cells). Preliminary only.
const CAN_RECEIVE = {
  'A+': ['A+', 'A-', 'O+', 'O-'], 'A-': ['A-', 'O-'], 'B+': ['B+', 'B-', 'O+', 'O-'], 'B-': ['B-', 'O-'],
  'AB+': GROUPS, 'AB-': ['A-', 'B-', 'AB-', 'O-'], 'O+': ['O+', 'O-'], 'O-': ['O-'],
}
export const compat = (recipient, donor) => recipient === donor ? 'exact' : CAN_RECEIVE[recipient]?.includes(donor) ? 'compatible' : 'none'
export const DONORS = [
  ['Rafiq A.', 'O+', 1.2, 'Available', 120], ['Nusrat J.', 'A+', 1.8, 'Available', 200], ['Tanvir H.', 'B+', 2.4, 'Available', 95],
  ['Sadia R.', 'O-', 3.1, 'Available', 160], ['Imran K.', 'AB+', 3.9, 'Busy', 70], ['Farhana M.', 'A-', 4.6, 'Available', 140],
  ['Mahin S.', 'O+', 5.4, 'Available', 110], ['Lamia T.', 'B-', 6.2, 'Available', 220], ['Arif C.', 'A+', 7.5, 'Busy', 85],
  ['Shirin B.', 'O+', 8.8, 'Available', 130], ['Zubair N.', 'B+', 9.6, 'Available', 175], ['Tasnia P.', 'AB-', 12.4, 'Available', 150],
  ['Habib U.', 'O-', 14.1, 'Available', 105], ['Mou D.', 'A+', 17.8, 'Available', 190],
].map(([name, group, km, status, days], i) => ({ id: i + 1, name, group, km, status, days, angle: (i * 137.5) % 360 }))
export const SEED_REQUESTS = [
  { id: 'BS-1042', patient: 'Demo Patient A', group: 'O-', units: 2, hospital: 'Demo City Hospital', urgency: 'Immediate', stage: 3, component: 'Red blood cells' },
  { id: 'BS-1038', patient: 'Demo Patient B', group: 'B+', units: 1, hospital: 'Sample Medical Centre', urgency: 'Within 24 hours', stage: 5, component: 'Whole blood' },
  { id: 'BS-1031', patient: 'Demo Patient C', group: 'AB+', units: 3, hospital: 'Example Care Clinic', urgency: 'Scheduled', stage: 2, component: 'Plasma' },
]
export const INCOMING = [
  { id: 'IR-1', group: 'O+', km: 1.9, hospital: 'Demo City Hospital', urgency: 'Immediate', status: 'pending' },
  { id: 'IR-2', group: 'O+', km: 4.2, hospital: 'Sample Medical Centre', urgency: 'Within 24 hours', status: 'pending' },
]
export const HISTORY = [
  { date: '12 Aug 2026', place: 'Demo Blood Bank (sample)', type: 'Whole blood' },
  { date: '03 Apr 2026', place: 'Sample Medical Centre', type: 'Whole blood' },
  { date: '19 Nov 2025', place: 'Demo Blood Bank (sample)', type: 'Platelets' },
]
export const DEMAND = [['A+', 62], ['A-', 18], ['B+', 55], ['B-', 14], ['AB+', 24], ['AB-', 8], ['O+', 88], ['O-', 36]]
export const STAGES = ['Request created', 'Searching for donors', 'Potential donors notified', 'Donor response received', 'Donation coordination', 'Fulfilled']
