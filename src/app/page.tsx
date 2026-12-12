import VidyaBhavanApp from '@/components/VidyaBhavanApp';
import { CHANNEL_INFO, INITIAL_VIDEOS } from '@/data/channel';
import { TEACHERS } from '@/data/teachers';

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        name: CHANNEL_INFO.name,
        alternateName: CHANNEL_INFO.alternateSpelling,
        url: CHANNEL_INFO.url,
        sameAs: [CHANNEL_INFO.url, CHANNEL_INFO.canonicalUrl],
        description: CHANNEL_INFO.about,
        logo: CHANNEL_INFO.avatarUrl,
        employee: TEACHERS.map((t) => ({
          '@type': 'Person',
          name: t.name,
          jobTitle: t.role,
          knowsAbout: t.subjects,
        })),
      },
      {
        '@type': 'ItemList',
        name: `${CHANNEL_INFO.name} Video Lectures`,
        itemListElement: INITIAL_VIDEOS.slice(0, 10).map((video, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'VideoObject',
            name: video.cleanTitle,
            description: video.description,
            thumbnailUrl: video.fallbackThumbnailUrl,
            uploadDate: video.publishedAt,
            embedUrl: video.embedUrl,
            url: video.url,
            author: {
              '@type': 'Person',
              name: video.teacherName,
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VidyaBhavanApp />
    </>
  );
}
