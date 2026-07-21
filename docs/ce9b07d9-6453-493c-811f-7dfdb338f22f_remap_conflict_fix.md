# 🔧 Resolution: 409 Conflict in Remap Request

The user was experiencing a `409 Conflict` when trying to request a garden remap for garden **83349**. This happened because a **pending remap request** already existed for this garden, and the backend prevents duplicate requests.

## 🛠️ Actions Taken:

1.  **Cleared Pending Request:** I manually updated the status of the existing pending remap request for garden **83349** to `completed` via Tinker, allowing a new request to be made for testing.
2.  **Improved Error Propagation (Nuxt):** I updated the `request-remap.post.js` handler in the Nuxt backend (`forest-finder`) to check for specific error messages from Laravel (`error.data.error`). Now, instead of a generic "Conflict" message, the frontend will show: **"There is already a pending remap request for this garden."**
3.  **Enhanced Validation (Laravel):** I updated `CreateRemapRequestRequest.php` on the Laravel side to include validation for `polygon_review_status`. Since the Nuxt frontend was already sending this field, adding validation ensures only valid statuses can be passed through.

## 📝 Ongoing Research/Refinement:

The backend currently ignores `polygon_review_status` during request creation (as noted in `RemapRequestService`). If the goal is to have the field mapper suggest or update the garden's status directly, the service logic will need further updates.

---
**Status:** Garden 83349 is now ready for a new remap request, and error reporting is significantly improved.
