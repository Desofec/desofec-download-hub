import type { MetadataRoute } from 'next';
import { getCatalog } from '@/lib/catalog';
import { distinctTools } from '@/lib/tool-identities';
import { localizedTutorialLanguages, localizedTutorialPath, localizedTutorials } from '@/lib/localized-tutorials';
import { tutorials } from '@/lib/tutorials';

const siteUrl = 'https://www.desofec.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { goals, paths, tools, starterPacks } = await getCatalog();
  const publicPages = ['/', '/onboarding', '/tools', '/paths', '/starter-packs', '/tutorials', '/business-launchpad', '/business-launchpad/automation-lab', '/business-launchpad/first-project', '/business-launchpad/proposal-builder', '/business-launchpad/results-tracker', '/plan', '/break-room', '/projects/first-app', '/privacy', '/privacy/english-tenses-book', '/terms', '/contact'];
  const tutorialPages = tutorials.map((tutorial) => tutorial.href);

  return [
    { url: new URL('/business-launchpad/commerce-lab', siteUrl).toString() },
    { url: new URL('/business-launchpad/feedback-guide', siteUrl).toString() },
    { url: new URL('/ai-updates', siteUrl).toString() },
    { url: new URL('/start-here', siteUrl).toString() },
    { url: new URL('/business-launchpad/client-discovery-lab', siteUrl).toString() },
    { url: new URL('/business-launchpad/freelance-portfolio', siteUrl).toString() },
    { url: new URL('/business-launchpad/spreadsheet-lab', siteUrl).toString() },
    ...[...publicPages, ...tutorialPages].map((path) => ({ url: new URL(path, siteUrl).toString() })),
    ...localizedTutorials.flatMap((tutorial) => localizedTutorialLanguages.map((language) => ({
      url: new URL(localizedTutorialPath(tutorial, language), siteUrl).toString()
    }))),
    ...paths.map((path) => ({
      url: new URL(`/paths/${encodeURIComponent(path.id)}`, siteUrl).toString()
    })),
    ...distinctTools(tools).map((tool) => ({
      url: new URL(`/tools/${encodeURIComponent(tool.id)}`, siteUrl).toString()
    })),
    ...starterPacks.map((pack) => ({
      url: new URL(`/starter-packs/${encodeURIComponent(pack.id)}`, siteUrl).toString()
    })),
    ...goals.map((goal) => ({
      url: new URL(`/results/${encodeURIComponent(goal.id)}`, siteUrl).toString()
    }))
  ];
}
