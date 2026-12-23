# StudyCycle 🎓

### A Student Marketplace for Affordable Learning Materials

StudyCycle is a student marketplace that allows students to buy, sell and rent second-hand textbooks, stationery and other learning materials at affordable prices.

The platform helps students save money while giving other students an opportunity to earn from study materials they no longer use.

## Features

- **User Authentication:** Students can register and log in securely.
- **Student Profiles:** Students can manage their profile information.
- **Browse Listings:** Explore available textbooks and learning materials.
- **Search and Categories:** Find listings based on what you need.
- **Buy and Rent:** Students can list items for sale or rent.
- **Create Listings:** Sellers can upload listing details, prices and images.
- **Shopping Cart:** Add items to a cart before checkout.
- **Checkout:** Choose collection or PAXI delivery and an available payment arrangement.
- **Messaging:** Buyers and sellers can communicate directly.
- **Price Negotiations:** Buyers can make offers, while sellers can accept, reject or counteroffer.
- **Rental Information:** View rental periods and refundable deposits.
- **My Listings:** Manage your own marketplace listings.
- **Admin Dashboard:** Manage and monitor marketplace activity.

## Technologies Used

**Frontend**

- React
- Vite
- Tailwind CSS
- JavaScript
- Lucide React

**Backend**

- Node.js
- Express.js
- Supabase

**Database and Authentication**

- Supabase PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)
- Supabase Storage

**Development Tools**

- Visual Studio Code
- Git and GitHub
- ESLint
- Thunder Client
- React Developer Tools

## Project Structure

```
StudyCycle/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── index.css
│   ├── listingImages.js
│   └── main.jsx
├── server/
│   ├── server.js
│   ├── supabase.js
│   └── supabaseAuth.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project

```
cd StudyCycle
```

### 3. Install frontend dependencies

```
npm install
```

### 4. Set up environment variables

Create a `.env` file in the root folder:

```
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Create another `.env` file inside the `server` folder:

```
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace the placeholders with your own Supabase project credentials.

**Important:** Never upload your `.env` files or secret keys to GitHub.

### 5. Start the frontend

From the main StudyCycle folder, run:

```
npm run dev
```

Vite will provide a local development URL, usually:

```
http://localhost:5173
```

### 6. Start the backend

Open a second terminal:

```
cd server
npm install
npm run dev
```

The Express backend runs on:

```
http://localhost:5000
```

## Supabase Setup

StudyCycle uses Supabase for its database, authentication and image storage.

The project uses database tables for:

- Student profiles
- Marketplace listings
- Conversations and messages
- Offers and counteroffers
- Orders and order items

Row Level Security (RLS) policies help protect student information and control access to marketplace data.

### Listing Image Uploads

Seller images are stored in Supabase Storage. Listing records save their public image URL in `listings.image_url`.

In the Supabase SQL Editor, create the `listing-images` bucket and add the following policies:

```sql
INSERT INTO storage.buckets (id, name, public)
VALUES ('listing-images', 'listing-images', true)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public;

DROP POLICY IF EXISTS "Listing images are publicly readable"
ON storage.objects;

CREATE POLICY "Listing images are publicly readable"
ON storage.objects FOR SELECT
USING (bucket_id = 'listing-images');

DROP POLICY IF EXISTS "Sellers upload images to their own folder"
ON storage.objects;

CREATE POLICY "Sellers upload images to their own folder"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'listing-images'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);
```

The upload policy expects each seller's images to be stored inside a folder named after their authenticated user ID.

Existing listings created before image uploads were connected have no saved photo; edit the listing and upload its image again.

## Payments and Delivery

StudyCycle supports payment arrangements between buyers and sellers, including EFT and cash arrangements.

Buyers can choose between:

- Direct collection.
- PAXI delivery.

Actual payment arrangements and rental collection or return details are discussed between students.

## Rental Listings

Sellers can create rental listings with:

- A rental price.
- A rental period (day, week, month or semester).
- A refundable deposit.

Buyers can negotiate rental prices through the messaging system. Rental dates, collection and return arrangements can also be discussed directly with the seller.

## Future Improvements

- Additional marketplace features.
- Improved notification functionality.
- Further enhancements to the student experience.

## Author

**Ntokozo Khumalo**

Software Development Student

StudyCycle – Final Software Development Project.
