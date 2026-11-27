// ─────────────────────────────────────────────────────────────
//  Edit this file to update the site. Everything else reads from it.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Joenish',
  title: 'Joenish',
  description: 'Robotics, art, code and games. Building robots that work in the real world.',
  email: 'hi@joenish.dev',
};

// Social links, shown as icons in the top right.
// A link with an empty url is hidden. Icons live in public/icons/<icon>.svg:
// replace a file with the official icon to change how it looks.
export const socials = [
  { name: 'Discord', icon: 'discord', url: '' },
  { name: 'LinkedIn', icon: 'linkedin', url: '' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/Joenish2006' },
  { name: 'YouTube', icon: 'youtube', url: '' },
  { name: 'X (Twitter)', icon: 'x', url: '' },
];

// Robotics → project progress. Newest first.
// state: 'active' (filled), 'done' (filled), 'finished' (hollow), 'next' (faint)
export const projects = [
  { date: '20 Nov 2026 · last push', name: 'U-REC', git: 'public', status: 'active · optimising for edge devices', state: 'active', url: 'https://github.com/Joenish2006/U-REC' },
  { date: '13 Nov 2026 · last push', name: 'project-del-v1', git: 'private', status: 'simulation done · 24/24 checks · v2 next', state: 'done', url: '' },
  { date: '04 Nov 2026 · last push', name: 'ros2-humble-pub-sub', git: 'public', status: 'done · first ROS 2 package', state: 'finished', url: 'https://github.com/Joenish2006/ros2-humble-pub-sub' },
  { date: 'next', name: 'robotic-arm', git: 'not yet', status: 'in the workshop', state: 'next', url: '' },
];

// Robotics → status
export const status = {
  headline: 'Exploring robotics',
  items: [
    { title: 'contributions', text: 'Open source on GitHub: U-REC, ros2-humble-pub-sub. project-del goes public with v1.' },
    { title: 'research updates', text: 'Now: sim-to-real on low-cost hardware. Notes and the paper will land here first.' },
  ],
};
