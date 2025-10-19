// 1. Dữ liệu: studentList (Cần ở Global để handleDeleteStudent và Add Student truy cập)
const studentList = [ 
  {
    studentName : "Minh",
    studentId : "1234",
    studentClass :  "5A1",
    studentGender : "Nam",
    studentBirth : "01/01/1999",
    studentPhone : "019101001",
    studentAddress : "12 Nguyen Dinh Chieu",
    studentStatus : "Giỏi",
  }
];

// 2. Hàm Cập nhật số lượng học sinh (Cần ở Global/có thể truy cập)
const updateStudentNumbers = () => {
    const countStudent = studentList.length;
    const countElement = document.getElementById("student-count");
    if (countElement) {
        // Sử dụng textContent thay vì innerText để hiệu suất tốt hơn
        countElement.textContent = `${countStudent} học sinh`; 
    }
};

// 3. Hàm Xóa học sinh (Cần ở Window Scope để HTML onClick gọi)
window.handleDeleteStudent = (studentId) => {
    const studentIndex = studentList.findIndex(student => student.studentId === studentId);
    if (studentIndex !== -1) { 
        studentList.splice(studentIndex, 1);
      
        // Trong trường hợp này, renderStudentList được định nghĩa trong DOMContentLoaded,
        // nên chúng ta sẽ phải đưa logic renderStudentList ra global hoặc làm cho nó truy cập được
        // *Chú ý: Để giữ nguyên cấu trúc code bạn, chúng ta giả định renderStudentList 
        // sẽ được đưa ra ngoài DOMContentLoaded hoặc làm cho nó truy cập được*
        // -> Vì renderList cần tableBody, nên ta sẽ định nghĩa nó bên trong DOMContentLoaded, 
        // và tạm thời khai báo nó như sau:
        
        // **LƯU Ý QUAN TRỌNG:** Để hàm này hoạt động, bạn cần **RENDER LIST**
        // Nhưng `renderStudentList` lại nằm trong `DOMContentLoaded`.
        // Để sửa lỗi này: Ta sẽ khai báo biến `renderStudentList` ở Global scope và gán lại nó trong DOMContentLoaded.
           renderStudentList(studentList);
        // if (typeof renderStudentList === 'function') {
         
        // }
        
        console.log(`Đã xóa học sinh có ID: ${studentId}`);
    }
    updateStudentNumbers();
};

// Khai báo biến renderStudentList ở Global scope (chưa gán) để handleDeleteStudent có thể gọi được
let renderStudentList;


// =======================================================
// ✅ PHẠM VI CỤC BỘ (DOMContentLoaded)
// Logic tương tác DOM và khởi tạo
// =======================================================
document.addEventListener("DOMContentLoaded", function () {
    // 1. Khai báo và gán các phần tử DOM
    const modal = document.getElementById("student-modal");
    const addBtn = document.getElementById("add-student-btn");
    const closeBtn = document.getElementById("close-modal");
    const cancelBtn = document.getElementById("cancel-btn");
    const tableBody = document.getElementById("student-tbody");
    const saveBtn = document.getElementById("save-btn");

    // Khởi tạo các thống kê ban đầu (nếu muốn hiển thị giá trị tĩnh trước khi JS chạy)
    document.getElementById("total-students").textContent = "3";
    document.getElementById("active-students").textContent = "2";
    document.getElementById("total-classes").textContent = "6";
    document.getElementById("average-grade").textContent = "8.5";
    // Giá trị student-count sẽ được updateStudentNumbers() ghi đè.

    // 2. Định nghĩa hàm renderStudentList (gán cho biến Global Scope)
    renderStudentList = (listStudent) => {
        tableBody.innerHTML = listStudent.map((student) => {
            return `<tr>
              <td>${student.studentId}</td>
              <td><div class="student-avatar">NVA</div></td> 
              <td>${student.studentName}</td>
              <td>${student.studentId}</td>
              <td>${student.studentClass}</td>
              <td>${student.studentBirth}</td>
              <td>${student.studentGender}</td>
              <td>${student.studentPhone}</td>
              <td><span class="status active">${student.studentStatus}</span></td>
              <td>
                <button class="btn btn-warning btn-sm edit-btn">✍️</button>
                <button onclick="handleDeleteStudent('${student.studentId}')" class="btn btn-danger btn-sm delete-btn">🗑️</button>
              </td>
            </tr>`;
        }).join('');
    };
    
    // 3. Định nghĩa hàm Get Student Info
    const getStudentinfo = () => {
        const studentName = document.getElementById("student-name").value;
        const studentId = document.getElementById("student-id").value;
        const studentClass = document.getElementById("student-class").value;
        const studentGender = document.getElementById("student-gender").value;
        const studentBirth = document.getElementById("student-birth").value;
        const studentPhone = document.getElementById("student-phone").value;
        const studentAddress = document.getElementById("student-address").value;
        const studentStatus = document.getElementById("student-status").value;
        return { 
          studentName, studentId, studentClass, studentGender, studentBirth, studentPhone, studentAddress, studentStatus,
        }
    };

    // 4. Khởi tạo hiển thị và số lượng ban đầu
    renderStudentList(studentList);
    updateStudentNumbers(); 

    // 5. Logic Modal và Button Events (Chỉ cần định nghĩa một lần tại đây)
    
    // Nút Thêm (Add)
    addBtn.onclick = function () {
        modal.style.display = "block";
    };

    // Nút Đóng (Close)
    closeBtn.onclick = function () {
        modal.style.display = "none";
    };

    // Nút Hủy (Cancel)
    cancelBtn.onclick = function () {
        modal.style.display = "none";
    };

    // Đóng Modal khi click ra ngoài
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };

    // Nút Lưu trữ data (Save)
    saveBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const studentInfo = getStudentinfo();
        studentList.push(studentInfo); 
        renderStudentList(studentList);
        console.log("student-info: ", studentInfo);
        modal.style.display = "none";
        updateStudentNumbers(); // Cập nhật số lượng
    });
});