# Database Implementation Plan (Supabase)

This plan details the Supabase database schema for the Foodorder app. The application requires strict role-based access control (Admin, Chef, Customer), where Admins create Chef accounts, and Customers are restricted to their own data.

## Proposed Schema

We will use Supabase's PostgreSQL database. Authentication will be handled by Supabase Auth (`auth.users`), and we will use public tables to store additional profile information.

### 1. `profiles`
Stores extended user data for all roles.
- `id` (uuid, primary key, references `auth.users(id)`)
- `role` (enum: `'customer'`, `'chef'`, `'admin'`) - **Default:** `'customer'`
- `full_name` (text, nullable)
- `email` (text)
- `phone_number` (text, nullable)
- `avatar_url` (text, nullable)
- `created_at` (timestamp, default now())

### 2. `restaurants` (Chef Profiles)
Since admins create chefs, each chef will be linked to a restaurant/kitchen profile.
- `id` (uuid, primary key)
- `chef_id` (uuid, references `profiles(id)`) - The chef managing this restaurant
- `name` (text)
- `description` (text, nullable)
- `cuisine` (text) - e.g., "Burger · Fast Food"
- `rating` (numeric, default 0)
- `delivery_fee` (numeric, default 0)
- `free_delivery` (boolean, default false)
- `delivery_time` (integer) - Estimated minutes
- `image_url` (text, nullable)
- `is_active` (boolean, default true)
- `created_at` (timestamp, default now())

### 3. `menu_items`
Items sold by the restaurants/chefs.
- `id` (uuid, primary key)
- `restaurant_id` (uuid, references `restaurants(id)`)
- `name` (text)
- `description` (text)
- `price` (numeric) - E.g., UGX values
- `image_url` (text, nullable)
- `category` (text) - e.g., "Pizza", "Burger"
- `is_available` (boolean, default true)
- `created_at` (timestamp, default now())

### 4. `orders`
Customer orders mapped to a specific restaurant.
- `id` (uuid, primary key)
- `customer_id` (uuid, references `profiles(id)`)
- `restaurant_id` (uuid, references `restaurants(id)`)
- `status` (enum: `'pending'`, `'accepted'`, `'preparing'`, `'ready'`, `'out_for_delivery'`, `'delivered'`, `'cancelled'`) - **Default:** `'pending'`
- `total_amount` (numeric)
- `delivery_fee` (numeric)
- `delivery_address` (text)
- `payment_method` (enum: `'cash'`, `'card'`, `'mobile_money'`)
- `payment_status` (enum: `'pending'`, `'paid'`, `'failed'`)
- `special_instructions` (text, nullable)
- `created_at` (timestamp, default now())

### 5. `order_items`
Individual items inside an order.
- `id` (uuid, primary key)
- `order_id` (uuid, references `orders(id)`)
- `menu_item_id` (uuid, references `menu_items(id)`)
- `quantity` (integer)
- `unit_price` (numeric) - Price at the time of order (prevents historical orders from changing if current price updates)
- `created_at` (timestamp, default now())

### 6. `favorites`
Customer's favorite items or restaurants.
- `id` (uuid, primary key)
- `customer_id` (uuid, references `profiles(id)`)
- `restaurant_id` (uuid, references `restaurants(id)`, nullable)
- `menu_item_id` (uuid, references `menu_items(id)`, nullable)
- `created_at` (timestamp, default now())

### 7. `addresses`
Saved delivery addresses for customers.
- `id` (uuid, primary key)
- `customer_id` (uuid, references `profiles(id)`)
- `label` (text) - e.g., "Home", "Office"
- `address_line` (text)
- `is_default` (boolean, default false)
- `created_at` (timestamp, default now())

---

## Security & Row Level Security (RLS)

Supabase RLS is critical to ensure users only see their own data and roles are enforced.

1. **`profiles`:**
   - **Customers** can read/update their own row.
   - **Admins** can read/update all rows.
   - **Chefs** can read their own row.
2. **`restaurants` & `menu_items`:**
   - **Customers** can READ all active restaurants and items.
   - **Chefs** can READ/UPDATE their own restaurant and `menu_items`. They CANNOT create a restaurant (Admins do this).
   - **Admins** have full CRUD.
3. **`orders` & `order_items`:**
   - **Customers** can READ/CREATE orders where `customer_id` is their ID.
   - **Chefs** can READ/UPDATE orders where `restaurant_id` belongs to them.
   - **Admins** have full access.

---

> [!IMPORTANT]  
> Please review the schema above.
> 1. Are there any additional fields you need (e.g., driver tracking, sub-categories for menu items)?
> 2. For payments, we are storing `payment_method` and `payment_status`. Are you integrating with a specific payment gateway like Flutterwave/MTN MoMo that requires a `transaction_id` field?
