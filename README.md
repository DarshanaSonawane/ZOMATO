# 🍕 Zomato Clone

A full-stack food ordering web app inspired by Zomato, built with **React** and **Node.js/Express**. Users can add, update, and delete food items, view their profile, and search/filter through the menu — all in a fully responsive UI.

---

## ✨ Features

- **Add Food Items** — Add new dishes to the menu
- **Update Food Items** — Edit existing food item details
- **Delete Food Items** — Remove items from the menu
- **User Profile** — View and manage user information
- **Search & Filter** — Find food items quickly
- **Responsive Design** — Works on desktop, tablet, and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, HTML5, CSS3, JavaScript |
| Backend | Node.js, Express |
| API | RESTful API |

---

## 📁 Project Structure

```
ZOMATO/
├── client/                   # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── FoodList.jsx
│       │   ├── AddItem.jsx
│       │   ├── UpdateItem.jsx
│       │   ├── UserProfile.jsx
│       │   └── Search.jsx
│       ├── App.js
│       └── index.js
├── server/                   # Node.js backend
│   ├── routes/
│   │   └── foodRoutes.js
│   ├── models/
│   └── index.js
├── package.json
└── README.md
```

---

## 🚀 Run Locally

### Prerequisites
- Node.js & npm installed

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/DarshanaSonawane/ZOMATO.git
   cd ZOMATO
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Start the backend server**
   ```bash
   cd ../server
   npm start
   ```

5. **Start the frontend**
   ```bash
   cd ../client
   npm start
   ```

   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 🔗 API Endpoints

### Food Items
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/foods` | Get all food items |
| POST | `/api/foods` | Add a new food item |
| PUT | `/api/foods/:id` | Update a food item |
| DELETE | `/api/foods/:id` | Delete a food item |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/:id` | Get user profile |
| PUT | `/api/user/:id` | Update user profile |

---

## 🔒 Environment Variables

Create a `.env` file in the `server/` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

> Never commit your `.env` file — add it to `.gitignore`

---

## 📸 Screenshots

> _Add screenshots of your app here_

---

## 🚧 Future Improvements

- [ ] User login / signup with authentication
- [ ] Cart and order placement
- [ ] Payment integration
- [ ] Restaurant listings
- [ ] Deploy to Vercel / Render

---

## 👩‍💻 Author

**Darshana Sonawane**
- GitHub: [@DarshanaSonawane](https://github.com/DarshanaSonawane)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
