import {
  LayoutDashboard, User, Network, BookOpen, Megaphone, CalendarCheck,
  BarChart3, FileText, Calendar, Headphones, SquarePlus, GraduationCap,
} from "lucide-react";

export const menuItems = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Employee Directory", path: "/employee-directory", icon: User },
  { label: "Org Chart", path: "/org-chart", icon: Network },
  { label: "Knowledge Base", path: "/knowledge-base", icon: BookOpen },
  { label: "Announcements", path: "/announcements", icon: Megaphone },
  { label: "Events", path: "/events", icon: CalendarCheck },
  { label: "Sentiment Analytics", path: "/sentiment-analytics", icon: BarChart3 },
];

export const quickLinks = [
  { label: "HR Policies", icon: FileText },
  { label: "Leave Portal", icon: Calendar },
  { label: "IT Support", icon: Headphones },
  { label: "Raise a Request", icon: SquarePlus },
];

export const announcements = [
  { title: "Company Townhall - April 25", desc: "Join us for the quarterly townhall with leadership", date: "Dec 20, 2026", icon: Megaphone, tone: "blue" },
  { title: "New Work From Office Policy", desc: "Updated WFO guidelines effective May 1", date: "Dec 20, 2026", icon: FileText, tone: "green" },
  { title: "Learning & Development Week", desc: "A week of workshops, sessions and certifications", date: "Dec 20, 2026", icon: GraduationCap, tone: "pink" },
];

export const events = [
  { month: "Dec", day: "24", title: "Tech Talk: GenAI at Work", time: "2:00 PM - 3:00 PM (Virtual)" },
  { month: "Dec", day: "26", title: "Wellness Session", time: "11:00 Am - 12:00 PM (Auditorium)" },
  { month: "Dec", day: "28", title: "Tech Talk: GenAI at Work", time: "11:00 AM - 12:00 PM (Virtual)" },
];

export const birthdays = [
  { name: "Sameera", tone: "dark" },
  { name: "Ashmitha", tone: "warm" },
  { name: "Dimple", tone: "red" },
];

menuItems.push({ ...menuItems.find((item) => item.label === "Events"), label: "Leave Request", path: "/leave-request" });
