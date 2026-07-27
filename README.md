<div align="center">
  <h1>✓ DoneDesk</h1>
  <p><strong>A modern, full-stack task management dashboard</strong></p>
  <p>Built with Node.js · Express · MongoDB · EJS · Tailwind-inspired custom CSS</p>

  <br />

  ![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
  ![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
  ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
  ![EJS](https://img.shields.io/badge/EJS-Templating-B4CA65?style=flat-square)
  ![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
</div>

---

## 📸 Screenshots

> Add screenshots here after running the app.

| Dashboard | Task Detail | Create Task |
|-----------|-------------|-------------|
| _screenshot_ | _screenshot_ | _screenshot_ |

---

## ✨ Features

### Core
- **Full CRUD** — Create, Read, Update, Delete tasks
- **Toggle Complete** — Mark tasks as completed or pending with one click
- **Rich Task Model** — Title, Description, Priority (High/Medium/Low), Status (Pending/Completed), Due Date, Timestamps

### Dashboard
- **Stats Cards** — Total tasks, Completed, Pending, High Priority, Overdue
- **Recent Activity** — Last 5 updated tasks with relative timestamps
- **Empty States** — Friendly UI when no tasks exist

### Search, Filter & Sort
- **Search** — Full-text search across titles and descriptions
- **Filter by Status** — Pending / Completed
- **Filter by Priority** — High / Medium / Low
- **Sort** — Newest, Oldest, Due Date
- **Pagination** — 12 tasks per page with full navigation

### UI/UX
- **Dark Mode** — Sleek dark theme with glassmorphism accents
- **Responsive Design** — Mobile-first with collapsible sidebar
- **Toast Notifications** — Auto-dismiss success/error messages
- **Delete Confirmation** — Modal with keyboard support (Escape to cancel)
- **Character Counters** — Real-time counters with color warnings
- **Priority Badges** — Color-coded priority and status indicators
- **Overdue Detection** — Visual warnings for past-due tasks
- **Loading States** — Overlay spinner for async operations
- **Smooth Animations** — Card hover effects, toast slide-in, modal scale

### Code Quality
- **MVC Architecture** — Models, Views, Controllers separation
- **Async/Await** — No callback hell
- **Proper Error Handling** — Try-catch with user-friendly messages
- **RESTful Routes** — Proper HTTP verbs (GET, POST, PUT, PATCH, DELETE)
- **Mongoose Validation** — Schema-level validation with custom messages
- **Environment Variables** — Secrets managed via `.env`

---

## 🗂 Folder Structure

```
DoneDesk/
│
├── config/
│   └── db.js                # MongoDB connection
│
├── controllers/
│   └── taskController.js    # All task CRUD + dashboard logic
│
├── middleware/
│   └── errorHandler.js      # 404 & error handling
│
├── models/
│   └── Task.js              # Mongoose schema & model
│
├── public/
│   ├── css/
│   │   └── style.css        # Complete design system
│   └── js/
│       └── app.js           # Client-side interactions
│
├── routes/
│   ├── index.js             # Dashboard route
│   └── tasks.js             # Task CRUD routes
│
├── views/
│   ├── partials/
│   │   ├── header.ejs       # Layout header + sidebar
│   │   └── footer.ejs       # Layout footer + modal
│   ├── index.ejs            # Dashboard page
│   ├── create.ejs           # Create task form
│   ├── edit.ejs             # Edit task form
│   ├── show.ejs             # Task detail page
│   ├── 404.ejs              # Not found page
│   └── error.ejs            # Error page
│
├── .env.example             # Environment template
├── .gitignore
├── index.js                 # App entry point
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier works)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/donedesk.git
cd donedesk

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Edit .env with your MongoDB Atlas URI
#    MONGODB_URI=mongodb+srv://...
#    SESSION_SECRET=your-random-secret

# 5. Start the server
npm start

# Or for development with auto-reload:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 Tech Stack

| Layer      | Technology                   |
|------------|------------------------------|
| Runtime    | Node.js                      |
| Framework  | Express.js 4.x               |
| Database   | MongoDB Atlas + Mongoose      |
| Templating | EJS                          |
| Styling    | Custom CSS (Dark Mode)        |
| Auth       | express-session + express-flash |
| Logging    | Morgan                       |
| Dev Tools  | Nodemon                      |

---

## 🔮 Future Improvements

- [ ] User authentication (JWT / Passport.js)
- [ ] Task categories & labels
- [ ] Drag-and-drop Kanban board
- [ ] File attachments
- [ ] Email reminders for due dates
- [ ] Task comments & collaboration
- [ ] Export tasks as CSV/PDF
- [ ] API rate limiting
- [ ] Unit & integration tests (Jest + Supertest)
- [ ] Docker containerization

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  <p>Made with ❤️ by <strong>Priyanshi Jhariya</strong></p>
</div>
