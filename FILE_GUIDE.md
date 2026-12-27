# File guide

What each source file is for (taken from the comment at the top of each file).

## server/src

| File | Purpose |
|---|---|
| `server/src/app.js` | Express app: global middleware, API routes, then the 404 and error handlers. |
| `server/src/config/cloudinary.js` | Cloudinary SDK setup. Values are read when first used, after dotenv has loaded. |
| `server/src/config/db.js` | Connects Mongoose to MongoDB. |
| `server/src/controllers/auth.controller.js` | HTTP layer for authentication. |
| `server/src/controllers/booking.controller.js` | HTTP layer for booking requests. |
| `server/src/controllers/dashboard.controller.js` | HTTP layer for the dashboard. |
| `server/src/controllers/property.controller.js` | HTTP layer for property requests. |
| `server/src/controllers/tenant.controller.js` | HTTP layer for tenant requests. |
| `server/src/controllers/user.controller.js` | HTTP layer for the admin user list. |
| `server/src/middlewares/auth.middleware.js` | protect: verifies the JWT and sets req.user. authorize: limits a route to certain roles. |
| `server/src/middlewares/error.middleware.js` | 404 handler and the global error handler. Express 5 forwards async errors here automatically. |
| `server/src/middlewares/rateLimit.middleware.js` | Limits repeated requests from one IP address. |
| `server/src/middlewares/upload.middleware.js` | Multer keeps the file in memory; it is then sent to Cloudinary (never stored in MongoDB). |
| `server/src/middlewares/validate.middleware.js` | Validates req.body or req.query with a zod schema. The clean result is put in req.valid. |
| `server/src/models/Booking.js` | A rental request and its lifecycle. |
| `server/src/models/Property.js` | A rentable property. |
| `server/src/models/Tenant.js` | A person who rents. Belongs to the user who added them. |
| `server/src/models/User.js` | Account that can log in. |
| `server/src/routes/auth.routes.js` | api/auth |
| `server/src/routes/booking.routes.js` | api/bookings |
| `server/src/routes/dashboard.routes.js` | api/dashboard |
| `server/src/routes/property.routes.js` | api/properties  (login required; ownership is checked in the service) |
| `server/src/routes/tenant.routes.js` | api/tenants  (login required; ownership is checked in the service) |
| `server/src/routes/user.routes.js` | api/users (admin only) |
| `server/src/server.js` | Entry point: load .env, check settings, connect to MongoDB, start listening. |
| `server/src/services/auth.service.js` | Registration, login, logout and profile logic. |
| `server/src/services/booking.service.js` | Booking rules: who can see or change a booking, status flow and property status. |
| `server/src/services/dashboard.service.js` | Dashboard numbers, counted from MongoDB. Users see their own records, admins see everything. |
| `server/src/services/property.service.js` | Property CRUD, search, filtering and sorting. |
| `server/src/services/tenant.service.js` | Tenant CRUD and search. A user sees only the tenants they added; an admin sees all. |
| `server/src/services/upload.service.js` | Upload and delete images on Cloudinary. |
| `server/src/services/user.service.js` | Admin-only user list. |
| `server/src/utils/ApiError.js` | Error with an HTTP status. Usage: throw new ApiError(404, "Property not found") |
| `server/src/utils/permissions.js` | Ownership rules shared by the services. |
| `server/src/utils/query.js` | Helpers for search and pagination queries. |
| `server/src/utils/sendSuccess.js` | One response shape for every successful request. |
| `server/src/validators/auth.validator.js` | Rules for register, login and profile update. |
| `server/src/validators/booking.validator.js` | Rules for booking data, status changes and booking filters. |
| `server/src/validators/common.js` | Reusable zod field rules. |
| `server/src/validators/property.validator.js` | Rules for property data and property search. Unknown keys (such as owner) are dropped. |
| `server/src/validators/tenant.validator.js` | Rules for tenant data and tenant search. |

## server/scripts

| File | Purpose |
|---|---|
| `server/scripts/makeAdmin.js` | Usage: npm run make-admin -- you@example.com   (register that email first) |

## server/tests

| File | Purpose |
|---|---|
| `server/tests/api.test.js` | API tests. They need a running MongoDB and use a separate database whose name ends in "_test". Run: npm test   (change the database with MONGODB_URI_TEST) |

## client/src

| File | Purpose |
|---|---|
| `client/src/App.jsx` | Root component. |
| `client/src/components/BookingCard.jsx` | Booking summary used in lists and on the dashboard. |
| `client/src/components/ConfirmModal.jsx` | "Are you sure?" dialog. Uses the native <dialog>, so focus and the Escape key work. |
| `client/src/components/DeleteButton.jsx` | Button that asks for confirmation, runs the action and shows the result. |
| `client/src/components/EmptyState.jsx` | Shown when a list has nothing to display. |
| `client/src/components/ErrorMessage.jsx` | Error box with an optional retry button. |
| `client/src/components/FilterDropdown.jsx` | Select used for filters and sorting. The first option means "no filter". |
| `client/src/components/Footer.jsx` | Page footer. |
| `client/src/components/ImagePicker.jsx` | Chooses an image, checks type and size, and shows a preview. |
| `client/src/components/LoadingSpinner.jsx` | Loading indicator. |
| `client/src/components/Navbar.jsx` | Top bar: menu button, logged-in user and logout. |
| `client/src/components/PageHeader.jsx` | Page title with optional actions on the right. |
| `client/src/components/Pagination.jsx` | Previous / next page controls. |
| `client/src/components/Picture.jsx` | Image with an icon placeholder when there is none. |
| `client/src/components/PropertyCard.jsx` | Property summary used in lists. |
| `client/src/components/ProtectedRoute.jsx` | Route guards. ProtectedRoute needs a login; GuestRoute is for logged-out visitors. |
| `client/src/components/ReusableButton.jsx` | Button or link with shared styles and a loading spinner. |
| `client/src/components/ReusableInput.jsx` | Labelled input, textarea or select with an error message. |
| `client/src/components/SearchBar.jsx` | Search box that waits until typing stops before searching. |
| `client/src/components/Sidebar.jsx` | Navigation. Fixed on large screens, slides in on small ones. |
| `client/src/components/StatCard.jsx` | One dashboard number. |
| `client/src/components/StatusBadge.jsx` | Coloured label for property and booking statuses. |
| `client/src/components/TenantCard.jsx` | Tenant summary used in lists. |
| `client/src/context/AuthContext.jsx` | Global login state. The token is kept in localStorage so a page refresh keeps you logged in. |
| `client/src/hooks/useAuth.js` | const { user, login, logout } = useAuth(); |
| `client/src/hooks/useAxios.js` | Runs a service request and tracks data, loading and error. Re-runs when deps change. |
| `client/src/hooks/useFilters.js` | Keeps search, filters and page number in the URL, so refresh and Back keep them. |
| `client/src/hooks/useForm.js` | Form values, field errors and submit state, shared by every form. |
| `client/src/index.css` | Global styles and a few shared classes |
| `client/src/layouts/DashboardLayout.jsx` | Sidebar, navbar, page content (Outlet) and footer. |
| `client/src/layouts/PublicLayout.jsx` | Header and footer for the landing, login and register pages. |
| `client/src/main.jsx` | Starts React and provides the router, auth state and toast notifications. |
| `client/src/pages/AddBookingPage.jsx` | Create a booking. |
| `client/src/pages/AddPropertyPage.jsx` | Add a property. |
| `client/src/pages/AddTenantPage.jsx` | Add a tenant. |
| `client/src/pages/AuthForm.jsx` | Shared form for Login and Register. |
| `client/src/pages/BookingDetailsPage.jsx` | One booking with its property, tenant and actions. |
| `client/src/pages/BookingForm.jsx` | Shared form for creating and editing a booking. |
| `client/src/pages/BookingsPage.jsx` | Booking list filtered by status, property and move-in date range. |
| `client/src/pages/DashboardPage.jsx` | Statistics and recent activity, all loaded from the API. |
| `client/src/pages/EditBookingPage.jsx` | Edit a pending booking. |
| `client/src/pages/EditPropertyPage.jsx` | Edit a property (owner or admin). |
| `client/src/pages/EditTenantPage.jsx` | Edit a tenant. |
| `client/src/pages/HomePage.jsx` | Landing page. |
| `client/src/pages/LoginPage.jsx` | Login page. |
| `client/src/pages/NotFoundPage.jsx` | 404 page. |
| `client/src/pages/ProfilePage.jsx` | Logged-in user's information, with name and photo editing. |
| `client/src/pages/PropertiesPage.jsx` | Property list with search, filters, sorting and pagination. |
| `client/src/pages/PropertyDetailsPage.jsx` | One property with its owner and actions. |
| `client/src/pages/PropertyForm.jsx` | Shared form for adding and editing a property. |
| `client/src/pages/RegisterPage.jsx` | Registration page. |
| `client/src/pages/TenantDetailsPage.jsx` | One tenant with edit and delete. |
| `client/src/pages/TenantForm.jsx` | Shared form for adding and editing a tenant. |
| `client/src/pages/TenantsPage.jsx` | Tenant list with search by name, email or phone. |
| `client/src/pages/UsersPage.jsx` | All accounts (admin only). |
| `client/src/routes/AppRoutes.jsx` | Every page address in the app. |
| `client/src/services/api.js` | The single Axios instance: base URL, token header and error handling. |
| `client/src/services/authService.js` | Authentication requests. |
| `client/src/services/bookingService.js` | Booking requests, including the status change (PATCH). |
| `client/src/services/crudService.js` | GET, POST, PUT and DELETE for one resource. |
| `client/src/services/dashboardService.js` | Dashboard requests. |
| `client/src/services/propertyService.js` | Property requests. |
| `client/src/services/tenantService.js` | Tenant requests. |
| `client/src/services/userService.js` | Admin user list. |
| `client/src/utils/format.js` | Display helpers. |
| `client/src/utils/validate.js` | Form checks in the browser. The server validates everything again. |
