export type SubjectCategory =
  | 'All'
  | 'Mathematics'
  | 'Life Science'
  | 'Physical Science'
  | 'Geography'
  | 'History'
  | 'English & Grammar';

export interface VideoItem {
  id: string;
  title: string;
  cleanTitle: string;
  description: string;
  url: string;
  embedUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  views: string;
  viewCountNumeric: number;
  uploadedText: string;
  publishedAt: string;
  duration: string;
  subject: Exclude<SubjectCategory, 'All'>;
  chapter: string;
  partNumber?: string;
  teacherId: string;
  teacherName: string;
  classLevel: string;
  board: string;
  language: 'Odia / English' | 'Odia';
  isShort: boolean;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  odiaTitle: string;
  subject: Exclude<SubjectCategory, 'All'>;
  subjects: Exclude<SubjectCategory, 'All'>[];
  teacherId: string;
  teacherName: string;
  description: string;
  accentColor: string;
}

export interface ChannelInfo {
  name: string;
  alternateSpelling: string;
  handle: string;
  channelId: string;
  url: string;
  subscribeUrl: string;
  canonicalUrl: string;
  rssFeedUrl: string;
  avatarUrl: string;
  avatarSmallUrl: string;
  subscribersText: string;
  videoCountText: string;
  totalViewsText: string;
  joinedDate: string;
  board: string;
  medium: string;
  tagline: string;
  about: string;
}

export const CHANNEL_INFO: ChannelInfo = {
  name: 'Vidya Bhavan Tuition Classes',
  alternateSpelling: 'Vidya Bhawan Tuition Classes',
  handle: '@VidyaBhavanTuitionClasses',
  channelId: 'UCka2t_7IefvXurB8c6M7w1g',
  url: 'https://www.youtube.com/@VidyaBhavanTuitionClasses',
  subscribeUrl: 'https://www.youtube.com/@VidyaBhavanTuitionClasses?sub_confirmation=1',
  canonicalUrl: 'https://www.youtube.com/channel/UCka2t_7IefvXurB8c6M7w1g',
  rssFeedUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCka2t_7IefvXurB8c6M7w1g',
  avatarUrl:
    'https://yt3.googleusercontent.com/jc8nTCBsaZrSbPPjsMaxnv1vKnjm4NKL2KH4fuF26h89wXsFci5o98h5U6zgaCHQHohAQ7JzrN8=s900-c-k-c0x00ffffff-no-rj',
  avatarSmallUrl:
    'https://yt3.googleusercontent.com/jc8nTCBsaZrSbPPjsMaxnv1vKnjm4NKL2KH4fuF26h89wXsFci5o98h5U6zgaCHQHohAQ7JzrN8=s160-c-k-c0x00ffffff-no-rj',
  subscribersText: '390',
  videoCountText: '16',
  totalViewsText: '5,263',
  joinedDate: 'Aug 16, 2026',
  board: 'BSE Odisha (Class 10)',
  medium: 'Odia & English Medium',
  tagline: 'Concept-First Class 10 Tuition & Free YouTube Video Classes for BSE Odisha Students',
  about:
    'Vidya Bhavan Tuition Classes is an Odisha-based academic coaching institute and YouTube learning channel dedicated to helping Class 10 (Matric / BSE Odisha) students master Mathematics, Life Science, Physical Science, Geography, History, and English with crystal-clear Odia explanations and step-by-step problem solving.',
};

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'FQOJY_uAPMU',
    title: 'Class 10 Life science first chapter# posana # part-5# by Abinash sir # andhakara prakriya',
    cleanTitle: 'Class 10 Life Science Ch-1: Posana (Part 5) — Andhakara Prakriya',
    description:
      'Detailed Class 10 Life Science Chapter 1 (Nutrition / Posana) lecture by Abinash Sir covering Dark Reaction (Andhakara Prakriya) for BSE Odisha students.',
    url: 'https://www.youtube.com/watch?v=FQOJY_uAPMU',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FQOJY_uAPMU',
    thumbnailUrl: 'https://i.ytimg.com/vi/FQOJY_uAPMU/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/FQOJY_uAPMU/hqdefault.jpg',
    views: '41 views',
    viewCountNumeric: 41,
    uploadedText: 'Dec 12, 2026',
    publishedAt: '2026-12-12T02:00:00Z',
    duration: '24:56',
    subject: 'Life Science',
    chapter: 'Chapter 1: Posana (ପୋଷଣ)',
    partNumber: 'Part 5',
    teacherId: 'abinash-sir',
    teacherName: 'Abinash Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'q_BHwQMQmh0',
    title: 'Class10 math chapter1 Sarala saha samikarana Exercise1(a) question no 7,8,9 Discussion by kanhu sir',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana — Ex 1(a) Q.7, 8, 9',
    description:
      'Step-by-step solution of BSE Odisha Class 10 Mathematics Chapter 1 Linear Simultaneous Equations Exercise 1(a) questions 7, 8, and 9 by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=q_BHwQMQmh0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/q_BHwQMQmh0',
    thumbnailUrl: 'https://i.ytimg.com/vi/q_BHwQMQmh0/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/q_BHwQMQmh0/hqdefault.jpg',
    views: '101 views',
    viewCountNumeric: 101,
    uploadedText: 'Dec 11, 2026',
    publishedAt: '2026-12-11T10:00:00Z',
    duration: '28:21',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Ex 1(a) Q7-9',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: '6xtQYrshawc',
    title: 'Class 10 Life science first chapter posana#part-4#by abinash sir # aloka prakriya',
    cleanTitle: 'Class 10 Life Science Ch-1: Posana (Part 4) — Aloka Prakriya',
    description:
      'Class 10 Life Science Nutrition (Posana) Part 4 explaining Light Reaction (Aloka Prakriya) in photosynthesis in Odia by Abinash Sir.',
    url: 'https://www.youtube.com/watch?v=6xtQYrshawc',
    embedUrl: 'https://www.youtube-nocookie.com/embed/6xtQYrshawc',
    thumbnailUrl: 'https://i.ytimg.com/vi/6xtQYrshawc/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/6xtQYrshawc/hqdefault.jpg',
    views: '283 views',
    viewCountNumeric: 283,
    uploadedText: '2 days ago',
    publishedAt: '2026-12-10T10:00:00Z',
    duration: '16:57',
    subject: 'Life Science',
    chapter: 'Chapter 1: Posana (ପୋଷଣ)',
    partNumber: 'Part 4',
    teacherId: 'abinash-sir',
    teacherName: 'Abinash Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: '-jw_yYyrKh4',
    title: 'Class 10 Physical science chapter 1 # Rasayanika pratikriya o samikarana #Part -2 # by kanhu sir',
    cleanTitle: 'Class 10 Physical Science Ch-1: Rasayanika Pratikriya o Samikarana (Part 2)',
    description:
      'Chemical Reactions and Equations (Part 2) for Class 10 BSE Odisha Physical Science taught in clear Odia by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=-jw_yYyrKh4',
    embedUrl: 'https://www.youtube-nocookie.com/embed/-jw_yYyrKh4',
    thumbnailUrl: 'https://i.ytimg.com/vi/-jw_yYyrKh4/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/-jw_yYyrKh4/hqdefault.jpg',
    views: '156 views',
    viewCountNumeric: 156,
    uploadedText: '6 days ago',
    publishedAt: '2026-12-06T10:00:00Z',
    duration: '30:47',
    subject: 'Physical Science',
    chapter: 'Chapter 1: Chemical Reactions',
    partNumber: 'Part 2',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'QIaPfbKYR8g',
    title: 'Class 10 math chapter1#Sarala saha samikarana Exercise 1(a) Question no 3,4 discussion by#kanhu sir',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana — Ex 1(a) Q.3, 4',
    description:
      'Exercise 1(a) Question No. 3 & 4 full discussion from Class 10 Algebra Chapter 1 Linear Simultaneous Equations by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=QIaPfbKYR8g',
    embedUrl: 'https://www.youtube-nocookie.com/embed/QIaPfbKYR8g',
    thumbnailUrl: 'https://i.ytimg.com/vi/QIaPfbKYR8g/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/QIaPfbKYR8g/hqdefault.jpg',
    views: '152 views',
    viewCountNumeric: 152,
    uploadedText: '8 days ago',
    publishedAt: '2026-12-04T10:00:00Z',
    duration: '25:30',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Ex 1(a) Q3-4',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: '3muh-g-XezE',
    title: 'class 10 Life science first chapter #Posana # part 3 # by Abinash sir # vidya bhavan tution classes',
    cleanTitle: 'Class 10 Life Science Ch-1: Posana (Part 3)',
    description:
      'Continuation of Class 10 Life Science Chapter 1 Nutrition (Posana) Part 3 by Abinash Sir at Vidya Bhavan Tuition Classes.',
    url: 'https://www.youtube.com/watch?v=3muh-g-XezE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/3muh-g-XezE',
    thumbnailUrl: 'https://i.ytimg.com/vi/3muh-g-XezE/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/3muh-g-XezE/hqdefault.jpg',
    views: '267 views',
    viewCountNumeric: 267,
    uploadedText: '9 days ago',
    publishedAt: '2026-12-03T10:00:00Z',
    duration: '28:29',
    subject: 'Life Science',
    chapter: 'Chapter 1: Posana (ପୋଷଣ)',
    partNumber: 'Part 3',
    teacherId: 'abinash-sir',
    teacherName: 'Abinash Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'ox0Ey6HhHWg',
    title: 'Class 10 Physical science Chapter 1# Rasayanika pratikriya o Rasayanika samikarana # by kanhu sir',
    cleanTitle: 'Class 10 Physical Science Ch-1: Rasayanika Pratikriya o Samikarana (Part 1)',
    description:
      'Introduction to Chemical Reactions & Equations for Class 10 BSE Odisha Physical Science by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=ox0Ey6HhHWg',
    embedUrl: 'https://www.youtube-nocookie.com/embed/ox0Ey6HhHWg',
    thumbnailUrl: 'https://i.ytimg.com/vi/ox0Ey6HhHWg/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/ox0Ey6HhHWg/hqdefault.jpg',
    views: '190 views',
    viewCountNumeric: 190,
    uploadedText: '10 days ago',
    publishedAt: '2026-12-02T10:00:00Z',
    duration: '16:27',
    subject: 'Physical Science',
    chapter: 'Chapter 1: Chemical Reactions',
    partNumber: 'Part 1',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'OA1hr86p0cQ',
    title: 'Class 10 math chapter 1#Sarala saha samikarana Exercise 1(a)#questionNo -1,2 discussion by kanhu sir',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana — Ex 1(a) Q.1, 2',
    description:
      'Exercise 1(a) Question No. 1 and 2 explained thoroughly for Class 10 BSE Odisha Math students by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=OA1hr86p0cQ',
    embedUrl: 'https://www.youtube-nocookie.com/embed/OA1hr86p0cQ',
    thumbnailUrl: 'https://i.ytimg.com/vi/OA1hr86p0cQ/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/OA1hr86p0cQ/hqdefault.jpg',
    views: '195 views',
    viewCountNumeric: 195,
    uploadedText: '12 days ago',
    publishedAt: '2026-11-30T10:00:00Z',
    duration: '20:38',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Ex 1(a) Q1-2',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'eqiS1urbOFk',
    title: 'Posana Class 10 Life science first chapter #Posana# by Abinash sir # @ Vidya bhavan tuition classes',
    cleanTitle: 'Class 10 Life Science Ch-1: Posana (Part 2)',
    description:
      'Class 10 Life Science Chapter 1 Posana (Nutrition) Part 2 lecture by Abinash Sir.',
    url: 'https://www.youtube.com/watch?v=eqiS1urbOFk',
    embedUrl: 'https://www.youtube-nocookie.com/embed/eqiS1urbOFk',
    thumbnailUrl: 'https://i.ytimg.com/vi/eqiS1urbOFk/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/eqiS1urbOFk/hqdefault.jpg',
    views: '328 views',
    viewCountNumeric: 328,
    uploadedText: '13 days ago',
    publishedAt: '2026-11-29T10:00:00Z',
    duration: '28:59',
    subject: 'Life Science',
    chapter: 'Chapter 1: Posana (ପୋଷଣ)',
    partNumber: 'Part 2',
    teacherId: 'abinash-sir',
    teacherName: 'Abinash Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'EZoO5IzG0Ug',
    title: 'Class 10 math chapter-1 #Sarala saha samikarana# part 4 # by kanhu sir#vidya bhavan tuition classes',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana (Part 4)',
    description:
      'Part 4 of Linear Simultaneous Equations (Sarala Saha Samikarana) concept building & problem solving by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=EZoO5IzG0Ug',
    embedUrl: 'https://www.youtube-nocookie.com/embed/EZoO5IzG0Ug',
    thumbnailUrl: 'https://i.ytimg.com/vi/EZoO5IzG0Ug/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/EZoO5IzG0Ug/hqdefault.jpg',
    views: '184 views',
    viewCountNumeric: 184,
    uploadedText: '2 weeks ago',
    publishedAt: '2026-11-28T10:00:00Z',
    duration: '25:14',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Part 4',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'O5tNnxprG-c',
    title: 'Class 10th math chapter 1#sarala saha samikarana #part 3 by kanhu Sir#@vidya bhavan tuition classes',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana (Part 3)',
    description:
      'Part 3 of Linear Simultaneous Equations for Class 10 BSE Odisha Mathematics by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=O5tNnxprG-c',
    embedUrl: 'https://www.youtube-nocookie.com/embed/O5tNnxprG-c',
    thumbnailUrl: 'https://i.ytimg.com/vi/O5tNnxprG-c/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/O5tNnxprG-c/hqdefault.jpg',
    views: '335 views',
    viewCountNumeric: 335,
    uploadedText: '2 weeks ago',
    publishedAt: '2026-11-27T10:00:00Z',
    duration: '22:24',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Part 3',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'x-nUn1wwjW8',
    title: 'Posana class 10 Life science first chapter # posana# by Abinash sir #@ vidya bhavan tuition classes',
    cleanTitle: 'Class 10 Life Science Ch-1: Posana (Part 1 — Introduction)',
    description:
      'Most popular Life Science lecture (800+ views)! Complete introduction to Class 10 Life Science Chapter 1 Posana by Abinash Sir.',
    url: 'https://www.youtube.com/watch?v=x-nUn1wwjW8',
    embedUrl: 'https://www.youtube-nocookie.com/embed/x-nUn1wwjW8',
    thumbnailUrl: 'https://i.ytimg.com/vi/x-nUn1wwjW8/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/x-nUn1wwjW8/hqdefault.jpg',
    views: '808 views',
    viewCountNumeric: 808,
    uploadedText: '2 weeks ago',
    publishedAt: '2026-11-26T10:00:00Z',
    duration: '21:56',
    subject: 'Life Science',
    chapter: 'Chapter 1: Posana (ପୋଷଣ)',
    partNumber: 'Part 1',
    teacherId: 'abinash-sir',
    teacherName: 'Abinash Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'mxOsWzSBaJ4',
    title: '10th class math chapter 1# sarala saha samikarana #part 2 by kanhu sir',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana (Part 2)',
    description:
      'Class 10 Mathematics Chapter 1 Linear Simultaneous Equations Part 2 taught step-by-step by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=mxOsWzSBaJ4',
    embedUrl: 'https://www.youtube-nocookie.com/embed/mxOsWzSBaJ4',
    thumbnailUrl: 'https://i.ytimg.com/vi/mxOsWzSBaJ4/mqdefault.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/mxOsWzSBaJ4/hqdefault.jpg',
    views: '409 views',
    viewCountNumeric: 409,
    uploadedText: '2 weeks ago',
    publishedAt: '2026-11-25T10:00:00Z',
    duration: '15:38',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Part 2',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  {
    id: 'NQ9NThJ-B0s',
    title: 'Class 10 math chapter-1 /Sarala saha samikarana / Class-10 / Linear simultaneous equation # part-1',
    cleanTitle: 'Class 10 Math Ch-1: Sarala Saha Samikarana (Part 1 — Foundation)',
    description:
      'Foundation lecture of Vidya Bhavan Tuition Classes! Linear Simultaneous Equations (Part 1) for BSE Odisha Class 10 students by Kahnu Sir.',
    url: 'https://www.youtube.com/watch?v=NQ9NThJ-B0s',
    embedUrl: 'https://www.youtube-nocookie.com/embed/NQ9NThJ-B0s',
    thumbnailUrl: 'https://i.ytimg.com/vi/NQ9NThJ-B0s/hq720.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/NQ9NThJ-B0s/hqdefault.jpg',
    views: '715 views',
    viewCountNumeric: 715,
    uploadedText: '2 weeks ago',
    publishedAt: '2026-11-24T10:00:00Z',
    duration: '15:44',
    subject: 'Mathematics',
    chapter: 'Chapter 1: Sarala Saha Samikarana',
    partNumber: 'Part 1',
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: false,
  },
  // YouTube Shorts
  {
    id: 'YVpxqGmyFU4',
    title: 'Class 10 Top 10 important Geography questions by S Shankar sir # Sambala o tahara bikasa',
    cleanTitle: 'Top 10 Geography Questions — Sambala o Tahara Bikasa',
    description:
      'Quick revision YouTube Short covering top 10 board-important Geography questions on Resources & Development by Swapna Sankar Sir.',
    url: 'https://www.youtube.com/shorts/YVpxqGmyFU4',
    embedUrl: 'https://www.youtube-nocookie.com/embed/YVpxqGmyFU4',
    thumbnailUrl: 'https://i.ytimg.com/vi/YVpxqGmyFU4/oar1.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/YVpxqGmyFU4/hqdefault.jpg',
    views: '489 views',
    viewCountNumeric: 489,
    uploadedText: 'Recent Short',
    publishedAt: '2026-12-01T10:00:00Z',
    duration: '0:59',
    subject: 'Geography',
    chapter: 'Sambala o Tahara Bikasa',
    partNumber: 'Short',
    teacherId: 'swapna-sankar-sir',
    teacherName: 'Swapna Sankar Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: true,
  },
  {
    id: 'iUlNszuD69Y',
    title: '10th class history important questions by s sankar sir',
    cleanTitle: 'Class 10 History Most Important Board Questions',
    description:
      'High-yield Class 10 History revision Short by Swapna Sankar Sir for BSE Odisha Matric examination preparation.',
    url: 'https://www.youtube.com/shorts/iUlNszuD69Y',
    embedUrl: 'https://www.youtube-nocookie.com/embed/iUlNszuD69Y',
    thumbnailUrl: 'https://i.ytimg.com/vi/iUlNszuD69Y/oar2.jpg',
    fallbackThumbnailUrl: 'https://i.ytimg.com/vi/iUlNszuD69Y/hqdefault.jpg',
    views: '671 views',
    viewCountNumeric: 671,
    uploadedText: 'Recent Short',
    publishedAt: '2026-11-30T10:00:00Z',
    duration: '0:58',
    subject: 'History',
    chapter: 'Class 10 History Revision',
    partNumber: 'Short',
    teacherId: 'swapna-sankar-sir',
    teacherName: 'Swapna Sankar Sir',
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort: true,
  },
];

export const SUBJECT_PLAYLISTS: PlaylistTrack[] = [
  {
    id: 'math-ch1',
    title: 'Mathematics',
    odiaTitle: 'ସରଳ ସହସମୀକରଣ & Algebra',
    subject: 'Mathematics',
    subjects: ['Mathematics'],
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    description:
      'Class 10 Algebra lectures & Exercise 1(a) step-by-step solutions.',
    accentColor: 'from-red-600 to-rose-500',
  },
  {
    id: 'life-science-ch1',
    title: 'Life Science',
    odiaTitle: 'ଜୀବ ବିଜ୍ଞାନ — ପୋଷଣ (Posana)',
    subject: 'Life Science',
    subjects: ['Life Science'],
    teacherId: 'abinash-sir',
    teacherName: 'Abinash Sir',
    description:
      'Nutrition, Photosynthesis, Aloka Prakriya & Andhakara Prakriya.',
    accentColor: 'from-emerald-600 to-teal-500',
  },
  {
    id: 'physical-science-ch1',
    title: 'Physical Science',
    odiaTitle: 'ରାସାୟନିକ ପ୍ରତିକ୍ରିୟା ଓ ସମୀକରଣ',
    subject: 'Physical Science',
    subjects: ['Physical Science'],
    teacherId: 'kahnu-sir',
    teacherName: 'Kahnu Sir',
    description:
      'Chemical reactions, balancing equations & board examples in Odia.',
    accentColor: 'from-amber-600 to-orange-500',
  },
  {
    id: 'social-and-english',
    title: 'Geography, History & English',
    odiaTitle: 'ଭୂଗୋଳ, ଇତିହାସ ଓ English',
    subject: 'Geography',
    subjects: ['Geography', 'History', 'English & Grammar'],
    teacherId: 'swapna-sankar-sir',
    teacherName: 'Swapna Sankar Sir & Naran Sir',
    description:
      'Important board questions, Geography, History Shorts & English lessons.',
    accentColor: 'from-indigo-600 to-blue-500',
  },
];
