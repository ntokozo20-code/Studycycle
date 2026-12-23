import { useEffect, useState } from "react";
import { Upload, ImagePlus } from "lucide-react";

import Button from "../components/Buttons";
import { uploadListingImage } from "../listingImages";
import supabase from "../supabase";

function CreateListing({ setCurrentPage }) {
  const [listing, setListing] = useState({
    name: "",
    category: "",
    type: "For Sale",
    price: "",
    rentalPeriod: "week",
    rentalDeposit: "0",
    condition: "",
    location: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    setListing({
      ...listing,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setMessage("");

    if (file && !file.type.startsWith("image/")) {
      setImageFile(null);
      setImagePreview("");
      setMessage("Please choose an image file.");
      e.target.value = "";
      return;
    }

    if (file && file.size > 5 * 1024 * 1024) {
      setImageFile(null);
      setImagePreview("");
      setMessage("Please choose an image smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    let uploadedImagePath = null;

    try {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Please log in before creating a listing.");
      }

      if (Number(listing.price) <= 0) {
        throw new Error("Please enter a valid price.");
      }

      if (
        listing.type === "For Rent" &&
        Number(listing.rentalDeposit) < 0
      ) {
        throw new Error("Deposit cannot be negative.");
      }

      let imageUrl = null;

      if (imageFile) {
        const uploadedImage = await uploadListingImage(user.id, imageFile);
        uploadedImagePath = uploadedImage.path;
        imageUrl = uploadedImage.url;
      }

      const { error } = await supabase
        .from("listings")
        .insert({
          seller_id: user.id,
          title: listing.name.trim(),
          description: listing.description.trim(),
          price: Number(listing.price),
          category: listing.category,
          condition: listing.condition,
          listing_type:
            listing.type === "For Sale" ? "sale" : "rent",
          rental_period:
            listing.type === "For Rent"
              ? listing.rentalPeriod
              : null,
          rental_deposit:
            listing.type === "For Rent"
              ? Number(listing.rentalDeposit || 0)
              : 0,
          location: listing.location.trim(),
          image_url: imageUrl,
          status: "active"
        });

      if (error) {
        if (uploadedImagePath) {
          const { error: cleanupError } = await supabase
            .storage
            .from("listing-images")
            .remove([uploadedImagePath]);

          if (cleanupError) {
            console.error("Could not remove uploaded listing image:", cleanupError.message);
          }
        }

        throw error;
      }

      alert("Your listing has been created!");
      setCurrentPage("MyListings");

    } catch (error) {
      console.error("Create listing error:", error);
      setMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <p className="text-purple-600 text-sm font-semibold">
            SELL OR RENT YOUR RESOURCES
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Create a Listing
          </h1>

          <p className="text-gray-500 mt-2">
            Give your unused study materials a second life.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 space-y-6"
        >

          {/* Item Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Item Name
            </label>

            <input
              type="text"
              name="name"
              value={listing.name}
              onChange={handleChange}
              placeholder="e.g. Introduction to Programming"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Category and Listing Type */}
          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>

              <select
                name="category"
                value={listing.category}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
              >
                <option value="">Select category</option>
                <option value="Textbooks">Textbooks</option>
                <option value="Stationery">Stationery</option>
                <option value="Electronics">Electronics</option>
                <option value="Study Notes">Study Notes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Listing Type
              </label>

              <select
                name="type"
                value={listing.type}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
              >
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
              </select>
            </div>

          </div>

          {/* Price and Condition */}
          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {listing.type === "For Rent"
                  ? "Rental Price (R)"
                  : "Selling Price (R)"}
              </label>

              <input
                type="number"
                name="price"
                value={listing.price}
                onChange={handleChange}
                placeholder="Enter your price"
                min="0.01"
                step="0.01"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Condition
              </label>

              <select
                name="condition"
                value={listing.condition}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
              >
                <option value="">Select condition</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>

          </div>

          {/* Rental Details */}
          {listing.type === "For Rent" && (
            <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5 space-y-5">

              <div>
                <h2 className="font-semibold text-gray-900">
                  Rental Details
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Set your rental period and refundable deposit.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Charge Per
                  </label>

                  <select
                    name="rentalPeriod"
                    value={listing.rentalPeriod}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 bg-white"
                  >
                    <option value="day">Day</option>
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                    <option value="semester">Semester</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Refundable Deposit (R)
                  </label>

                  <input
                    type="number"
                    name="rentalDeposit"
                    value={listing.rentalDeposit}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 bg-white"
                  />
                </div>

              </div>

              <p className="text-xs text-purple-700">
                The deposit is agreed between the buyer and seller and
                should be returned when the item is returned in the
                agreed condition.
              </p>

            </div>
          )}

          {/* Collection Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Collection Location
            </label>

            <input
              type="text"
              name="location"
              value={listing.location}
              onChange={handleChange}
              placeholder="e.g. VUT Vanderbijlpark"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={listing.description}
              onChange={handleChange}
              placeholder="Tell students more about your item..."
              rows="5"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 resize-none"
            />
          </div>

          {/* Product Image */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Product Image
            </label>

            <label className="border-2 border-dashed border-purple-200 bg-purple-50 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-100 transition">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Selected product preview"
                  className="w-full max-h-64 object-contain rounded-xl mb-4"
                />
              ) : (
                <ImagePlus size={35} className="text-purple-600 mb-3" />
              )}

              <span className="text-sm font-semibold text-gray-700">
                {imageFile ? "Choose a different image" : "Upload an image"}
              </span>

              <span className="text-xs text-gray-400 mt-1">
                Choose a photo of your item (up to 5 MB)
              </span>
              <span className="text-xs text-gray-400 mt-1 text-center">
                Photo uploads require the Supabase listing-images bucket.
              </span>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>

          {/* Error Message */}
          {message && (
            <p className="text-red-600 text-sm bg-red-50 rounded-xl p-3">
              {message}
            </p>
          )}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">

            <Button
              type="submit"
              className="flex-1"
              disabled={loading}
            >
              <Upload size={17} className="inline mr-2" />
              {loading ? "Publishing..." : "Publish Listing"}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setCurrentPage("MyListings")}
            >
              Cancel
            </Button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateListing;
