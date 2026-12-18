
import Button from "./Button";

function ListingForms({
  listing,
  setListing,
  onSubmit,
  buttonText = "Publish Listing"
}) {
  const handleChange = (e) => {
    setListing({
      ...listing,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">

      {/* Product Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Product Name
        </label>

        <input
          type="text"
          name="name"
          value={listing.name}
          onChange={handleChange}
          placeholder="e.g. Introduction to Economics"
          required
          className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />
      </div>

      {/* Category and Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category
          </label>

          <select
            name="category"
            value={listing.category}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500"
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
            required
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500"
          >
            <option value="">Select type</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
          </select>
        </div>
      </div>

      {/* Price and Condition */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Price (R)
          </label>

          <input
            type="number"
            name="price"
            value={listing.price}
            onChange={handleChange}
            placeholder="Enter price"
            min="1"
            required
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500"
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
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500"
          >
            <option value="">Select condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Location
        </label>

        <input
          type="text"
          name="location"
          value={listing.location}
          onChange={handleChange}
          placeholder="e.g. Vanderbijlpark"
          required
          className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500"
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
          placeholder="Tell buyers more about your item..."
          rows="5"
          required
          className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-purple-500 resize-none"
        />
      </div>

      <Button type="submit" className="w-full">
        {buttonText}
      </Button>

    </form>
  );
}

export default ListingForms;
