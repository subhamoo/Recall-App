import { BaseVaultItem, Collection, AppNotification, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  uid: 'alex-user-id',
  name: 'Alex',
  email: 'alex.recall@gmail.com',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
  createdAt: 1780512000000, // June 2026
  plan: 'free',
  theme: 'dark',
  colorTheme: 'purple'
};

export const INITIAL_COLLECTIONS: Collection[] = [
  {
    id: 'design-systems',
    name: 'Design Systems',
    description: 'Figma mockups, design ideas, and UX design guidelines',
    color: '#7B61FF',
    itemCount: 2,
    createdAt: 1780512000000
  },
  {
    id: 'productivity',
    name: 'Productivity Hacks',
    description: 'Atomic Habits chapters, Deep Work philosophies, and time managers',
    color: '#FF9500',
    itemCount: 2,
    createdAt: 1780513000000
  },
  {
    id: 'technical-specs',
    name: 'Tech & AI Engine',
    description: 'Vite documentation, Server Components guides, and AI prompts',
    color: '#00B4FF',
    itemCount: 1,
    createdAt: 1780514000000
  }
];

export const INITIAL_VAULT_ITEMS: BaseVaultItem[] = [
  {
    id: 'figma-mastery',
    userId: 'alex-user-id',
    title: 'Figma Auto Layout Mastery',
    url: 'https://www.youtube.com/watch?v=FigmaAutoLayout',
    type: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=640',
    sourceType: 'youtube',
    status: 'Completed',
    createdAt: 1780515100000,
    lastAccessed: 1780519000000,
    progress: 65,
    completed: false,
    tags: ['figma', 'design', 'ux', 'mastery'],
    collectionId: 'design-systems',
    summary: `### Figma Auto Layout Mastery Analysis
Learn how to construct highly responsive, production-ready interfaces using Figma's advanced Auto Layout 5.0 properties.

Key Takeaways:
- **Absolute Positioning**: Layer elements overlay-style without disrupting parent flow metrics.
- **Min/Max Constraints**: Assign strict width/height boundaries to prevent card stretching.
- **Wrap Flow**: Perfect for designing dynamic tag selectors or responsive bento grids.
- **Negative Spacing**: Enables stacked avatar layouts with unified controls.`,
    transcript: `[00:00] Introduction to Auto Layout mechanics.
[05:20] Constructing responsive vertical card components.
[12:15] Aligning absolute overlays within layered flex containers.
[22:40] Testing responsive fluid ranges and resizing bounds.`
  },
  {
    id: 'atomic-habits',
    userId: 'alex-user-id',
    title: 'Atomic Habits Summary',
    url: 'https://jamesclear.com/atomic-habits',
    type: 'website',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=640',
    sourceType: 'website',
    status: 'Completed',
    createdAt: 1780515200000,
    lastAccessed: 1780518000000,
    progress: 40,
    completed: false,
    tags: ['habits', 'productivity', 'habits-summary'],
    collectionId: 'productivity',
    summary: `### Atomic Habits: Key Philosophical Models
James Clear outlines a comprehensive framework for creating 1% daily compounded improvements.

Four Laws of Behavior Change:
1. **Make it Obvious**: Visual cues triggers the cue loop.
2. **Make it Attractive**: Link needed habits with desired dopamine rewards.
3. **Make it Easy**: Reduce friction to start and master compliance.
4. **Make it Satisfying**: Celebrate immediate successes to seal feedback routines.`,
    transcript: `[Chapter 1] The compounded magic of tiny 1% daily increments.
[Chapter 2] How visual cues shape identity anchors.
[Chapter 3] Reducing starting friction via the 2-Minute Rule.`
  },
  {
    id: 'deep-work',
    userId: 'alex-user-id',
    title: 'Deep Work: Focused Success',
    url: 'https://calnewport.com/books/deep-work/',
    type: 'website',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=640',
    sourceType: 'website',
    status: 'Completed',
    createdAt: 1780515300000,
    lastAccessed: 1780517500000,
    progress: 0,
    completed: false,
    tags: ['focus', 'productivity', 'learning'],
    collectionId: 'productivity',
    summary: `### Deep Work Framework Analysis
Cal Newport highlights deep structural focus as the primary intellectual currency of the modern digital workspace.

Core Pillars:
- **Monastic and Bimodal Strategies**: Retract completely from network noise to construct dense intellectual blocks.
- **Rhythmic Integrations**: Schedule persistent focal timeframes daily.
- **Productive Meditation**: Solve a structured mental equations while walking.
- **Shallow Minimization**: Strictly review and prune minor admin/coordination requests.`,
    transcript: `[Part 1] Why distraction is the ultimate modern workplace disease.
[Part 2] Designing custom monks blocks for continuous focus.
[Part 3] Practicing attention residue cleanup exercises.`
  },
  {
    id: 'instagram-summary',
    userId: 'alex-user-id',
    title: 'Visual Design Consistency Tip',
    url: 'https://instagram.com/p/design_consistency',
    type: 'video',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=640',
    sourceType: 'instagram',
    status: 'Completed',
    createdAt: 1780515400000,
    lastAccessed: 1780517000000,
    progress: 80,
    completed: false,
    tags: ['instagram', 'design', 'ui'],
    collectionId: 'design-systems',
    summary: `### Visual Design Consistency Quick Summary
A fast-paced analysis of typographic scale parameters across multiple screens.

Key Insights:
- **Baseline Alignment**: Lock elements to a precise 8px grid to eliminate visual alignment errors.
- **Contrast Ratios**: Keep small caption text at 4.5:1 ratio minimum.
- **Consistent Scaling**: Restrict layout styles to exactly 3 typographic weights max.`,
    transcript: `[00:00] Aligning baseline elements to the 8px grid.
[00:15] Pairing custom geometric display headers with Inter paragraph files.`
  },
  {
    id: 'react-server-comp',
    userId: 'alex-user-id',
    title: 'React Server Components Architecture',
    url: 'https://react.dev/reference/rsc',
    type: 'website',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=640',
    sourceType: 'website',
    status: 'Completed',
    createdAt: 1780515500000,
    lastAccessed: 1780516500000,
    progress: 10,
    completed: false,
    tags: ['react', 'nextjs', 'coding'],
    collectionId: 'technical-specs',
    summary: `### React Server Components (RSC) Deep analysis
Analyzing server-side serialization flows and hydration metrics inside modern full-stack web applications.

Highlights:
- **Zero Bundle Impact**: Heavy dependencies stay on the host server safely.
- **Direct Database Fetching**: Query tables directly within async component rendering blocks.
- **Progressive Hydration**: Provide immediate HTML frames to the viewport while streaming complex parts.`,
    transcript: `[Section 1] Server-client boundary definition protocols.
[Section 2] Maximizing edge hydration metrics via concurrent rendering.
[Section 3] Resolving parallel async fetches efficiently.`
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'AI Summary Ready',
    description: 'The executive summary for Cal Newport\'s "Deep Work" is fully compiled and ready.',
    type: 'AI Summary Ready',
    timestamp: 1780516000000,
    read: false
  },
  {
    id: 'notif-2',
    title: 'Website Saved',
    description: 'James Clear\'s blog post successfully archived under "Productivity Hacks".',
    type: 'Website Saved',
    timestamp: 1780515500000,
    read: true
  },
  {
    id: 'notif-3',
    title: 'Video Processed',
    description: 'Figma Auto Layout Mastery successfully extracted. Generated 4 key interactive summaries.',
    type: 'Video Processed',
    timestamp: 1780515100000,
    read: true
  }
];
