# ShopEase - E-Commerce Application with Razorpay Integration

A full-stack e-commerce application built with React.js (Vite) and Node.js (Express), featuring secure custom authentication, product management, shopping cart, and Razorpay payment integration.

## 🚀 Features

### Customer Features

- **User Authentication**: Register and login with email/password
- **Product Browsing**: View products with search, filter, and pagination
- **Shopping Cart**: Add, update, remove items with stock validation
- **Secure Checkout**: Integrated with Razorpay for secure payments
- **Order History**: Track all past orders and their status

### Admin Features

- **Product Management**: Create, update, delete, and toggle product availability
- **Order Management**: View all orders and update their status (Confirmed, Shipped, Delivered, Cancelled)
- **Dashboard**: Full visibility into inventory and orders

## 🛠️ Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React 19, Vite, React Router, Axios |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB, Mongoose                   |
| Auth     | JWT, bcryptjs                       |
| Payments | Razorpay                            |
| Styling  | Custom CSS with modern dark theme   |

## 📦 Installation

### Prerequisites

- Node.js v18 or higher
- MongoDB (local or Atlas)
- Razorpay Test Account

### 1. Clone the Repository

```bash
git clone git@github.com:anmolsah/OMX-Digital.git
cd "OMX Digital"
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file in the server directory:

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
PORT=5000
NODE_ENV=development
```

### 3. Seed the Database

```bash
npm run seed
```

This creates sample admin/customer users and products.

### 4. Setup Frontend

```bash
cd ../client
npm install
```

### 5. Run the Application

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 👤 Sample Credentials

| Role     | Email                | Password    |
| -------- | -------------------- | ----------- |
| Admin    | admin@example.com    | admin123    |
| Customer | testcustomer@gmail.com | 12345678 |

## 💳 Test Payment (Razorpay)

Use these test card details:

- **Card Number**: 4111 1111 1111 1111
- **Expiry**: Any future date
- **CVV**: Any 3 digits
- **OTP**: Auto-passes in test mode

## 📡 API Endpoints

### Authentication

| Method | Endpoint             | Description       | Access    |
| ------ | -------------------- | ----------------- | --------- |
| POST   | `/api/auth/register` | Register new user | Public    |
| POST   | `/api/auth/login`    | Login user        | Public    |
| GET    | `/api/auth/me`       | Get current user  | Protected |

### Products

| Method | Endpoint                   | Description                            | Access |
| ------ | -------------------------- | -------------------------------------- | ------ |
| GET    | `/api/products`            | List products (paginated, filterable)  | Public |
| GET    | `/api/products/:id`        | Get product details                    | Public |
| GET    | `/api/products/admin/all`  | List all products (including disabled) | Admin  |
| POST   | `/api/products`            | Create product                         | Admin  |
| PUT    | `/api/products/:id`        | Update product                         | Admin  |
| DELETE | `/api/products/:id`        | Delete product                         | Admin  |
| PATCH  | `/api/products/:id/toggle` | Toggle availability                    | Admin  |

### Cart

| Method | Endpoint            | Description          | Access    |
| ------ | ------------------- | -------------------- | --------- |
| GET    | `/api/cart`         | Get user's cart      | Protected |
| POST   | `/api/cart`         | Add item to cart     | Protected |
| PUT    | `/api/cart/:itemId` | Update item quantity | Protected |
| DELETE | `/api/cart/:itemId` | Remove item          | Protected |
| DELETE | `/api/cart`         | Clear cart           | Protected |

### Orders

| Method | Endpoint                 | Description           | Access    |
| ------ | ------------------------ | --------------------- | --------- |
| POST   | `/api/orders/create`     | Create Razorpay order | Protected |
| POST   | `/api/orders/verify`     | Verify payment        | Protected |
| GET    | `/api/orders`            | Get user's orders     | Protected |
| GET    | `/api/orders/:id`        | Get order details     | Protected |
| GET    | `/api/orders/admin/all`  | Get all orders        | Admin     |
| PUT    | `/api/orders/:id/status` | Update order status   | Admin     |

## 🔐 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Admin and Customer roles
- **Razorpay Signature Verification**: Prevents payment tampering
- **Input Validation**: express-validator for request validation
- **Error Handling**: Global error handler middleware

## 📁 Project Structure

```
OMX Digital/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # Auth & Cart contexts
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service
│   │   ├── App.jsx         # Main app with routing
│   │   └── index.css       # Global styles
│   └── package.json
│
├── server/                 # Express Backend
│   ├── config/             # Database config
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth & error middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── server.js           # Entry point
│   ├── seed.js             # Database seeder
│   └── package.json
│
└── README.md
```

## 📝 Assumptions

1. MongoDB is available via Atlas connection string
2. Razorpay test credentials are configured
3. Images are stored as URLs (no file upload)
4. Single currency (INR) for all transactions
5. Free shipping for all orders

## 🎨 Design Highlights

- **Dark Theme**: Modern dark mode with glassmorphism effects
- **Responsive**: Works on all screen sizes
- **Animations**: Smooth transitions and hover effects
- **Gradient Accents**: Premium feel with subtle gradients
- **Google Fonts**: Inter font family for clean typography

---

Built with ❤️ for the E-Commerce Interview Task By OMX Digital
