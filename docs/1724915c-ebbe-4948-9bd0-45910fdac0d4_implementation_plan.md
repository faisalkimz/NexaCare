# Chef Side — Role-Based UI

Build the complete Chef/Restaurant management side of the app with role-based authentication routing.

## Proposed Changes

### Auth Store — Role Support

#### [MODIFY] [authStore.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/store/authStore.js)
- Add `role` field: `'customer'` | `'chef'`
- `login(user)` → `login(user, role)` 
- New getter `isChef` to check role

---

### Root Router — Role-Based Redirect

#### [MODIFY] [index.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/index.js)
- After login, redirect to `/(tabs)` for customers or `/(chef)` for chefs

#### [MODIFY] [_layout.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/_layout.js)
- Register the new `(chef)` tab group and all chef sub-screens

---

### Login Screen — Role Picker

#### [MODIFY] [login.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(auth)/login.js)
- Add a role toggle at the top: **Customer** ↔ **Chef**
- Pass selected role to `login()` store action

---

### Chef Tab Navigator (4 Tabs)

#### [NEW] [_layout.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(chef)/_layout.js)
Tab bar with 4 tabs:
- 🏠 **Dashboard** — stats overview
- 📋 **Orders** — incoming/active/completed
- 🍽️ **Menu** — manage items
- 👤 **Profile** — chef profile & settings

---

### Tab 1: Dashboard

#### [NEW] [index.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(chef)/index.js)
- **Stats cards**: Today's Orders, Revenue, Active Orders, Avg Rating
- **Recent orders** list (last 5) with quick status pills
- **Quick actions**: "Add Menu Item", "View All Orders"

---

### Tab 2: Chef Orders

#### [NEW] [orders.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(chef)/orders.js)
- **3 filter tabs**: New / Preparing / Completed
- Each order card shows:
  - Customer name, items, total, time ago
  - Action buttons: **Accept** / **Reject** (new), **Mark Ready** (preparing), **View** (completed)
- Pull-to-refresh

---

### Tab 3: Menu Management

#### [NEW] [menu.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(chef)/menu.js)
- Grid/list of all menu items with image, name, price, availability toggle
- FAB button → "Add Item"
- Swipe to delete

#### [NEW] [add-item.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/chef/add-item.js)
- Form: Image picker, Name, Description, Price, Category dropdown
- Save button

#### [NEW] [edit-item.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/chef/edit-item.js)
- Same form as add-item but pre-filled
- Delete button

---

### Tab 4: Chef Profile

#### [NEW] [profile.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/(chef)/profile.js)
- Restaurant info header (name, image, rating)
- Menu sections:
  - Restaurant Info → edit restaurant details
  - Earnings → revenue summary
  - Reviews → customer reviews
  - Settings → dark mode, notifications
  - Switch to Customer → role switch
  - Log Out

#### [NEW] [restaurant-info.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/chef/restaurant-info.js)
- Edit restaurant name, description, cuisine tags, operating hours, cover image

#### [NEW] [earnings.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/chef/earnings.js)
- Revenue breakdown: Today, This Week, This Month
- Simple bar chart or summary cards
- Payout history

---

### Chef Order Detail

#### [NEW] [order-detail.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/app/chef/order-detail.js)
- Full order view: customer info, items list, special instructions
- Status timeline (Received → Accepted → Preparing → Ready → Picked Up)
- Action button that changes based on current status

---

### Mock Data for Chef

#### [MODIFY] [data.js](file:///c:/Users/Coding-Kimz/Desktop/crazy/Foodorder/src/services/mock/data.js)
- Add `chefOrders` array with mock incoming/active/completed orders
- Add `chefStats` object with revenue/order counts

---

## File Summary

| Type | Count | Files |
|------|-------|-------|
| New screens | 10 | Chef tabs (4) + sub-screens (6) |
| Modified | 5 | authStore, index.js, _layout.js, login.js, data.js |

## Verification Plan

### Manual Verification
- Login as Chef → lands on Chef Dashboard
- Login as Customer → lands on Customer Home (unchanged)
- Navigate all 4 chef tabs
- Open order detail, accept/reject order
- Add/edit/delete menu item
- Check dark mode across all chef screens
- Switch role from chef profile back to customer
