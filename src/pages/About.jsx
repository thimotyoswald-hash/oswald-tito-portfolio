import { Download, Briefcase, GraduationCap, Code2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { skills, experience, education } from '../data/aboutData'
import fotoSelfi from '../assets/foto-selfi.jpeg'
import fotoBlur from '../assets/foto-blur.png'

export default function About() {
  const { isDark } = useTheme()

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold mb-4 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            About Me
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            The person behind the pixels and code.
          </p>
        </div>

        {/* Profile + Story */}
        <div className="grid lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className={`w-full aspect-square rounded-3xl overflow-hidden mb-6 border ${
                isDark ? 'border-dark-border' : 'border-border'
              }`}>
                <img
                  src={fotoSelfi}
                  alt="Oswald Tito"
                  className="w-full h-full object-cover"
                />
              </div>
              <a
                href="#"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
              >
                <Download size={18} />
                Download CV (PDF)
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className={`font-heading text-2xl font-bold mb-6 ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              My Story
            </h2>
            <div className={`space-y-4 text-base leading-relaxed ${isDark ? 'text-dark-text' : 'text-text'}`}>
              <p>
                I'm a full-stack developer and designer with a passion for creating digital experiences 
                that are both beautiful and functional. Over the past 5+ years, I've had the privilege 
                of working with startups, agencies, and enterprise companies across various industries.
              </p>
              <p>
                My journey began with a fascination for how technology can solve real-world problems. 
                What started as curiosity about how websites work evolved into a deep expertise in 
                modern web technologies, user experience design, and data-driven development.
              </p>
              <p>
                I believe that great software sits at the intersection of technical excellence and 
                human empathy. Every line of code I write, every interface I design, is guided by 
                a commitment to creating something that genuinely improves people's lives.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new design tools, contributing to 
                open-source projects, or sharing insights through my blog about the latest 
                trends in web development and design.
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-primary/15' : 'bg-primary/10'}`}>
              <Code2 className={isDark ? 'text-primary-light' : 'text-primary'} size={20} />
            </div>
            <h2 className={`font-heading text-2xl font-bold ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              Skills & Expertise
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className={`p-4 rounded-xl border ${
                  isDark ? 'bg-dark-surface border-dark-border' : 'bg-white border-border'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-sm font-medium ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                    {skill.name}
                  </span>
                  <span className={`text-xs font-mono ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                    {skill.level}%
                  </span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-bg' : 'bg-surface-alt'}`}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-primary/15' : 'bg-primary/10'}`}>
              <Briefcase className={isDark ? 'text-primary-light' : 'text-primary'} size={20} />
            </div>
            <h2 className={`font-heading text-2xl font-bold ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              Experience
            </h2>
          </div>

          <div className="space-y-4">
            {experience.map((exp, i) => (
              <div
                key={i}
                className={`relative pl-8 pb-8 border-l-2 last:pb-0 ${
                  isDark ? 'border-dark-border' : 'border-border'
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${
                  isDark
                    ? 'bg-dark-bg border-primary'
                    : 'bg-white border-primary'
                }`} />

                <div className={`text-xs font-mono mb-1 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                  {exp.year}
                </div>
                <h3 className={`font-heading font-semibold text-lg ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                  {exp.role}
                </h3>
                <div className={`text-sm font-medium mb-2 ${isDark ? 'text-primary-light' : 'text-primary'}`}>
                  {exp.company}
                </div>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-dark-text' : 'text-text'}`}>
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-primary/15' : 'bg-primary/10'}`}>
              <GraduationCap className={isDark ? 'text-primary-light' : 'text-primary'} size={20} />
            </div>
            <h2 className={`font-heading text-2xl font-bold ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              Education
            </h2>
          </div>

          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl border ${
                  isDark ? 'bg-dark-surface border-dark-border' : 'bg-white border-border'
                }`}
              >
                <div className={`text-xs font-mono mb-1 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                  {edu.year}
                </div>
                <h3 className={`font-heading font-semibold text-lg ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                  {edu.degree}
                </h3>
                <div className={`text-sm font-medium mb-2 ${isDark ? 'text-primary-light' : 'text-primary'}`}>
                  {edu.school}
                </div>
                <p className={`text-sm ${isDark ? 'text-dark-text' : 'text-text'}`}>
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
