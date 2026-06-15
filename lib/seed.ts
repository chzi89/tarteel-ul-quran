import bcrypt from "bcryptjs";
import Course from "@/lib/models/Course";
import User from "@/lib/models/User";
import dbConnect from "@/lib/mongodb";

export const initialCourses = [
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

export const seedDemoData = async () => {
  await dbConnect();

  const coursesCount = await Course.countDocuments();
  if (coursesCount === 0) {
    await Course.create(initialCourses);
  }

  const usersCount = await User.countDocuments();
  if (usersCount === 0) {
    const defaultPassword = await bcrypt.hash("password123", 10);
    await User.create([
      {
        name: "Omar Farooq",
        email: "omar.farooq@academy.com",
        password: defaultPassword,
        role: "student",
        avatar: "/avatar.png",
        enrolledCourses: ["tajweed-course", "translation-tafseer"],
      },
      {
        name: "Qari Muhammad Anas",
        email: "anas@tarteel.com",
        password: defaultPassword,
        role: "teacher",
        avatar: "/avatar.png",
        qualification: "Degree in Quranic Recitation, Al-Azhar University",
        specialization: "Tajweed & Qaida for Kids",
      },
      {
        name: "Academy Administrator",
        email: "admin@tarteel.com",
        password: defaultPassword,
        role: "admin",
        avatar: "/avatar.png",
      },
    ]);
  }
};
