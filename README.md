# 🎬 Watchlist Movie Pro

A dynamic React application that allows users to search for movies using the OMDB API and manage a personal watchlist. This project was built to master React state management, side effects, and professional deployment workflows.

watchlist-movie-pro.vercel.app

## 🚀 Technical Highlights

- **Environment Security:** Implemented professional-grade "Secret Management" using environment variables (`.env`) to secure API keys, ensuring no sensitive data is exposed on GitHub.
- **Version Control:** Managed via Git with a secure **SSH authentication** workflow.
- **Continuous Deployment:** Hosted on **Vercel** with a CI/CD pipeline—automatically redeploying every time code is pushed to the main branch.
- **Performance:** Optimized API calls using `AbortController` to handle cleanups and prevent race conditions during rapid searching.

## 🛠️ Built With

- **React** (Hooks, Context API, Custom Reducers)
- **Vite** (Build Tool)
- **Tailwind CSS** (Styling)
- **OMDB API** (External Data)

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone git@github.com:YOUR_USERNAME/watchlist-movie-pro.git
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Set up your Environment Variables:**
    Create a `.env` file in the root directory and add your API key:
    ```text
    VITE_MOVIE_API_KEY=your_key_here
    ```
4.  **Run the app:**
    ```bash
    npm run dev
    ```

## 🧠 What I Learned

During this project, I moved beyond just writing JavaScript and learned how to manage a professional developer environment, including configuring **SSH keys** for GitHub and setting up **production environments on Vercel**.
