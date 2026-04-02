import React, { useState } from "react";

const CourseCard = ({ name, icon }) => (
  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1">
    <div className="flex items-center space-x-4">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-2">
        <img src={icon} alt={name} className="w-8 h-8 object-contain" />
      </div>
      <div>
        <h3 className="font-semibold text-gray-800 text-lg">{name}</h3>
        <p className="text-gray-500 text-sm mt-1">Interactive Course</p>
      </div>
    </div>

    <div className="mt-4 flex items-center justify-between">
      <div className="flex items-center space-x-1 text-yellow-400">
        <span className="text-sm">★★★★★</span>
        <span className="text-gray-500 text-xs">(4.8)</span>
      </div>
    </div>
  </div>
);

const CourseType = ({ type, courses, onHover, isActive }) => (
  <button
    onMouseEnter={() => onHover(type)}
    className={`px-5 py-2.5 m-2 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
      isActive
        ? "text-foreground shadow-lg scale-105"
        : "text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300"
    }`}
    style={
      isActive
        ? {
            background:
              type === "All"
                ? "linear-gradient(135deg, #f4a261, #e76f51)"
                : type === "Data Engineering"
                ? "linear-gradient(135deg, #2a9d8f, #1d7273)"
                : type === "Cyber Security"
                ? "linear-gradient(135deg, #e76f51, #d62828)"
                : type === "Cloud Computing"
                ? "linear-gradient(135deg, #264653, #2a9d8f)"
                : "linear-gradient(135deg, #e9c46a, #f4a261)",
          }
        : {}
    }
  >
    {type}
    <span className="ml-2 text-xs opacity-75">({courses.length})</span>
  </button>
);

import sqlIcon from "../assets/sql-icon.png";
import cyberIcon from "../assets/cybersecurity-icon.png";
import hackingIcon from "../assets/ethical-hacking-icon.png";

const TaxilaLibrary = () => {
  const courseIcons = {
    Python:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/120px-Python-logo-notext.svg.png",
    "Apache Spark": "https://spark.apache.org/images/spark-logo-trademark.png",
    SQL: sqlIcon,
    JavaScript:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
    Docker:
      "https://www.docker.com/wp-content/uploads/2022/03/vertical-logo-monochromatic.png",
    Kubernetes:
      "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg",
    AWS: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    "Cybersecurity Fundamentals": cyberIcon,
    "Ethical Hacking": hackingIcon,
  };

  const coursesByType = {
    All: [
      "Python",
      "Apache Spark",
      "SQL",
      "JavaScript",
      "Docker",
      "Kubernetes",
      "AWS",
      "Cybersecurity Fundamentals",
      "Ethical Hacking",
    ],
    "Data Engineering": ["Python", "Apache Spark", "SQL"],
    "Cyber Security": [
      "Cybersecurity Fundamentals",
      "Ethical Hacking",
      "Python",
    ],
    "Cloud Computing": ["AWS", "Docker", "Kubernetes"],
    Devops: ["Docker", "Kubernetes", "SQL"],
  };

  const [highlightedCourses, setHighlightedCourses] = useState(
    coursesByType["All"]
  );
  const [activeType, setActiveType] = useState("All");

  const handleTypeHover = (type) => {
    setHighlightedCourses(coursesByType[type]);
    setActiveType(type);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Decorative circles only for large screens */}
        <div className="hidden lg:block absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-blue-200 to-indigo-300 rounded-full opacity-20 blur-xl"></div>
        <div className="hidden lg:block absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-purple-200 to-pink-300 rounded-full opacity-20 blur-xl"></div>

        {/* Header */}
        <div className="text-center mb-12 md:mb-16 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="text-gray-800">Taxila</span>
            <span
              className="ml-3"
              style={{
                background:
                  "linear-gradient(135deg, #3b82f6, #1d4ed8, #1e40af)",
                WebkitBackgroundClip: "text",
                color: "transparent",
                textShadow: "0 2px 10px rgba(59, 130, 246, 0.3)",
              }}
            >
              Library
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Discover world-class courses designed to accelerate your career in
            technology
          </p>
        </div>

        {/* Course Filters */}
        <div className="flex flex-wrap justify-center gap-2 bg-white rounded-2xl p-4 shadow-lg border border-gray-100 mb-10">
          {[
            "All",
            "Data Engineering",
            "Cyber Security",
            "Cloud Computing",
            "Devops",
          ].map((type) => (
            <CourseType
              key={type}
              type={type}
              courses={coursesByType[type]}
              onHover={handleTypeHover}
              isActive={activeType === type}
            />
          ))}
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 text-center shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-blue-600">
              {highlightedCourses.length}
            </div>
            <div className="text-gray-600 text-sm">Available Courses</div>
          </div>

          <div className="bg-white rounded-xl p-6 text-center shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-green-600">50K+</div>
            <div className="text-gray-600 text-sm">Students Enrolled</div>
          </div>

          <div className="bg-white rounded-xl p-6 text-center shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-purple-600">4.8</div>
            <div className="text-gray-600 text-sm">Average Rating</div>
          </div>

          <div className="bg-white rounded-xl p-6 text-center shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-orange-600">100%</div>
            <div className="text-gray-600 text-sm">Completion Rate</div>
          </div>
        </div>

        {/* Course List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
          {highlightedCourses.map((course) => (
            <CourseCard key={course} name={course} icon={courseIcons[course]} />
          ))}
        </div>

        {/* Empty State */}
        {highlightedCourses.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Coming Soon!
            </h3>
            <p className="text-gray-500">New courses are being added.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaxilaLibrary;
