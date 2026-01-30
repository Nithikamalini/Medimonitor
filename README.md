# 🏥 Medimonitor - Smart Healthcare Management System

Medimonitor is a comprehensive healthcare web application designed to help users manage their medications, identify mystery pills, and search for drug information. Built with a modern full-stack architecture, it ensures a seamless and secure experience for patients and caregivers.

## 🚀 Key Features

- **🔐 Secure Authentication**: Integrated Login and Sign-up system using JWT (JSON Web Tokens) and BcryptJS for password hashing.
- **🔍 Medicine Search**: Quickly find detailed information about various medicines and tablets.
- **💊 Pill Identifier**: A specialized tool to identify medications based on physical characteristics.
- **📱 Responsive Design**: Fully optimized for desktops, tablets, and smartphones.
- **📧 Contact & Support**: Integrated contact form for user queries and feedback.

## 🛠️ Technology Stack

### Frontend
- **HTML5 & CSS3**: Structured and styled for a premium user experience.
- **Vanilla JavaScript**: Dynamic interactions and API integrations.
- **Modern Typography**: Using clean, readable fonts.

### Backend
- **Node.js**: Scalable runtime environment.
- **Express.js**: Fast, unopinionated web framework for API routing.
- **Mongoose**: Elegant MongoDB object modeling.

### Database
- **MongoDB**: NoSQL database for flexible and efficient data storage.

## 📁 Project Structure

```text
├── config/             # Database configuration
├── controllers/        # Logical controllers for routes
├── models/             # Mongoose schemas (User, Medicine, etc.)
├── routes/             # API route definitions
├── public/             # Static files (HTML, CSS, JS)
├── server.js           # Main application entry point
└── seed.js             # Initial database seeding script
```

## ⚙️ Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Nithikamalini/Medimonitor.git
   cd Medimonitor
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

4. **Seed Database (Optional)**:
   ```bash
   npm run seed
   ```

5. **Run the Application**:
   ```bash
   npm run dev
   ```

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is licensed under the MIT License.
