# Task: Add Back Buttons on Every Page

## Breakdown of Approved Plan

1. **Update src/components/Navbar.jsx**:
   - Import FaArrowLeft from 'react-icons/fa'.
   - Add back button left of the logo in the header: <button onClick={() => window.history.back()} className="text-white hover:text-gray-200 flex items-center gap-1"> <FaArrowLeft /> Back </button>.
   - This will appear on all pages using Navbar (Home, Products, Cart, Payment, Emi, OrderHistory, EmiDashboard).

2. **Update src/pages/Login.jsx**:
   - Add back button above the form div: <div className="mb-4 flex justify-start"> <button onClick={() => window.history.back()} className="text-[#003161] hover:text-[#002244] flex items-center gap-1"> <FaArrowLeft /> Back </button> </div>.
   - Import FaArrowLeft.

3. **Update src/pages/Register.jsx**:
   - Similar to Login: Add back button above the form div with same styling.
   - Import FaArrowLeft.

## Followup Steps
- Test back button functionality: Navigate between pages (e.g., /home -> /products -> /cart -> back to /products), verify it returns to previous page without errors.
- Test on Login/Register: From /register -> back (should go to previous or home if direct).
- Ensure consistent styling (theme colors, hover effects) and no console errors.

Progress: [ ] Step 1 [ ] Step 2 [ ] Step 3 [ ] Testing
