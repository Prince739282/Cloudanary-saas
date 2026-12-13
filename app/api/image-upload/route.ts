import { NextRequest,NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { auth } from "@clerk/nextjs";
import { error } from "console";
import { unauthorized } from "next/navigation";

// Configuration
  cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLODINARY_API_KEY,
    api_secret: process.env.API_SECRET , // Click 'View API Keys' above to copy your API secret
  });

interface CloudinaryUploadResult{
    public_ID :string;
    [key:string]:any;
}


