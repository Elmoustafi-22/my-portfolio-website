import { MetadataRoute } from 'next';
import { caseStudies } from '@/data/caseStudies';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://mustopha.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    ...caseStudies.map(({ slug }) => ({
      url: `https://mustopha.vercel.app/work/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
