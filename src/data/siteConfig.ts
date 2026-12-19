export interface ChapterMeta {
  id: string;
  number: string;
  navLabel: string;
  question: string;
  askedBy: string;
  countsTowardsProgress: boolean;
}

export const SITE_META = {
  title: 'Vyom, Explained.',
  subtitle: 'The Anti-Portfolio',
  edition: 'Issue 01 · Delhi',
  email: 'vyomyadav84@gmail.com',
  zensickEmail: 'vyom@zensick.in',
  linkedin: 'https://www.linkedin.com/in/vyom-decoded',
  spotifyTrackUrl: 'https://open.spotify.com/track/7hDczNGoFLu2ymBYUcHnmV',
  spotifyEmbedUrl: 'https://open.spotify.com/embed/track/7hDczNGoFLu2ymBYUcHnmV?utm_source=generator',
  resumePdfPath: '/assets/Vyom-Resume.pdf',
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'cold-open',
    number: '00',
    navLabel: 'Cold open',
    question: "Can I make you forget you're reading a portfolio?",
    askedBy: 'Asked by: me, to you.',
    countsTowardsProgress: false,
  },
  {
    id: 'chapter-1',
    number: '01',
    navLabel: 'The origin',
    question: 'What happens when an economics student gets a little too interested in marketing?',
    askedBy: 'Asked by: nobody. I made this one up.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-2',
    number: '02',
    navLabel: 'What I actually do',
    question: 'So, what exactly do you do?',
    askedBy: 'Asked by: my papa. Repeatedly.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-3',
    number: '03',
    navLabel: 'The fabric problem',
    question: 'Who is actually buying?',
    askedBy: 'Asked by: the sceptic.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-4',
    number: '04',
    navLabel: 'The skincare problem',
    question: "Why aren't they buying?",
    askedBy: 'Asked by: the sceptic.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-5',
    number: '05',
    navLabel: 'The red pen audit',
    question: 'What did you get wrong?',
    askedBy: 'Asked by: the sceptic.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-6',
    number: '06',
    navLabel: 'The work nobody sees',
    question: 'What is the work nobody sees?',
    askedBy: 'Asked by: the sceptic.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-7',
    number: '07',
    navLabel: 'Nobody asked me to do this',
    question: 'Did anyone ask you to do this?',
    askedBy: 'Asked by: the sceptic.',
    countsTowardsProgress: true,
  },
  {
    id: 'chapter-8',
    number: '08',
    navLabel: 'The job question',
    question: "How do you convince someone to hire you when you're also, technically, your own boss?",
    askedBy: 'Asked by: every hiring manager silently.',
    countsTowardsProgress: true,
  },
];
