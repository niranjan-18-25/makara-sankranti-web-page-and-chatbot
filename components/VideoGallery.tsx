
import React from 'react';
import { useLanguage } from '../App';

const videos = [
  { id: 'G2lawotkn1U', titleKey: 'video1_title' },
  { id: 'ZZQbotzCZnc', titleKey: 'video2_title' },
  { id: 'OgDr_Aj8efM', titleKey: 'video3_title' },
  { id: 'r1sT1zIWGEw', titleKey: 'video4_title' },
];

const VideoCard: React.FC<{ videoId: string; title: string }> = ({ videoId, title }) => (
  <a
    href={`https://www.youtube.com/watch?v=${videoId}`}
    target="_blank"
    rel="noopener noreferrer"
    className="group block bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
  >
    <div className="relative">
      <img
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">{title}</h3>
    </div>
  </a>
);

const VideoGallery: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <section id="videos" className="py-12 md:py-20 bg-sky-100/50 rounded-2xl">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-10">{t('videos.title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {videos.map(video => (
            <VideoCard key={video.id} videoId={video.id} title={t(`videos.${video.titleKey}`)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
