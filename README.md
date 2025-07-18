# GymPro | Modern Gym Management System

<div align="center">
  <img src="frontend/public/gymfavicon.png" alt="GymPro Logo" width="150" height="150">
  <br>
  <h3>🏋️‍♂️ Streamline Your Gym Business Operations 🏋️‍♀️</h3>
  <p><strong>A comprehensive MERN stack solution for gym owners</strong></p>
  
  <p>
    <a href="#-key-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-installation">Installation</a> •
    <a href="#-usage">Usage</a> •
    <a href="#-project-structure">Structure</a> •
    <a href="#-api-endpoints">API</a> •
    <a href="#-license">License</a>
  </p>
</div>

## ✨ Key Features

- **🏢 Multi-Branch Management**
  - Operate and monitor multiple gym locations from a single dashboard
  - Track performance metrics across all branches

- **👥 Member Management**
  - Comprehensive member profiles with subscription tracking
  - Payment history and membership status monitoring
  - Automated renewal notifications and due date tracking

- **👨‍🏫 Trainer Management**
  - Detailed trainer profiles with specialization tracking
  - Salary management and performance monitoring
  - Member assignment and scheduling

- **📅 Class Scheduling**
  - Create and manage fitness classes
  - Track attendance and popularity
  - Instructor assignment

- **💰 Financial Tracking**
  - Revenue tracking by branch, membership type, and time period
  - Expense management and profit analysis
  - Subscription plan management

- **📊 Reporting & Analytics**
  - Customizable dashboards with key performance indicators
  - Member acquisition and retention metrics
  - Revenue and growth trends

- **🔒 Secure Authentication**
  - JWT-based authentication system
  - Role-based access control
  - Secure password handling with bcrypt

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks and context API
- **React Router 6** - Client-side routing with nested routes
- **React Icons** - Beautiful icon library for intuitive UI
- **Formik & Yup** - Form handling and validation
- **Chart.js** - Interactive data visualization
- **Axios** - HTTP client for API requests
- **React Toastify** - Toast notifications
- **React DatePicker** - Date selection components

### Backend
- **Node.js** - JavaScript runtime environment
- **Express 4** - Fast, unopinionated web framework
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - Elegant MongoDB object modeling
- **JWT** - Secure authentication with JSON Web Tokens
- **bcrypt.js** - Password hashing for security
- **Helmet** - Security headers for Express
- **Express Rate Limit** - API rate limiting
- **Morgan** - HTTP request logger

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB (v4+)
- npm or yarn

## 🚀 Installation

### Clone the repository
```bash
git clone https://github.com/burhanaqeel/GymManagementSystem.git
Extract and open downloaded folder in vscode or any editor
```

### Backend Setup
```bash
cd backend
npm install

# Create a .env file with the following variables:
# PORT=5001
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret
# JWT_EXPIRES_IN=30d
# NODE_ENV=development

# Start the server
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 💻 Usage

### Authentication
1. Register as a gym owner with your gym details
2. Log in with your credentials
3. Set up your first branch

### Managing Members
- Add new members with subscription details
- Track payment history and membership status
- Search and filter members by various criteria

### Managing Trainers
- Create trainer profiles with specialization details
- Assign trainers to members
- Track trainer performance and salary

### Scheduling Classes
- Create fitness classes with date, time, and description
- Assign trainers to classes
- Monitor class attendance and popularity

### Financial Management
- Track revenue from memberships and other services
- Monitor expenses including trainer salaries
- Generate financial reports for analysis

## 📂 Project Structure

```
gympro/
├── backend/                  # Backend API
│   ├── config/               # Configuration files
│   ├── controllers/          # Request handlers
│   │   ├── branchController.js
│   │   ├── gymDetailsController.js
│   │   ├── gymRegistrationHandler.js
│   │   ├── memberController.js
│   │   ├── scheduleController.js
│   │   └── trainerController.js
│   ├── middleware/           # Custom middleware
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/               # MongoDB schemas
│   │   ├── Branch.js
│   │   ├── GymRegistrationInfo.js
│   │   ├── Member.js
│   │   ├── Payment.js
│   │   ├── ScheduledClass.js
│   │   └── Trainer.js
│   ├── routes/               # API routes
│   ├── utils/                # Utility functions
│   │   └── apiFeatures.js
│   └── server.js             # Entry point
├── frontend/                 # React frontend
│   ├── public/               # Static files
│   └── src/
│       ├── hooks/            # Custom React hooks
│       │   └── useAuth.js
│       ├── pages/            # Page components
│       │   ├── DashboardScreen.jsx
│       │   ├── LoginPage.jsx
│       │   ├── Members.jsx
│       │   ├── NotFound.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── Reports.jsx
│       │   ├── ScheduleClass.jsx
│       │   ├── Trainers.jsx
│       │   └── WelcomePage.jsx
│       ├── styles/           # CSS styles
│       ├── App.js            # Main component
│       └── index.js          # Entry point
├── .gitignore                # Git ignore file
└── README.md                 # Project documentation
```

## 🔌 API Endpoints

### Authentication
- `POST /api/register-my-gym` - Register a new gym
- `POST /api/register-my-gym/login` - Login as gym owner

### Gym & Branch Management
- `GET /api/my-gym` - Get gym owner details
- `GET /api/branches` - Get all branches
- `POST /api/branches` - Create a new branch
- `DELETE /api/branches/:id` - Delete a branch

### Member Management
- `GET /api/branches/:branchId/members` - Get all members for a branch
- `POST /api/branches/:branchId/members` - Add a new member
- `PUT /api/branches/:branchId/members/:id` - Update a member
- `DELETE /api/branches/:branchId/members/:id` - Delete a member

### Trainer Management
- `GET /api/branches/:branchId/trainers` - Get all trainers for a branch
- `POST /api/branches/:branchId/trainers` - Add a new trainer
- `PUT /api/branches/:branchId/trainers/:id` - Update a trainer
- `DELETE /api/branches/:branchId/trainers/:id` - Delete a trainer

### Class Scheduling
- `GET /api/branches/:branchId/schedule` - Get all scheduled classes
- `POST /api/branches/:branchId/schedule` - Create a new class
- `PUT /api/branches/:branchId/schedule/:id` - Update a class
- `DELETE /api/branches/:branchId/schedule/:id` - Delete a class

## 🔒 Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=30d
NODE_ENV=development
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <p>
    <strong>GymPro</strong> - Elevate your gym management experience
  </p>
  <p>
    Built with ❤️ using the MERN stack
  </p>
</div> 
