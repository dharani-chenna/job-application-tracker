
// Get HTML elements

const jobForm = document.getElementById("jobForm");
const jobList = document.getElementById("jobList");
const searchInput = document.getElementById("search");
const filterStatus = document.getElementById("filterStatus");
const cancelBtn = document.getElementById("cancelBtn");

// Load saved applications from LocalStorage

let applications =
    JSON.parse(localStorage.getItem("applications")) || [];

// Save applications

function saveApplications() {
    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );
}

// Add or Update Application

jobForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("editId").value;

    const company =
        document.getElementById("company").value.trim();

    const role =
        document.getElementById("role").value.trim();

    const location =
        document.getElementById("location").value.trim();

    const date =
        document.getElementById("date").value;

    const status =
        document.getElementById("status").value;

    const jobData = {
        company,
        role,
        location,
        date,
        status
    };

    if (id) {

        // Update existing application

        applications = applications.map(job =>
            job.id === Number(id)
                ? { ...job, ...jobData }
                : job
        );

        alert("Application updated successfully!");

    } else {

        // Add new application

        applications.push({
            id: Date.now(),
            ...jobData
        });

        alert("Application added successfully!");
    }

    saveApplications();

    jobForm.reset();
    document.getElementById("editId").value = "";

    document.getElementById("formHeading").textContent =
        "Add New Application";

    document.getElementById("submitBtn").textContent =
        "Add Application";

    cancelBtn.hidden = true;

    displayApplications();
});

// Display Applications

function displayApplications() {

    jobList.innerHTML = "";

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedStatus = filterStatus.value;

    const filteredJobs = applications.filter(job => {

        const matchesSearch =
            job.company.toLowerCase().includes(searchText) ||
            job.role.toLowerCase().includes(searchText) ||
            job.location.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            job.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    // Empty message

    document.getElementById("emptyMessage").style.display =
        filteredJobs.length === 0 ? "block" : "none";

    // Create job cards

    filteredJobs.forEach(job => {

        const card = document.createElement("div");
        card.className = "job-card";

        const heading = document.createElement("h3");
        heading.textContent = job.company;

        const roleText = document.createElement("p");
        roleText.textContent = "Job Role: " + job.role;

        const locationText = document.createElement("p");
        locationText.textContent =
            "Location: " + (job.location || "Not specified");

        const dateText = document.createElement("p");
        dateText.textContent = "Applied Date: " + job.date;

        const statusBadge = document.createElement("span");
        statusBadge.className = "status " + job.status;
        statusBadge.textContent = job.status;

        // Edit button

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.onclick = function() {
            editApplication(job.id);
        };

        // Delete button

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteApplication(job.id);
        };

        const actions = document.createElement("div");
        actions.className = "job-actions";

        actions.append(editButton, deleteButton);

        card.append(
            heading,
            roleText,
            locationText,
            dateText,
            statusBadge,
            actions
        );

        jobList.appendChild(card);
    });

    updateStatistics();
}

// Edit Application

function editApplication(id) {

    const job = applications.find(item => item.id === id);

    if (!job) return;

    document.getElementById("editId").value = job.id;
    document.getElementById("company").value = job.company;
    document.getElementById("role").value = job.role;
    document.getElementById("location").value = job.location;
    document.getElementById("date").value = job.date;
    document.getElementById("status").value = job.status;

    document.getElementById("formHeading").textContent =
        "Edit Application";

    document.getElementById("submitBtn").textContent =
        "Update Application";

    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete Application

function deleteApplication(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this application?"
    );

    if (confirmDelete) {

        applications = applications.filter(
            job => job.id !== id
        );

        saveApplications();
        displayApplications();
    }
}

// Cancel Edit

cancelBtn.addEventListener("click", function() {

    jobForm.reset();

    document.getElementById("editId").value = "";

    document.getElementById("formHeading").textContent =
        "Add New Application";

    document.getElementById("submitBtn").textContent =
        "Add Application";

    cancelBtn.hidden = true;
});

// Update Dashboard Statistics

function updateStatistics() {

    document.getElementById("totalCount").textContent =
        applications.length;

    document.getElementById("appliedCount").textContent =
        applications.filter(job =>
            job.status === "Applied"
        ).length;

    document.getElementById("interviewCount").textContent =
        applications.filter(job =>
            job.status === "Interview"
        ).length;

    document.getElementById("selectedCount").textContent =
        applications.filter(job =>
            job.status === "Selected"
        ).length;
}

// Search Applications

searchInput.addEventListener("input", displayApplications);

// Filter Applications

filterStatus.addEventListener("change", displayApplications);

// Initial Display

displayApplications();
