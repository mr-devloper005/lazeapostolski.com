import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Visual stories, profiles, and curated discovery',
      description: 'Explore image-led posts, profiles, articles, and curated references through a premium editorial browsing experience.',
      openGraphTitle: 'Visual stories, profiles, and curated discovery',
      openGraphDescription: 'Browse image-led stories, profiles, and connected content in a polished editorial layout.',
      keywords: ['editorial gallery', 'visual stories', 'profile inspiration', 'content discovery'],
    },
    hero: {
      badge: 'Visual stories and profiles',
      title: ['Find standout', 'profile pictures, visuals, and stories.'],
      description: 'Explore a cleaner image-first homepage that blends profile inspiration, editorial reading cards, and easy search across the site.',
      primaryCta: { label: 'Explore stories', href: '/article' },
      secondaryCta: { label: 'Browse visuals', href: '/image' },
      searchPlaceholder: 'Search stories, profiles, images, and more',
      focusLabel: 'Focus',
      featureCardBadge: 'editorial highlight',
      featureCardTitle: 'Live posts shape the homepage without changing the underlying platform.',
      featureCardDescription: 'Real content drives the layout, while the design turns it into a more visual and collectible experience.',
    },
    intro: {
      badge: 'About the platform',
      title: 'A connected space for visuals, profiles, reading, and discovery.',
      paragraphs: [
        'This site combines gallery-style browsing with detailed reading pages so visitors can move naturally between inspiration and information.',
        'Profiles, visual posts, resources, and articles remain connected through the same navigation and search experience.',
        'Whether someone starts with a portrait, a profile page, or a deeper article, the next relevant thing always feels close at hand.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Image-led homepage with editorial rhythm.',
        'Profile, article, and gallery routes share one coherent visual language.',
        'Search and category chips stay easy to use on desktop and mobile.',
        'Cards vary by context so the browsing experience feels collected, not repetitive.',
      ],
      primaryLink: { label: 'Browse articles', href: '/article' },
      secondaryLink: { label: 'See visuals', href: '/image' },
    },
    cta: {
      badge: 'Keep exploring',
      title: 'Move through visuals, profiles, and stories in one polished experience.',
      description: 'Open collections, discover new posts, and continue browsing through a richer editorial layout.',
      primaryCta: { label: 'Browse Articles', href: '/article' },
      secondaryCta: { label: 'Contact', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'Our Story',
    title: 'A calmer, more visual way to explore content.',
    description: `${slot4BrandConfig.siteName} brings together profile-led discovery, visual browsing, and editorial reading in one connected experience.`,
    paragraphs: [
      'The site is designed to make exploring different kinds of content feel consistent, elegant, and easy to follow.',
      'Instead of isolated sections, the experience keeps related visuals, articles, profiles, and resources within reach.',
    ],
    values: [
      {
        title: 'Visual-first discovery',
        description: 'We create room for imagery, profiles, and content cards to feel collected and intentional.',
      },
      {
        title: 'Connected browsing',
        description: 'Articles, visuals, and resources are designed to lead naturally into one another.',
      },
      {
        title: 'Clear and polished',
        description: 'Navigation, spacing, and typography are shaped to feel premium without becoming hard to use.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Reach out with a project, question, or collaboration idea.',
    description: 'Share what you are looking for and we will point your request in the right direction.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search posts, topics, categories, and content across the site.',
    },
    hero: {
      badge: 'Search the archive',
      title: 'Find visuals, profiles, stories, and references faster.',
      description: 'Use keywords, categories, and content types to explore everything published across the site.',
      placeholder: 'Search by keyword, topic, category, or title',
    },
    resultsTitle: 'Latest searchable content',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Create and submit new content for the site.',
    },
    locked: {
      badge: 'Creator access',
      title: 'Log in to create new content.',
      description: 'Use your account to open the publishing workspace and submit posts for the active sections of this site.',
    },
    hero: {
      badge: 'Publishing workspace',
      title: 'Create content for every active section.',
      description: 'Choose a content type, add the important details, and prepare a polished post with text, media, links, and summary fields.',
    },
    formTitle: 'Content details',
    submitLabel: 'Submit content',
    successTitle: 'Content submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Member access',
      title: 'Welcome back to your publishing space.',
      description: 'Log in to continue browsing, managing submissions, and creating new content from your account.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then log in.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Site access',
      title: 'Create your account and start publishing.',
      description: 'Create an account to access the publishing workspace, save details, and submit content through the site.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested profiles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit site',
    },
  },
} as const
