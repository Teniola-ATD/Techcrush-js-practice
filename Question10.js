function summarizeStudent(students) {
  function getGrade(score) {
    if (score >= 70 && score <= 100) return 'A';
    else if (score >= 60) return 'B';
    else if (score >= 50) return 'C';
    else if (score >= 40) return 'D';
    else return 'F';
  }

  return students.map(student => {
    const grade = getGrade(student.score);
    return `${student.name} scored ${student.score} — Grade: ${grade}`;
  });
}

// Example test
const students = [
  { name: "Teniola", score: 88 },
  { name: "Jane", score: 62 },
  { name: "Olaoluwa", score: 45 }
];

console.log(summarizeStudent(students));