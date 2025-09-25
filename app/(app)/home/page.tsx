
"use client"

import React, {useState, useEffect, useCallback} from 'react'
import VideoCard from '@/app/components/VideoCard'
import { Video } from '@prisma/client'

function home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch("/api/Video");
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Check if response has the expected structure
      if (data && Array.isArray(data.videos)) {
        setVideos(data.videos);
      } else if (Array.isArray(data)) {
        setVideos(data);
      } else {
        console.warn('Unexpected response format:', data);
        setVideos([]);
      }
    } catch (error: any) {
      console.error('Fetch videos error:', error);
      if (error.message?.includes('404')) {
        setError("API endpoint not found. Please check if the server is running.");
      } else if (error.message?.includes('Failed to fetch')) {
        setError("Network error. Please check your connection.");
      } else {
        setError("Failed to fetch videos. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, [])


  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleDownload = useCallback((url: string, title: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [])
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="loading loading-spinner loading-lg text-primary"></div>
          <p className="mt-4 text-white text-xl">Loading videos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <p className="text-red-400 text-xl mb-4">{error}</p>
          <button 
            onClick={fetchVideos}
            className="btn btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Video Gallery
          </h1>
          <p className="text-xl text-gray-300">
            Your uploaded videos ({videos.length} total)
          </p>
        </div>

        {videos.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 text-6xl mb-6">📹</div>
            <h2 className="text-3xl font-bold text-white mb-4">No videos yet</h2>
            <p className="text-gray-400 text-lg mb-8">
              Upload your first video to get started!
            </p>
            <a 
              href="/video" 
              className="btn btn-primary btn-lg"
            >
              Upload Video
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onDownload={handleDownload}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default home