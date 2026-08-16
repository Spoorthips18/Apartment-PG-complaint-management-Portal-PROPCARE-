 🏢 PropCare – Apartment Complaint Management System

PropCare is a web-based **Apartment Complaint Management System** designed to help residents easily report, manage, and track maintenance complaints.

The system provides a simple resident dashboard where users can raise complaints, view their complaint status, update or cancel complaints, and access complaint details.

✨ Features

 📊 **Dashboard**

  * View total complaints
  * View open complaints
  * View complaints in progress
  * View resolved complaints

* 📝 **Raise a Complaint**

  * Resident name
  * Room/Flat number
  * Contact information
  * Complaint category
  * Priority
  * Additional information
  * Detailed complaint description

* 🔍 **Search & Filter**

  * Search complaints
  * Filter by complaint status
  * Filter by complaint category

* 📋 **Complaint Management**

  * View complaint details
  * Edit complaints
  * Cancel complaints
  * Delete complaints

* 👤 **Resident Profile**

  * View resident information
  * Flat number
  * Contact information
  * Email address

* 🆘 **Help & Support**

  * Support phone number
  * Support email
  * Support hours

* 🔔 **Notifications & Feedback**

  * Toast messages for successful actions and errors

* 📱 **Responsive Design**

  * Designed to work across desktop, tablet, and smaller screens

## 🛠️ Technologies Used

### Frontend

* HTML
* CSS
* JavaScript
* Google Fonts

### Backend

* Node.js
* Express.js
* REST API

### Data Storage

The current version uses **in-memory storage**, so complaint data is reset whenever the backend server is restarted.

## 📂 Project Structure

```text
Apartment complaint management/
│
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── dashboard.html
├── dashboard.css
├── dashboard.js
├── logo.jpg
└── README.md
```

## 🚀 How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd "Apartment complaint management"
```

### 3. Start the Backend

Open a terminal inside the `backend` folder:

```bash
cd backend
npm install
npm start
```

The backend server will run at:

```text
http://localhost:3000
```

You should see:

```text
PropCare API is running at http://localhost:3000
```

### 4. Open the Frontend

Open `dashboard.html` in your browser.

The frontend communicates with the backend through:

```text
http://localhost:3000/api/complaints
```

## 🔗 API Endpoints

| Method | Endpoint                     | Description              |
| ------ | ---------------------------- | ------------------------ |
| GET    | `/api/complaints`            | Get all complaints       |
| GET    | `/api/complaints/:id`        | Get a specific complaint |
| POST   | `/api/complaints`            | Create a new complaint   |
| PUT    | `/api/complaints/:id`        | Update a complaint       |
| PATCH  | `/api/complaints/:id/status` | Update complaint status  |
| DELETE | `/api/complaints/:id`        | Delete a complaint       |

### Example POST Request

```json
{
  "residentName": "Ananya Sharma",
  "roomNumber": "B-402",
  "contactInfo": "9876543210",
  "category": "Plumbing",
  "description": "Water is leaking below the kitchen sink.",
  "priority": "High",
  "additionalInfo": "Please visit after 5 PM."
}
```

## 📌 Complaint Categories

The system supports:

* Plumbing
* Electricity
* Internet
* Housekeeping
* Water Supply
* Maintenance
* Other

## 🚦 Complaint Status

Complaints can have the following statuses:

* **Open** – Complaint has been submitted and requires attention.
* **In Progress** – The complaint is currently being worked on.
* **Resolved** – The complaint has been successfully resolved.
* **Cancelled** – The complaint has been cancelled by the resident.

## 🎯 Project Objective

The main objective of PropCare is to provide a centralized and user-friendly platform for apartment residents to report maintenance issues and monitor their complaints efficiently.

It reduces the need for manual complaint reporting and makes the complaint management process more organized and transparent.

## 🔮 Future Improvements

Possible future improvements include:

* 🔐 Resident login and authentication
* 🗄️ Database integration using MongoDB/MySQL
* 👨‍💼 Separate admin/manager dashboard
* 🔔 Real-time notifications
* 📧 Email notifications
* 📱 Mobile application
* 📎 Image/file attachments for complaints
* 📈 Complaint analytics and reports
* 👥 Multiple resident accounts

## 👩‍💻 Author

**Spoorthi PS**

Second-year Computer Science Engineering student interested in software development, web technologies, and learning new technologies.

---

⭐ If you find this project useful, consider giving the repository a star!
