InsightHub – Academic Research & Capstone Repository
Project Overview
InsightHub is a full-stack web application designed for students of Academic City University College. The platform allows users to:

Submit and manage research papers and capstone projects
Search and filter projects by department, year, keywords, and technology
View detailed project pages with full information
Save/bookmark projects for later
Comment on and engage with projects
Admins review and approve submissions before they go public


Deployment Links
LinkFrontend (GitHub Pages)https://github.com/mawuli-cd-1/insighthub_frontendBackend (Render)https://insighthub-backend-qbr9.onrender.comAPI Test Endpointhttps://insighthub-backend-qbr9.onrender.com/api/projects

Login Details
Test User

Email: testuser@gmail.com
Password: password




Feature Checklist
User Authentication & Submission

✔ User registration and login
✔ JWT authentication
✔ Submit projects (title, abstract, department, supervisor, year, file/link)
✔ Optional video/demo link support

Project Discovery & Search

✔ View all submitted and approved projects
✔ Search by keywords or tags
✔ Filter by department
✔ Filter by year
✔ Filter by technology used

Project Details & Engagement

✔ Detailed project page with full information
✔ Save/bookmark projects
✔ Request access or contact the author
✔ Comment and feedback system

Admin Features

✔ Role-based access control
✔ Admin dashboard
✔ Approve or reject project submissions
✔ Edit or remove any project
✔ Only approved projects visible to the public

Backend Features

✔ RESTful API (Node.js + Express)
✔ PostgreSQL database
✔ JWT authentication middleware
✔ Protected routes
✔ CRUD operations for projects
✔ Approval/review system


Installation Instructions (Run Locally)
1. Clone the Frontend Repository
bashgit clone https://github.com/mawuli-cd-1/insighthub_frontend.git
cd insighthub_frontend
Open index.html in your browser — no build step needed.
2. Clone the Backend Repository
bashgit clone https://github.com/mawuli-cd-1/insighthub_backend.git
cd insighthub_backend
npm install
3. Set up your .env file
PORT=5000
DB_USER=insighthub_db_uoqi_user
DB_HOST=dpg-d7p6s8d8nd3s73e47n80-a.oregon-postgres.render.com
DB_NAME=insighthub_db_uoqi
DB_PASSWORD=WOLEqntOdwKIB22xTIsQKl7D8ly9cCIX
DB_PORT=5432
JWT_SECRET=insighthub_secret_key
4. Run the backend
bashnpm start
Backend will be running at http://localhost:5000
