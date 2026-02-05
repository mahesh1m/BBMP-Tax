
import { TaxRecord, SupportDocument, UserProfile } from './types';

export const USER_PROFILE: UserProfile = {
  name: 'Mahesh',
  flatNumber: '308',
  apartment: 'Sai Himaja Apartments'
};

export const TAX_RECORDS: TaxRecord[] = [
  { year: '2015 – 2016', link: 'https://drive.google.com/file/d/1i4FUK7SpLd-XvPAFTcsIhet9vjw15syY/view', category: 'Property Tax' },
  { year: '2016 – 2017', link: 'https://drive.google.com/file/d/13x09FRxTP1p3Uev4bwMAKcyUpA_pjrfH/view', category: 'Property Tax' },
  { year: '2017 – 2018', link: 'https://drive.google.com/file/d/1-QicWmIbrJqiZoUNPk0TcwVTPZREkzY2/view', category: 'Property Tax' },
  { year: '2018 – 2019', link: 'https://drive.google.com/file/d/1DlB6e0g0jRZrJMK3yD5Vqd-X193M_rui/view', category: 'Property Tax' },
  { year: '2019 – 2020', link: 'https://drive.google.com/file/d/1CpA4dbv-aHbkZW-8PTucOXtpnQjm-wfm/view', category: 'Property Tax' },
  { year: '2020 – 2021', link: 'https://drive.google.com/file/d/15sNfFRDwm-FDb4DUGJZAn93jn22l3AMo/view', category: 'Property Tax' },
  { year: '2021 – 2022', link: 'https://drive.google.com/file/d/1KtTpWOmGc7E9YxBDBH8wP0Zb4ZeQA7Vv/view', category: 'Property Tax' },
  { year: '2022 – 2023', link: 'https://drive.google.com/file/d/1_umN3M1fr2P-DJ2rCIq6GCmV88VgYsup/view', category: 'Property Tax' },
  { year: '2023 – 2024', link: 'https://drive.google.com/file/d/1XWVX971e6pVGgp_clU-5bXcmAvDs0jZ9/view', category: 'Property Tax' },
  { year: '2024 – 2025', link: 'https://drive.google.com/file/d/15ozeer4_H26jnCoH8Av3Kwfi-sg7kosP/view', category: 'Property Tax' },
  { year: '2025 – 2026', link: 'https://drive.google.com/file/d/1OAza6XcPXjJsvenDw_FbqiIlomI6feuZ/view', category: 'Property Tax' },
];

export const SUPPORTING_DOCS: SupportDocument[] = [
  { name: 'DC Office – Group Complaint Details', link: 'https://drive.google.com/file/d/1ltLBWq692Ly9ESU5JCoMWEPQ1zoy6cq6/view', category: 'Supporting' },
  { name: 'Begur Ward Acknowledgement – Individual Copy', link: 'https://drive.google.com/file/d/1vnwhhQ8Q_KSGX0zW4u79ubMG9eIptzVA/view', category: 'Supporting' },
  { name: 'DC Office - Individual complaint acknowledgement', link: 'https://drive.google.com/open?id=17w1rbhyKYim3gqfl7RaAn7P2koMQsDQS', category: 'Supporting' },
];

export const KHATA_DOCS: SupportDocument[] = [
  { name: 'New Khata Amendment Document', link: 'https://drive.google.com/file/d/1SYkoBQD2JARNGjEzBZx18C3KdKQFVkn3/view', category: 'Khata/EC' },
  { name: 'Khata Certificate / Khata Details', link: 'https://drive.google.com/file/d/1kcXTQAbOFFEnaKfuh2QK5eofyvfvMieS/view', category: 'Khata/EC' },
  { name: 'Encumbrance Certificate (EC)', link: 'https://drive.google.com/file/d/1TTqLD6bWgxlPfprs2zH9WzVPdJIIpwoY/view', category: 'Khata/EC' },
];
