# Agricare
install pgAdmin4 or use postgreSQL (datasets and tabular rep) , postman (api testing), django (python virtual environment)
url to run: (http://127.0.0.1:5500/agricare-frontend/index.html)

1. VS Code (Code Editor & Frontend)
What to have installed: Visual Studio Code along with the Live Server extension (for previewing HTML pages locally).

What was done / happens here: You write and organize the frontend user interface—HTML pages (index.html, crop.html, soil.html, pest.html, reports.html, auth.html), CSS styling (style.css), JavaScript (script.js), and images (such as college.jpeg on index.html). It controls how the pages look and how users pick options in the browser.

2. Python & venv (Backend Runtime & Virtual Environment)
What to have installed: Python (and Django installed inside a virtual environment; your teammate creates their own venv and installs the required packages rather than copying your local venv folder).

What was done / happens here: A virtual environment (venv) keeps your project's Python libraries separate from the rest of the computer. Activating venv lets you run the Django backend server (typically at [http://127.0.0.1:8000/](http://127.0.0.1:8000/)...), which handles requests, runs the advisory logic, reads/writes database records, and sends responses back.

3. PostgreSQL & pgAdmin 4 (Database Engine & Visual Manager)
What to have installed: PostgreSQL (the database server) and pgAdmin 4 (the graphical interface—often installed alongside PostgreSQL).

What was done / happens here: PostgreSQL stores the actual database tables, datasets, and records. pgAdmin 4 is the visual tool used to create/view tables, inspect rows/datasets, and run SQL queries. Django connects to PostgreSQL to fetch data and save records.

4. Datasets / CSV Files (Reference & Seed Data)
What to have installed: No special software needed—just the dataset files/CSV data used for your domain records and testing (note that .gitignore is set to ignore *.csv by default unless you keep specific needed files or seed them into PostgreSQL).

What was done / happens here: They supply the agricultural/reference data (such as crop, soil, pest, or advisory records) that populate your database/logic and support testing and reporting.

5. Postman (API Testing Tool)
What to have installed: Postman (desktop app or web/workspace files).

What was done / happens here: You send test requests (GET, POST, PATCH, DELETE, including raw JSON payloads) directly to your Django backend endpoints to verify inputs, outputs, and status codes without needing to click through the frontend first.

6. Web Browser & DevTools (F12) (End-to-End Testing & Reports)
What to have installed: A modern web browser (such as Chrome or Edge).

What was done / happens here: You open the frontend pages in the browser, select options (like crop or season), watch how the frontend communicates with the backend, use DevTools (F12 — Console / Network tabs) to check logs and requests while testing, and view reports or download CSV outputs.

7. Git & GitHub (Version Control & Team Sharing)
What to have installed: Git on the computer, plus a GitHub account with collaborator access to the repository.

What was done / happens here: Git tracks code changes locally (git init, add, commit, push, pull), while .gitignore skips temporary/local items (venv/, __pycache__/, .env, etc.). GitHub hosts the shared repository online so you and your teammate can stay synced.
