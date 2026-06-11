import { v2 as cloudinary } from "cloudinary";
import multer from "multer";

// ✅ Use memory storage — we'll upload to Cloudinary manually in the route
export const upload = multer({ storage: multer.memoryStorage() });
export { cloudinary };