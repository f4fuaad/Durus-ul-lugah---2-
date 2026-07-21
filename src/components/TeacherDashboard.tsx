import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Trophy,
  BookOpen,
  PlusCircle,
  RotateCcw,
  Sparkles,
  BarChart2,
  TrendingUp,
  Award,
  Search,
  UserCheck,
  CheckCircle,
  HelpCircle,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { LESSONS } from '../data/lessons';

interface StudentRecord {
  id: string;
  name: string;
  masteredWordIds: string[];
  quizScores: Record<number, number>; // lessonId -> score
  examHighScores: Record<string, number>; // level -> score
  lastActive: string;
}

interface TeacherDashboardProps {
  teacherName: string;
  onLogout: () => void;
}

export default function TeacherDashboard({ teacherName, onLogout }: TeacherDashboardProps) {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);

  // Load students from registry or load default mock students on first view
  useEffect(() => {
    const saved = localStorage.getItem('madinah_students_registry');
    if (saved) {
      setStudents(JSON.parse(saved));
    } else {
      loadMockStudents();
    }
  }, []);

  const saveStudents = (updatedList: StudentRecord[]) => {
    setStudents(updatedList);
    localStorage.setItem('madinah_students_registry', JSON.stringify(updatedList));
  };

  const loadMockStudents = () => {
    const mockStudents: StudentRecord[] = [
      {
        id: 'STD-101',
        name: 'Yusuf Al-Farooq',
        masteredWordIds: ['v_l1_1', 'v_l1_2', 'v_l1_3', 'v_l2_1', 'v_l2_2', 'v_l3_1'],
        quizScores: { 1: 5, 2: 4, 3: 5 },
        examHighScores: { easy: 10, moderate: 8, hard: 6 },
        lastActive: 'Today, 2:14 PM'
      },
      {
        id: 'STD-102',
        name: 'Amina Mansoor',
        masteredWordIds: ['v_l1_1', 'v_l1_2', 'v_l2_1', 'v_l3_1', 'v_l3_2'],
        quizScores: { 1: 5, 2: 5, 3: 4 },
        examHighScores: { easy: 9, moderate: 9, hard: 7 },
        lastActive: 'Today, 10:45 AM'
      },
      {
        id: 'STD-103',
        name: 'Ibrahim Al-Hussein',
        masteredWordIds: ['v_l1_1', 'v_l2_1'],
        quizScores: { 1: 4, 2: 3 },
        examHighScores: { easy: 7, moderate: 5 },
        lastActive: 'Yesterday, 4:10 PM'
      },
      {
        id: 'STD-104',
        name: 'Fatima Al-Zahra',
        masteredWordIds: ['v_l1_1', 'v_l1_2', 'v_l1_3', 'v_l2_1', 'v_l2_2', 'v_l2_3', 'v_l3_1', 'v_l3_2', 'v_l3_3'],
        quizScores: { 1: 5, 2: 5, 3: 5 },
        examHighScores: { easy: 10, moderate: 10, hard: 9 },
        lastActive: '2 days ago'
      }
    ];
    saveStudents(mockStudents);
  };

  const handleResetRegistry = () => {
    if (window.confirm('Are you sure you want to reset all student logs to original demo data?')) {
      loadMockStudents();
      setSelectedStudent(null);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete ALL students in this classroom?')) {
      saveStudents([]);
      setSelectedStudent(null);
    }
  };

  const handleCreateMockStudent = () => {
    const firstNames = ['Zayd', 'Umar', 'Aisha', 'Bilal', 'Maryam', 'Hamzah', 'Safiyyah'];
    const lastNames = ['Siddique', 'Khattab', 'Ansari', 'Qurashi', 'Ghazali', 'Rabbani'];
    const randomName = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${
      lastNames[Math.floor(Math.random() * lastNames.length)]
    }`;
    const randomId = `STD-${Math.floor(100 + Math.random() * 900)}`;

    const newStudent: StudentRecord = {
      id: randomId,
      name: randomName,
      masteredWordIds: Array.from({ length: Math.floor(Math.random() * 8) }, (_, i) => `mock_v_${i}`),
      quizScores: {
        1: Math.floor(3 + Math.random() * 3),
        2: Math.floor(2 + Math.random() * 4),
        3: Math.floor(2 + Math.random() * 4)
      },
      examHighScores: {
        easy: Math.floor(6 + Math.random() * 5),
        moderate: Math.floor(4 + Math.random() * 7),
        hard: Math.floor(3 + Math.random() * 7)
      },
      lastActive: 'Just registered'
    };

    saveStudents([...students, newStudent]);
  };

  // Compute classroom global stats
  const totalStudents = students.length;
  const avgQuizScore = totalStudents
    ? (
        students.reduce((acc: number, s) => {
          const scores = Object.values(s.quizScores) as number[];
          return acc + (scores.length ? scores.reduce((sum: number, v: number) => sum + v, 0) / scores.length : 0);
        }, 0) / totalStudents
      ).toFixed(1)
    : '0';

  const avgExamScore = totalStudents
    ? (
        students.reduce((acc: number, s) => {
          const scores = Object.values(s.examHighScores) as number[];
          return acc + (scores.length ? scores.reduce((sum: number, v: number) => sum + v, 0) / scores.length : 0);
        }, 0) / totalStudents
      ).toFixed(1)
    : '0';

  const totalMasteredVocab = students.reduce((acc, s) => acc + s.masteredWordIds.length, 0);

  // Filtered Students
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-1 text-slate-100">
      {/* Teacher Top Welcome Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center shrink-0">
              <GraduationCap className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <span className="bg-amber-500/10 text-amber-400 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded border border-amber-500/20">
                Ustadh Portal (مُدَرِّس)
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                Ahlan wa Sahlan, {teacherName}
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Review your classroom's grammar records, monitor levels 1-3 exam metrics, and manage your students.
              </p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="self-start sm:self-center bg-slate-950 hover:bg-rose-950/20 text-xs text-slate-400 hover:text-rose-400 px-4 py-2.5 rounded-xl border border-slate-850 hover:border-rose-900/30 transition flex items-center gap-2 font-semibold"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Classroom Global Analytics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative overflow-hidden shadow">
          <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Total Class Enrolled</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{totalStudents}</span>
            <span className="text-xs text-slate-400">Students</span>
          </div>
          <Users className="absolute bottom-4 right-4 w-10 h-10 text-slate-800/40 pointer-events-none" />
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative overflow-hidden shadow">
          <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Avg Practice Score</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-400">{avgQuizScore}</span>
            <span className="text-xs text-slate-400">/ 5 points</span>
          </div>
          <CheckCircle className="absolute bottom-4 right-4 w-10 h-10 text-emerald-950/20 pointer-events-none" />
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative overflow-hidden shadow">
          <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Avg Exam Grade</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-400">{avgExamScore}</span>
            <span className="text-xs text-slate-400">/ 10 points</span>
          </div>
          <Award className="absolute bottom-4 right-4 w-10 h-10 text-amber-950/20 pointer-events-none" />
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative overflow-hidden shadow">
          <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Vocab Masteries</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-blue-400">{totalMasteredVocab}</span>
            <span className="text-xs text-slate-400">Words Total</span>
          </div>
          <BookOpen className="absolute bottom-4 right-4 w-10 h-10 text-blue-950/20 pointer-events-none" />
        </div>
      </div>

      {/* Main Grid: Student Gradebook vs Student Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Gradebook Table */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" /> Student Ledger & Gradebook
              </h3>
              
              {/* Quick Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCreateMockStudent}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition"
                >
                  <PlusCircle className="w-4 h-4" /> Add Student
                </button>
                <button
                  onClick={handleResetRegistry}
                  title="Reload default demo dataset"
                  className="bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-slate-200 p-2 rounded-xl border border-slate-850 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleClearAll}
                  title="Wipe Student Registry"
                  className="bg-slate-950 hover:bg-rose-950/20 text-rose-500 p-2 rounded-xl border border-slate-850 hover:border-rose-900/30 transition"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Search Input bar */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search students by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 pl-11 pr-4 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            {/* Table layout */}
            <div className="overflow-x-auto rounded-xl border border-slate-850">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-950 text-slate-400 border-b border-slate-850 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4">ID</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4 text-center">Quizzes Passed</th>
                    <th className="p-4 text-center">Exam Levels</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850 bg-slate-950/30">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">
                        No active student records found. Add student registry entries or load demo class data.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => {
                      const completedQuizzesCount = Object.keys(student.quizScores).length;
                      const hasEasy = student.examHighScores.easy !== undefined;
                      const hasMod = student.examHighScores.moderate !== undefined;
                      const hasHard = student.examHighScores.hard !== undefined;

                      return (
                        <tr
                          key={student.id}
                          onClick={() => setSelectedStudent(student)}
                          className={`hover:bg-slate-850/40 cursor-pointer transition-all ${
                            selectedStudent?.id === student.id ? 'bg-slate-850/80 border-l-2 border-l-emerald-500' : ''
                          }`}
                        >
                          <td className="p-4 font-mono font-bold text-slate-400">{student.id}</td>
                          <td className="p-4 font-bold text-slate-200">{student.name}</td>
                          <td className="p-4 text-center">
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded-full font-bold">
                              {completedQuizzesCount} / 3
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex justify-center gap-1">
                              <span
                                className={`w-2.5 h-2.5 rounded-full ${
                                  hasEasy ? 'bg-emerald-500' : 'bg-slate-800'
                                }`}
                                title="Easy Level"
                              />
                              <span
                                className={`w-2.5 h-2.5 rounded-full ${
                                  hasMod ? 'bg-blue-500' : 'bg-slate-800'
                                }`}
                                title="Moderate Level"
                              />
                              <span
                                className={`w-2.5 h-2.5 rounded-full ${
                                  hasHard ? 'bg-amber-500' : 'bg-slate-800'
                                }`}
                                title="Hard Level"
                              />
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <button className="text-[11px] text-emerald-400 hover:text-emerald-300 font-bold hover:underline">
                              Inspect Report
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Student Details Academic Card */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedStudent ? (
              <motion.div
                key={selectedStudent.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6"
              >
                {/* Header card details */}
                <div className="border-b border-slate-800 pb-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-400 font-bold bg-slate-950 px-2 py-1 rounded">
                      {selectedStudent.id}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest">
                      {selectedStudent.lastActive}
                    </span>
                  </div>
                  <h4 className="text-lg font-black text-white">{selectedStudent.name}</h4>
                  <p className="text-xs text-slate-400">Class Record Analysis Report</p>
                </div>

                {/* Vocab mastery indicator */}
                <div className="space-y-2.5">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vocabulary Study</h5>
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-200">Words Mastered</p>
                      <p className="text-[10px] text-slate-500">Book 2 glossary items</p>
                    </div>
                    <span className="text-xl font-bold font-mono text-emerald-400">
                      {selectedStudent.masteredWordIds.length}
                    </span>
                  </div>
                </div>

                {/* Lesson practice scores */}
                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lesson Practice Scores</h5>
                  <div className="space-y-2">
                    {LESSONS.map((l) => {
                      const score = selectedStudent.quizScores[l.id];
                      return (
                        <div key={l.id} className="bg-slate-950 border border-slate-850 p-3 rounded-xl flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-300">Lesson {l.id}: {l.titleEnglish.split(' ')[0]}</span>
                          <span className={`font-mono font-bold ${score !== undefined ? 'text-emerald-400' : 'text-slate-600'}`}>
                            {score !== undefined ? `${score} / 5` : 'Not Attempted'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Multi-level exam reports */}
                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Multi-Level Exams</h5>
                  <div className="space-y-2">
                    {['easy', 'moderate', 'hard'].map((level) => {
                      const score = selectedStudent.examHighScores[level];
                      let levelColor = 'bg-emerald-500';
                      let textColor = 'text-emerald-400';
                      if (level === 'moderate') {
                        levelColor = 'bg-blue-500';
                        textColor = 'text-blue-400';
                      } else if (level === 'hard') {
                        levelColor = 'bg-amber-500';
                        textColor = 'text-amber-400';
                      }

                      return (
                        <div key={level} className="bg-slate-950 border border-slate-850 p-3 rounded-xl space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className={`font-bold capitalize ${textColor}`}>{level} Level</span>
                            <span className="font-mono font-bold text-slate-200">
                              {score !== undefined ? `${score} / 10` : 'Not Started'}
                            </span>
                          </div>
                          {score !== undefined && (
                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${levelColor}`} style={{ width: `${score * 10}%` }} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 text-center text-slate-500 flex flex-col items-center justify-center min-h-[300px] border-dashed">
                <GraduationCap className="w-12 h-12 text-slate-700 mb-3" />
                <p className="text-xs font-semibold">Select a Student</p>
                <p className="text-[11px] text-slate-600 mt-1 max-w-[200px]">
                  Click on any student row in the gradebook table to inspect their complete academic records.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
