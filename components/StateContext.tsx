"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Role = "student" | "teacher" | "admin";

export interface User {
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface StudentData {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
  attendance: { [date: string]: "present" | "absent" };
  progress: { [courseId: string]: number };
  status: "active" | "suspended";
}

export interface TeacherData {
  id: string;
  name: string;
  email: string;
  qualification: string;
  experience: string;
  specialization: string;
  rating: number;
  status: "active" | "suspended";
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  teacher: string;
  studentsCount: number;
  price: string;
  image?: string;
}

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  dueDate: string;
  status: "pending" | "submitted" | "graded";
  grade?: string;
  submittedFile?: string;
}

export interface FeeRecord {
  id: string;
  studentName: string;
  courseName: string;
  amount: number;
  status: "paid" | "pending";
  date: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface StateContextProps {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  students: StudentData[];
  setStudents: React.Dispatch<React.SetStateAction<StudentData[]>>;
  teachers: TeacherData[];
  setTeachers: React.Dispatch<React.SetStateAction<TeacherData[]>>;
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  assignments: Assignment[];
  setAssignments: React.Dispatch<React.SetStateAction<Assignment[]>>;
  fees: FeeRecord[];
  setFees: React.Dispatch<React.SetStateAction<FeeRecord[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  login: (email: string, role: Role, password?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  markAttendance: (studentId: string, date: string, status: "present" | "absent") => void;
  addAssignment: (courseId: string, title: string, dueDate: string) => void;
  submitAssignment: (assignmentId: string, fileName: string) => void;
  gradeAssignment: (assignmentId: string, grade: string) => void;
  registerStudent: (name: string, email: string, courseId: string, password?: string) => Promise<void>;
  registerTeacher: (name: string, email: string, password: string, qualification: string, specialization: string) => Promise<void>;
  registerCourse: (title: string, description: string, duration: string, level: "Beginner" | "Intermediate" | "Advanced", teacherName: string, price: string) => void;
  toggleStudentStatus: (studentId: string) => void;
  toggleTeacherStatus: (teacherId: string) => void;
  payFee: (feeId: string) => void;
  markNotificationRead: (notifId: string) => void;
  clearNotifications: () => void;
}

const StateContext = createContext<StateContextProps | undefined>(undefined);

const initialCourses: Course[] = [
  {
    id: "noorani-qaida",
    title: "Noorani Qaida",
    description: "Learn basic Arabic alphabets, pronunciation rules, and phonics foundation for Quran reading.",
    duration: "2 Months",
    level: "Beginner",
    teacher: "Qari Muhammad Anas",
    studentsCount: 154,
    price: "$35/mo",
  },
  {
    id: "quran-reading",
    title: "Quran Reading",
    description: "Transition from Qaida to fluent Quran reading with proper sound articulation and rhythm.",
    duration: "4 Months",
    level: "Beginner",
    teacher: "Ustadha Fatima Al-Zahra",
    studentsCount: 210,
    price: "$45/mo",
  },
  {
    id: "tajweed-course",
    title: "Tajweed Course",
    description: "Master advanced Rules of Tajweed (Makharij, Sifaat, Madd, Gunnah) for professional recitation.",
    duration: "6 Months",
    level: "Intermediate",
    teacher: "Qari Abdul Majid",
    studentsCount: 189,
    price: "$50/mo",
  },
  {
    id: "hifz-quran",
    title: "Hifz-ul-Quran",
    description: "Systematic Quran memorization (Hifz) with visual schedules and regular retention tracking.",
    duration: "12+ Months",
    level: "Advanced",
    teacher: "Sheikh Abdullah Noman",
    studentsCount: 94,
    price: "$60/mo",
  },
  {
    id: "translation-tafseer",
    title: "Translation & Tafseer",
    description: "Understand the deep meaning, context of revelation (Asbab-al-Nuzul), and wisdom of Quranic verses.",
    duration: "8 Months",
    level: "Intermediate",
    teacher: "Dr. Tariq Mahmood",
    studentsCount: 125,
    price: "$55/mo",
  },
  {
    id: "islamic-studies",
    title: "Islamic Studies",
    description: "Comprehensive curriculum covering Aqeedah, Fiqh, Seerah, Hadith, and Islamic manners.",
    duration: "6 Months",
    level: "Beginner",
    teacher: "Sheikh Abdullah Noman",
    studentsCount: 140,
    price: "$40/mo",
  },
  {
    id: "arabic-language",
    title: "Arabic Language",
    description: "Learn Classical Arabic (Fusha) grammar, conversational syntax, and vocabulary.",
    duration: "6 Months",
    level: "Intermediate",
    teacher: "Dr. Tariq Mahmood",
    studentsCount: 88,
    price: "$50/mo",
  },
  {
    id: "nazra-quran",
    title: "Nazra Quran",
    description: "Daily recitation classes designed to read the entire Quran with focus on accuracy and speed.",
    duration: "5 Months",
    level: "Beginner",
    teacher: "Qari Muhammad Anas",
    studentsCount: 175,
    price: "$40/mo",
  },
];

const initialStudents: StudentData[] = [
  {
    id: "std-1",
    name: "Omar Farooq",
    email: "omar.farooq@academy.com",
    enrolledCourses: ["tajweed-course", "translation-tafseer"],
    attendance: {
      "2026-06-01": "present",
      "2026-06-02": "present",
      "2026-06-03": "present",
      "2026-06-04": "absent",
      "2026-06-05": "present",
      "2026-06-08": "present",
      "2026-06-09": "present",
      "2026-06-10": "present",
      "2026-06-11": "present",
      "2026-06-12": "present",
    },
    progress: { "tajweed-course": 75, "translation-tafseer": 45 },
    status: "active",
  },
  {
    id: "std-2",
    name: "Sara Malik",
    email: "sara.malik@academy.com",
    enrolledCourses: ["hifz-quran", "arabic-language"],
    attendance: {
      "2026-06-01": "present",
      "2026-06-02": "present",
      "2026-06-03": "present",
      "2026-06-04": "present",
      "2026-06-05": "present",
      "2026-06-08": "present",
      "2026-06-09": "absent",
      "2026-06-10": "present",
      "2026-06-11": "present",
      "2026-06-12": "present",
    },
    progress: { "hifz-quran": 62, "arabic-language": 80 },
    status: "active",
  },
  {
    id: "std-3",
    name: "Zayd Hassan",
    email: "zayd.hassan@academy.com",
    enrolledCourses: ["noorani-qaida"],
    attendance: {
      "2026-06-01": "present",
      "2026-06-02": "absent",
      "2026-06-03": "absent",
      "2026-06-04": "present",
      "2026-06-05": "present",
      "2026-06-08": "present",
      "2026-06-09": "present",
      "2026-06-10": "present",
      "2026-06-11": "present",
      "2026-06-12": "present",
    },
    progress: { "noorani-qaida": 90 },
    status: "active",
  },
];

const initialTeachers: TeacherData[] = [
  {
    id: "tch-1",
    name: "Qari Muhammad Anas",
    email: "anas@tarteel.com",
    qualification: "Degree in Quranic Recitation, Al-Azhar University",
    experience: "8 Years",
    specialization: "Tajweed & Qaida for Kids",
    rating: 4.9,
    status: "active",
  },
  {
    id: "tch-2",
    name: "Ustadha Fatima Al-Zahra",
    email: "fatima@tarteel.com",
    qualification: "Ijazah in Ten Recitations, Riyadh",
    experience: "6 Years",
    specialization: "Tajweed & Female Classes",
    rating: 4.8,
    status: "active",
  },
  {
    id: "tch-3",
    name: "Qari Abdul Majid",
    email: "majid@tarteel.com",
    qualification: "M.A. Islamic Studies, Jamia Al-Azhar",
    experience: "12 Years",
    specialization: "Maqamat & Fluent Recitation",
    rating: 4.95,
    status: "active",
  },
  {
    id: "tch-4",
    name: "Sheikh Abdullah Noman",
    email: "noman@tarteel.com",
    qualification: "Ph.D. Tafseer & Hadith, Medina University",
    experience: "15 Years",
    specialization: "Quran Memorization & Fiqh",
    rating: 5.0,
    status: "active",
  },
];

const initialAssignments: Assignment[] = [
  {
    id: "asg-1",
    title: "Surah Al-Mulk Recitation Assessment",
    courseId: "tajweed-course",
    courseName: "Tajweed Course",
    dueDate: "2026-06-20",
    status: "submitted",
    submittedFile: "surah_mulk_recitation.mp3",
  },
  {
    id: "asg-2",
    title: "Rules of Nun Sakin and Tanween Written Test",
    courseId: "tajweed-course",
    courseName: "Tajweed Course",
    dueDate: "2026-06-25",
    status: "pending",
  },
  {
    id: "asg-3",
    title: "Surah Al-Baqarah Verses 1-20 Memorization",
    courseId: "hifz-quran",
    courseName: "Hifz-ul-Quran",
    dueDate: "2026-06-18",
    status: "graded",
    grade: "A+",
    submittedFile: "baqarah_audio.wav",
  },
  {
    id: "asg-4",
    title: "Introduction to Quranic Grammar Exercises",
    courseId: "arabic-language",
    courseName: "Arabic Language",
    dueDate: "2026-06-22",
    status: "pending",
  },
];

const initialFees: FeeRecord[] = [
  {
    id: "fee-1",
    studentName: "Omar Farooq",
    courseName: "Tajweed Course",
    amount: 50,
    status: "paid",
    date: "2026-06-02",
  },
  {
    id: "fee-2",
    studentName: "Sara Malik",
    courseName: "Hifz-ul-Quran",
    amount: 60,
    status: "paid",
    date: "2026-06-01",
  },
  {
    id: "fee-3",
    studentName: "Zayd Hassan",
    courseName: "Noorani Qaida",
    amount: 35,
    status: "pending",
    date: "2026-06-05",
  },
  {
    id: "fee-4",
    studentName: "Omar Farooq",
    courseName: "Translation & Tafseer",
    amount: 55,
    status: "pending",
    date: "2026-06-05",
  },
];

const initialNotifications: Notification[] = [
  {
    id: "notif-1",
    title: "Class Rescheduled",
    message: "Your Tajweed Mastery class is moved from 4:00 PM to 6:00 PM today.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "notif-2",
    title: "New Notes Uploaded",
    message: "Ustadha Fatima uploaded study material for 'Noorani Qaida Chapter 4'.",
    time: "1 day ago",
    read: false,
  },
  {
    id: "notif-3",
    title: "Assignment Graded",
    message: "Sheikh Abdullah graded your Surah Al-Baqarah Memorization: A+.",
    time: "2 days ago",
    read: true,
  },
];

const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(endpoint, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || response.statusText || "API request failed");
  }
  return data;
};

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [students, setStudents] = useState<StudentData[]>(initialStudents);
  const [teachers, setTeachers] = useState<TeacherData[]>(initialTeachers);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [fees, setFees] = useState<FeeRecord[]>(initialFees);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  useEffect(() => {
    const init = async () => {
      try {
        const [authData, courseData] = await Promise.all([
          apiFetch("/api/auth/me"),
          apiFetch("/api/courses"),
        ]);
        setCurrentUser(authData?.user || null);
        setCourses(courseData?.courses || initialCourses);
      } catch (error) {
        console.error("Unable to initialize application state", error);
        setCourses(initialCourses);
      }
    };

    init();
  }, []);

  const login = async (email: string, role: Role, password = "password123") => {
    try {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, role }),
      });
      setCurrentUser(data.user);
      return true;
    } catch (error) {
      console.error("Login failed", error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await apiFetch("/api/auth/logout", { method: "POST" });
    } catch (error) {
      console.error("Logout failed", error);
    }
    setCurrentUser(null);
  };

  const enrollCourse = async (courseId: string) => {
    const data = await apiFetch("/api/users/enroll", {
      method: "POST",
      body: JSON.stringify({ courseId }),
    });
    setCurrentUser(data.user);
  };

  const registerStudent = async (
    name: string,
    email: string,
    courseId: string,
    password = "password123"
  ) => {
    const data = await apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password, role: "student" }),
    });
    setCurrentUser(data.user);
    if (courseId) {
      await enrollCourse(courseId);
    }
  };

  const registerTeacher = async (
    name: string,
    email: string,
    password: string,
    qualification: string,
    specialization: string
  ) => {
    const data = await apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password, role: "teacher", qualification, specialization }),
    });
    setCurrentUser(data.user);
  };

  const markAttendance = (studentId: string, date: string, status: "present" | "absent") => {
    const updated = students.map((std) => {
      if (std.id === studentId) {
        return {
          ...std,
          attendance: {
            ...std.attendance,
            [date]: status,
          },
        };
      }
      return std;
    });
    setStudents(updated);
  };

  const addAssignment = (courseId: string, title: string, dueDate: string) => {
    const course = courses.find((c) => c.id === courseId);
    const newAsg: Assignment = {
      id: `asg-${Date.now()}`,
      title,
      courseId,
      courseName: course ? course.title : "Quran Course",
      dueDate,
      status: "pending",
    };
    setAssignments((prev) => [newAsg, ...prev]);

    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      title: "New Assignment",
      message: `New task assigned in ${newAsg.courseName}: "${title}". Due ${dueDate}.`,
      time: "Just now",
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const submitAssignment = (assignmentId: string, fileName: string) => {
    const updated = assignments.map((asg) => {
      if (asg.id === assignmentId) {
        return {
          ...asg,
          status: "submitted" as const,
          submittedFile: fileName,
        };
      }
      return asg;
    }) as Assignment[];
    setAssignments(updated);
  };

  const gradeAssignment = (assignmentId: string, grade: string) => {
    const matched = assignments.find((asg) => asg.id === assignmentId);
    const updated = assignments.map((asg) => {
      if (asg.id === assignmentId) {
        return {
          ...asg,
          status: "graded" as const,
          grade,
        };
      }
      return asg;
    }) as Assignment[];
    setAssignments(updated);

    if (matched) {
      const newNotif: Notification = {
        id: `notif-${Date.now()}`,
        title: "Assignment Graded",
        message: `Your submission for "${matched.title}" has been graded: ${grade}.`,
        time: "Just now",
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  const registerCourse = (
    title: string,
    description: string,
    duration: string,
    level: "Beginner" | "Intermediate" | "Advanced",
    teacherName: string,
    price: string
  ) => {
    const newCourse: Course = {
      id: title.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      title,
      description,
      duration,
      level,
      teacher: teacherName,
      studentsCount: 0,
      price,
    };
    setCourses((prev) => [...prev, newCourse]);
  };

  const toggleStudentStatus = (studentId: string) => {
    setStudents((prev) =>
      prev.map((std) => {
        if (std.id === studentId) {
          return {
            ...std,
            status: std.status === "active" ? "suspended" : "active",
          };
        }
        return std;
      })
    );
  };

  const toggleTeacherStatus = (teacherId: string) => {
    setTeachers((prev) =>
      prev.map((tch) => {
        if (tch.id === teacherId) {
          return {
            ...tch,
            status: tch.status === "active" ? "suspended" : "active",
          };
        }
        return tch;
      })
    );
  };

  const payFee = (feeId: string) => {
    setFees((prev) =>
      prev.map((f) => {
        if (f.id === feeId) {
          return {
            ...f,
            status: "paid",
          };
        }
        return f;
      })
    );
  };

  const markNotificationRead = (notifId: string) => {
    const updated = notifications.map((n) => {
      if (n.id === notifId) {
        return { ...n, read: true };
      }
      return n;
    });
    setNotifications(updated);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <StateContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        students,
        setStudents,
        teachers,
        setTeachers,
        courses,
        setCourses,
        assignments,
        setAssignments,
        fees,
        setFees,
        notifications,
        setNotifications,
        login,
        logout,
        markAttendance,
        addAssignment,
        submitAssignment,
        gradeAssignment,
        registerStudent,
        registerTeacher,
        registerCourse,
        toggleStudentStatus,
        toggleTeacherStatus,
        payFee,
        markNotificationRead,
        clearNotifications,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useGlobalState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error("useGlobalState must be used within a StateProvider");
  }
  return context;
};
