import { Link } from 'react-router-dom'
import { ArrowRight, Download, Quote, Calendar, Clock, ArrowUpRight, Sparkles } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { projects } from '../data/projectsData'
import { testimonials } from '../data/testimonialsData'
import { blogPosts } from '../data/blogData'
import profileImg from '../assets/foto-selfi.jpeg'
import ScrollReveal from '../components/ScrollReveal'

const metrics = [
  { number: '5+', label: 'Years Experience' },
  { number: '50+', label: 'Projects Delivered' },
  { number: '30+', label: 'Happy Clients' },
  { number: '15+', label: 'Industries Served' },
]

export default function Home() {
  const { isDark } = useTheme()
  const featuredProjects = projects.slice(0, 3)
  const recentPosts = blogPosts.slice(0, 2)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            isDark ? 'bg-primary' : 'bg-primary/30'
          }`} />
          <div className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            isDark ? 'bg-accent' : 'bg-accent/30'
          }`} />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="flex justify-center mb-8">
                <img src={profileImg} alt="Oswald Tito" className="w-24 h-24 rounded-full object-cover border-4 border-primary/30 shadow-lg shadow-primary/20" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 ${
                isDark
                  ? 'bg-primary/15 text-primary-light border border-primary/20'
                  : 'bg-primary/10 text-primary border border-primary/20'
              }`}>
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Available for new opportunities
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h1 className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${
                isDark ? 'text-dark-text-heading' : 'text-text-heading'
              }`}>
                I craft digital{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  experiences
                </span>{' '}
                that drive results
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className={`text-lg sm:text-xl mb-10 leading-relaxed ${
                isDark ? 'text-dark-text' : 'text-text-muted'
              }`}>
                Full-stack developer & designer specializing in high-performance web applications, 
                data-driven interfaces, and brand experiences that convert.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
                >
                  View My Work
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="#"
                  className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                    isDark
                      ? 'bg-dark-surface text-dark-text-heading border border-dark-border hover:border-primary/50'
                      : 'bg-white text-text-heading border border-border hover:border-primary/50'
                  }`}
                >
                  <Download size={18} />
                  Download CV
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className={`py-16 border-y transition-colors ${
        isDark ? 'border-dark-border bg-dark-surface/50' : 'border-border bg-surface-alt'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric, i) => (
              <ScrollReveal key={metric.label} delay={i * 100}>
                <div className="text-center">
                  <div className="font-heading text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {metric.number}
                  </div>
                  <div className={`text-sm mt-1 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                    {metric.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className={`font-heading text-3xl sm:text-4xl font-bold mb-3 ${
                  isDark ? 'text-dark-text-heading' : 'text-text-heading'
                }`}>
                  Featured Work
                </h2>
                <p className={isDark ? 'text-dark-text-muted' : 'text-text-muted'}>
                  A selection of recent projects that showcase my expertise.
                </p>
              </div>
              <Link
                to="/portfolio"
                className={`hidden sm:flex items-center gap-1 text-sm font-medium transition-colors ${
                  isDark ? 'text-primary-light hover:text-primary' : 'text-primary hover:text-primary-dark'
                }`}
              >
                View All
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 150}>
                <Link
                  to={`/portfolio/${project.id}`}
                  className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl block ${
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
                    <h3 className={`font-heading font-semibold text-lg mb-2 ${
                      isDark ? 'text-dark-text-heading' : 'text-text-heading'
                    }`}>
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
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
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 transition-colors ${
        isDark ? 'bg-dark-surface/50' : 'bg-surface-alt'
      }`}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className={`font-heading text-3xl sm:text-4xl font-bold mb-3 ${
                isDark ? 'text-dark-text-heading' : 'text-text-heading'
              }`}>
                What People Say
              </h2>
              <p className={isDark ? 'text-dark-text-muted' : 'text-text-muted'}>
                Feedback from colleagues and clients I've had the pleasure of working with.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className={`p-6 rounded-2xl border transition-colors h-full ${
                  isDark
                    ? 'bg-dark-bg border-dark-border'
                    : 'bg-white border-border'
                }`}>
                  <Quote className={`mb-4 ${isDark ? 'text-primary/30' : 'text-primary/20'}`} size={32} />
                  <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-dark-text' : 'text-text'}`}>
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <div className={`text-sm font-semibold ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                        {t.name}
                      </div>
                      <div className={`text-xs ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Insights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className={`font-heading text-3xl sm:text-4xl font-bold mb-3 ${
                  isDark ? 'text-dark-text-heading' : 'text-text-heading'
                }`}>
                  Recent Insights
                </h2>
                <p className={isDark ? 'text-dark-text-muted' : 'text-text-muted'}>
                  Thoughts on development, design, and the industry.
                </p>
              </div>
              <Link
                to="/blog"
                className={`hidden sm:flex items-center gap-1 text-sm font-medium transition-colors ${
                  isDark ? 'text-primary-light hover:text-primary' : 'text-primary hover:text-primary-dark'
                }`}
              >
                All Articles
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {recentPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 150}>
                <Link
                  to={`/blog/${post.id}`}
                  className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col sm:flex-row ${
                    isDark
                      ? 'bg-dark-surface border-dark-border hover:border-primary/30'
                      : 'bg-white border-border hover:border-primary/30'
                  }`}
                >
                  <div className="sm:w-48 aspect-video sm:aspect-auto overflow-hidden shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-center">
                    <div className={`text-xs font-medium mb-2 ${
                      isDark ? 'text-primary-light' : 'text-primary'
                    }`}>
                      {post.category}
                    </div>
                    <h3 className={`font-heading font-semibold text-base mb-2 ${
                      isDark ? 'text-dark-text-heading' : 'text-text-heading'
                    }`}>
                      {post.title}
                    </h3>
                    <div className={`flex items-center gap-4 text-xs ${
                      isDark ? 'text-dark-text-muted' : 'text-text-muted'
                    }`}>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Teaser */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 transition-colors ${
        isDark ? 'bg-dark-surface/50' : 'bg-surface-alt'
      }`}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                isDark
                  ? 'bg-accent/15 text-accent border border-accent/20'
                  : 'bg-accent/10 text-accent border border-accent/20'
              }`}>
                <Sparkles size={16} />
                Free Downloads
              </div>
              <h2 className={`font-heading text-3xl sm:text-4xl font-bold mb-3 ${
                isDark ? 'text-dark-text-heading' : 'text-text-heading'
              }`}>
                Free Resources
              </h2>
              <p className={`max-w-xl mx-auto ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                Templates, code snippets, and checklists — all free to download and use in your projects.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="text-center">
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-accent to-primary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Browse Resources
                <ArrowRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className={`relative rounded-3xl p-8 sm:p-12 text-center overflow-hidden ${
              isDark ? 'bg-dark-surface border border-dark-border' : 'bg-white border border-border'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 pointer-events-none" />
              <div className="relative">
                <h2 className={`font-heading text-3xl sm:text-4xl font-bold mb-4 ${
                  isDark ? 'text-dark-text-heading' : 'text-text-heading'
                }`}>
                  Let's Build Something Great
                </h2>
                <p className={`mb-8 max-w-xl mx-auto ${isDark ? 'text-dark-text' : 'text-text-muted'}`}>
                  Have a project in mind or want to discuss potential opportunities? 
                  I'd love to hear from you.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Get in Touch
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
