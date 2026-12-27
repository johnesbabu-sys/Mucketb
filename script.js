// Pre-loaded Realistic Sample Tasks (in Kenyan Shillings - KES)
const DEFAULT_TASKS = [
  {
    id: "task-101",
    title: "Type 20 Pages of Handwritten Notes",
    category: "Typing & Data Entry",
    budget: 1500,
    deadline: "2 Days",
    poster: "Sarah M.",
    whatsapp: "+254712345678",
    description: "Looking for someone with fast typing speed to convert handwritten university lecture notes into a clean Microsoft Word document.",
    status: "Open",
    workerName: "",
    workerPhone: ""
  },
  {
    id: "task-102",
    title: "Design a Logo & Flyer for Barber Shop",
    category: "Graphic Design",
    budget: 3500,
    deadline: "3 Days",
    poster: "David K.",
    whatsapp: "+254722987654",
    description: "Need a modern minimal logo design and promotional flyer for 'Kipaji Barbershop' in Westlands. High-res vector files required.",
    status: "Open",
    workerName: "",
    workerPhone: ""
  },
  {
    id: "task-103",
    title: "High School KCSE Physics Tutoring (2 hrs)",
    category: "Tutoring",
    budget: 2000,
    deadline: "Tomorrow",
    poster: "Grace W.",
    whatsapp: "+254733112233",
    description: "Seeking an experienced tutor to assist Form 4 student with Physics revision, focusing on Electricity and Magnetism topics.",
    status: "Claimed",
    workerName: "Kevin O.",
    workerPhone: "+254701234567"
  },
  {
    id: "task-104",
    title: "Fix WordPress Contact Form Error",
    category: "Web & Tech",
    budget: 4000,
    deadline: "Today",
    poster: "Brian O.",
    whatsapp: "+254799887766",
    description: "Contact Form 7 on our local e-commerce store is failing to send email notifications. Need an immediate PHP/SMTP fix.",
    status: "Open",
    workerName: "",
    workerPhone: ""
  }
];

// App State Management
let tasks = [];
let currentCategory = "All";
let searchQuery = "";

// DOM Elements
const tasksGrid = document.getElementById("tasks-grid");
const searchInput = document.getElementById("search-input");
const filterTabs = document.getElementById("filter-tabs");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

// Post Task Modal Elements
const postTaskModal = document.getElementById("post-task-modal");
const openPostModalBtns = [
  document.getElementById("nav-post-task-btn"),
  document.getElementById("hero-post-task-btn"),
  document.getElementById("footer-post-link")
];
const closePostModalBtn = document.getElementById("close-post-modal-btn");
const cancelPostBtn = document.getElementById("cancel-post-btn");
const postTaskForm = document.getElementById("post-task-form");
const postModalOverlay = document.getElementById("post-modal-overlay");

// Claim Task Modal Elements
const claimTaskModal = document.getElementById("claim-task-modal");
const closeClaimModalBtn = document.getElementById("close-claim-modal-btn");
const cancelClaimBtn = document.getElementById("cancel-claim-btn");
const claimTaskForm = document.getElementById("claim-task-form");
const claimModalOverlay = document.getElementById("claim-modal-overlay");
const claimTaskIdInput = document.getElementById("claim-task-id");
const claimTaskSummary = document.getElementById("claim-task-summary");

// Reset Button
const resetDemoBtn = document.getElementById("reset-demo-btn");

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  setupEventListeners();
  renderTasks();
});

// Load tasks from LocalStorage or pre-load defaults
function loadTasks() {
  const storedTasks = localStorage.getItem("kazilink_tasks");
  if (storedTasks) {
    try {
      tasks = JSON.parse(storedTasks);
    } catch (e) {
      tasks = [...DEFAULT_TASKS];
      saveTasks();
    }
  } else {
    tasks = [...DEFAULT_TASKS];
    saveTasks();
  }
}

// Save tasks to LocalStorage
function saveTasks() {
  localStorage.setItem("kazilink_tasks", JSON.stringify(tasks));
}

// Event Listeners setup
function setupEventListeners() {
  // Mobile Navigation
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Search Input Handler
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderTasks();
  });

  // Category Filter Tabs
  filterTabs.addEventListener("click", (e) => {
    if (e.target.classList.contains("tab-btn")) {
      document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
      e.target.classList.add("active");
      currentCategory = e.target.getAttribute("data-category");
      renderTasks();
    }
  });

  // Open Post Task Modal
  openPostModalBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(postTaskModal);
      });
    }
  });

  // Close Post Task Modal
  closePostModalBtn.addEventListener("click", () => closeModal(postTaskModal));
  cancelPostBtn.addEventListener("click", () => closeModal(postTaskModal));
  postModalOverlay.addEventListener("click", () => closeModal(postTaskModal));

  // Post Form Submission
  postTaskForm.addEventListener("submit", handlePostTaskSubmit);

  // Close Claim Task Modal
  closeClaimModalBtn.addEventListener("click", () => closeModal(claimTaskModal));
  cancelClaimBtn.addEventListener("click", () => closeModal(claimTaskModal));
  claimModalOverlay.addEventListener("click", () => closeModal(claimTaskModal));

  // Claim Form Submission
  claimTaskForm.addEventListener("submit", handleClaimTaskSubmit);

  // Reset Demo Data Button
  resetDemoBtn.addEventListener("click", () => {
    if (confirm("Reset marketplace to sample data? All local changes will be replaced.")) {
      tasks = [...DEFAULT_TASKS];
      saveTasks();
      renderTasks();
    }
  });
}

// Open/Close Modals
function openModal(modal) {
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Submit New Task
function handlePostTaskSubmit(e) {
  e.preventDefault();

  const newTask = {
    id: "task-" + Date.now(),
    title: document.getElementById("task-title").value.trim(),
    category: document.getElementById("task-category").value,
    budget: parseFloat(document.getElementById("task-budget").value),
    deadline: document.getElementById("task-deadline").value.trim(),
    poster: document.getElementById("task-poster").value.trim(),
    whatsapp: document.getElementById("task-whatsapp").value.trim(),
    description: document.getElementById("task-description").value.trim(),
    status: "Open",
    workerName: "",
    workerPhone: ""
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
  postTaskForm.reset();
  closeModal(postTaskModal);
}

// Open Claim Task Dialog
window.openClaimModal = function(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  claimTaskIdInput.value = task.id;
  claimTaskSummary.textContent = `${task.title} - KES ${task.budget.toLocaleString()}`;
  openModal(claimTaskModal);
};

// Submit Task Claim
function handleClaimTaskSubmit(e) {
  e.preventDefault();
  const taskId = claimTaskIdInput.value;
  const workerName = document.getElementById("worker-name").value.trim();
  const workerPhone = document.getElementById("worker-phone").value.trim();

  const taskIndex = tasks.findIndex(t => t.id === taskId);
  if (taskIndex !== -1) {
    tasks[taskIndex].status = "Claimed";
    tasks[taskIndex].workerName = workerName;
    tasks[taskIndex].workerPhone = workerPhone;
    saveTasks();
    renderTasks();
  }

  claimTaskForm.reset();
  closeModal(claimTaskModal);
}

// Mark Task Completed
window.markTaskCompleted = function(taskId) {
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  if (taskIndex !== -1) {
    tasks[taskIndex].status = "Completed";
    saveTasks();
    renderTasks();
  }
};

// Filter & Render Tasks
function renderTasks() {
  const filteredTasks = tasks.filter(task => {
    const matchesCategory = (currentCategory === "All") || (task.category === currentCategory);
    const matchesSearch = task.title.toLowerCase().includes(searchQuery) || 
                          task.description.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filteredTasks.length === 0) {
    tasksGrid.innerHTML = `
      <div class="no-tasks">
        <h3>No tasks found</h3>
        <p>Try clearing your search filters or be the first to post a new task!</p>
      </div>
    `;
    return;
  }

  tasksGrid.innerHTML = filteredTasks.map(task => {
    const statusClass = 
      task.status === "Open" ? "status-open" : 
      task.status === "Claimed" ? "status-claimed" : "status-completed";

    const formattedBudget = Number(task.budget).toLocaleString();
    const cleanPhone = task.whatsapp.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=Hi%20${encodeURIComponent(task.poster)},%20I%20am%20interested%20in%20your%20task:%20${encodeURIComponent(task.title)}`;

    let actionButtonsHTML = '';
    if (task.status === "Open") {
      actionButtonsHTML = `
        <button class="btn btn-primary" onclick="openClaimModal('${task.id}')" style="width:100%;">Claim Task</button>
      `;
    } else if (task.status === "Claimed") {
      actionButtonsHTML = `
        <button class="btn btn-success" onclick="markTaskCompleted('${task.id}')" style="flex:1;">Mark Completed</button>
        <a href="${whatsappUrl}" target="_blank" rel="noopener" class="whatsapp-link">💬 WhatsApp</a>
      `;
    } else {
      actionButtonsHTML = `
        <button class="btn btn-secondary" disabled style="width:100%;">Task Completed ✅</button>
      `;
    }

    let workerDetailsHTML = '';
    if (task.status === "Claimed" || task.status === "Completed") {
      workerDetailsHTML = `
        <div class="poster-info">
          <strong>Worker:</strong> ${escapeHTML(task.workerName)} (${escapeHTML(task.workerPhone)})
        </div>
      `;
    }

    return `
      <div class="task-card">
        <div class="task-card-header">
          <span class="category-tag">${escapeHTML(task.category)}</span>
          <span class="status-badge ${statusClass}">${task.status}</span>
        </div>
        <h3>${escapeHTML(task.title)}</h3>
        <p class="task-desc">${escapeHTML(task.description)}</p>

        <div class="task-meta">
          <div class="meta-item">
            <span class="meta-label">Budget</span>
            <span class="meta-value budget">KES ${formattedBudget}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Deadline</span>
            <span class="meta-value">${escapeHTML(task.deadline)}</span>
          </div>
        </div>

        <div class="task-footer">
          <div class="poster-info">
            <strong>Posted by:</strong> ${escapeHTML(task.poster)}
          </div>
          ${workerDetailsHTML}
          <div class="task-actions">
            ${actionButtonsHTML}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Utility function to prevent XSS output issues
function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}