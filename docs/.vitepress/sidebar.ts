// Dynamic sidebar configuration with tool counts
import toolsDataLoader from './tools.data';
import standardsDataLoader from './standards.data';
import { CATEGORIES } from './categories';

/**
 * Calculates the number of tools in each category.
 * Loads all tools and counts how many belong to each category slug.
 *
 * @returns Record mapping category slugs to tool counts
 */
function getCategoryCounts(): Record<string, number> {
  const tools = toolsDataLoader.load();
  const counts: Record<string, number> = {};

  // Initialize all counts to 0
  CATEGORIES.forEach((cat) => {
    counts[cat.slug] = 0;
  });

  // Count tools in each category
  tools.forEach((tool) => {
    tool.categories.forEach((categorySlug: string) => {
      if (Object.hasOwn(counts, categorySlug)) {
        counts[categorySlug]++;
      }
    });
  });

  return counts;
}

/**
 * Generates category sidebar items with tool count badges and tool subitems.
 * Creates sidebar navigation items for each category, displaying title, count,
 * and expandable list of tools in that category.
 *
 * @returns Array of sidebar items with category titles, links, count badges, and tool subitems
 */
function getCategoryItemsWithCounts() {
  const counts = getCategoryCounts();
  const tools = toolsDataLoader.load();

  return CATEGORIES.map((cat) => {
    // Get all tools in this category
    const categoryTools = tools
      .filter((tool) => tool.categories.includes(cat.slug))
      .sort((a, b) => a.title.localeCompare(b.title))
      .map((tool) => ({
        text: tool.title,
        link: `/tools/${tool.slug}`,
      }));

    return {
      text: `${cat.title} <span class="sidebar-badge">${counts[cat.slug]}</span>`,
      link: `/categories/${cat.slug}`,
      collapsed: true,
      items: categoryTools,
    };
  });
}

/**
 * Calculates the number of tools implementing each standard.
 * Loads all tools and counts how many reference each standard slug.
 *
 * @returns Record mapping standard slugs to tool counts
 */
function getStandardCounts(): Record<string, number> {
  const tools = toolsDataLoader.load();
  const counts: Record<string, number> = {};

  // Count tools per standard
  tools.forEach((tool) => {
    if (tool.standards && tool.standards.length > 0) {
      tool.standards.forEach((standard: string) => {
        if (!Object.hasOwn(counts, standard)) {
          counts[standard] = 0;
        }
        counts[standard]++;
      });
    }
  });

  return counts;
}

/**
 * Generates standard sidebar items with tool count badges and tool subitems.
 * Creates sidebar navigation items for each standard, sorted alphabetically by title,
 * with expandable list of tools implementing that standard.
 *
 * @returns Array of sidebar items with standard titles, links, count badges, and tool subitems (sorted A-Z)
 */
function getStandardItemsWithCounts() {
  const counts = getStandardCounts();
  const standards = standardsDataLoader.load();
  const tools = toolsDataLoader.load();

  // Convert to array with metadata for sorting by title
  const standardsWithMetadata = Object.keys(standards).map((slug) => {
    const standard = standards[slug];
    return {
      slug,
      title: standard?.title || slug, // Fallback to slug if not found
      count: counts[slug] || 0,
    };
  });

  // Sort standards alphabetically by title
  standardsWithMetadata.sort((a, b) => a.title.localeCompare(b.title));

  return standardsWithMetadata.map(({ slug, title, count }) => {
    // Get all tools implementing this standard
    const standardTools = tools
      .filter((tool) => tool.standards && tool.standards.includes(slug))
      .sort((a, b) => a.title.localeCompare(b.title))
      .map((tool) => ({
        text: tool.title,
        link: `/tools/${tool.slug}`,
      }));

    return {
      text: `${title} <span class="sidebar-badge">${count}</span>`,
      link: `/standards/${slug}`,
      collapsed: true,
      items: standardTools,
    };
  });
}

/**
 * Generates sidebar configuration for the /tools/ section.
 * Includes category navigation with counts and featured tools list.
 *
 * @returns Sidebar configuration array for tools pages
 */
export function getToolsSidebar() {
  return [
    {
      text: 'By Category',
      items: getCategoryItemsWithCounts(),
    },
    {
      text: 'Featured Tools',
      items: [
        { text: 'DATEX II Browser', link: '/tools/datex-browser' },
        { text: 'DATEX II Schema Tool', link: '/tools/datex-schema-tool' },
        { text: 'mobilityDCAT-AP Generator', link: '/tools/mobilitydcat-generator' },
        { text: 'ALERT-C Locations Tester', link: '/tools/alert-c-tester' },
      ],
    },
  ];
}

/**
 * Generates sidebar configuration for the /categories/ section.
 * Includes navigation by category and standard, both with tool counts.
 *
 * @returns Sidebar configuration array for category and standard pages
 */
export function getCategoriesSidebar() {
  return [
    {
      text: 'Tools',
      collapsed: false,
      items: [
        { text: 'By Categories', link: 'categories/' },
        { text: 'By Standards', link: 'standards/' },
        { text: 'Featured', link: 'categories/featured' },
        { text: 'All', link: 'categories/all' },
      ],
    },
    {
      text: 'By Category',
      collapsed: false,
      items: [...getCategoryItemsWithCounts()],
    },
    {
      text: 'By Standard',
      collapsed: false,
      items: [...getStandardItemsWithCounts()],
    },
  ];
}
