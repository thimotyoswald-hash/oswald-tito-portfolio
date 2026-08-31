import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, TrendingUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { projects } from '../data/projectsData'

export default function ProjectDetail() {
  const { id } = useParams()
  const { isDark } = useTheme()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className={`font-heading text-4xl font-bold mb-4 ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
            Project Not Found
          </h1>
          <Link to="/portfolio" className="text-primary hover:text-primary-dark font-medium">
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          to="/portfolio"
          className={`inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors ${
            isDark ? 'text-primary-light hover:text-primary' : 'text-primary hover:text-primary-dark'
          }`}
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className={`text-sm font-medium uppercase tracking-wider mb-3 ${
            isDark ? 'text-primary-light' : 'text-primary'
          }`}>
            {project.category}
          </div>
          <h1 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                  isDark
                    ? 'bg-dark-surface text-dark-text border border-dark-border'
                    : 'bg-surface-alt text-text-muted border border-border'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Cover Image */}
        <div className="rounded-2xl overflow-hidden mb-12 border border-border">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full aspect-video object-cover"
          />
        </div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Problem */}
          <section>
            <h2 className={`font-heading text-2xl font-bold mb-4 ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              The Problem
            </h2>
            <p className={`text-base leading-relaxed ${isDark ? 'text-dark-text' : 'text-text'}`}>
              {project.problem}
            </p>
          </section>

          {/* Solution */}
          <section>
            <h2 className={`font-heading text-2xl font-bold mb-4 ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              The Solution
            </h2>
            <p className={`text-base leading-relaxed ${isDark ? 'text-dark-text' : 'text-text'}`}>
              {project.solution}
            </p>
          </section>

          {/* Impact */}
          <section>
            <h2 className={`font-heading text-2xl font-bold mb-6 ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              Impact & Results
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {project.impact.map((item, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-2xl border text-center ${
                    isDark
                      ? 'bg-dark-surface border-dark-border'
                      : 'bg-surface-alt border-border'
                  }`}
                >
                  <TrendingUp className={`mx-auto mb-2 ${isDark ? 'text-primary-light' : 'text-primary'}`} size={20} />
                  <div className="font-heading text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {item.value}
                  </div>
                  <div className={`text-xs font-medium mt-1 ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                    {item.metric}
                  </div>
                  <div className={`text-xs mt-0.5 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                    {item.description}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className={`mt-16 p-8 rounded-2xl border text-center ${
          isDark ? 'bg-dark-surface border-dark-border' : 'bg-surface-alt border-border'
        }`}>
          <h3 className={`font-heading text-xl font-bold mb-3 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            Interested in working together?
          </h3>
          <p className={`text-sm mb-6 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            Let's discuss how I can help with your next project.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Get in Touch
            <ExternalLink size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
