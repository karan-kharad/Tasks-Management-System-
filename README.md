# Task Management System

A modern, responsive Task Management System built with Django and Tailwind CSS. This application allows users to securely register, log in, and manage their daily tasks with an intuitive interface.

## Project Overview

- **User Authentication**: Secure Login and Registration system.
- **Task Management**: Create, Read, Update, and Delete (CRUD) tasks.
- **Responsive UI**: Built with Tailwind CSS for a modern look that works on desktop and mobile.
- **REST API**: Backend powered by Django REST Framework.

## Tech Stack

**Backend**
- Python 3.x
- Django 6.0+
- Django REST Framework (DRF)
- SQLite (Default Database)

**Frontend**
- HTML5 templates
- Tailwind CSS (via CDN)
- Vanilla JavaScript (Fetch API)

## Setup Instructions

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Set up a Virtual Environment** (Recommended):
    ```bash
    # Windows
    python -m venv venv
    .\venv\Scripts\activate

    # Mac/Linux
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  **Install Dependencies**:
    Since this is a fresh project, ensure you have the required packages:
    ```bash
    pip install django djangorestframework
    ```

4.  **Database Migrations**:
    Navigate to the `management` directory (where `manage.py` is located) and initialize the database:
    ```bash
    cd management
    python manage.py migrate
    ```

5.  **Create a Superuser** (Optional, for Admin Panel access):
    ```bash
    python manage.py createsuperuser
    ```

## How to Run

1.  **Start the Development Server**:
    Ensure you are in the `management` directory:
    ```bash
    python manage.py runserver
    ```

2.  **Access the Application**:
    Open your web browser and navigate to:
    [http://127.0.0.1:8000/](http://127.0.0.1:8000/)

    - You will be redirected to the **Login** page.
    - If you don't have an account, click **Register** to create one.

## API Endpoints

The application uses the following API endpoints for communication between the frontend and backend:

### Authentication
- `POST /api/users/` - Register a new user.
- `POST /api/login/` - Login user and create session.
- `POST /api/logout/` - Logout user.

### Tasks
- `GET /api/tasks/` - List all tasks for the logged-in user.
- `POST /api/tasks/` - Create a new task.
- `GET /api/tasks/<id>/` - Get details of a specific task.
- `PUT /api/tasks/<id>/` - Update a specific task.
- `DELETE /api/tasks/<id>/` - Delete a specific task.
