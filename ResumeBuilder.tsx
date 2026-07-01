import { useState } from "react";
import { FileText, Plus, Trash2, Printer, CheckCircle, RefreshCw, Layers } from "lucide-react";

interface ResumeBuilderProps {
  onSyncWithProfile?: (resumeText: string) => void;
  onSendToATS?: (resumeText: string) => void;
}

export default function ResumeBuilder({ onSyncWithProfile, onSendToATS }: ResumeBuilderProps) {
  const [name, setName] = useState("Rekha Soni");
  const [headline, setHeadline] = useState("Junior Fullstack Developer");
  const [email, setEmail] = useState("rekha.soni@email.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [location, setLocation] = useState("Bengaluru, Karnataka");
  const [skills, setSkills] = useState("React, TypeScript, Tailwind CSS, Node.js, SQL, Git");
  const [experience, setExperience] = useState([
    {
      role: "Frontend Developer Intern",
      company: "Tech Mahindra",
      duration: "Dec 2025 - Present",
      desc: "Designed and engineered client dashboards using React and Tailwind CSS. Optimised API routing and decreased page load speeds by 22%."
    }
  ]);
  const [education, setEducation] = useState([
    {
      degree: "B.Tech in Computer Science & Engineering",
      school: "VTU Bengaluru",
      year: "2022 - 2026"
    }
  ]);
  const [template, setTemplate] = useState<"modern" | "classic" | "minimal">("modern");
  const [syncSuccess, setSyncSuccess] = useState(false);

  const handleAddExperience = () => {
    setExperience([...experience, { role: "", company: "", duration: "", desc: "" }]);
  };

  const handleRemoveExperience = (index: number) => {
    setExperience(experience.filter((_, i) => i !== index));
  };

  const handleUpdateExperience = (index: number, key: string, val: string) => {
    const updated = [...experience];
    updated[index] = { ...updated[index], [key]: val };
    setExperience(updated);
  };

  const handleAddEducation = () => {
    setEducation([...education, { degree: "", school: "", year: "" }]);
  };

  const handleRemoveEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const handleUpdateEducation = (index: number, key: string, val: string) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [key]: val };
    setEducation(updated);
  };

  // Compile entire resume into single string representation
  const generateResumeText = () => {
    let expStr = experience.map(exp => `${exp.role} at ${exp.company} (${exp.duration})\n- ${exp.desc}`).join("\n\n");
    let eduStr = education.map(edu => `${edu.degree} - ${edu.school} (${edu.year})`).join("\n");
    return `${name}\n${headline}\n${email} | ${phone} | ${location}\n\nTECHNICAL SKILLS\n${skills}\n\nWORK EXPERIENCE\n${expStr}\n\nEDUCATION\n${eduStr}`;
  };

  const handleSyncClick = () => {
    const text = generateResumeText();
    if (onSyncWithProfile) {
      onSyncWithProfile(text);
      setSyncSuccess(true);
      setTimeout(() => setSyncSuccess(false), 2000);
    }
  };

  const handleATSClick = () => {
    const text = generateResumeText();
    if (onSendToATS) {
      onSendToATS(text);
    }
  };

  return (
    <div id="resume-builder" className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      {/* Editor Panel */}
      <div className="xl:col-span-5 space-y-6">
        <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-4">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-white">Visual Resume Workspace</h3>
              <p className="text-gray-400 text-xs">Fill out your details to assemble a clean startup template.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-mono text-gray-400 block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 px-3 text-sm"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-mono text-gray-400 block mb-1">Professional Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 px-3 text-sm"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-mono text-gray-400 block mb-1">Location (City, State)</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 px-3 text-sm"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-mono text-gray-400 block mb-1">Technical Skills (Comma Separated)</label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 px-3 text-sm"
              />
            </div>
          </div>

          {/* Work Experience Sections */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Professional Experience</span>
              <button
                onClick={handleAddExperience}
                className="flex items-center space-x-1 text-xs text-indigo-400 hover:text-white transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> <span>Add</span>
              </button>
            </div>

            {experience.map((exp, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 relative">
                <button
                  onClick={() => handleRemoveExperience(idx)}
                  className="absolute top-2 right-2 text-gray-500 hover:text-red-400 p-1 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">Role / Position</label>
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => handleUpdateExperience(idx, "role", e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-1.5 text-xs"
                      placeholder="e.g. Intern"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">Company Name</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => handleUpdateExperience(idx, "company", e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-1.5 text-xs"
                      placeholder="e.g. TCS"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">Duration</label>
                    <input
                      type="text"
                      value={exp.duration}
                      onChange={(e) => handleUpdateExperience(idx, "duration", e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-1.5 text-xs"
                      placeholder="e.g. Jan 2026 - Present"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">Description / Achievements</label>
                    <textarea
                      value={exp.desc}
                      onChange={(e) => handleUpdateExperience(idx, "desc", e.target.value)}
                      className="w-full h-16 bg-white/5 border border-white/10 text-white rounded-lg p-2 text-xs resize-none"
                      placeholder="List key tasks and achievements..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Sections */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Education</span>
              <button
                onClick={handleAddEducation}
                className="flex items-center space-x-1 text-xs text-indigo-400 hover:text-white transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> <span>Add</span>
              </button>
            </div>

            {education.map((edu, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 relative">
                <button
                  onClick={() => handleRemoveEducation(idx)}
                  className="absolute top-2 right-2 text-gray-500 hover:text-red-400 p-1 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">Degree / Course</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => handleUpdateEducation(idx, "degree", e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-1.5 text-xs"
                      placeholder="B.Tech Computer Science"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">Year</label>
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) => handleUpdateEducation(idx, "year", e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-1.5 text-xs"
                      placeholder="2022-2026"
                    />
                  </div>
                  <div className="col-span-3">
                    <label className="text-[10px] font-mono text-gray-400 block mb-0.5">School / College</label>
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => handleUpdateEducation(idx, "school", e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-lg p-1.5 text-xs"
                      placeholder="e.g. IIT Madras"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <button
              onClick={handleSyncClick}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1.5"
            >
              {syncSuccess ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Synced!</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sync with Luxora Profile</span>
                </>
              )}
            </button>
            <button
              onClick={handleATSClick}
              className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-indigo-300 text-xs font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1.5"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Analyze generated draft via ATS Score tool</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="xl:col-span-7 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Aesthetic Live Template</span>
          <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-full border border-white/5">
            <button
              onClick={() => setTemplate("modern")}
              className={`text-[10px] px-2.5 py-1 rounded-full font-medium transition-colors ${
                template === "modern" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Tech Blue
            </button>
            <button
              onClick={() => setTemplate("minimal")}
              className={`text-[10px] px-2.5 py-1 rounded-full font-medium transition-colors ${
                template === "minimal" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Minimal Stark
            </button>
            <button
              onClick={() => setTemplate("classic")}
              className={`text-[10px] px-2.5 py-1 rounded-full font-medium transition-colors ${
                template === "classic" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Warm Slate
            </button>
          </div>
        </div>

        {/* The PDF Document Box */}
        <div className="p-8 rounded-3xl bg-white text-gray-900 shadow-2xl relative min-h-[700px] flex flex-col justify-between font-sans">
          {/* Top colored accent line if modern */}
          {template === "modern" && <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600 rounded-t-3xl"></div>}
          {template === "classic" && <div className="absolute top-0 left-0 w-full h-2 bg-amber-700 rounded-t-3xl"></div>}

          <div>
            {/* Header section */}
            <div className={`border-b pb-4 ${template === "minimal" ? "border-black text-left" : "border-gray-200"}`}>
              <h1 className="text-2xl font-bold tracking-tight font-display">{name || "Your Name"}</h1>
              <p className={`text-sm ${template === "modern" ? "text-indigo-600 font-semibold" : "text-gray-600"}`}>
                {headline || "Your Dream Headline"}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-500 mt-2 font-mono">
                {email && <span>{email}</span>}
                {phone && <span>{phone}</span>}
                {location && <span>{location}</span>}
              </div>
            </div>

            {/* Skills */}
            <div className="py-4">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-gray-400 mb-1.5">Technical Skills</h2>
              <p className="text-xs text-gray-800 leading-relaxed font-sans">{skills || "React, TypeScript, CSS..."}</p>
            </div>

            {/* Experience */}
            <div className="py-4 border-t border-gray-100">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-gray-400 mb-3">Professional Experience</h2>
              <div className="space-y-4">
                {experience.map((exp, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-900">{exp.role || "Role Position"}</span>
                      <span className="text-gray-500 font-mono text-[10px]">{exp.duration || "Duration"}</span>
                    </div>
                    <p className="text-[11px] text-indigo-600 font-semibold">{exp.company || "Company Name"}</p>
                    <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">{exp.desc || "Responsibility metrics..."}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="py-4 border-t border-gray-100">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-gray-400 mb-3">Education</h2>
              <div className="space-y-3">
                {education.map((edu, i) => (
                  <div key={i} className="flex items-start justify-between text-xs">
                    <div>
                      <p className="font-bold text-gray-900">{edu.degree || "Degree Core"}</p>
                      <p className="text-[11px] text-gray-600">{edu.school || "School"}</p>
                    </div>
                    <span className="text-gray-500 font-mono text-[10px]">{edu.year || "Year"}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[10px] text-gray-400 text-center border-t border-gray-100 pt-4 font-mono">
            Assembled securely by Luxora AI Career Operating System.
          </div>
        </div>
      </div>
    </div>
  );
}
