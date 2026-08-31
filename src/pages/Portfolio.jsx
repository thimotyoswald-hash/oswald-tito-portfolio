import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { projects, categories } from '../data/projectsData'
import { useState } from 'react'

export default function Portfolio() {
  const { isDark } = useTheme()
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold mb-4 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            My Portfolio
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            A curated collection of projects spanning web development, data analysis, 
            and creative campaigns. Click any project for a detailed case study.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/25'
                  : isDark
                    ? 'bg-dark-surface text-dark-text hover:bg-dark-surface-alt border border-dark-border'
                    : 'bg-surface-alt text-text-muted hover:bg-white border border-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/portfolio/${project.id}`}
              className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                isDark
                  ? 'bg-dark-surface border-dark-border hover:border-primary/30'
                  : 'bg-white border-border hover:border-primary/30'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className={`text-xs font-medium uppercase tracking-wider mb-2 ${
                  isDark ? 'text-primary-light' : 'text-primary'
                }`}>
                  {project.category}
                </div>
                <h3 className={`font-heading font-semibold text-lg mb-3 ${
                  isDark ? 'text-dark-text-heading' : 'text-text-heading'
                }`}>
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-full ${
                        isDark
                          ? 'bg-dark-bg text-dark-text-muted'
                          : 'bg-surface-alt text-text-muted'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  isDark ? 'text-primary-light' : 'text-primary'
                }`}>
                  View Case Study
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className={isDark ? 'text-dark-text-muted' : 'text-text-muted'}>
              No projects in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
