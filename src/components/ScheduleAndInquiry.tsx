'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, GraduationCap, Mail, MessageSquare, Send, Youtube } from 'lucide-react';
import { CHANNEL_INFO } from '@/data/channel';
import { TEACHERS } from '@/data/teachers';

const WEEKLY_SCHEDULE = [
  {
    day: 'Monday & Thursday',
    subject: 'Mathematics (Algebra & Geometry)',
    teacher: 'Kahnu Sir',
    medium: 'Odia / English',
    slot: 'Evening Batch & YouTube Upload',
  },
  {
    day: 'Tuesday & Friday',
    subject: 'Life Science (Posana & Chapters)',
    teacher: 'Abinash Sir',
    medium: 'Odia / English',
    slot: 'Evening Batch & YouTube Upload',
  },
  {
    day: 'Wednesday',
    subject: 'Physical Science (Reactions & Equations)',
    teacher: 'Kahnu Sir',
    medium: 'Odia / English',
    slot: 'Concept & Numericals Session',
  },
  {
    day: 'Saturday',
    subject: 'Geography & History + English Grammar',
    teacher: 'Swapna Sankar Sir & Naran Sir',
    medium: 'Odia / English',
    slot: 'Shorts Revision & Grammar Drill',
  },
  {
    day: 'Sunday',
    subject: 'Weekly Mock Test & Doubt Clinic',
    teacher: 'Nirbhaya Sir & All Faculty',
    medium: 'BSE Odisha Pattern',
    slot: 'Full Test Analysis & Mentorship',
  },
];

export default function ScheduleAndInquiry() {
  const [studentName, setStudentName] = useState('');
  const [classLevel, setClassLevel] = useState('Class 10 (BSE Odisha)');
  const [teacherPref, setTeacherPref] = useState('Any / All Subjects');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="admission" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Weekly Study Schedule */}
      <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] p-5 sm:p-6 shadow-yt-card dark:shadow-yt-card-dark space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-600 dark:text-red-400">
              <Calendar className="w-3.5 h-3.5" />
              Class 10 Study Roadmap
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-neutral-900 dark:text-white">
              Weekly Subject &amp; Faculty Schedule
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
              Structured coverage for BSE Odisha Matric students with classroom mentorship and regular YouTube revisions.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {WEEKLY_SCHEDULE.map((row) => (
            <div
              key={row.day}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-neutral-50 dark:bg-[#212121] border border-neutral-200/70 dark:border-[#2c2c2c]"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wide">
                    {row.day}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-200/80 dark:bg-[#2e2e2e] text-neutral-700 dark:text-neutral-300">
                    {row.medium}
                  </span>
                </div>
                <p className="text-sm font-bold text-neutral-900 dark:text-white">{row.subject}</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Faculty: <strong className="text-neutral-800 dark:text-neutral-200">{row.teacher}</strong>
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 shrink-0">
                <Clock className="w-3.5 h-3.5 text-red-500" />
                {row.slot}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Student Inquiry / Doubt Form */}
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] p-5 sm:p-6 shadow-yt-card dark:shadow-yt-card-dark space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <GraduationCap className="w-3.5 h-3.5" />
            Admissions &amp; Doubt Desk
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-neutral-900 dark:text-white">
            Ask a Doubt or Join Tuition Batch
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            Have a question on Sarala Saha Samikarana, Posana, or upcoming batches? Send your inquiry below.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">
              <CheckCircle2 className="w-5 h-5" />
              Inquiry Recorded!
            </div>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Thank you, <strong>{studentName}</strong>! Your note for{' '}
              <strong>{teacherPref}</strong> ({classLevel}) has been prepared.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={CHANNEL_INFO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
                Visit YouTube Channel
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-neutral-200 dark:bg-[#2a2a2a] text-neutral-800 dark:text-neutral-200"
              >
                Send Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label htmlFor="student-name" className="block text-xs font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                Student Name *
              </label>
              <input
                id="student-name"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-neutral-50 dark:bg-[#212121] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="class-level" className="block text-xs font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  Class / Board
                </label>
                <select
                  id="class-level"
                  value={classLevel}
                  onChange={(e) => setClassLevel(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm bg-neutral-50 dark:bg-[#212121] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option>Class 10 (BSE Odisha)</option>
                  <option>Class 9 (BSE Odisha)</option>
                  <option>Class 8 Foundation</option>
                </select>
              </div>

              <div>
                <label htmlFor="teacher-pref" className="block text-xs font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                  Select Teacher
                </label>
                <select
                  id="teacher-pref"
                  value={teacherPref}
                  onChange={(e) => setTeacherPref(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm bg-neutral-50 dark:bg-[#212121] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option>Any / All Subjects</option>
                  {TEACHERS.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name} ({t.subjects[0]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-input" className="block text-xs font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                Phone or Email (Optional)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                <input
                  id="contact-input"
                  type="text"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="Parent mobile or student email"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm bg-neutral-50 dark:bg-[#212121] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="doubt-message" className="block text-xs font-semibold mb-1 text-neutral-700 dark:text-neutral-300">
                Your Doubt or Batch Inquiry *
              </label>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                <textarea
                  id="doubt-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your chapter question, topic request for YouTube, or tuition timing inquiry..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm bg-neutral-50 dark:bg-[#212121] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/20 transition-colors"
            >
              <Send className="w-4 h-4" />
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
