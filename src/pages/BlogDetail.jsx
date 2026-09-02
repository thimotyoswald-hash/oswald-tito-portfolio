import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Tag, Share2, BookOpen } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { blogPosts } from '../data/blogData'

export default function BlogDetail() {
  const { id } = useParams()
  const { isDark } = useTheme()
  const post = blogPosts.find(p => p.id === id)

  if (!post) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className={`font-heading text-4xl font-bold mb-4 ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
            Article Not Found
          </h1>
          <Link to="/blog" className="text-primary hover:text-primary-dark font-medium">
            ← Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 2)

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          to="/blog"
          className={`inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors ${
            isDark ? 'text-primary-light hover:text-primary' : 'text-primary hover:text-primary-dark'
          }`}
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`text-xs font-medium px-3 py-1 rounded-full ${
              isDark
                ? 'bg-primary/15 text-primary-light'
                : 'bg-primary/10 text-primary'
            }`}>
              {post.category}
            </span>
            <span className={`flex items-center gap-1 text-xs ${
              isDark ? 'text-dark-text-muted' : 'text-text-muted'
            }`}>
              <Calendar size={12} />
              {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className={`flex items-center gap-1 text-xs ${
              isDark ? 'text-dark-text-muted' : 'text-text-muted'
            }`}>
              <Clock size={12} />
              {post.readTime}
            </span>
          </div>
          <h1 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            {post.title}
          </h1>
          <p className={`text-lg leading-relaxed ${isDark ? 'text-dark-text' : 'text-text-muted'}`}>
            {post.excerpt}
          </p>
        </header>

        {/* Cover Image */}
        <div className="rounded-2xl overflow-hidden mb-12 border border-border">
          <img
            src={post.image}
            alt={post.title}
            className="w-full aspect-video object-cover"
          />
        </div>

        {/* Share Bar */}
        <div className={`flex items-center justify-between p-4 rounded-xl mb-10 border ${
          isDark ? 'bg-dark-surface border-dark-border' : 'bg-surface-alt border-border'
        }`}>
          <div className="flex items-center gap-2">
            <BookOpen className={isDark ? 'text-primary-light' : 'text-primary'} size={18} />
            <span className={`text-sm font-medium ${isDark ? 'text-dark-text-heading' : 'text-text-heading'}`}>
              {post.readTime}
            </span>
          </div>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: post.title, url: window.location.href }).catch(() => {}) 
              } else {
                navigator.clipboard.writeText(window.location.href).catch(() => {})
              }
            }}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              isDark ? 'text-dark-text hover:text-primary-light' : 'text-text-muted hover:text-primary'
            }`}
          >
            <Share2 size={16} />
            Share
          </button>
        </div>

        {/* Article Content */}
        <article
          className={`prose prose-lg max-w-none ${
            isDark
              ? 'prose-headings:text-dark-text-heading prose-p:text-dark-text prose-a:text-primary-light'
              : 'prose-headings:text-text-heading prose-p:text-text prose-a:text-primary'
          }`}
        >
          <div
            className={`text-base leading-relaxed space-y-6 ${isDark ? 'text-dark-text' : 'text-text'}`}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Tags */}
        <div className={`flex items-center gap-2 mt-12 pt-8 border-t ${
          isDark ? 'border-dark-border' : 'border-border'
        }`}>
          <Tag size={16} className={isDark ? 'text-dark-text-muted' : 'text-text-muted'} />
          <span className={`text-sm ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            {post.category}
          </span>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h2 className={`font-heading text-2xl font-bold mb-6 ${
              isDark ? 'text-dark-text-heading' : 'text-text-heading'
            }`}>
              Related Articles
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/blog/${rp.id}`}
                  className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isDark
                      ? 'bg-dark-surface border-dark-border hover:border-primary/30'
                      : 'bg-white border-border hover:border-primary/30'
                  }`}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={rp.image}
                      alt={rp.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      isDark ? 'bg-primary/15 text-primary-light' : 'bg-primary/10 text-primary'
                    }`}>
                      {rp.category}
                    </span>
                    <h3 className={`font-heading font-semibold text-base mt-3 mb-2 ${
                      isDark ? 'text-dark-text-heading' : 'text-text-heading'
                    }`}>
                      {rp.title}
                    </h3>
                    <div className={`flex items-center gap-3 text-xs ${
                      isDark ? 'text-dark-text-muted' : 'text-text-muted'
                    }`}>
                      <span>{new Date(rp.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span>{rp.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className={`mt-16 p-8 rounded-2xl border text-center ${
          isDark ? 'bg-dark-surface border-dark-border' : 'bg-surface-alt border-border'
        }`}>
          <h3 className={`font-heading text-xl font-bold mb-3 ${
            isDark ? 'text-dark-text-heading' : 'text-text-heading'
          }`}>
            Enjoyed this article?
          </h3>
          <p className={`text-sm mb-6 ${isDark ? 'text-dark-text-muted' : 'text-text-muted'}`}>
            Share it with your network or check out more articles.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              More Articles
            </Link>
            <Link
              to="/contact"
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                isDark
                  ? 'bg-dark-bg text-dark-text-heading border border-dark-border hover:border-primary/50'
                  : 'bg-white text-text-heading border border-border hover:border-primary/50'
              }`}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
