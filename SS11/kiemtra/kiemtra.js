let students = [
{ id: 1, name: "Nguyên Văn A", score: 8.5, gender: "Nam" },
{ id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
{ id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
{ id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
{ id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

const highScore = (students) => {
    return students.filter((student) => student.score >= 8);
};
console.log("Nhóm dữ liệu sinh viên đạt thành tích cao: ");
console.log(highScore(students));

const weakStudent = (students) => {
  const lowScore = students.some((student) => student.score < 4.0);
  return  lowScore ? "Có sinh viên yếu" : "Không có sinh viên yếu";
}
const lowStd = weakStudent(students);
console.log(lowStd);

const  studentLabels = (students) => {
  return students.map((student) => `Tên: ${student.name} - Điểm: ${student.score}`);
}
console.log(studentLabels(students));





