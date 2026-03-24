# LMS Frontend

A modern Learning Management System (LMS) frontend built with React, Vite, and Tailwind CSS. This project connects with a backend API to provide course browsing, authentication, purchasing, and progress tracking features.

---

## 🚀 Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- React Query (TanStack)
- ShadCN UI
- Radix UI
- TypeScript
- ESLint

---

## 📦 Installation

Clone the repository and install dependencies:

```bash
git clone <your-repo-url>
cd lms-frontend
npm install
```

---

## 🧪 Development

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

Lint the project:

```bash
npm run lint
```

---

## 🔐 Features

- User Authentication (Signup, Login, Logout)
- Role-based Access (Student / Instructor / Admin)
- Course Browsing & Search
- Course Creation (Instructor)
- Video Lectures
- Payment Integration (Stripe & Razorpay)
- Course Progress Tracking
- Profile Management

---

## 🌐 API Integration

Base URL:

```
http://localhost:8000/api/v1
```

### Auth
- `POST /user/signup`
- `POST /user/signin`
- `POST /user/signout`

### User
- `GET /user/profile`
- `PATCH /user/profile`
- `PATCH /user/change-password`
- `DELETE /user/account`

### Courses
- `GET /course/published`
- `GET /course/search`
- `POST /course` (Instructor)
- `GET /course/c/:courseId`
- `PATCH /course/c/:courseId`

### Lectures
- `GET /course/c/:courseId/lectures`
- `POST /course/c/:courseId/lectures`

### Purchase
- Stripe Checkout
- Razorpay Integration

### Progress
- Track course completion
- Mark lectures completed
- Reset progress

---

## 📁 Project Structure

```
src/
│── components/
│── pages/
│── hooks/
│── services/
│── lib/
│── assets/
│── App.tsx
│── main.tsx
```

---

## ⚙️ Environment Variables

Create a `.env` file:

```
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

---

## 🧠 Notes

- Authentication is handled using HTTP-only cookies.
- API requests are managed using React Query.
- UI components are built using ShadCN and Radix UI.
- Tailwind CSS is used for styling.

---

## 🧑‍💻 Author

Built with questionable life choices and a lot of caffeine.

---

## 📄 License

This project is licensed under the MIT License.