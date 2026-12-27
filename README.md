# 🏋️ FitLog – Workout Library

**Train with Intent. Log Every Set.**

FitLog is a workout library and daily workout planning website. It helps users explore different exercises, learn how to perform them, create a daily workout plan, and save their favorite exercises for later.

The website provides a simple way to organize workouts and keep track of daily fitness activities through a clean and responsive interface.

---

## 🚀 Technologies Used

- **Next.js (App Router):** Used to build the website and manage page navigation.
- **React:** Used to create reusable components and interactive features.
- **TypeScript:** Used to write organized code and handle data with proper types.
- **Tailwind CSS:** Used to design the website and make it responsive.
- **React Icons / Lucide Icons:** Used to display icons throughout the website.
- **Local Storage:** Used to save workout plans and saved exercises in the browser.

---

## ✨ Main Features

### 1. Home Page & Navigation
- Clean and responsive navigation bar.
- Easy navigation between Workout and My Plan pages.
- Plan and Saved badges show the current number of exercises.
- Hero section with a short introduction and a button to browse workouts.
- Responsive design for mobile, tablet, and desktop devices.

### 2. Workout Library
- Displays all available workouts fetched from an API.
- Workout cards include:
  - Exercise image
  - Muscle group or category tags
  - Workout name
  - Required equipment
  - Duration
  - Calories
  - Rating
- Responsive workout grid layout.
- Clicking a workout card opens its details page.
- Loading animation while workout data is being fetched.
- Sort workouts by duration, calories, or rating.

### 3. Workout Details Page
- Large exercise image with complete workout information.
- Workout name and description.
- Muscle group and category tags.
- Key information, including:
  - Equipment
  - Difficulty level
  - Sets and reps
  - Duration
  - Calories
  - Rating
- Step-by-step workout instructions.
- **Add to Today's Plan** button.
- **Save for Later** button.
- Toast notifications after adding or saving a workout.

### 4. My Plan Page
- Separate tabs for Today's Plan and Saved workouts.
- Summary cards showing:
  - Total exercises
  - Total workout minutes
  - Total calories
- Displays all planned and saved workouts.
- Each workout card includes its image, name, equipment, duration, calories, and rating.
- **View Details** button to open the workout details page.
- **Mark as Done** button to mark completed exercises.
- Remove button to delete an exercise from the list.
- Sort workouts by duration, calories, or rating.
- Empty state with a button to return to the workout library.
- Maximum of five exercises in today's plan.

### 5. Data Management & Notifications
- Workout plan and saved exercises are stored in Local Storage.
- Data remains available after reloading the page.
- Navbar counters update automatically when workouts are added or removed.
- Toast notifications provide feedback for user actions.
- Prevents adding more than five exercises to today's plan.

### 6. Responsive Design
- Mobile-friendly navigation.
- Responsive workout card grid.
- Hero section adjusts to smaller screens.
- Flexible layouts for workout details and plan pages.
- Consistent dark theme across the website.

### 7. Additional Features
- Custom 404 page for invalid routes.
- Loading animation while fetching workout data.
- Search workouts by name or category.
- Smooth navigation between pages.
- User-friendly buttons and interactive elements.

---

## 📂 Main Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Displays the hero section and workout library. |
| Workout Details | `/details/[id]` | Shows complete information about a selected workout. |
| My Plan | `/my-plan` | Displays today's planned and saved workouts. |
| Not Found | `404` | Displays a custom page for invalid routes. |

---

## 🎯 Project Goals

The main purpose of this project is to build a complete and interactive workout website while improving practical web development skills.

Through this project, I practiced:

- Building reusable React components.
- Working with Next.js App Router.
- Fetching and displaying API data.
- Managing state using React Context API.
- Using Local Storage to persist data.
- Creating dynamic routes and navigation.
- Handling loading states and error pages.
- Designing responsive layouts with Tailwind CSS.
- Implementing search, sorting, and interactive features.

---

## 💪 Final Words

FitLog makes workout planning simple and organized. Explore exercises, choose your favorite lifts, build your daily plan, and track your progress.

**FITLOG – Train with Intent. Log Every Set.**