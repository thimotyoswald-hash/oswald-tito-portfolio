import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, FileText, Code2, Package, CheckSquare, ExternalLink } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { resources, resourceCategories } from '../data/resourcesData'

const categoryIcons = {
  Templates: Package,
  Snippets: Code2,
  Checklists: CheckSquare,
}

export default function Resources() {
  const { isDark } = useTheme()
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? resources
    : resources.filter(r => r.category === activeCategory)

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold mb-4 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            Free Resources
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            Downloadable templates, code snippets, and checklists to boost your workflow.
            All free — just grab and use.
          </p>
        </div>

        {/* Stats */}
        <div className={`flex flex-wrap justify-center gap-6 mb-12 p-6 rounded-2xl border ${
          isDark ? 'bg-dark-surface border-dark-border' : 'bg-surface-alt border-border'
        }`}>
          {[
            { icon: Package, label: 'Templates', count: resources.filter(r => r.category === 'Templates').length },
            { icon: Code2, label: 'Snippets', count: resources.filter(r => r.category === 'Snippets').length },
            { icon: CheckSquare, label: 'Checklists', count: resources.filter(r => r.category === 'Checklists').length },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isDark ? 'bg-primary/15' : 'bg-primary/10'}`}>
                <stat.icon className={isDark ? 'text-primary-light' : 'text-primary'} size={18} />
              </div>
              <div>
                <div className={`font-heading font-semibold text-lg ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                  {stat.count}
                </div>
                <div className={`text-xs ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {resourceCategories.map((cat) => (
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

        {/* Resources Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((resource) => {
            const IconComponent = categoryIcons[resource.category] || FileText
            return (
              <div
                key={resource.id}
                className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isDark
                    ? 'bg-dark-surface border-dark-border hover:border-primary/30'
                    : 'bg-white border-border hover:border-primary/30'
                }`}
              >
                {/* Icon & Category */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{resource.icon}</div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 ${
                    isDark
                      ? 'bg-primary/15 text-primary-light'
                      : 'bg-primary/10 text-primary'
                  }`}>
                    <IconComponent size={12} />
                    {resource.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className={`font-heading font-semibold text-lg mb-2 ${
                  isDark ? 'text-dark-text-heading' : 'text-text-heading'
                }`}>
                  {resource.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-dark-text' : 'text-text'}`}>
                  {resource.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {resource.tags.map((tag) => (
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

                {/* Footer */}
                <div className={`flex items-center justify-between pt-4 border-t ${
                  isDark ? 'border-dark-border' : 'border-border'
                }`}>
                  <div className={`flex items-center gap-3 text-xs ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                    <span className="flex items-center gap-1">
                      <FileText size={12} />
                      {resource.type}
                    </span>
                    <span>{resource.size}</span>
                    <span>{resource.downloads} downloads</span>
                  </div>
                </div>

                {/* Download Button */}
                <button
                  className={`w-full mt-4 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isDark
                      ? 'bg-dark-bg text-primary-light hover:bg-primary/15 border border-dark-border'
                      : 'bg-surface-alt text-primary hover:bg-primary/10 border border-border'
                  }`}
                >
                  <Download size={16} />
                  Download Free
                </button>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className={isDark ? 'text-dark-text-muted' : 'text-text-muted'}>
              No resources in this category yet.
            </p>
          </div>
        )}

        {/* CTA */}
        <div className={`mt-16 p-8 rounded-2xl border text-center ${
          isDark ? 'bg-dark-surface border-dark-border' : 'bg-surface-alt border-border'
        }`}>
          <h3 className={`font-heading text-xl font-bold mb-3 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            Want a custom resource?
          </h3>
          <p className={`text-sm mb-6 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            Have a specific template, snippet, or checklist in mind? Let me know and I'll build it.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            Request a Resource
            <ExternalLink size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
