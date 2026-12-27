// Upload and delete images on Cloudinary.
import { getCloudinary } from "../config/cloudinary.js";
import ApiError from "../utils/ApiError.js";

export async function uploadImage(file, folder) {
  const cloudinary = getCloudinary();
  if (!cloudinary) throw new ApiError(503, "Image upload is not set up. Add the Cloudinary keys to server/.env");
  try {
    return await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: `rental/${folder}`, resource_type: "image" }, (error, result) =>
          error ? reject(error) : resolve({ url: result.secure_url, id: result.public_id }))
        .end(file.buffer);
    });
  } catch (error) {
    console.error("Cloudinary upload failed:", error.message);
    throw new ApiError(502, "Image upload failed, please try again");
  }
}

// A failed cleanup must not fail the user's request
export async function deleteImage(id) {
  if (!id) return;
  try {
    await getCloudinary()?.uploader.destroy(id);
  } catch (error) {
    console.error("Cloudinary delete failed:", error.message);
  }
}

// Upload (if a file was sent), save, and remove whichever image is no longer used.
export async function saveWithImage(doc, file, folder, urlField, idField) {
  const oldId = doc[idField];
  let uploaded;
  if (file) {
    await doc.validate(); // do not upload for a document that cannot be saved
    uploaded = await uploadImage(file, folder);
    doc[urlField] = uploaded.url;
    doc[idField] = uploaded.id;
  }
  try {
    await doc.save();
  } catch (error) {
    await deleteImage(uploaded?.id);
    throw error;
  }
  if (uploaded) await deleteImage(oldId);
  const saved = doc.toObject();
  delete saved[idField];
  delete saved.password;
  delete saved.tokenVersion;
  return saved;
}
