// ============================================
// RESPONSIVE ADMIN DASHBOARD - JAVASCRIPT
// ============================================

// ---- DOM Elements ----
const sidebar = document.querySelector(".sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarToggle = document.getElementById("sidebarToggle");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

// ============================================
// SIDEBAR FUNCTIONALITY
// ============================================

// Toggle sidebar on mobile
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Close sidebar when toggle button clicked
sidebarToggle.addEventListener("click", () => {
  sidebar.classList.remove("active");
});

// Close sidebar when clicking outside on mobile
document.addEventListener("click", (e) => {
  const isMobile = window.innerWidth <= 768;
  if (
    isMobile &&
    !sidebar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    sidebar.classList.remove("active");
  }
});

// ============================================
// NAVIGATION SECTION SWITCHING
// ============================================

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Get the target section
    const targetSection = link.getAttribute("data-section");

    // Remove active class from all links and sections
    navLinks.forEach((l) => l.classList.remove("active"));
    sections.forEach((section) => section.classList.remove("active"));

    // Add active class to clicked link and target section
    link.classList.add("active");
    const targetElement = document.getElementById(targetSection);
    if (targetElement) {
      targetElement.classList.add("active");
    }

    // Close sidebar on mobile after navigation
    if (window.innerWidth <= 768) {
      sidebar.classList.remove("active");
    }
  });
});

// ============================================
// RESPONSIVE BEHAVIOR
// ============================================

// Handle window resize events
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Close sidebar when resizing to larger screens
    if (window.innerWidth > 768) {
      sidebar.classList.remove("active");
    }
  }, 250);
});

// ============================================
// CHART INTERACTIVITY
// ============================================

const chartButtons = document.querySelectorAll(".chart-btn");

chartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    // Get all buttons in the same chart
    const parentChart = button.closest(".chart-card");
    const buttonsInChart = parentChart.querySelectorAll(".chart-btn");

    // Remove active class from all buttons
    buttonsInChart.forEach((btn) => btn.classList.remove("active"));

    // Add active class to clicked button
    button.classList.add("active");

    // Simulate chart animation
    const chartArea = parentChart.querySelector(".chart-area");
    if (chartArea) {
      chartArea.style.opacity = "0.5";
      setTimeout(() => {
        chartArea.style.opacity = "1";
        chartArea.style.transition = "opacity 0.3s ease";
      }, 100);
    }
  });
});

// ============================================
// USER PROFILE DROPDOWN
// ============================================

const userProfile = document.querySelector(".user-profile");

if (userProfile) {
  userProfile.addEventListener("click", (e) => {
    e.preventDefault();
    // You can add dropdown menu functionality here
    console.log("User profile clicked");
  });
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

const searchInput = document.querySelector(".search-box input");

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    console.log("Search term:", searchTerm);
    // Add search logic here
  });
}

// ============================================
// TABLE INTERACTIONS
// ============================================

const tableRows = document.querySelectorAll(".transactions-table tbody tr");

tableRows.forEach((row) => {
  row.addEventListener("click", () => {
    // Remove active class from all rows
    tableRows.forEach((r) => (r.style.backgroundColor = ""));

    // Add highlight to clicked row
    row.style.backgroundColor = "rgba(102, 126, 234, 0.1)";
  });

  row.addEventListener("mouseenter", () => {
    if (
      row !==
      document.querySelector(
        '.transactions-table tbody tr[style*="background-color"]'
      )
    ) {
      row.style.backgroundColor = "rgba(0, 0, 0, 0.02)";
    }
  });

  row.addEventListener("mouseleave", () => {
    if (
      row !==
      document.querySelector('.transactions-table tbody tr[style*="rgba(102"]')
    ) {
      row.style.backgroundColor = "";
    }
  });
});

// ============================================
// NOTIFICATION BADGE FUNCTIONALITY
// ============================================

const notificationButtons = document.querySelectorAll(".header-icon-btn");

notificationButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const badge = button.querySelector(".notification-badge");
    if (badge) {
      // Animate badge
      badge.style.transform = "scale(1.2)";
      setTimeout(() => {
        badge.style.transform = "scale(1)";
      }, 100);

      console.log("Notification clicked");
    }
  });
});

// ============================================
// ANIMATED STATISTICS COUNTER
// ============================================

function animateCounter(element, target, duration = 1500) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// Animate stat numbers when page loads
window.addEventListener("load", () => {
  const statNumbers = document.querySelectorAll(".stat-number");

  statNumbers.forEach((stat) => {
    const value = stat.textContent.replace(/[^0-9]/g, "");
    const numericValue = parseInt(value);

    if (!isNaN(numericValue)) {
      // Reset and animate
      stat.textContent = "0";
      animateCounter(stat, numericValue);
    }
  });
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener("keydown", (e) => {
  // Close sidebar with Escape key
  if (e.key === "Escape" && sidebar.classList.contains("active")) {
    sidebar.classList.remove("active");
  }

  // Alt + S to toggle sidebar
  if (e.altKey && e.key === "s") {
    e.preventDefault();
    sidebar.classList.toggle("active");
  }
});

// ============================================
// SMOOTH PAGE TRANSITIONS
// ============================================

let currentSection = "dashboard";

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const newSection = link.getAttribute("data-section");

    if (newSection !== currentSection) {
      currentSection = newSection;

      // Add smooth transition
      sections.forEach((section) => {
        section.style.transition = "opacity 0.3s ease";
      });
    }
  });
});

// ============================================
// LOCAL STORAGE - REMEMBER LAST SECTION
// ============================================

// Load last visited section
window.addEventListener("load", () => {
  const lastSection = localStorage.getItem("lastSection") || "dashboard";
  const lastLink = document.querySelector(`[data-section="${lastSection}"]`);

  if (lastLink) {
    lastLink.click();
  }
});

// Save current section to localStorage
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const section = link.getAttribute("data-section");
    localStorage.setItem("lastSection", section);
  });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Format numbers with commas
function formatNumber(num) {
  return num.toLocaleString("en-US");
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

// ============================================
// ACCESSIBILITY FEATURES
// ============================================

// Add focus management for navigation
navLinks.forEach((link) => {
  link.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      link.click();
    }
  });
});

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Use Intersection Observer for lazy loading (if needed in future)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Add animation or load content
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe stat cards for animation
document.querySelectorAll(".stat-card").forEach((card) => {
  observer.observe(card);
});

// ============================================
// INITIALIZATION
// ============================================

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  console.log("Responsive Admin Dashboard Initialized");

  // Set first navigation link as active
  if (navLinks.length > 0 && !navLinks[0].classList.contains("active")) {
    navLinks[0].classList.add("active");
  }

  // Ensure dashboard section is active
  const dashboardSection = document.getElementById("dashboard");
  if (dashboardSection && !dashboardSection.classList.contains("active")) {
    dashboardSection.classList.add("active");
  }
});

// ============================================
// ADDITIONAL FEATURES
// ============================================

// Dark mode toggle (optional - can be extended)
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

if (prefersDarkScheme.matches) {
  // Add dark mode class if system prefers dark mode
  document.body.classList.add("dark-mode");
}

// Handle system theme changes
prefersDarkScheme.addEventListener("change", (e) => {
  if (e.matches) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
});
