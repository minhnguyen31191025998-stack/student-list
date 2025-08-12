document.addEventListener("DOMContentLoaded", function () {
  // Update statistics
  document.getElementById("total-students").textContent = "3";
  document.getElementById("active-students").textContent = "2";
  document.getElementById("total-classes").textContent = "6";
  document.getElementById("average-grade").textContent = "8.5";
  document.getElementById("student-count").textContent = "3 học sinh";

  // Modal functionality
  const modal = document.getElementById("student-modal");
  const addBtn = document.getElementById("add-student-btn");
  const closeBtn = document.getElementById("close-modal");
  const cancelBtn = document.getElementById("cancel-btn");

  addBtn.onclick = function () {
    modal.style.display = "block";
  };

  closeBtn.onclick = function () {
    modal.style.display = "none";
  };

  cancelBtn.onclick = function () {
    modal.style.display = "none";
  };

  window.onclick = function (event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };
});
