import { useState } from "react";
import { Search, BookOpen, Users, Star, Clock, Filter, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { useApp } from "../../context/AppContext";
import { motion } from "motion/react";

interface Course {
  id: number; title: string; teacher: string; subject: string; students: number;
  rating: number; duration: string; level: string; enrolled: boolean; color: string; desc: string;
}

const catalog: Course[] = [
  { id: 1, title: "React Fundamentals", teacher: "Dr. Smith", subject: "Web Dev", students: 38, rating: 4.8, duration: "8 weeks", level: "Beginner", enrolled: true, color: "from-blue-500 to-cyan-500", desc: "Learn React hooks, state management, and component patterns from scratch." },
  { id: 2, title: "Data Science 101", teacher: "Dr. Aisha Patel", subject: "Data Science", students: 29, rating: 4.6, duration: "10 weeks", level: "Beginner", enrolled: true, color: "from-purple-500 to-indigo-500", desc: "Introduction to data analysis, visualization, and machine learning basics." },
  { id: 3, title: "Python Basics", teacher: "Prof. Carlos Rivera", subject: "Programming", students: 52, rating: 4.9, duration: "6 weeks", level: "Beginner", enrolled: true, color: "from-green-500 to-emerald-500", desc: "Complete Python programming guide for absolute beginners." },
  { id: 4, title: "Advanced SQL", teacher: "Dr. Smith", subject: "Database", students: 18, rating: 4.4, duration: "5 weeks", level: "Advanced", enrolled: false, color: "from-amber-500 to-orange-500", desc: "Master complex queries, joins, optimization, and database design." },
  { id: 5, title: "UI/UX Design", teacher: "Sarah Lee", subject: "Design", students: 41, rating: 4.7, duration: "8 weeks", level: "Intermediate", enrolled: false, color: "from-pink-500 to-rose-500", desc: "User research, wireframing, prototyping, and design systems." },
  { id: 6, title: "Machine Learning Intro", teacher: "Dr. Aisha Patel", subject: "AI/ML", students: 22, rating: 4.5, duration: "12 weeks", level: "Intermediate", enrolled: false, color: "from-violet-500 to-purple-500", desc: "Fundamentals of ML algorithms, neural networks, and model training." },
  { id: 7, title: "DevOps Essentials", teacher: "Michael Torres", subject: "DevOps", students: 15, rating: 4.3, duration: "7 weeks", level: "Advanced", enrolled: false, color: "from-teal-500 to-cyan-500", desc: "CI/CD pipelines, Docker, Kubernetes, and cloud deployment." },
  { id: 8, title: "Mobile App Dev", teacher: "Prof. Carlos Rivera", subject: "Mobile", students: 33, rating: 4.6, duration: "10 weeks", level: "Intermediate", enrolled: false, color: "from-orange-500 to-red-500", desc: "Build cross-platform mobile apps with React Native." },
];

const subjects = ["All", "Web Dev", "Data Science", "Programming", "Database", "Design", "AI/ML", "DevOps", "Mobile"];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function StudentCatalog() {
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [level, setLevel] = useState("All");
  const [enrolledOnly, setEnrolledOnly] = useState(false);
  const [courses, setCourses] = useState(catalog);

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const filtered = courses.filter((c) => {
    const ms = c.title.toLowerCase().includes(search.toLowerCase()) || c.teacher.toLowerCase().includes(search.toLowerCase());
    const msub = subject === "All" || c.subject === subject;
    const mlev = level === "All" || c.level === level;
    const menr = !enrolledOnly || c.enrolled;
    return ms && msub && mlev && menr;
  });

  const handleEnroll = (id: number) => {
    setCourses((prev) => prev.map((c) => c.id === id ? { ...c, enrolled: !c.enrolled } : c));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Course Catalog</h1>
        <p className={`text-sm ${subtext}`}>Discover and enroll in courses</p>
      </div>

      {/* Search & Filters */}
      <div className={`${cardBg} border rounded-2xl p-4 space-y-3`}>
        <div className="relative">
          <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${subtext}`} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses or teachers..."
            className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`} />
        </div>
        <div className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                subject === s
                  ? "bg-blue-600 text-white"
                  : darkMode ? "bg-gray-800 text-gray-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <select value={level} onChange={(e) => setLevel(e.target.value)}
            className={`px-3 py-1.5 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-white border-gray-200 text-gray-700"} focus:outline-none`}>
            {levels.map((l) => <option key={l}>{l}</option>)}
          </select>
          <button
            onClick={() => setEnrolledOnly(!enrolledOnly)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              enrolledOnly
                ? "bg-blue-600 border-blue-600 text-white"
                : darkMode ? "border-gray-700 text-gray-400" : "border-gray-200 text-gray-600"
            }`}
          >
            <CheckCircle size={13} /> My Courses Only
          </button>
          <span className={`text-xs ${subtext} ml-auto`}>{filtered.length} courses</span>
        </div>
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className={`${cardBg} border rounded-2xl p-16 text-center`}>
          <BookOpen size={40} className={`mx-auto mb-3 ${subtext}`} />
          <p className={`font-medium ${text}`}>No courses found</p>
          <p className={`text-sm ${subtext}`}>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`${cardBg} border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col`}
            >
              <div className={`h-24 bg-gradient-to-br ${course.color} flex items-center justify-center relative`}>
                <BookOpen size={36} className="text-white/25" />
                {course.enrolled && (
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-white/90 rounded-lg text-xs font-medium text-green-700 flex items-center gap-1">
                    <CheckCircle size={11} /> Enrolled
                  </div>
                )}
                <span className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-lg text-xs font-medium bg-black/20 text-white`}>
                  {course.level}
                </span>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="mb-1">
                  <span className={`text-xs font-medium ${subtext}`}>{course.subject}</span>
                </div>
                <h3 className={`font-semibold text-sm ${text} mb-1`}>{course.title}</h3>
                <p className={`text-xs ${subtext} mb-3 line-clamp-2 flex-1`}>{course.desc}</p>
                <p className={`text-xs ${subtext} mb-3`}>by {course.teacher}</p>
                <div className={`flex items-center justify-between text-xs ${subtext} mb-3`}>
                  <span className="flex items-center gap-1"><Star size={11} className="text-amber-400 fill-amber-400" /> {course.rating}</span>
                  <span className="flex items-center gap-1"><Users size={11} /> {course.students}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {course.duration}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate("/student/courses/1")}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors ${darkMode ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleEnroll(course.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium transition-colors ${
                      course.enrolled
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {course.enrolled ? "Enrolled ✓" : "Enroll"}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
