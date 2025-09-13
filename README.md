# Stock Management App

A modern **Stock Management Web Application** built with **React.js**, **TailwindCSS**, **Node.js**, and **MySQL**.  
This app is designed for **retail and wholesale stores** to manage products, categories, suppliers, transactions, and analytics efficiently. It includes features like real-time data management, product tracking, and basic stock analytics.

---

## **Features**

- **User Authentication:** Admin and user login system.
- **Product Management:** Add, edit, delete, and view products.
- **Category & Supplier Management:** Organize products by category and supplier.
- **Transaction Tracking:** Log "In" (purchase) and "Out" (sale) stock movements.
- **Dashboard & Analytics:** Visual analytics for stock, sales, and product trends.
- **Responsive UI:** Built with React and TailwindCSS for a clean, mobile-friendly interface.
- **Profile Management:** Update username (photo optional).
- **Secure Backend:** REST API with Node.js, Express, and Sequelize ORM.

---

## **Technologies Used**

- **Frontend:** React.js, TailwindCSS, React Router
- **Backend:** Node.js, Express.js, Sequelize ORM
- **Database:** MySQL
- **File Upload:** Multer
- **Analytics & Visualization:** Chart.js
- **State Management:** React Context API
- **Version Control:** Git & GitHub

---

## **Project Structure**

stock-management-app/
│
├─ backend/ # Node.js backend
│ ├─ controllers/ # API controllers
│ ├─ models/ # Sequelize models
│ ├─ routes/ # API routes
│ ├─ config/ # Database configuration
│ ├─ uploads/ # Product images (ignored in Git)
│ └─ app.js # Express server configuration
│
├─ frontend/ # React frontend
│ ├─ src/
│ │ ├─ api/ # Axios or fetch API calls
│ │ ├─ components/ # Navbar, Sidebar, Forms, etc.
│ │ ├─ context/ # UserContext for auth and state
│ │ ├─ pages/ # Dashboard, Products, Categories, Profile
│ │ ├─ App.js # React Router setup
│ │ └─ index.js # Main entry point
│ └─ public/ # Public assets
│
├─ .gitignore # Ignore node_modules, uploads, env files
├─ package.json # Backend dependencies
└─ README.md