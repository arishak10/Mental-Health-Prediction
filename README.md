# 🧠 MindPulse — Student Mental Health Prediction System

A Machine Learning-Based Mental Health Score Prediction System

Live Demo href="[https://mental-health-prediction-1-vie2.onrender.com](https://mental-health-prediction-)

---

## 📌 About The Project

**MindPulse** is a Machine Learning-based web application designed to predict a student's mental health score using lifestyle, academic, and social media usage-related inputs.

The system collects relevant information such as age, academic level, daily screen usage, sleep hours, physical activity, study hours, and perceived stress level to generate a model-based prediction.

The project combines Machine Learning with a web-based interface to demonstrate how data-driven models can be integrated into practical applications.

> **Disclaimer:** MindPulse is an educational ML project, not a medical diagnostic tool. Its predictions should not be used as a substitute for professional mental health assessment.

##  Key Features

-  Machine Learning-based mental health score prediction.
-  Responsive frontend for desktop and mobile devices.
-  FastAPI-based backend integration.
-  Interactive prediction results and score visualization.
-  Country selection with quick selection options.
-  Multiple social media platform options.
-  Real-time API communication.
-  Modern dark-themed user interface.
-  Form validation and reset functionality.

##  Tech Stack

| Category             | Technologies          |
| -------------------- | --------------------- |
| Programming Language | Python, JavaScript    |
| Machine Learning     | Scikit-learn          |
| Backend              | FastAPI               |
| Frontend             | HTML, CSS, JavaScript |
| Data Processing      | Pandas, NumPy         |
| API Communication    | REST API, JSON        |
| Deployment           | Render                |
| Version Control      | Git, GitHub           |

##  Input Features

The application uses the following inputs:

- Age
- Gender
- Country
- Academic Level
- Most Used Social Media Platform
- Purpose of Social Media Usage
- Average Daily Usage Hours
- Daily Unlocks
- Study Hours
- Physical Activity Hours
- Sleep Hours Per Night
- Perceived Stress Level

##  How It Works

1. The user enters personal, academic, and lifestyle-related information.
2. The frontend validates the submitted inputs.
3. The data is sent to the FastAPI backend through a REST API.
4. The backend processes the input and passes it to the trained Machine Learning model.
5. The model generates a predicted mental health score.
6. The frontend displays the prediction with a visual score representation.

##  Project Architecture

```text
MindPulse/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── main.py
├── requirements.txt
├── Mental_Health_Model.pkl
└── README.md
```

##  Live Demo

Experience the deployed application:

[**Open MindPulse — Live Website**](https://mental-health-prediction-1-vie2.onrender.com)

##  Run Locally

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Mental-Health-Prediction
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it:

**Windows:**

```bash
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the FastAPI Backend

```bash
uvicorn main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI documentation:

```text
http://127.0.0.1:8000/docs
```

### 6. Launch the Frontend

Open `frontend/index.html` in your browser using VS Code Live Server or another local static server.

Make sure the frontend API URL points to your local backend when running locally.

##  Project Objectives

- Apply Machine Learning concepts to a real-world inspired problem.
- Understand the integration of ML models with FastAPI.
- Build an interactive frontend connected to a Python backend.
- Practice data processing, model deployment, and API integration.
- Develop a responsive full-stack Machine Learning application.

##  Future Improvements

- Enhanced prediction insights and visual analytics.
- Improved model evaluation and performance monitoring.
- Additional interactive visualizations.
- Further UI/UX enhancements.
- Expanded model explainability.

##  Developer

**Arisha Khan**

Computer Science Student | Machine Learning | Artificial Intelligence | Data Science

- GitHub: [@arishak10](https://github.com/arishak10)
- LinkedIn: [Arisha Khan](https://www.linkedin.com/in/arishakhan10/)

---

⭐ If you find this project interesting, consider giving it a star!


Built with ❤️ using Machine Learning and Python.
