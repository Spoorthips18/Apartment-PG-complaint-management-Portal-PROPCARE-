// Backend API used by the dashboard.
const API_URL = "http://localhost:3000/api/complaints";

const icons = {
  Plumbing: "🔧",
  Electricity: "⚡",
  Internet: "◉",
  Housekeeping: "✦",
  "Water Supply": "💧",
  Maintenance: "🛠",
  Other: "•",
};

let complaints = [];
let selectedComplaint = null;

const $ = (id) => document.getElementById(id);

function getStatusClass(status) {
  if (status === "Resolved") return "resolved";
  if (status === "Open" || status === "Cancelled") return "open";
  return "progress";
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}
const today = new Date();

document.getElementById("date").textContent =
    today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  window.setTimeout(() => $("toast").classList.remove("show"), 2800);
}

function updateStatistics() {
  $("totalCount").textContent = complaints.length;
  $("openCount").textContent = complaints.filter(
    (complaint) => complaint.status === "Open",
  ).length;
  $("progressCount").textContent = complaints.filter(
    (complaint) => complaint.status === "In Progress",
  ).length;
  $("resolvedCount").textContent = complaints.filter(
    (complaint) => complaint.status === "Resolved",
  ).length;
}

function displayComplaintDetails() {
  if (!selectedComplaint) return;

  $("detailStatus").textContent = selectedComplaint.status;
  $("detailStatus").className =
    `status ${getStatusClass(selectedComplaint.status)}`;
  $("detailId").textContent = `#${selectedComplaint.id}`;
  $("detailTitle").textContent = selectedComplaint.category;
  $("detailDescription").textContent = selectedComplaint.description;
  $("detailLocation").textContent =
    `Flat ${selectedComplaint.roomNumber} · ${selectedComplaint.priority} priority`;
  $("detailDate").textContent = formatDate(selectedComplaint.date);
}

function renderComplaints() {
  const searchTerm = $("search").value.trim().toLowerCase();
  const selectedStatus = $("statusFilter").value;
  const selectedCategory = $("categoryFilter").value;

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch = [
      complaint.id,
      complaint.category,
      complaint.description,
      complaint.roomNumber,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm);

    return (
      matchesSearch &&
      (selectedStatus === "All" || complaint.status === selectedStatus) &&
      (selectedCategory === "All" || complaint.category === selectedCategory)
    );
  });

  $("complaintList").innerHTML = filteredComplaints.length
    ? filteredComplaints
        .map(
          (complaint) => `
            <article class="complaint" data-id="${complaint.id}">
              <div class="cat">${icons[complaint.category] || "•"}</div>
              <div>
                <div class="ctitle">${complaint.category} issue</div>
                <div class="meta">#${complaint.id} &nbsp;•&nbsp; ${complaint.category} &nbsp;•&nbsp; ${complaint.roomNumber}</div>
              </div>
              <div class="right">
                <span class="status ${getStatusClass(complaint.status)}">${complaint.status}</span>
                <div class="date">${formatDate(complaint.date)}</div>
              </div>
            </article>`,
        )
        .join("")
    : '<div class="empty">No complaints match these filters.</div>';

  document.querySelectorAll(".complaint").forEach((complaintElement) => {
    complaintElement.addEventListener("click", () => {
      selectedComplaint = complaints.find(
        (complaint) => complaint.id === complaintElement.dataset.id,
      );
      displayComplaintDetails();
    });
  });

  updateStatistics();
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data.errors?.join(" ") || data.message || "Request failed.",
    );
  }

  return data;
}

async function loadComplaints() {
  try {
    const data = await request(API_URL);
    complaints = data.complaints;
    selectedComplaint = complaints[0] || null;
    renderComplaints();
    displayComplaintDetails();
  } catch (error) {
    $("complaintList").innerHTML =
      '<div class="empty">Unable to reach the backend. Start it with <strong>npm start</strong> inside the backend folder.</div>';
    showToast(error.message);
  }
}

function clearFormErrors() {
  document
    .querySelectorAll(".error")
    .forEach((error) => (error.textContent = ""));
}

function openComplaintForm(complaint = null) {
  $("form").reset();
  clearFormErrors();
  $("modalTitle").textContent = complaint
    ? "Update complaint"
    : "Raise a complaint";
  $("editId").value = complaint?.id || "";

  if (complaint) {
    $("resident").value = complaint.residentName;
    $("flat").value = complaint.roomNumber;
    $("contact").value = complaint.contactInfo;
    $("formCategory").value = complaint.category;
    $("priority").value = complaint.priority;
    $("additional").value = complaint.additionalInfo;
    $("description").value = complaint.description;
  }

  $("modal").showModal();
}

function validateForm() {
  let isValid = true;
  ["resident", "flat", "contact", "formCategory", "description"].forEach(
    (id) => {
      const input = $(id);
      const error = input.parentElement.querySelector(".error");
      error.textContent = input.value.trim() ? "" : "This field is required.";
      isValid &&= Boolean(input.value.trim());
    },
  );
  return isValid;
}

$("newComplaint").addEventListener("click", () => openComplaintForm());
$("sideNew").addEventListener("click", (event) => {
  event.preventDefault();
  openComplaintForm();
});
$("closeModal").addEventListener("click", () => $("modal").close());
$("formCancel").addEventListener("click", () => $("modal").close());

function openInfoModal(title, content) {
  $("infoModalTitle").textContent = title;
  $("infoModalContent").innerHTML = content;
  $("infoModal").showModal();
}

$("profileLink").addEventListener("click", (event) => {
  event.preventDefault();
  openInfoModal(
    "My profile",
    `
      <div class="profile-summary">
        <div class="profile-avatar">AS</div>
        <div><strong>Ananya Sharma</strong><span>Resident</span></div>
      </div>
      <dl class="info-list">
        <div><dt>Flat number</dt><dd>B-402</dd></div>
        <div><dt>Phone number</dt><dd>9876543210</dd></div>
        <div><dt>Email address</dt><dd>ananya.sharma@example.com</dd></div>
      </dl>`,
  );
});

$("supportLink").addEventListener("click", (event) => {
  event.preventDefault();
  openInfoModal(
    "Help & Support",
    `
      <p class="info-intro">Need help with a complaint or your resident account? Our support team is here for you.</p>
      <dl class="info-list">
        <div><dt>Support phone</dt><dd><a href="tel:18001234567">1800 123 4567</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:support@propcare.com">support@propcare.com</a></dd></div>
        <div><dt>Support hours</dt><dd>Monday–Saturday, 9 AM–6 PM</dd></div>
      </dl>
      <p class="info-note">For a safety emergency, contact the building manager directly.</p>`,
  );
});

$("closeInfoModal").addEventListener("click", () => $("infoModal").close());

$("editBtn").addEventListener("click", () => {
  if (selectedComplaint) openComplaintForm(selectedComplaint);
});

$("cancelBtn").addEventListener("click", async () => {
  if (!selectedComplaint || selectedComplaint.status === "Cancelled") return;

  try {
    const data = await request(`${API_URL}/${selectedComplaint.id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "Cancelled" }),
    });
    selectedComplaint = data.complaint;
    complaints = complaints.map((complaint) =>
      complaint.id === selectedComplaint.id ? selectedComplaint : complaint,
    );
    renderComplaints();
    displayComplaintDetails();
    showToast("Complaint cancelled successfully.");
  } catch (error) {
    showToast(error.message);
  }
});

$("deleteBtn").addEventListener("click", async () => {
  if (!selectedComplaint) return;

  const complaintToDelete = selectedComplaint;
  const shouldDelete = window.confirm(
    `Delete complaint ${complaintToDelete.id}? This cannot be undone.`,
  );
  if (!shouldDelete) return;

  try {
    await request(`${API_URL}/${complaintToDelete.id}`, { method: "DELETE" });
    complaints = complaints.filter(
      (complaint) => complaint.id !== complaintToDelete.id,
    );
    selectedComplaint = complaints[0] || null;
    renderComplaints();

    if (selectedComplaint) {
      displayComplaintDetails();
    } else {
      $("detailStatus").textContent = "No complaint";
      $("detailStatus").className = "status";
      $("detailId").textContent = "";
      $("detailTitle").textContent = "No complaints available";
      $("detailDescription").textContent = "";
      $("detailLocation").textContent = "";
      $("detailDate").textContent = "";
    }

    showToast("Complaint deleted successfully.");
  } catch (error) {
    showToast(error.message);
  }
});

$("form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const complaintId = $("editId").value;
  const payload = {
    residentName: $("resident").value.trim(),
    roomNumber: $("flat").value.trim(),
    contactInfo: $("contact").value.trim(),
    category: $("formCategory").value,
    description: $("description").value.trim(),
    priority: $("priority").value,
    additionalInfo: $("additional").value.trim(),
  };

  try {
    const data = await request(
      complaintId ? `${API_URL}/${complaintId}` : API_URL,
      {
        method: complaintId ? "PUT" : "POST",
        body: JSON.stringify(payload),
      },
    );
    const savedComplaint = data.complaint;

    complaints = complaintId
      ? complaints.map((complaint) =>
          complaint.id === savedComplaint.id ? savedComplaint : complaint,
        )
      : [savedComplaint, ...complaints];
    selectedComplaint = savedComplaint;
    $("modal").close();
    renderComplaints();
    displayComplaintDetails();
    showToast(
      complaintId
        ? "Complaint updated successfully."
        : "Complaint submitted successfully.",
    );
  } catch (error) {
    showToast(error.message);
  }
});

["search", "statusFilter", "categoryFilter"].forEach((id) => {
  $(id).addEventListener(
    id === "search" ? "input" : "change",
    renderComplaints,
  );
});

loadComplaints();
