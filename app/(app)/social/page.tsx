"use client"

import React, {useState, useEffect, useRef} from 'react'
import { CldImage } from 'next-cloudinary';

const socialFormats = {
  "instagram-square": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "instagram-story": { width: 1080, height: 1920, aspectRatio: "9:16" },
  "facebook-post": { width: 1200, height: 630, aspectRatio: "1.91:1" },
  "twitter-post": { width: 1200, height: 675, aspectRatio: "16:9" },
  "linkedin-post": { width: 1200, height: 627, aspectRatio: "1.91:1" }
}

type SocialFormat = keyof typeof socialFormats;

export default function SocialPage() {


    const [uploadedImage, setUploadImage] = useState<string | null>(null);
    const [selectedFormat , setSelectedFormat] = useState<SocialFormat>("instagram-square"); 

    const [isUploading, setIsUploading] = useState(false);
    const [isTransforming, setIsTransforming] = useState(false);
    const imageRef = useRef<HTMLImageElement | null>(null);

useEffect(() => {
  if(uploadedImage){
    setIsTransforming(true);

  }
}, [selectedFormat, uploadedImage])
const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];  

if(!file) return ;
setIsUploading(true);
const formData = new FormData();
formData.append("file", file); 
try{
   const response =  await fetch ("/api/imageupload",{
    method: "POST",
    body: formData
   })

   if(!response.ok) throw new  Error ("failed to upload image");
   const data = await response.json();
    setUploadImage(data.publicId);

}catch (error){
  console.log(error);
  alert("Failed to upload image");
  
}finally{
  setIsUploading(false);
}
};

const handleDownload = () => {
  if(!imageRef.current) return;

  fetch(imageRef.current.src)
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `social-image-${selectedFormat}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error("Download failed:", error);
      alert("Failed to download image");
    });
}
  return (
    <div className= " container mx-auto p-4 max-w-4xl"> 
      <h1 className='text-3xl font-bold mb-6 text-center'>Social Media</h1>

      <div className='card'>
        <div className='card-body'>
          <h2 className='card-title mb-4'>Upload an Image</h2>
          <div className='form-control'>
            <label className="label">
              <span className='label-text'>Select Image</span>
            </label>
            <input
              type="file"
              onChange={handleFileUpload}
              className="file-input file-input-bordered file-input-primary w-full"
            />
          </div>
          {isUploading && (
            <div className="mt-4">
              <progress className="progress progress-primary w-full"></progress>
            </div>
          )}

          {uploadedImage && (
            <div className='mt-4 text-center'>
              <h2 className='card-title mb-4'>Uploaded Image</h2>
              <div className='form-control'>
                <select
                  className='select select-bordered w-full max-w-xs mx-auto mb-4'
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value as SocialFormat)}
                >
                  {Object.keys(socialFormats).map((format) => (
                    <option key={format} value={format}>
                      {format.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </option>
                  ))}
                </select>
              </div>
              <div className='relative inline-block'>
                <h3 className='text-lg font-semibold mb-4'>Preview:</h3>
                <div className="flex justify-center">
                  {isTransforming && (
                    <div className='absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center'>
                      <span className='loading loading-spinner loading-lg'></span>
                    </div>
                  )}
                  <CldImage
                    width={socialFormats[selectedFormat].width}
                    height={socialFormats[selectedFormat].height}
                    src={uploadedImage}
                    sizes="100vw"
                    alt="Social media formatted image"
                    crop="fill"
                    aspectRatio={socialFormats[selectedFormat].aspectRatio}
                    gravity='auto'
                    ref={imageRef}
                    onLoad={() => setIsTransforming(false)}
                  />
                </div>
                <div className="mt-4">
                  <button 
                    onClick={handleDownload}
                    className="btn btn-primary"
                  >
                    Download Image
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
    
  )
}

