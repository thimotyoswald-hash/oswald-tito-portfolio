import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, Search, Mail } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { blogPosts, categoriesBlog } from '../data/blogData'
import ScrollReveal from '../components/ScrollReveal'

export default function Blog() {
  const { isDark } = useTheme()
  const [activeCategory, setActiveCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold mb-4 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            Journal & Insights
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            Thoughts on development, design, industry trends, and tool reviews.
          </p>
        </div>

        {/* Newsletter Subscribe */}
        <div className={`mb-12 p-6 rounded-2xl border ${
          isDark ? 'bg-dark-surface border-dark-border' : 'bg-surface-alt border-border'
        }`}>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${isDark ? 'bg-primary/15' : 'bg-primary/10'}`}>
                <Mail className={isDark ? 'text-primary-light' : 'text-primary'} size={20} />
              </div>
              <div>
                <h3 className={`font-heading font-semibold ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
                  Stay Updated
                </h3>
                <p className={`text-xs ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                  Get notified when I publish new articles.
                </p>
              </div>
            </div>
            {subscribed ? (
              <div className={`text-sm font-medium ml-auto ${isDark ? 'text-primary-light' : 'text-primary'}`}>
                ✓ Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 sm:ml-auto w-full sm:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className={`flex-1 sm:w-64 px-4 py-2.5 rounded-xl text-sm border outline-none transition-colors ${
                    isDark
                      ? 'bg-dark-bg border-dark-border text-dark-text-heading placeholder:text-dark-text-muted focus:border-primary'
                      : 'bg-white border-border text-text-heading placeholder:text-text-muted focus:border-primary'
                  }`}
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categoriesBlog.map((cat) => (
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

        {/* Blog Posts */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <ScrollReveal key={post.id}>
            <Link
              to={`/blog/${post.id}`}
              id={post.id}
              className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl block ${
                isDark
                  ? 'bg-dark-surface border-dark-border hover:border-primary/30'
                  : 'bg-white border-border hover:border-primary/30'
              }`}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    isDark
                      ? 'bg-primary/15 text-primary-light'
                      : 'bg-primary/10 text-primary'
                  }`}>
                    {post.category}
                  </span>
                  <span className={`text-xs ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
                    {post.readTime}
                  </span>
                </div>
                <h2 className={`font-heading text-xl font-bold mb-3 ${
                  isDark ? 'text-dark-text-heading' : 'text-text-heading'
                }`}>
                  {post.title}
                </h2>
                <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-dark-text' : 'text-text'}`}>
                  {post.excerpt}
                </p>
                <div className={`flex items-center gap-4 text-xs ${
                  isDark ? 'text-dark-text-muted' : 'text-text-muted'
                }`}>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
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

        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <p className={isDark ? 'text-dark-text-muted' : 'text-text-muted'}>
              No articles in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
