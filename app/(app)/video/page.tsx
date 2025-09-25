
"use client"
import React, {useState} from 'react'
import axios from 'axios'
import {useRouter} from 'next/navigation'

function VideoPage() {
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [description, setDescription] = useState("")
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const router = useRouter()
  
  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > MAX_FILE_SIZE) {
        alert("File size exceeds the 50MB limit");
        return;
      }
      setFile(selectedFile);
      // Create preview URL for video
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file) return alert("Please select a file")
    if (file.size > MAX_FILE_SIZE) {
      return alert("File size exceeds the 50MB limit")
    }
    
    setIsUploading(true)
    setUploadSuccess(false)
    
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("originalSize", file.size.toString());

    try {
      const response = await axios.post("/api/Video", formData)
      setUploadSuccess(true)
      // Reset form after successful upload
      setTimeout(() => {
        setFile(null)
        setTitle("")
        setDescription("")
        setPreviewUrl(null)
        setUploadSuccess(false)
      }, 3000)
    } catch (error: any) {
      console.error('Upload error:', error);
      
      // Better error messages
      if (error.response?.status === 404) {
        alert("Upload service not found. Please check if the server is running.");
      } else if (error.response?.status === 500) {
        alert("Server error during upload. Please try again.");
      } else if (error.code === 'NETWORK_ERROR' || error.message?.includes('Network Error')) {
        alert("Network connection failed. Please check your internet connection and try again.");
      } else if (error.response?.data?.error) {
        alert(`Upload failed: ${error.response.data.error}`);
      } else {
        alert("Failed to upload video. Please check your connection and try again.");
      }
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Enhanced Header Section with Black Background */}
        <div className="text-center mb-12 relative bg-gray-900 rounded-3xl p-10 border-2 border-gray-700 shadow-2xl">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
            <div className="absolute -top-4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-red-400/20 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500/30 to-purple-500/30 backdrop-blur-sm rounded-3xl mb-8 shadow-2xl border-2 border-blue-400/50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className='text-6xl md:text-8xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 leading-tight drop-shadow-lg'>
              Video Upload Studio
            </h1>
            <p className="text-2xl font-bold text-white max-w-4xl mx-auto leading-relaxed mb-4">
              Professional video upload platform with advanced processing capabilities. 
            </p>
            <p className="text-xl font-semibold text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Upload, optimize, and share your content with the world.
            </p>
            
            {/* Enhanced Stats with High Visibility */}
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <div className="flex items-center gap-3 px-6 py-4 bg-green-500/20 backdrop-blur-sm rounded-2xl border-2 border-green-400/60 shadow-xl">
                <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">50MB Max Size</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-4 bg-blue-500/20 backdrop-blur-sm rounded-2xl border-2 border-blue-400/60 shadow-xl">
                <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">Fast Processing</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-4 bg-purple-500/20 backdrop-blur-sm rounded-2xl border-2 border-purple-400/60 shadow-xl">
                <div className="w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">Secure Upload</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid xl:grid-cols-4 lg:grid-cols-3 gap-8">
          {/* Main Upload Form with Black Theme */}
          <div className="xl:col-span-3 lg:col-span-2">
            <div className='card bg-gray-900 shadow-2xl border-2 border-gray-700 overflow-hidden'>
              {/* Card Header */}
              <div className="bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border-b-2 border-gray-700 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-xl flex items-center justify-center shadow-lg border-2 border-blue-400/50">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <div>
                      <h2 className='text-3xl font-black text-white'>Upload Your Video</h2>
                      <p className="text-lg font-semibold text-gray-300 mt-2">Fill in the details and upload your video file</p>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <div className="px-4 py-2 bg-blue-500/30 rounded-xl text-lg font-bold text-blue-300 border border-blue-400/50">
                      Step 1 of 1
                    </div>
                  </div>
                </div>
              </div>
              
              <div className='card-body p-8 space-y-8 bg-black'>
          
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Enhanced Drag & Drop File Input with High Visibility */}
                  <div className='form-control'>
                    <label className="label mb-4">
                      <span className='text-2xl font-black text-white flex items-center gap-4'>
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500/40 to-purple-500/40 rounded-xl flex items-center justify-center border-2 border-blue-400/60">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </div>
                        Video File
                      </span>
                      <span className='px-4 py-2 bg-red-500 text-white text-lg font-bold rounded-xl border-2 border-red-400'>Max: 50MB</span>
                    </label>
                    
                    {!file ? (
                      <div className="relative group">
                        <input
                          type="file"
                          accept="video/*"
                          onChange={handleFileChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          disabled={isUploading}
                        />
                        <div className="border-4 border-dashed border-blue-400 rounded-3xl p-16 text-center 
                                      hover:border-blue-300 hover:bg-gray-800/50
                                      transition-all duration-500 ease-out group-hover:scale-[1.02] bg-gray-800 backdrop-blur-sm">
                          
                          {/* Animated Upload Icon */}
                          <div className="relative mb-8">
                            <div className="w-32 h-32 bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 rounded-3xl flex items-center justify-center mx-auto shadow-2xl border-2 border-blue-400/60 group-hover:shadow-blue-500/50 transition-all duration-300">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-300 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                              </svg>
                            </div>
                            {/* Floating particles effect */}
                            <div className="absolute -top-3 -right-3 w-6 h-6 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-80 group-hover:opacity-100 animate-pulse"></div>
                            <div className="absolute -bottom-3 -left-3 w-5 h-5 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-80 group-hover:opacity-100 animate-pulse delay-150"></div>
                          </div>
                          
                          <div className="space-y-6">
                            <h3 className="text-4xl font-black text-white group-hover:text-blue-300 transition-colors">
                              Drop your video here
                            </h3>
                            <p className="text-2xl font-bold text-gray-300 leading-relaxed">
                              or <span className="text-blue-300 font-black underline decoration-2 underline-offset-4">click to browse</span> from your device
                            </p>
                            
                            {/* File type badges */}
                            <div className="flex flex-wrap justify-center gap-4 pt-6">
                              {['MP4', 'MOV', 'AVI', 'WMV', 'FLV', 'MKV'].map((format) => (
                                <span key={format} className="px-4 py-2 bg-blue-600 text-white text-lg font-bold rounded-xl border-2 border-blue-400 shadow-lg hover:shadow-xl hover:bg-blue-500 transition-all duration-200">
                                  {format}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gradient-to-r from-green-600/30 to-emerald-600/30 border-4 border-green-400 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-6">
                          <div className="relative">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-500/40 to-emerald-500/40 rounded-2xl flex items-center justify-center shadow-2xl border-2 border-green-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center animate-pulse">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="min-w-0 flex-1">
                                <p className="font-black text-2xl text-white truncate mb-2">
                                  {file.name}
                                </p>
                                <div className="flex items-center gap-3 mt-3">
                                  <span className="px-4 py-2 bg-green-500 text-white text-lg font-bold rounded-xl border-2 border-green-400">
                                    {formatFileSize(file.size)}
                                  </span>
                                  <span className="px-4 py-2 bg-blue-500 text-white text-lg font-bold rounded-xl border-2 border-blue-400">
                                    {file.type || 'Video File'}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setFile(null);
                                  setPreviewUrl(null);
                                }}
                                className="w-12 h-12 bg-red-600 hover:bg-red-500 text-white rounded-xl border-2 border-red-400 ml-4 transition-all duration-200 flex items-center justify-center shadow-lg"
                                title="Remove file"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Enhanced Title Input with High Visibility */}
                  <div className='form-control'>
                    <label className="label mb-4">
                      <span className='text-2xl font-black text-white flex items-center gap-4'>
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-xl flex items-center justify-center border-2 border-purple-400/60">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                          </svg>
                        </div>
                        Video Title
                      </span>
                      <span className="px-4 py-2 bg-red-600 text-white text-lg font-bold rounded-xl border-2 border-red-400">Required</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Give your video an engaging title..."
                        className="input input-bordered w-full h-16 bg-gray-800 border-4 border-purple-400 focus:border-purple-300 transition-all duration-300 text-xl font-bold shadow-xl hover:shadow-2xl pl-6 pr-16 text-white placeholder-gray-400"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        disabled={isUploading}
                        required
                      />
                      {title && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center border-2 border-green-400">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <label className="label mt-2">
                      <span className="text-lg font-bold text-gray-300">
                        {title.length > 0 ? `${title.length} characters` : 'A good title helps viewers find your video'}
                      </span>
                    </label>
                  </div>

                  {/* Enhanced Description Input with High Visibility */}
                  <div className='form-control'>
                    <label className="label mb-4">
                      <span className='text-2xl font-black text-white flex items-center gap-4'>
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-xl flex items-center justify-center border-2 border-blue-400/60">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                          </svg>
                        </div>
                        Description
                      </span>
                      <span className="px-4 py-2 bg-gray-600 text-white text-lg font-bold rounded-xl border-2 border-gray-500">Optional</span>
                    </label>
                    <div className="relative">
                      <textarea
                        className="textarea w-full h-48 bg-gray-800 border-4 border-blue-400 focus:border-blue-300 transition-all duration-300 text-xl font-bold resize-none shadow-xl hover:shadow-2xl leading-relaxed text-white placeholder-gray-400 p-6"
                        placeholder="Describe your video content, add tags, or include any relevant information that will help viewers understand what your video is about..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value.slice(0, 500))}
                        disabled={isUploading}
                        rows={6}
                      ></textarea>
                      <div className="absolute bottom-4 right-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-lg font-bold border-2 border-blue-400 shadow-lg">
                        {description.length}/500
                      </div>
                    </div>
                    <label className="label mt-2">
                      <span className="text-lg font-bold text-gray-300">
                        {description.length === 0 ? 'Add keywords and details to improve discoverability' : 'Great! This will help viewers find your content'}
                      </span>
                    </label>
                  </div>

                  {/* Enhanced Video Preview with High Visibility */}
                  {previewUrl && (
                    <div className='form-control'>
                      <label className="label mb-4">
                        <span className='text-2xl font-black text-white flex items-center gap-4'>
                          <div className="w-12 h-12 bg-gradient-to-br from-red-500/40 to-orange-500/40 rounded-xl flex items-center justify-center border-2 border-red-400/60">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-red-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </div>
                          Video Preview
                        </span>
                        <span className="px-4 py-2 bg-green-600 text-white text-lg font-bold rounded-xl border-2 border-green-400">Ready to upload</span>
                      </label>
                      <div className="relative">
                        <div className="bg-gray-800 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-gray-600">
                          <div className="relative group overflow-hidden rounded-xl shadow-2xl">
                            <video
                              src={previewUrl}
                              controls
                              className="w-full h-auto max-h-96 rounded-xl object-cover transition-all duration-300 group-hover:scale-[1.02]"
                              poster=""
                            >
                              Your browser does not support the video tag.
                            </video>
                            {/* Play button overlay */}
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center pointer-events-none">
                              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                              <span className="text-base-content/70">Preview ready</span>
                            </div>
                            <span className="text-base-content/60">{file?.name}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Enhanced Upload Progress */}
                  {isUploading && (
                    <div className="bg-gradient-to-r from-blue-50/80 via-purple-50/80 to-pink-50/80 dark:from-primary/10 dark:via-secondary/10 dark:to-accent/10 border-2 border-blue-200/60 dark:border-primary/30 rounded-2xl p-8 shadow-xl backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center shadow-lg">
                              <span className="loading loading-spinner loading-lg text-primary"></span>
                            </div>
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center animate-pulse">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                            </div>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-blue-800 dark:text-primary">Uploading your video...</h3>
                            <p className="text-base text-base-content/70 mt-1">Please don't close this page while we process your file</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-md">
                                {file?.name}
                              </span>
                              <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-md">
                                {file && formatFileSize(file.size)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right hidden sm:block">
                          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center animate-spin">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm font-medium">
                          <span>Upload Progress</span>
                          <span>Processing...</span>
                        </div>
                        <progress className="progress progress-primary w-full h-4 shadow-inner"></progress>
                        <div className="grid grid-cols-3 gap-4 text-xs text-center">
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span>Analyzing</span>
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                            <span>Uploading</span>
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                            <span>Finalizing</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Enhanced Success Message */}
                  {uploadSuccess && (
                    <div className="bg-gradient-to-r from-green-50/80 to-emerald-50/80 dark:from-success/10 dark:to-success/5 border-2 border-green-200/60 dark:border-success/30 rounded-2xl p-8 shadow-xl backdrop-blur-sm">
                      <div className="flex items-center gap-6">
                        <div className="relative">
                          <div className="w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center animate-bounce">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-2">Upload Successful! 🎉</h3>
                          <p className="text-base text-green-700 dark:text-green-300 mb-3">
                            Your video has been uploaded successfully and is being processed.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium rounded-full">
                              ✓ Upload Complete
                            </span>
                            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full">
                              🔄 Processing Started
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="card-actions justify-between pt-4">
                    <button 
                      type="button"
                      onClick={() => {
                        setFile(null);
                        setTitle("");
                        setDescription("");
                        setPreviewUrl(null);
                      }}
                      className="btn btn-ghost"
                      disabled={isUploading}
                    >
                      Clear All
                    </button>
                    <button
                      type="submit"
                      className={`btn btn-primary btn-lg px-8 ${isUploading ? 'loading' : ''}`}
                      disabled={!file || !title || isUploading}
                    >
                      {isUploading ? (
                        <>
                          <span className="loading loading-spinner loading-sm"></span>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          Upload Video
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Enhanced Sidebar with High Visibility */}
          <div className="lg:col-span-1 space-y-8">
            {/* Upload Guidelines with High Visibility */}
            <div className="card bg-gray-900 shadow-2xl border-4 border-blue-600">
              <div className="card-body p-8">
                <h3 className="text-3xl font-black text-white flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  Upload Guidelines
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 bg-green-600/20 rounded-xl border-2 border-green-400">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-xl font-bold text-white">Maximum file size: <span className="text-green-300">50MB</span></span>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-blue-600/20 rounded-xl border-2 border-blue-400">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-xl font-bold text-white">Supported formats: MP4, MOV, AVI, WMV, FLV, MKV</span>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-purple-600/20 rounded-xl border-2 border-purple-400">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-xl font-bold text-white">Title is required for organization</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-success mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Description helps with searchability</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
              <div className="card-body">
                <h3 className="card-title text-lg flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Pro Tips
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 bg-primary/20 rounded-full flex-shrink-0 mt-0.5"></span>
                    <span>Use clear, descriptive titles for better discoverability</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 bg-primary/20 rounded-full flex-shrink-0 mt-0.5"></span>
                    <span>Add relevant keywords in your description</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 bg-primary/20 rounded-full flex-shrink-0 mt-0.5"></span>
                    <span>Higher quality videos get better engagement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default VideoPage