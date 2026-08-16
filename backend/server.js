const cors = require("cors");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let nextComplaintNumber = 2409;
let complaints = [
  {
    id: "PC-2408",
    residentName: "Ananya Sharma",
    roomNumber: "B-402",
    contactInfo: "9876543210",
    category: "Plumbing",
    description: "The kitchen sink tap has been leaking continuously since this morning.",
    priority: "Medium",
    status: "In Progress",
    additionalInfo: "Available after 5 PM",
    date: "2026-08-15T09:00:00.000Z"
  },
  {
    id: "PC-2407",
    residentName: "Ananya Sharma",
    roomNumber: "B-402",
    contactInfo: "9876543210",
    category: "Internet",
    description: "No internet connection is available in the room since last night.",
    priority: "High",
    status: "Open",
    additionalInfo: "",
    date: "2026-08-14T09:00:00.000Z"
  }
];

const allowedCategories = [
  "Plumbing",
  "Electricity",
  "Internet",
  "Housekeeping",
  "Water Supply",
  "Maintenance",
  "Other"
];
const allowedPriorities = ["Low", "Medium", "High"];
const allowedStatuses = ["Open", "In Progress", "Resolved", "Cancelled"];

function validateComplaint(data, isUpdate = false) {
  const errors = [];
  const requiredFields = [
    "residentName",
    "roomNumber",
    "contactInfo",
    "category",
    "description"
  ];

  if (!isUpdate) {
    requiredFields.forEach((field) => {
      if (!data[field] || !String(data[field]).trim()) {
        errors.push(`${field} is required.`);
      }
    });
  }

  if (data.category && !allowedCategories.includes(data.category)) {
    errors.push("category is invalid.");
  }
  if (data.priority && !allowedPriorities.includes(data.priority)) {
    errors.push("priority must be Low, Medium, or High.");
  }
  if (data.status && !allowedStatuses.includes(data.status)) {
    errors.push("status is invalid.");
  }

  return errors;
}

app.get("/", (req, res) => {
  res.json({ message: "PropCare API is running." });
});

// GET /api/complaints?status=Open&category=Internet&search=wifi
app.get("/api/complaints", (req, res) => {
  const { status, category, search } = req.query;
  let results = [...complaints];

  if (status) results = results.filter((complaint) => complaint.status === status);
  if (category) results = results.filter((complaint) => complaint.category === category);
  if (search) { 
    const term = search.toLowerCase();
    results = results.filter((complaint) =>
      [complaint.id, complaint.category, complaint.description, complaint.roomNumber]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }

  res.json({ count: results.length, complaints: results });
});

app.get("/api/complaints/:id", (req, res) => {
  const complaint = complaints.find((item) => item.id === req.params.id);

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found." });
  }

  res.json(complaint);
});

app.post("/api/complaints", (req, res) => {
  const errors = validateComplaint(req.body);
  if (errors.length) return res.status(400).json({ message: "Validation failed.", errors });

  const complaint = {
    id: `PC-${nextComplaintNumber++}`,
    residentName: req.body.residentName.trim(),
    roomNumber: req.body.roomNumber.trim(),
    contactInfo: req.body.contactInfo.trim(),
    category: req.body.category,
    description: req.body.description.trim(),
    priority: req.body.priority || "Medium",
    status: req.body.status || "Open",
    additionalInfo: req.body.additionalInfo?.trim() || "",
    date: new Date().toISOString()
  };

  complaints.unshift(complaint);
  res.status(201).json({ message: "Complaint created successfully.", complaint });
});

app.put("/api/complaints/:id", (req, res) => {
  const complaintIndex = complaints.findIndex((item) => item.id === req.params.id);
  if (complaintIndex === -1) {
    return res.status(404).json({ message: "Complaint not found." });
  }

  const errors = validateComplaint(req.body, true);
  if (errors.length) return res.status(400).json({ message: "Validation failed.", errors });

  const existingComplaint = complaints[complaintIndex];
  const updatedComplaint = {
    ...existingComplaint,
    ...req.body,
    id: existingComplaint.id,
    date: existingComplaint.date
  };

  complaints[complaintIndex] = updatedComplaint;
  res.json({ message: "Complaint updated successfully.", complaint: updatedComplaint });
});

// PATCH /api/complaints/:id/status
// Use this focused endpoint when only the complaint status needs to change.
app.patch("/api/complaints/:id/status", (req, res) => {
  const complaint = complaints.find((item) => item.id === req.params.id);

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found." });
  }

  if (!req.body.status) {
    return res.status(400).json({ message: "status is required." });
  }

  if (!allowedStatuses.includes(req.body.status)) {
    return res.status(400).json({
      message: "status is invalid.",
      allowedStatuses
    });
  }

  complaint.status = req.body.status;
  res.json({ message: "Complaint status updated successfully.", complaint });
});

app.delete("/api/complaints/:id", (req, res) => {
  const complaintIndex = complaints.findIndex((item) => item.id === req.params.id);
  if (complaintIndex === -1) {
    return res.status(404).json({ message: "Complaint not found." });
  }

  const [deletedComplaint] = complaints.splice(complaintIndex, 1);
  res.json({ message: "Complaint deleted successfully.", complaint: deletedComplaint });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`PropCare API is running at http://localhost:${PORT}`);
});
