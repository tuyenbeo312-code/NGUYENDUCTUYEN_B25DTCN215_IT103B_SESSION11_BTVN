let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];

function showStudent(show) {
  return `ID: ${show.id} | Name: ${show.name} | Age: ${show.age} | GPA: ${show.gpa} | Status: ${show.status}`;
}

let nextId = 5;

const createStudent = () => {
  let name = prompt(` Mời bạn nhập tên học sinh:`);
  if (!name || name.trim() === "") return alert(`Không được để trống`);

  let age = parseInt(prompt(` Mời bạn nhập vào tuổi của sinh viên:`));
  if (isNaN(age) || age < 0) return alert(`Nhập lại tuổi của sinh viên:`);

  let gpa = parseFloat(prompt(` Nhập GPA của sinh viên:`));
  if (isNaN(gpa) || gpa < 0 || gpa > 10)
    return alert(` Nhập lại GPA của sinh viên`);

  let status = prompt(` Nhập trạng thái 'active' or 'inactive'`)
    .trim()
    .toLowerCase();
  if (status !== "active" && status !== "inactive")
    return alert(`Vui lòng nhập 1 trong 2 trạng thái`);

  const newStudent = {
    id: nextId++,
    name: name.trim(),
    age,
    gpa,
    status,
  };
  students.push(newStudent);
  alert(` Đã thêm sinh viên thành công
    ${showStudent(newStudent)}`);
};

const printStudent = () => {
  alert(` In danh sách thành công console`);
  console.table(students);
};

function filterScholarship() {
  const candidates = students.filter((s) => s.gpa > 8.0);
  alert(` In danh sách học sinh có GPA > 8 console`);
  console.table(candidates);
}

function updateStudent() {
  const id = parseInt(prompt("Nhập vào id sinh viên cần cập nhật:"));
  const student = students.find((s) => s.id === id);

  if (!student) return alert(`Không tim thấy học sinh có id: ${id}`);

  alert(`Tìm thấy:\n${showStudent(student)}`);

  const newName = prompt(`Tên mới (current: ${student.name}):`);
  const newGpa = prompt(`GPA mới (current: ${student.gpa}):`);

  if (newName && newName.trim() !== "") student.name = newName.trim();

  if (newGpa && newGpa.trim() !== "") {
    const parsedGpa = parseFloat(newGpa);
    if (!isNaN(parsedGpa) && parsedGpa >= 0 && parsedGpa <= 10) {
      student.gpa = parsedGpa;
    } else {
      alert("Giá trị GPA không hợp lệ");
    }
  }

  alert(`Cập nhật thông tin sinh viên thành công!\n${formatStudent(student)}`);
}

function deleteStudent() {
  const id = parseInt(prompt("Nhập id sinh viên cần xóa:"));
  const deleteStu = students.findIndex((s) => s.id === id);

  if (deleteStu === -1) return alert(`Không tìm thấy sinh viên có id: ${id}`);

  const removed = students[deleteStu];
  const confirm = prompt(
    `Bạn có chắc muốn xóa sinh viên: \n${showStudent(removed)}
    Chọn "yes" hoàn thành:`,
  );

  if (confirm && confirm.trim().toLowerCase() === "yes") {
    students = students.filter((s) => s.id !== id);
    alert(`Học sinh "${removed.name}" đã bị xóa.`);
  } else {
    alert("Đã hủy xóa.");
  }
}

function complianceVerification() {
  const checkStu = students.some((s) => s.age < 18);
  const checkActive = students.every((s) => s.status === "active");

  let result = "===== Xác minh tuân thủ =====\n";
  result += `\nCó ít nhất 1 học sinh dưới 18 tuổi: ${checkStu ? "Có" : "Không"}`;

  if (checkStu) {
    const stu = students.filter((s) => s.age < 18);
    result += "\n   Tìm thấy trẻ vị thành niên:";
    stu.forEach((s) => {
      result += `\n   → ${s.name} (Age: ${s.age})`;
    });
  }

  result += `
  Tất cả học sinh đều có trạng thái "Hoạt động": ${checkActive ? "Có" : "Không"}`;

  if (!checkActive) {
    const inactive = students.filter((s) => s.status !== "active");
    result += "\n   Học sinh không hoạt động:";
    inactive.forEach((s) => {
      result += `\n   → ${s.name} (Trạng thái: ${s.status})`;
    });
  }

  alert(result);
}

function academicStatistics() {
  if (students.length === 0)
    return alert("Không có học sinh nào trong danh sách!");

  const totalGpa = students.reduce((acc, s) => acc + s.gpa, 0);
  const avgGpa = totalGpa / students.length;

  const highest = students.reduce(
    (max, s) => (s.gpa > max.gpa ? s : max),
    students[0],
  );
  const lowest = students.reduce(
    (min, s) => (s.gpa < min.gpa ? s : min),
    students[0],
  );

  let result = "===== Thống kê =====\n";
  result += `\n Tổng học sinh   : ${students.length}`;
  result += `\n Tổng GPA   : ${totalGpa.toFixed(2)}`;
  result += `\n GPA trung bình   : ${avgGpa.toFixed(2)}`;
  result += `\n\n GPA cao nhất: ${highest.name} (${highest.gpa})`;
  result += `\nGPA thấp nhất: ${lowest.name} (${lowest.gpa})`;

  alert(result);
}

function dataNormalization() {
  const normalized = students.map((s) => ({
    ...s,
    name: s.name.toUpperCase(),
  }));
  alert("Dữ liệu đã được chuẩn hóa console");
  console.log("Danh sách sinh viên chuẩn hóa:", normalized);
}
let running = true;
while (running) {
  let choice = +prompt(`
        ===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
======================================
Mời bạn chọn chức năng từ 0 - 8:`);
  switch (choice) {
    case 1:
      createStudent();
      break;
    case 2:
      printStudent();
      break;
    case 3:
      filterScholarship();
      break;
    case 4:
      updateStudent();
      break;
    case 5:
      deleteStudent();
      break;
    case 6:
      complianceVerification();
      break;
    case 7:
      academicStatistics();
      break;
    case 8:
      dataNormalization();
      break;
    case 0:
      alert(` Cảm ơn bạn đã sử dụng chương trình`);
      running = false;
      break;
    case null:
      running = false;
      break;
    default:
      alert(` Vui lòng chọn chức năng từ 1 - 8`);
      break;
  }
}