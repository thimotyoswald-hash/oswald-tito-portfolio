export const blogPosts = [
  {
    id: 'future-of-web-design',
    title: 'The Future of Web Design: AI-Powered Interfaces',
    excerpt: 'How artificial intelligence is reshaping the way we design and build web experiences, from automated layout generation to personalized user journeys.',
    category: 'Opini Industri',
    date: '2026-08-15',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    content: `
      <p>The landscape of web design is undergoing a seismic shift. As AI tools become increasingly sophisticated, the role of the designer is evolving from pixel-pusher to strategic orchestrator.</p>
      <h2>AI as a Design Partner</h2>
      <p>Tools like Figma's AI features, Galileo AI, and Midjourney are enabling designers to rapidly prototype and iterate. But the real power lies in using AI as a collaborative partner rather than a replacement.</p>
      <h2>Personalized Experiences at Scale</h2>
      <p>Imagine a website that adapts its layout, content, and even tone based on the visitor's role, preferences, and behavior. This isn't science fiction — it's the direction we're heading.</p>
      <h2>What This Means for Designers</h2>
      <p>The designers who thrive will be those who learn to leverage AI tools while bringing uniquely human skills: empathy, strategic thinking, and creative vision that transcends data.</p>
    `,
  },
  {
    id: 'react-performance',
    title: '10 React Performance Patterns Every Developer Should Know',
    excerpt: 'Practical tips and patterns for optimizing React applications, from memoization strategies to bundle analysis and beyond.',
    category: 'Tutorial',
    date: '2026-07-28',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    content: `
      <p>Performance optimization in React is both an art and a science. Here are 10 battle-tested patterns that can dramatically improve your app's responsiveness.</p>
      <h2>1. Memo Components Wisely</h2>
      <p>React.memo is powerful, but overusing it can actually hurt performance. Profile first, then memoize components that genuinely benefit.</p>
      <h2>2. Virtualize Long Lists</h2>
      <p>When rendering hundreds or thousands of items, virtualization is non-negotiable. Libraries like react-window and TanStack Virtual make this trivial.</p>
      <h2>3. Code Split Strategically</h2>
      <p>Use React.lazy() and Suspense to split your bundle. Focus on route-level splitting first, then component-level for heavy dependencies.</p>
    `,
  },
  {
    id: 'design-system-guide',
    title: 'Building a Scalable Design System from Scratch',
    excerpt: 'A comprehensive guide to creating, documenting, and maintaining a design system that grows with your organization.',
    category: 'Tutorial',
    date: '2026-07-10',
    readTime: '15 min read',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
    content: `
      <p>A well-crafted design system is the backbone of consistent, scalable product development. Here's how to build one that actually gets used.</p>
      <h2>Start with Design Tokens</h2>
      <p>Colors, typography, spacing, shadows — these fundamental values should be defined as tokens that both design tools and code can consume.</p>
      <h2>Component Documentation</h2>
      <p>Every component needs clear documentation: when to use it, when NOT to use it, accessibility requirements, and code examples.</p>
    `,
  },
  {
    id: 'tools-review',
    title: 'My 2026 Developer Toolkit: What I Actually Use Daily',
    excerpt: 'An honest review of the tools, apps, and services that make up my daily workflow as a full-stack developer and designer.',
    category: 'Review Tools',
    date: '2026-06-22',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
    content: `
      <p>Every year I audit my tool stack. Here's what made the cut in 2026 and why.</p>
      <h2>Development</h2>
      <p>Cursor has become my primary editor. The AI integration is genuinely useful for boilerplate and refactoring. VS Code remains my backup for complex debugging.</p>
      <h2>Design</h2>
      <p>Figma is still king for collaborative design. I've started using Rive for complex animations — it's a game-changer for interactive prototypes.</p>
      <h2>Productivity</h2>
      <p>Raycast for everything macOS. Linear for project management. Arc for browsing (yes, I'm still on the Arc train).</p>
    `,
  },
]

export const categoriesBlog = ['All', 'Tutorial', 'Opini Industri', 'Review Tools']
