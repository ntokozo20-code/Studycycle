import supabase from "./supabase";

const LISTING_IMAGE_BUCKET = "listing-images";

export async function uploadListingImage(userId, file) {
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const filePath = `${userId}/${Date.now()}-${crypto.randomUUID()}.${extension}`;
  const { data, error } = await supabase.storage
    .from(LISTING_IMAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false
    });

  if (error) {
    const setupHint = /bucket|policy|row-level security|permission/i.test(error.message)
      ? " Check the listing-images bucket and upload policies in Supabase; setup steps are in README.md."
      : "";
    const detail = error.message.replace(/[.!?]+$/, "");
    throw new Error(`Image upload failed: ${detail}.${setupHint}`);
  }

  const { data: publicImage } = supabase.storage
    .from(LISTING_IMAGE_BUCKET)
    .getPublicUrl(data.path);

  return {
    path: data.path,
    url: publicImage.publicUrl
  };
}
