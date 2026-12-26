export const employees = [
  { id: 1, name: "Asha Verma", role: "Software Engineer", department: "IT", location: "Bengaluru", joined: 2022 },
  { id: 2, name: "Rohan Mehta", role: "HR Executive", department: "HR", location: "Pune", joined: 2021 },
  { id: 3, name: "Neha Singh", role: "Accountant", department: "Finance", location: "Delhi", joined: 2020 },
  { id: 4, name: "Karan Joshi", role: "Design Engineer", department: "R&D", location: "Hyderabad", joined: 2023 },
  { id: 5, name: "Priya Nair", role: "Test Engineer", department: "IT", location: "Chennai", joined: 2022 },
  { id: 6, name: "Amit Rao", role: "Recruiter", department: "HR", location: "Mumbai", joined: 2024 },
];

export const getInitials = (name) =>
  name.split(" ").map((word) => word[0]).join("");

export const getEmail = (name) =>
  `${name.toLowerCase().replace(" ", ".")}@example.com`;
