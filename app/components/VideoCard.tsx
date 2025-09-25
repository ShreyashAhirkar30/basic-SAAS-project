import React, { useCallback, useState } from 'react'
import { getCldOgImageUrl,  getCldVideoUrl } from 'next-cloudinary'
import { Download , Clock ,FileDown, FileUp} from "lucide-react";
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';   


import {filesize} from "filesize"
import { Video } from '@prisma/client';
import { useSearchParams } from 'next/navigation';

dayjs.extend(relativeTime)


interface VideoCardProps {

    video: Video;

    onDownload: (url: string, title: string) => void;

    
}
const VideoCard: React.FC<VideoCardProps> = ({video, onDownload}) => { 

    const [isHovered, setIsHovered] = useState(false);
    const [previewError, setPreviewError] = useState(false);

    const getThumbnailUrl = useCallback((publicId: string) => {
        return getCldOgImageUrl({
            src: publicId,
            width: 400,
            height: 300,
            crop: "fill",
            format: "jpg",
            gravity: "auto",
            quality: "auto"
        });
    }, []);

    const getVideoUrl = useCallback((publicId: string) => {
        return getCldVideoUrl({
            src: publicId,
            width: 1920,
            height: 1080,
            quality: "auto"
        });
    }, []);

    const handleDownload = () => {
        const videoUrl = getVideoUrl(video.publicId);
        onDownload(videoUrl, video.title);
    };

    const formatDuration = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div 
                className="relative aspect-video cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {!previewError ? (
                    <img
                        src={getThumbnailUrl(video.publicId)}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        onError={() => setPreviewError(true)}
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <FileUp className="w-12 h-12 text-gray-400" />
                    </div>
                )}
                
                {isHovered && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <button
                            onClick={handleDownload}
                            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-colors duration-200"
                        >
                            <Download className="w-6 h-6" />
                        </button>
                    </div>
                )}
                
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDuration(video.duration)}
                </div>
            </div>
            
            <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white truncate">
                    {video.title}
                </h3>
                
                {video.description && (
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                        {video.description}
                    </p>
                )}
                
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                            <FileDown className="w-4 h-4" />
                            {filesize(parseInt(video.compressedSize))}
                        </span>
                        <span className="flex items-center gap-1">
                            <FileUp className="w-4 h-4" />
                            {filesize(parseInt(video.originalSize))}
                        </span>
                    </div>
                    <span>
                        {dayjs(video.createdAt).fromNow()}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default VideoCard;