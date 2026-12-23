# Project Introduction

The EyeROV Equipment Tracker is a web-based application developed to manage and maintain equipment information in an organized manner. The system provides a platform to store, view, update, and delete equipment records.

Managing equipment manually can make it difficult to maintain records, identify equipment status, and track changes. This application addresses these challenges by providing a simple and user-friendly interface for equipment management.

The application uses React.js for the frontend, Python Django and Django REST Framework for backend operations, and MySQL for database storage. Django Channels and WebSocket are used to provide real-time equipment update notifications.

The main purpose of this project is to make equipment record management easier, more organized, and efficient.

# Project Objectives

The main objective of the EyeROV Equipment Tracker is to provide a centralized system for managing equipment records efficiently.

The key objectives of this application are:

Add Equipment: Allow users to register new equipment by entering its name, type, serial number, status, and description.

View Equipment: Display all registered equipment records in an organized table.

Edit Equipment: Allow users to modify existing equipment information whenever changes are required.

Delete Equipment: Allow users to remove equipment records that are no longer required.

Maintain Accurate Records: Store equipment information in a MySQL database and maintain unique serial numbers to avoid duplicate records.

Real-Time Updates: Use WebSocket communication to notify connected users when equipment information changes.

# Technology Stack

Component

Technology

Frontend

React.js

Backend

Python Django

API

Django REST Framework

Database

MySQL

Real-time communication

Django Channels

Communication protocol

WebSocket

Styling

HTML, CSS

Development tool

Visual Studio Code

Frontend and Backend Communication

The application uses the following communication flow:

React Frontend → Django REST API → MySQL Database

The React frontend provides the user interface for adding, viewing, editing, and deleting equipment.

When a user performs an operation, React sends an HTTP request to the Django REST API.

Django REST Framework receives the request and processes the required operation.

Django communicates with the MySQL database to retrieve, insert, update, or delete equipment records.

The backend returns the response to the React frontend.

React updates the displayed equipment information based on the response.
# Project Structure

Backend Directory Structure

The backend is developed using Python, Django, and Django REST Framework.

backend/
│
├── .env
├── manage.py
│
├── backend/
│   ├── __init__.py
│   ├── asgi.py
│   ├── routing.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
└── equipment/
    ├── __init__.py
    ├── admin.py
    ├── apps.py
    ├── consumers.py
    ├── models.py
    ├── serializers.py
    ├── tests.py
    ├── urls.py
    ├── views.py
    │
    └── migrations/
        ├── 0001_initial.py
        └── __init__.py

Important Backend Files:

File

Description

manage.py

Runs Django management commands and starts the development server.

settings.py

Contains project settings, installed applications, database configuration, and other configurations.

urls.py

Defines the main URL patterns of the Django project.

asgi.py

Provides the ASGI application entry point for asynchronous communication.

routing.py

Defines WebSocket URL routing.

wsgi.py

Provides the WSGI application entry point.

models.py

Defines the Equipment database model and its fields.

serializers.py

Converts equipment data into JSON and validates incoming data.

views.py

Handles equipment API operations such as adding, viewing, updating, and deleting records.

consumers.py

Handles WebSocket connections and real-time equipment notifications.

admin.py

Registers models for Django admin management.

apps.py

Contains application configuration.

tests.py

Provides a location for backend test cases.

migrations/

Stores database migration files.

.env

Stores environment-specific configuration values.

5.2 Frontend Directory Structure

The frontend is developed using React.js and Vite.

frontend/
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    │
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    │
    ├── Components/
    │   ├── EquipmentForm.jsx
    │   ├── EquipmentTable.jsx
    │   ├── Header.jsx
    │   ├── Sidebar.jsx
    │   └── StatusBadge.jsx
    │
    ├── Css/
    │   ├── EquipmentForm.css
    │   ├── EquipmentTable.css
    │   ├── Header.css
    │   ├── Sidebar.css
    │   └── StatusBadge.css
    │
    ├── Pages/
    │   └── Dashboard.jsx
    │
    └── services/
        ├── api.js
        └── websocket.js

Important Frontend Files:

File

Description

App.jsx

Main React application component.

main.jsx

Entry point that renders the React application.

App.css

Main application styling.

index.css

Global CSS styling.

Dashboard.jsx

Handles the equipment dashboard and connects the main UI with application services.

EquipmentForm.jsx

Provides the form to add and edit equipment details.

EquipmentTable.jsx

Displays equipment records and provides edit and delete actions.

Header.jsx

Defines the application header.

Sidebar.jsx

Defines the application sidebar.

StatusBadge.jsx

Displays equipment status labels.

api.js

Handles HTTP requests to the Django REST API.

websocket.js

Manages the WebSocket connection for real-time updates.

vite.config.js

Contains Vite development and build configuration.

package.json

Contains project dependencies and scripts.

# Software Requirements

Python

Node.js

npm

MySQL Server

Visual Studio Code

Modern web browser

# Installation and Configuration
Software Requirements

The following software and tools are required:

Software

Purpose

Python

Backend development

Node.js

Frontend development

npm

Package management

MySQL Server

Database management

Visual Studio Code

Code editor

Web Browser

Application access

7.2 Backend Installation

Step 1: Navigate to the backend directory.

cd "C:\Users\user\OneDrive\Desktop\Equipment Tracker\backend"

Step 2: Install the required Python packages.

pip install Django==5.2.18
pip install djangorestframework==3.18.3
pip install channels==4.3.2
pip install daphne==4.2.3
pip install django-cors-headers==4.9.0
pip install mysqlclient==2.3.0

Step 3: Verify Django installation.

python -m django --version

7.3 Frontend Installation

Step 1: Navigate to the frontend directory.

cd "C:\Users\user\OneDrive\Desktop\Equipment Tracker\frontend\frontend"

Step 2: Install frontend dependencies.

npm install

This command installs the packages specified in the package.json file.

Step 3: Verify the installation.

npm list --depth=0


# Application User Guide

10.1 Add Equipment

Document the steps to register equipment.

10.2 View Equipment

Document how equipment records are displayed.

10.3 Edit Equipment

Document how existing equipment information is updated.

10.4 Delete Equipment

Document the deletion confirmation and record removal process.

10.5 Real-Time Updates

Document how connected browser sessions receive equipment update notifications.

# REST API Documentation

Add Equipment

Follow these steps to register new equipment:

Start the Django backend server and React frontend application.

Open the application in a web browser.

Navigate to the Equipment Dashboard.

Click the Add Equipment button in the header.

Enter the required equipment details in the registration form:

Equipment Name: Enter the name of the equipment.

Equipment Type: Enter or select the equipment category.

Serial Number: Enter a unique serial number.

Status: Select the current equipment status.

Description: Enter additional information about the equipment.

Review the entered information.

Click the submit/save button to register the equipment.

After successful registration, the application displays a success message and refreshes the equipment list.

Validation: Each equipment record must have a unique serial number. If the same serial number already exists, the application displays a validation error and does not create a duplicate record.

10.2 View Equipment

Users can view registered equipment through the Equipment Dashboard.

Steps:

Open the EyeROV Equipment Tracker application.

Navigate to the Dashboard.

The equipment table displays the available equipment records.

Users can view details such as:

Equipment Name

Equipment Type

Serial Number

Status

Description

The table displays the latest equipment information retrieved from the backend API.

The dashboard helps users monitor and manage equipment information from a single interface.

10.3 Edit Equipment

Users can update the information of an existing equipment record.

Steps:

Open the Equipment Dashboard.

Locate the equipment record that needs to be updated.

Click the corresponding Edit option.

Modify the required information.

Review the updated details.

Save the changes.

The frontend sends an update request to the Django REST API.

After successful updating, the latest equipment information is displayed in the dashboard.

Only the selected equipment record is updated. Other equipment records remain unchanged.

10.4 Delete Equipment

Users can remove equipment records that are no longer required.

Steps:

Open the Equipment Dashboard.

Locate the equipment record that needs to be deleted.

Click the corresponding Delete option.

Review the deletion confirmation message, if displayed.

Confirm the deletion.

The frontend sends a DELETE request to the backend.

Django removes the selected record from the database.

The equipment table refreshes, and the deleted record is no longer displayed.

Note: Deletion permanently removes the selected record from the database unless a separate backup or recovery mechanism is configured. Users should verify the selected record before confirming deletion.

10.5 Real-Time Updates

The EyeROV Equipment Tracker uses Django Channels and WebSocket communication to support real-time equipment update notifications.

How it works:

A user opens the Equipment Tracker application in a browser.

The frontend establishes a WebSocket connection with the Django backend.

The WebSocket connection uses the endpoint /ws/equipment/.

When an equipment operation generates an update notification, the backend sends the notification to connected browser sessions.

The frontend receives the notification.

The frontend can retrieve the latest equipment records from the REST API and refresh the displayed information.

This feature helps connected users stay informed about equipment changes without manually refreshing the browser.

# REST API Documentation

The EyeROV Equipment Tracker provides REST API endpoints using Django REST Framework. These APIs allow the React frontend to communicate with the Django backend and perform equipment management operations.

11.1 Base Endpoint

/api/equipment/

Local development base URL:

http://127.0.0.1:8000/api/equipment/

11.2 API Endpoints

HTTP Method

Endpoint

Operation

GET

/api/equipment/

Retrieve all equipment records

POST

/api/equipment/

Add a new equipment record

PATCH

/api/equipment/{id}/

Update selected equipment fields

DELETE

/api/equipment/{id}/

Delete a specific equipment record
12.WebSocket Implementation

WebSocket Endpoint:

ws://127.0.0.1:8000/ws/equipment/

The React frontend establishes a WebSocket connection with the Django backend using Django Channels.

Connection Establishment: When the application opens, the frontend connects to the WebSocket endpoint. The backend accepts the connection.

Notification Handling: When equipment information changes, the backend sends notifications to connected browser sessions.

Frontend Refresh: When a notification is received, the frontend calls the GET API to fetch the latest equipment records and updates the equipment table automatically.

This provides real-time equipment updates without manually refreshing the browser.


# Troubleshooting

Django ASGI configuration error

Configured ASGI_APPLICATION in settings.py.

Duplicate serial number error

Used unique serial numbers for each equipment record.

Database migration errors

Executed makemigrations and migrate commands.

Frontend API connection issues

Verified the Django server and API endpoint.

Equipment list not refreshing

Updated frontend state by fetching the latest API data.

WebSocket connection issues

Checked the WebSocket endpoint and Django Channels configuration.

Missing Python packages

Installed the required dependencies.

These solutions helped resolve development issues and improve application functionality.

# Conclusion

i faced the some errors while connecting the backend with frontend and when i started connecting the  websocket, it takes the more code chenges and it is an best experiance to develop this project 