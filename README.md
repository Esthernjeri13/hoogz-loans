# Hoogz Loans - Loan Management System

Hoogz Loans is a comprehensive, full-stack loan management system designed for tracking loans, payments, and borrowers. It features a dashboard with key metrics, analytics, and role-based access for loan managers.

## Table of Contents

1.  [Prerequisites](#prerequisites)
2.  [Project Setup](#project-setup)
3.  [Database Setup](#database-setup)
4.  [Running the Application](#running-the-application)
5.  [Running Tests](#running-tests)
6.  [SMS Provider Configuration](#sms-provider-configuration)
7.  [Scheduled Jobs](#scheduled-jobs)
8.  [Building for Production](#building-for-production)
9.  [Manual Acceptance Testing Checklist](#manual-acceptance-testing-checklist)

---

## Prerequisites

Before you begin, ensure you have the following installed on your system:

-   **Node.js**: LTS version (e.g., 18.x or later).
-   **PostgreSQL**: Version 12 or later.
-   **VS Code (Recommended)** with the following extensions:
    -   ESLint
    -   Prettier - Code formatter
    -   PostgreSQL (e.g., by Chris Kolkman) for database management.

---

## Project Setup

Follow these steps to get your development environment set up.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd hoogz-loans
```

### 2. Install Dependencies

The project is split into a `frontend` and `backend` directory. Install dependencies for both.

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Configure Environment Variables

The backend requires an `.env` file for configuration.

1.  Navigate to the `backend` directory.
2.  Create a copy of the example environment file:
    ```bash
    cp .env.example .env
    ```
3.  Open the `.env` file and update the variables, especially `DATABASE_URL`. See the [Database Setup](#database-setup) section for the correct format.

**Example `.env` content:**

```ini
# Application Port
PORT=3001

# Database Connection URL
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE
DATABASE_URL="postgresql://hoogz_user:your_password@localhost:5432/hoogz_loans"

# Session Secret for Express Sessions
SESSION_SECRET="a_very_strong_and_long_secret_key"

# SMS Provider (e.g., 'twilio' or 'mock')
SMS_PROVIDER="mock"

# Twilio Credentials (only if SMS_PROVIDER is 'twilio')
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_NUMBER=

# Frontend URL for CORS
FRONTEND_URL="http://localhost:3000"

# Node Environment
NODE_ENV="development"
```

---

## Database Setup

### 1. Create the Database and User

Open your PostgreSQL command-line tool (`psql`) and run the following commands to create the database and a dedicated user.

```sql
-- Create a new user for the application
CREATE USER hoogz_user WITH PASSWORD 'your_secure_password';

-- Create the database
CREATE DATABASE hoogz_loans;

-- Grant all privileges on the new database to the new user
GRANT ALL PRIVILEGES ON DATABASE hoogz_loans TO hoogz_user;
```

### 2. Run Migrations

Migrations create the necessary tables and schema in your database. From the `backend` directory, run:

```bash
npm run db:migrate
```

This command will execute all pending migration files located in the `backend/src/db/migrations` directory.

### 3. Seed Sample Data

To populate the database with initial sample data (managers, borrowers, loans), run the seeder from the `backend` directory:

```bash
npm run db:seed
```

This will seed the 4 managers, sample loans to match the dashboard metrics, and other required data.

---

## Running the Application

### 1. Start the Backend Server

The backend is a Node.js/Express server. To run it in development mode (with hot-reloading), navigate to the `backend` directory and run:

```bash
npm run dev
```

The API server will start, typically on `http://localhost:3001`.

### 2. Start the Frontend Application

The frontend is a React application. To run it, open a **new terminal window**, navigate to the `frontend` directory, and run:

```bash
npm start
```

The React development server will start, and your browser should automatically open to `http://localhost:3000`.

---

## Running Tests

The backend includes unit and integration tests. To run the test suite, navigate to the `backend` directory and run:

```bash
npm test
```

---

## SMS Provider Configuration

The application is designed to send SMS reminders for overdue loans.

### Using Twilio

1.  Sign up for a [Twilio](https://www.twilio.com/) account.
2.  Get your Account SID, Auth Token, and a Twilio phone number.
3.  Update the `.env` file in the `backend` directory with your Twilio credentials:
    ```ini
    SMS_PROVIDER="twilio"
    TWILIO_ACCOUNT_SID="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
    TWILIO_AUTH_TOKEN="your_auth_token"
    TWILIO_NUMBER="+15017122661"
    ```

### Running with a Mock Provider

For development without a real SMS service, you can use the mock provider. The mock service will log reminder messages to the console instead of sending an actual SMS.

Set the `SMS_PROVIDER` in your `.env` file:

```ini
SMS_PROVIDER="mock"
```

---

## Scheduled Jobs

A daily scheduled job is responsible for checking for overdue loans and triggering reminders.

### Simulating the Job Locally

To run the job manually for testing purposes, execute the following command from the `backend` directory:

```bash
npm run cron:run
```

This will simulate the daily check and log its output to the console.

---

## Building for Production

### 1. Build the Frontend

To create an optimized production build of the React app, run the following command from the `frontend` directory:

```bash
npm run build
```

The compiled static assets will be placed in the `frontend/build` directory.

### 2. Deploying

For a typical deployment:

1.  Build the frontend application as described above.
2.  Configure the backend Express server to serve the static files from the `frontend/build` directory.
3.  Deploy the backend application to a service like Heroku, AWS, or DigitalOcean.
4.  Ensure all environment variables (especially `DATABASE_URL` and `SESSION_SECRET`) are configured in your production environment.
5.  Set up a real cron job on your server (using `crontab` on Linux or a scheduler service) to run the overdue check script daily.

---

## Manual Acceptance Testing Checklist

Use this checklist to verify that all core functionalities are working as expected after setting up the application.

-   [ ] **Dashboard Loads Correctly**:
    -   [ ] The dashboard loads after login.
    -   [ ] Welcome message displays the correct manager name (e.g., "Welcome, Mahugu!").
    -   [ ] Summary cards show the correct seeded data:
        -   **Active Loans**: 8
        -   **Total Principal**: Ksh 480,000
        -   **Total Monthly Interest**: Ksh 48,000
        -   **Overdue Loans**: 1 (for Elder Margaret)
-   [ ] **Loan Cards**:
    -   [ ] Manager color strips are displayed correctly (e.g., Mahugu is purple).
    -   [ ] "Elder Margaret" card shows an "OVERDUE" badge.
    -   [ ] "M. Anastacia" card shows "Fully Paid" status.
    -   [ ] "Susan Miller" card is grayed out with "Inactive" status.
-   [ ] **Filtering and Sorting**:
    -   [ ] Filtering by name "Gichelna" shows only Mrs. Gichelna's loan.
    -   [ ] Sorting by "Name" and "Outstanding" works as expected.
-   [ ] **Add New Loan**:
    -   [ ] Clicking "+ Add New Loan" navigates to the form.
    -   [ ] Filling out and saving the form adds a new loan to the dashboard.
-   [ ] **Record Payment**:
    -   [ ] Clicking "Record Payment" on an active loan opens the modal.
    -   [ ] The modal is pre-filled with the monthly interest amount.
    -   [ ] Saving a payment updates the "Outstanding Balance".
    -   [ ] Making a payment that clears the outstanding balance changes the loan status to "Fully Paid".
-   [ ] **Add New Manager**:
    -   [ ] Clicking "Add Manager" opens the modal.
    -   [ ] Saving a new manager adds them to the manager dropdown lists on loan cards and the "Add Loan" form.
    -   [ ] The new manager is assigned a unique color.
-   [ ] **Analytics Page**:
    -   [ ] Navigating to "Analytics" displays the charts.
    -   [ ] The "Loan Status Breakdown" pie chart correctly reflects the counts of active, inactive, and fully paid loans.
    -   [ ] The "Monthly Interest" bar chart displays data for the last 6 months.
-   [ ] **Exports**:
    -   [ ] Clicking "Export All" downloads an `.xlsx` or `.csv` file.
    -   [ ] The downloaded file contains all the loan data from the database.
```