// Multer keeps the file in memory; it is then sent to Cloudinary (never stored in MongoDB).
import multer from "multer";
import ApiError from "../utils/ApiError.js";

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

// Check the first bytes too, because the browser-reported type can be faked
const looksLikeImage = (b) =>
  b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ||
  b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ||
  (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter: (req, file, cb) =>
    TYPES.includes(file.mimetype) ? cb(null, true) : cb(new ApiError(400, "Only JPG, PNG or WEBP images are allowed")),
});

export const uploadImage = (field) => [
  upload.single(field),
  (req, res, next) => {
    if (req.file && !looksLikeImage(req.file.buffer)) throw new ApiError(400, "The file is not a valid image");
    next();
  },
];
