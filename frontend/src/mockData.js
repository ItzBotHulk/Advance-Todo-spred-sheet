export const MOCK_USER = {
  id: 'u1',
  name: 'Alex Johnson',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
  points: 450,
  role: 'admin',
};

export const MOCK_GROUP = {
  id: 'g1',
  name: 'The Lighthouse',
  members: [
    MOCK_USER,
    { id: 'u2', name: 'Sam Smith', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', points: 320, role: 'member' },
    { id: 'u3', name: 'Jordan Lee', avatar: 'https://i.pravatar.cc/150?u=a04258a2462d826712d', points: 510, role: 'member' },
  ],
};

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);

const today = new Date();

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

export const MOCK_CHORES = [
  {
    id: 'c1',
    title: 'Wash Dishes',
    description: 'Load and run the dishwasher, handwash pans.',
    assignedTo: 'u1',
    points: 20,
    dueDate: today.toISOString(),
    status: 'pending',
    recurring: 'daily',
  },
  {
    id: 'c2',
    title: 'Take out Trash',
    description: 'Empty all bins and take to the curb.',
    assignedTo: 'u2',
    points: 15,
    dueDate: tomorrow.toISOString(),
    status: 'pending',
    recurring: 'weekly',
  },
  {
    id: 'c3',
    title: 'Vacuum Living Room',
    description: 'Thoroughly vacuum the rug and corners.',
    assignedTo: 'u3',
    points: 30,
    dueDate: yesterday.toISOString(),
    status: 'completed',
    recurring: 'weekly',
  },
  {
    id: 'c4',
    title: 'Clean Bathroom',
    description: 'Scrub toilet, shower, and wipe mirrors.',
    assignedTo: null,
    points: 50,
    dueDate: tomorrow.toISOString(),
    status: 'pending',
    recurring: 'weekly',
  },
];
