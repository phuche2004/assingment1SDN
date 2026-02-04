# Frontend Architecture & Specification

## Technology Stack
- **Template Engine**: EJS (Server-Side Rendering)
- **Styling**: RAW CSS (Custom) / Bootstrap / Tailwind (TBD by user, assuming Vanilla/Custom based on current status)
- **Logic**: Vanilla JavaScript (Client-side interactivity)

## 1. Public / Common Pages
**Layout Reference**: `views/layouts/main.ejs` (Header, Footer, Flash Messages)

| Page | Route | View File | Description |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | `index.ejs` | Landing page, featured cars, search bar. |
| **Login** | `/user/login` | `login.ejs` | User login form (Email, Password). |
| **Register** | `/user/register` | `register.ejs` | User registration (Name, Email, Phone, Password). |
| **404 Not Found**| `*` | `404.ejs` | Generic error page. |

## 2. Customer (User) Role
**Goal**: Search, View, and Book Cars.

| Feature | Route | View File | UI Components |
| :--- | :--- | :--- | :--- |
| **Car Listing** | `/cars` | `cars/list.ejs` | Filter sidebar (Date, Location), Grid of Car Cards. |
| **Car Detail** | `/cars/:id` | `cars/detail.ejs` | Car images slider, Specs table, "Book Now" modal/form. |
| **My Bookings** | `/user/:id/booking`| `user/bookings.ejs` | List of past/future bookings with status (Pending, Confirmed). |

### Key Flows
- **Booking Flow**: User selects dates -> Checks availability (AJAX) -> Confirms Booking -> Redirects to My Bookings.

## 3. Owner (Partner) Role
**Goal**: Manage owned cars.

| Feature | Route | View File | UI Components |
| :--- | :--- | :--- | :--- |
| **My Cars** | `/cars/myCars` | `owner/my-cars.ejs` | Table of owned cars, Edit/Delete buttons. |
| **Add Car** | `/cars/create` | `owner/create-car.ejs`| Form for Car details (Name, Model, Price, Images). *(Note: API pending)* |
| **Owner Bookings**| `/booking/owner` | `owner/bookings.ejs` | List of bookings specifically for their cars (Accept/Reject if applicable). |

## 4. Admin Role
**Goal**: System oversight.

| Feature | Route | View File | UI Components |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `/admin/dashboard`| `admin/dashboard.ejs`| Overview stats (Total Users, Total Bookings). |
| **Manage Bookings**| `/admin/booking/summary` | `admin/bookings.ejs`| Data table of ALL system bookings with actions (Update Status). |
| **Manage Owners** | `/admin/users` | `admin/users.ejs` | Manage user roles and permissions. |

## 5. Shared Components (Partials)
- `views/partials/navbar.ejs`: Dynamic links based on user role (e.g., "My Cars" only shows for Owners).
- `views/partials/footer.ejs`: Standard footer.
- `views/partials/alert.ejs`: Success/Error message display.

## Implementation Priorities
1. **Auth Views**: Polish Login/Register.
2. **Public Car Listing**: Display data from `GET /cars`.
3. **Booking Action**: Implement Form submission on Car Detail.
4. **Owner Dashboard**: Table view of `GET /myCars`.
5. **Admin Dashboard**: Booking Summary.

## 6. API Data Contracts (Integration Reference)
The frontend uses these contracts to interact with the backend.

### Standard Response Envelope
Most endpoints return data wrapped in a standard object, but exceptions exist (noted below).
```json
{
  "success": true,
  "message": "Operation success message",
  "data": { ... } // or [ ... ]
}
```

### Authentication & User
#### Login (`POST /api/v1/user/login`)
- **Request**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```
- **Response**: 
  - **Success**: Server Redirects to `/` (Set-Cookie: token).
  - **Error (500)**:
    ```json
    {
      "message": "Login failed",
      "error": "Error details..."
    }
    ```

#### Register (`POST /api/v1/user/register`)
- **Request**:
  ```json
  {
    "name": "Full Name",
    "email": "user@example.com",
    "password": "securepassword",
    "role": "customer", // or "owner"
    "phone": "0123456789",
    "address": "123 Street"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Register success"
  }
  ```

### Cars
#### Get All Cars (`GET /api/v1/cars`)
- **Response**:
  ```json
  {
    "success": true,
    "message": "get all cars thành công",
    "data": [
      {
        "_id": "...",
        "name": "Toyota Camry",
        "pricePerDay": 50,
        "location": "Hanoi",
        "status": "available",
        "images": ["url1.jpg"]
      }
    ]
  }
  ```

### Bookings
#### Create Booking (`POST /api/v1/booking`)
- **Request**:
  ```json
  {
    "userId": "...",
    "carId": "...",
    "startDate": "YYYY-MM-DD",
    "endDate": "YYYY-MM-DD"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "booking thành công",
    "data": { ...bookingObject }
  }
  ```

#### Get User Bookings (`GET /api/v1/user/:id/booking`)
- **Response** (Note: Custom envelope):
  ```json
  {
    "message": "Get booking success",
    "booking": [ ...array of bookings... ]
  }
  ```

### Admin
#### Get Booking Summary (`GET /api/v1/admin/booking/summary`)
- **Response** (Note: Direct Array):
  ```json
  [
    {
      "_id": "...",
      "carName": "...",
      "customerName": "...",
      "status": "confirmed"
    }
  ]
  ```
