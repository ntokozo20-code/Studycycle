import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Package, X, CalendarDays, Wallet, ImagePlus } from "lucide-react";

import Button from "../components/buttons";
import { uploadListingImage } from "../listingImages";
import supabase from "../supabase";

function MyListings({ setCurrentPage }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [editingListing, setEditingListing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editingImageFile, setEditingImageFile] = useState(null);
  const [editingImagePreview, setEditingImagePreview] = useState("");

  useEffect(() => {
    return () => {
      if (editingImagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(editingImagePreview);
      }
    };
  }, [editingImagePreview]);

  const rentalPeriods = {
    day: "per day",
    week: "per week",
    month: "per month",
    semester: "per semester"
  };

  // Get the student's listings from Supabase
  const fetchListings = async () => {
    setLoading(true);
    setMessage("");

    try {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Please log in to view your listings.");
      }

      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .eq("seller_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      setListings(data || []);

    } catch (error) {
      console.error("Fetch listings error:", error);
      setMessage(error.message || "Could not load your listings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  // Open the edit form
  const handleEdit = (listing) => {
    setEditingImageFile(null);
    setEditingImagePreview(listing.image_url || "");
    setEditingListing({
      ...listing,
      name: listing.title,
      type: listing.listing_type === "sale" ? "For Sale" : "For Rent",
      price: String(listing.price),
      location: listing.location || "",
      rentalPeriod: listing.rental_period || "week",
      rentalDeposit: String(listing.rental_deposit || 0)
    });
  };

  const closeEdit = () => {
    setEditingListing(null);
    setEditingImageFile(null);
    setEditingImagePreview("");
  };

  const handleEditImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setMessage("");

    if (file && !file.type.startsWith("image/")) {
      setEditingImageFile(null);
      setEditingImagePreview(editingListing.image_url || "");
      setMessage("Please choose an image file.");
      e.target.value = "";
      return;
    }

    if (file && file.size > 5 * 1024 * 1024) {
      setEditingImageFile(null);
      setEditingImagePreview(editingListing.image_url || "");
      setMessage("Please choose an image smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    setEditingImageFile(file);
    setEditingImagePreview(file ? URL.createObjectURL(file) : editingListing.image_url || "");
  };

  // Update the form fields
  const handleChange = (e) => {
    setEditingListing({
      ...editingListing,
      [e.target.name]: e.target.value
    });
  };

  // Save listing changes
  const handleUpdate = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    let uploadedImagePath = null;

    try {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Please log in again.");
      }

      const isRental = editingListing.type === "For Rent";
      let imageUrl = editingListing.image_url || null;

      if (editingImageFile) {
        const uploadedImage = await uploadListingImage(user.id, editingImageFile);
        uploadedImagePath = uploadedImage.path;
        imageUrl = uploadedImage.url;
      }

      const { error } = await supabase
        .from("listings")
        .update({
          title: editingListing.name.trim(),
          description: editingListing.description.trim(),
          price: Number(editingListing.price),
          category: editingListing.category,
          condition: editingListing.condition,
          listing_type: isRental ? "rent" : "sale",
          location: editingListing.location.trim(),
          rental_period: isRental ? editingListing.rentalPeriod : null,
          rental_deposit: isRental
            ? Number(editingListing.rentalDeposit || 0)
            : 0,
          image_url: imageUrl,
          status: editingListing.status,
          updated_at: new Date().toISOString()
        })
        .eq("id", editingListing.id)
        .eq("seller_id", user.id);

      if (error) {
        if (uploadedImagePath) {
          const { error: cleanupError } = await supabase.storage
            .from("listing-images")
            .remove([uploadedImagePath]);

          if (cleanupError) {
            console.error("Could not remove uploaded listing image:", cleanupError.message);
          }
        }

        throw error;
      }

      closeEdit();
      await fetchListings();

    } catch (error) {
      console.error("Update listing error:", error);
      setMessage(error.message || "Could not update listing.");
    } finally {
      setSaving(false);
    }
  };

  // Delete a listing
  const deleteListing = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this listing?"
    );

    if (!confirmed) return;

    try {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("Please log in again.");
      }

      const { error } = await supabase
        .from("listings")
        .delete()
        .eq("id", id)
        .eq("seller_id", user.id);

      if (error) {
        throw error;
      }

      await fetchListings();

    } catch (error) {
      console.error("Delete listing error:", error);
      setMessage(error.message || "Could not delete listing.");
    }
  };

  // Display readable status names
  const getStatusName = (status) => {
    const statuses = {
      active: "Available",
      rented: "Rented",
      sold: "Sold",
      paused: "Paused"
    };

    return statuses[status] || status;
  };

  const getStatusStyle = (status) => {
    if (status === "active") {
      return "bg-green-100 text-green-700";
    }

    if (status === "paused") {
      return "bg-gray-100 text-gray-600";
    }

    return "bg-purple-100 text-purple-700";
  };

  const availableCount = listings.filter(
    (item) => item.status === "active"
  ).length;

  const unavailableCount = listings.filter(
    (item) => item.status !== "active"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
          <div>
            <p className="text-purple-600 text-sm font-semibold">
              YOUR SELLER SPACE
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mt-2">
              My Listings
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Keep track of the resources you've shared.
            </p>
          </div>

          <Button onClick={() => setCurrentPage("CreateListing")}>
            <Plus size={18} className="inline mr-2" />
            Create Listing
          </Button>
        </div>

        {/* Listing Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Total Listings</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              {listings.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Available</p>
            <h2 className="text-2xl font-bold text-green-600 mt-2">
              {availableCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Rented / Sold / Paused</p>
            <h2 className="text-2xl font-bold text-purple-600 mt-2">
              {unavailableCount}
            </h2>
          </div>

        </div>

        {/* Error Message */}
        {message && (
          <p className="mb-5 text-sm text-red-600 bg-red-50 rounded-xl p-4">
            {message}
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <p className="text-gray-500">Loading your listings...</p>
          </div>
        ) : listings.length > 0 ? (

          /* Listings */
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

            <div className="p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">
                Your Resources
              </h2>
            </div>

            <div className="divide-y divide-gray-100">

              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center gap-5"
                >

                  <div className="relative w-full sm:w-24 h-24 bg-purple-50 rounded-xl flex items-center justify-center overflow-hidden">
                    <Package size={32} className="absolute text-purple-400" />
                    {listing.image_url && (
                      <img
                        src={listing.image_url}
                        alt={listing.title}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                        className="relative w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {listing.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {listing.condition} ·{" "}
                      {listing.listing_type === "sale"
                        ? "For Sale"
                        : "For Rent"}
                    </p>

                    <p className="text-purple-700 font-bold mt-2">
                      R{Number(listing.price).toFixed(2)}
                    </p>

                    {listing.listing_type === "rent" && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-gray-500 flex items-center gap-2">
                          <CalendarDays size={14} className="text-purple-600" />
                          {rentalPeriods[listing.rental_period] || "Rental period not set"}
                        </p>

                        <p className="text-xs text-gray-500 flex items-center gap-2">
                          <Wallet size={14} className="text-purple-600" />
                          Refundable deposit: R
                          {Number(listing.rental_deposit || 0).toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <span
                      className={`text-xs font-semibold px-3 py-2 rounded-full ${getStatusStyle(listing.status)}`}
                    >
                      {getStatusName(listing.status)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">

                    <button
                      onClick={() => handleEdit(listing)}
                      className="p-2 rounded-lg text-gray-500 hover:bg-purple-50 hover:text-purple-600"
                      aria-label="Edit listing"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => deleteListing(listing.id)}
                      className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-500"
                      aria-label="Delete listing"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>
              ))}

            </div>
          </div>

        ) : (

          /* Empty State */
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <Package size={40} className="text-purple-400 mx-auto mb-4" />

            <h2 className="font-bold text-gray-900 text-lg">
              No listings yet
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Start sharing your unused study resources with other students.
            </p>

            <Button
              className="mt-6"
              onClick={() => setCurrentPage("CreateListing")}
            >
              Create Your First Listing
            </Button>
          </div>
        )}

      </div>

      {/* Edit Listing Modal */}
      {editingListing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8">

            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-purple-600 text-sm font-semibold">
                  MANAGE YOUR RESOURCE
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mt-1">
                  Edit Listing
                </h2>
              </div>

              <button
                type="button"
                onClick={closeEdit}
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Close edit form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-5">

              {/* Item Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Item Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={editingListing.name}
                  onChange={handleChange}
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
                    value={editingListing.category}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
                  >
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
                    value={editingListing.type}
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
                    {editingListing.type === "For Rent"
                      ? "Rental Price (R)"
                      : "Selling Price (R)"}
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={editingListing.price}
                    onChange={handleChange}
                    min="1"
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
                    value={editingListing.condition}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
                  >
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                  </select>
                </div>

              </div>

              {/* Rental Details */}
              {editingListing.type === "For Rent" && (
                <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 space-y-5">

                  <h3 className="font-semibold text-gray-900">
                    Rental Information
                  </h3>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Rental Period
                    </label>

                    <select
                      name="rentalPeriod"
                      value={editingListing.rentalPeriod}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 bg-white"
                    >
                      <option value="day">Per Day</option>
                      <option value="week">Per Week</option>
                      <option value="month">Per Month</option>
                      <option value="semester">Per Semester</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Refundable Deposit (R)
                    </label>

                    <input
                      type="number"
                      name="rentalDeposit"
                      value={editingListing.rentalDeposit}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 bg-white"
                    />
                  </div>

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
                  value={editingListing.location}
                  onChange={handleChange}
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
                  value={editingListing.description}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 resize-none"
                />
              </div>

              {/* Product Image */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Image
                </label>

                <label className="border-2 border-dashed border-purple-200 bg-purple-50 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-100 transition">
                  {editingImagePreview ? (
                    <img
                      src={editingImagePreview}
                      alt="Product image preview"
                      className="w-full max-h-48 object-contain rounded-xl mb-3"
                    />
                  ) : (
                    <ImagePlus size={32} className="text-purple-600 mb-2" />
                  )}
                  <span className="text-sm font-semibold text-gray-700">
                    Choose a listing image (up to 5 MB)
                  </span>
                  <span className="mt-1 text-center text-xs text-gray-400">
                    Photo uploads require the Supabase listing-images bucket.
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleEditImageChange}
                  />
                </label>
              </div>

              {/* Availability */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Availability
                </label>

                <select
                  name="status"
                  value={editingListing.status}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500"
                >
                  <option value="active">Available</option>

                  {editingListing.type === "For Rent" ? (
                    <option value="rented">Rented</option>
                  ) : (
                    <option value="sold">Sold</option>
                  )}

                  <option value="paused">Paused</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">

                <Button
                  type="submit"
                  className="flex-1"
                  disabled={saving}
                >
                  {saving ? "Saving Changes..." : "Save Changes"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={closeEdit}
                >
                  Cancel
                </Button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default MyListings;
