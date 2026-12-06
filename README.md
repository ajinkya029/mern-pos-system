# 🛒 MERN POS – Point of Sale System

<p align="center">
  A full-stack Point of Sale (POS) application built using the MERN stack. Manage products, inventory, sales, transactions, and customers through a modern dashboard with secure authentication.
</p>

## 🚀 Technologies Used

<p align="left">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
</p>

## 📸 Screenshots

<!-- Replace the image paths with your actual screenshots -->

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### Point of Sale

![Point of Sale](./screenshots/pos.png)

### Inventory Management

![Inventory](./screenshots/inventory.png)

### Sales History

![Sales History](./screenshots/sales-history.png)

### Login

![Login](./screenshots/login.png)

## ✨ Features

### 🔐 Authentication

- Secure user registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes and API endpoints

### 📊 Dashboard

- Total revenue overview
- Total sales and orders
- Product statistics
- Low-stock product alerts

### 🛒 Point of Sale

- Search and browse products
- Add products to shopping cart
- Update product quantities
- Remove products from cart
- Automatic subtotal and total calculation
- Discount and tax calculation
- Multiple payment methods

### 📦 Inventory Management

- Add new products
- Update existing products
- Manage product information
- Track product stock
- Monitor low-stock products

### 💳 Sales Management

- Process customer purchases
- Cash, Card, and UPI payment options
- View sales history
- Access transaction details
- Generate and print receipts

## 🛠️ Project Structure

```text
mern-pos-system/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/mern-pos-system.git
```

### 2. Navigate to the Project

```bash
cd mern-pos-system
```

### 3. Setup Backend

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

### 5. Seed Demo Data

```bash
npm run seed
```

### 6. Start Backend Server

```bash
npm run dev
```

### 7. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### 8. Open Application

```text
http://localhost:5173
```

## 🔑 Demo Credentials

| Field    | Value             |
| -------- | ----------------- |
| Email    | admin@posdemo.com |
| Password | Admin123!         |

_Use the seed script to create the demo account and sample data._

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Environment variables for sensitive configuration
- Authentication middleware

## 🗄️ Database

MongoDB is used as the primary database.

The application uses MongoDB collections to manage user accounts, products, and sales transactions.

**Note:** MongoDB transactions used during checkout require a replica set. MongoDB Atlas is one option.

## 🚧 Future Improvements

- Customer management
- Multiple store and branch support
- Employee roles and permissions
- Barcode scanner integration
- PDF invoice generation
- Advanced sales analytics
- Export reports to CSV and Excel
- Real-time inventory updates

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: [@ajinkya029](https://github.com/ajinkya029)

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

<p align="center">
  Made with ❤️ using the MERN Stack
</p>
