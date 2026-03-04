import resumeData from "@/data/resume.json";

export default function PrintResume() {
  const { basics, work, education, skills, projects } = resumeData;

  return (
    <div className="hidden print:block bg-white text-black p-8 max-w-[210mm] mx-auto">
      <header className="border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-wide">{basics.name}</h1>
        <p className="text-lg text-gray-600 mt-1">{basics.label}</p>
        <div className="flex flex-wrap gap-4 text-sm mt-3 text-gray-600">
          <span>{basics.phone}</span>
          <span>{basics.email}</span>
          {basics.location.city && <span>{basics.location.city}, {basics.location.countryCode}</span>}
        </div>
      </header>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Professional Summary</h2>
        <p className="text-sm leading-relaxed text-gray-700">{basics.summary}</p>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Technical Skills</h2>
        <div className="grid grid-cols-1 gap-2 text-sm">
          {skills.map((skill, index) => (
            <div key={index} className="flex">
              <span className="font-semibold w-40 flex-shrink-0">{skill.name}:</span>
              <span className="text-gray-700">{skill.keywords.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Work Experience</h2>
        <div className="space-y-4">
          {work.map((job, index) => (
            <div key={index}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-md">{job.name}</h3>
                <span className="text-sm text-gray-600">{job.startDate} – {job.endDate}</span>
              </div>
              <p className="text-sm font-semibold italic mb-2">{job.position}</p>
              <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-gray-700">
                {job.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Projects</h2>
        <div className="space-y-4">
          {projects.map((project, index) => (
            <div key={index}>
              <h3 className="font-bold text-md mb-1">{project.name}</h3>
              <p className="text-xs text-gray-500 mb-2 italic">{project.description}</p>
              <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-gray-700">
                {project.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Education</h2>
        {education.map((edu, index) => (
          <div key={index} className="flex justify-between items-baseline">
            <div>
              <h3 className="font-bold text-md">{edu.institution}</h3>
              <p className="text-sm text-gray-700">{edu.studyType} ({edu.area})</p>
            </div>
            <span className="text-sm text-gray-600">{edu.startDate} – {edu.endDate}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
