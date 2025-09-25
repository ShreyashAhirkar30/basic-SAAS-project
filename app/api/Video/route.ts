import {NextRequest , NextResponse } from "next/server"
import { PrismaClient} from "@prisma/client"
import { v2 as cloudinary } from 'cloudinary';
// import {auth } from "@clerk/nextjs/server"; // Temporarily disabled for testing

const prisma = new PrismaClient()

// Configuration
cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

interface CloudinaryUploadResult {
    public_id: string;
    bytes: number;
    duration?: number;
    [key: string]: any;
}

export async  function GET (req: NextRequest){
    try{
         const videos = await prisma.video.findMany({
            orderBy: {
                createdAt: "desc"
            }
         })
         return NextResponse.json({videos
         })
        
    }catch (error){
        
        return NextResponse.json({message: "Internal Server Error"}, {status: 500})
    }finally {
        await prisma.$disconnect()
    }
}

export async function POST(req: NextRequest) {
    // Temporarily disable auth for testing
    // const {userId} = await auth();
    
    try {
        // if (!userId) {
        //     return NextResponse.json({error: "Unauthorized"}, {status: 401});
        // }   
        
        const formData = await req.formData();
        const file = formData.get("file") as File | null;
        const title = formData.get("title") as string;
        const description = formData.get("description") as string | null;
        const originalSize = formData.get("originalSize") as string;
        
        if (!file) {
            return NextResponse.json({error: "No file provided"}, {status: 400});
        }
        
        if (
            !process.env.CLOUDINARY_CLOUD_NAME ||
            !process.env.CLOUDINARY_API_KEY ||
            !process.env.CLOUDINARY_API_SECRET ||
            process.env.CLOUDINARY_CLOUD_NAME === 'demo'
        ) {
            // Return a mock successful response for demo purposes
            console.log('Demo mode: Cloudinary not configured, returning mock response');
            
            const mockVideo = await prisma.video.create({
                data: {
                    title,
                    description,
                    publicId: `demo-video-${Date.now()}`,
                    originalSize: originalSize,
                    compressedSize: originalSize,
                    duration: 30, // Mock 30 second duration
                }
            });
            
            return NextResponse.json({
                success: true,
                message: "Demo mode: Video metadata saved (actual upload disabled)",
                video: {
                    id: mockVideo.id,
                    title: mockVideo.title,
                    publicId: mockVideo.publicId
                }
            });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        
        const result = await new Promise<CloudinaryUploadResult>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "video-uploads", 
                    resource_type: "video",
                    transformation: [
                        {
                            quality: "auto", 
                            fetch_format: "mp4"
                        },
                    ]
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result as CloudinaryUploadResult);
                }
            );
            uploadStream.end(buffer);
        });
         
        const video = await prisma.video.create({
            data: {
                title,
                description,
                publicId: result.public_id,
                originalSize: originalSize,
                compressedSize: String(result.bytes),
                duration: result.duration || 0,
            }
        });
        
        return NextResponse.json({
            success: true,
            video: {
                id: video.id,
                title: video.title,
                publicId: video.publicId
            }
        });

    } catch (error: any) {
        console.error("Upload error:", error);
        
        // Better error messages based on error type
        if (error.message?.includes('Invalid or missing API key')) {
            return NextResponse.json({error: "Cloudinary API key configuration error"}, {status: 500});
        } else if (error.message?.includes('File too large')) {
            return NextResponse.json({error: "File size exceeds limit"}, {status: 400});
        } else if (error.message?.includes('Invalid file format')) {
            return NextResponse.json({error: "Unsupported file format"}, {status: 400});
        } else if (error.code === 'P2002') {
            return NextResponse.json({error: "Database constraint error"}, {status: 400});
        } else {
            return NextResponse.json({
                error: "Failed to upload video. Please try again.",
                details: process.env.NODE_ENV === 'development' ? error.message : undefined
            }, {status: 500});
        }
    } finally {
        await prisma.$disconnect();
    }
}