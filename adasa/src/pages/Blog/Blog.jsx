import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { cardsData } from '../Home/Card/Card'
import BlogStyle from './Blog.module.css'

const POSTS_PER_PAGE = 6
const allPosts = cardsData.posts
const categories = cardsData.categories
const validCategories = new Set(categories.map((category) => category.name.toLowerCase()))

const formatPostDate = (dateValue) => {
  const parsedDate = new Date(dateValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue
  }

  return new Intl.DateTimeFormat('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsedDate)
}

const getPaginationItems = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, '...', totalPages]
  }

  if (currentPage >= totalPages - 2) {
    return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }

  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
}

const getPostHref = (slug) => `/blog?post=${encodeURIComponent(slug)}`

function SearchIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
      />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z'
      />
    </svg>
  )
}

function ListIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
      />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
      />
    </svg>
  )
}

function ArrowIcon({ className = '' }) {
  return (
    <svg className={className} fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M17 8l4 4m0 0l-4 4m4-4H3' />
    </svg>
  )
}

function ResetIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
      />
    </svg>
  )
}

function EmptyIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='1.5'
        d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      />
    </svg>
  )
}

function GridCard({ post }) {
  const formattedDate = formatPostDate(post.date)

  return (
    <article className={BlogStyle.gridCard}>
      <Link className={BlogStyle.cardLink} to={getPostHref(post.slug)}>
        <div className={BlogStyle.cardImageWrap}>
          <img className={BlogStyle.cardImage} src={post.image} alt={post.title} />
          <div className={BlogStyle.cardImageOverlay} />
          <span className={BlogStyle.cardCategory}>{post.category}</span>
        </div>

        <div className={BlogStyle.cardBody}>
          <div className={BlogStyle.cardMeta}>
            <span className={BlogStyle.metaItem}>
              <ClockIcon />
              {post.readTime}
            </span>

            <span className={BlogStyle.metaDot} />

            <span className={BlogStyle.metaItem}>{formattedDate}</span>
          </div>

          <h2 className={BlogStyle.cardTitle}>{post.title}</h2>
          <p className={BlogStyle.cardExcerpt}>{post.excerpt}</p>

          <div className={BlogStyle.cardFooter}>
            <div className={BlogStyle.author}>
              <img className={BlogStyle.authorAvatar} src={post.author.avatar} alt={post.author.name} />

              <div className={BlogStyle.authorCopy}>
                <strong className={BlogStyle.authorName}>{post.author.name}</strong>
                <span className={BlogStyle.authorRole}>{post.author.role}</span>
              </div>
            </div>

            <span className={BlogStyle.cardArrow}>
              <ArrowIcon />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

function ListCard({ post }) {
  const formattedDate = formatPostDate(post.date)

  return (
    <article className={BlogStyle.listCard}>
      <Link className={BlogStyle.listLink} to={getPostHref(post.slug)}>
        <div className={BlogStyle.listMedia}>
          <img className={BlogStyle.listImage} src={post.image} alt={post.title} />
          <div className={BlogStyle.listImageOverlay} />
        </div>

        <div className={BlogStyle.listBody}>
          <div className={BlogStyle.listMetaRow}>
            <span className={BlogStyle.listCategory}>{post.category}</span>

            <span className={BlogStyle.metaItem}>
              <ClockIcon />
              {post.readTime}
            </span>

            <span className={BlogStyle.metaItem}>
              <CalendarIcon />
              {formattedDate}
            </span>
          </div>

          <h2 className={BlogStyle.listTitle}>{post.title}</h2>
          <p className={BlogStyle.listExcerpt}>{post.excerpt}</p>

          <div className={BlogStyle.listFooter}>
            <div className={BlogStyle.author}>
              <img className={BlogStyle.authorAvatar} src={post.author.avatar} alt={post.author.name} />

              <div className={BlogStyle.authorCopy}>
                <strong className={BlogStyle.authorName}>{post.author.name}</strong>
                <span className={BlogStyle.authorRole}>{post.author.role}</span>
              </div>
            </div>

            <span className={BlogStyle.listAction}>
              اقرأ المقال
              <ArrowIcon className={BlogStyle.listActionArrow} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = (searchParams.get('category') || 'all').toLowerCase()
  const initialCategory = categoryParam === 'all' || validCategories.has(categoryParam) ? categoryParam : 'all'
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [searchValue, setSearchValue] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState('grid')
  const resultsRef = useRef(null)

  useEffect(() => {
    setSelectedCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, searchValue])

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'all' || post.category.toLowerCase() === selectedCategory

    if (!matchesCategory) {
      return false
    }

    if (!searchValue.trim()) {
      return true
    }

    const searchableContent = `${post.title} ${post.excerpt} ${post.author.name} ${post.category}`.toLowerCase()
    return searchableContent.includes(searchValue.trim().toLowerCase())
  })

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  )

  const syncCategory = (nextCategory) => {
    setSelectedCategory(nextCategory)

    const nextParams = new URLSearchParams(searchParams)

    if (nextCategory === 'all') {
      nextParams.delete('category')
    } else {
      nextParams.set('category', nextCategory)
    }

    setSearchParams(nextParams, { replace: true })
  }

  const resetFilters = () => {
    setSearchValue('')
    setCurrentPage(1)
    syncCategory('all')
  }

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage)
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const paginationItems = totalPages > 1 ? getPaginationItems(currentPage, totalPages) : []

  return (
    <section className={BlogStyle.page}>
      <header className={BlogStyle.hero}>
        <div className={BlogStyle.heroGlowTop} />
        <div className={BlogStyle.heroGlowBottom} />

        <div className={BlogStyle.container}>
          <div className={BlogStyle.heroContent}>
            <span className={BlogStyle.label}>
              <span className={BlogStyle.labelDot} />
              مدونتنا
            </span>

            <h1 className={BlogStyle.title}>
              استكشف <span className={BlogStyle.gradientText}>مقالاتنا</span>
            </h1>

            <p className={BlogStyle.description}>
              اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </p>
          </div>
        </div>
      </header>

      <div className={BlogStyle.filterBar}>
        <div className={BlogStyle.container}>
          <div className={BlogStyle.filterBarInner}>
            <div className={BlogStyle.searchWrap}>
              <input
                className={BlogStyle.searchInput}
                type='text'
                placeholder='ابحث في المقالات...'
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
              />
              <span className={BlogStyle.searchIcon}>
                <SearchIcon />
              </span>
            </div>

            <div className={BlogStyle.categoriesRow}>
              <button
                className={`${BlogStyle.categoryButton} ${
                  selectedCategory === 'all' ? BlogStyle.categoryButtonActive : ''
                }`}
                type='button'
                onClick={() => syncCategory('all')}
              >
                جميع المقالات
              </button>

              {categories.map((category) => {
                const categoryKey = category.name.toLowerCase()

                return (
                  <button
                    key={category.name}
                    className={`${BlogStyle.categoryButton} ${
                      selectedCategory === categoryKey ? BlogStyle.categoryButtonActive : ''
                    }`}
                    type='button'
                    onClick={() => syncCategory(categoryKey)}
                  >
                    {category.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div ref={resultsRef} className={BlogStyle.resultsSection}>
        <div className={BlogStyle.container}>
          <div className={BlogStyle.resultsHeader}>
            <p className={BlogStyle.resultsCount}>
              عرض <span>{filteredPosts.length}</span>{' '}
              {filteredPosts.length === 1 ? 'مقالة' : 'مقالات'}
              {selectedCategory !== 'all' ? (
                <>
                  {' '}
                  في <strong>{selectedCategory}</strong>
                </>
              ) : null}
            </p>

            <div className={BlogStyle.resultsControls}>
              <div className={BlogStyle.viewToggle}>
                <button
                  className={`${BlogStyle.viewButton} ${
                    viewMode === 'grid' ? BlogStyle.viewButtonActive : ''
                  }`}
                  type='button'
                  title='عرض شبكي'
                  onClick={() => setViewMode('grid')}
                >
                  <GridIcon />
                </button>

                <button
                  className={`${BlogStyle.viewButton} ${
                    viewMode === 'list' ? BlogStyle.viewButtonActive : ''
                  }`}
                  type='button'
                  title='عرض قائمة'
                  onClick={() => setViewMode('list')}
                >
                  <ListIcon />
                </button>
              </div>

              {(searchValue || selectedCategory !== 'all') && (
                <button className={BlogStyle.clearButton} type='button' onClick={resetFilters}>
                  <ResetIcon />
                  مسح الفلاتر
                </button>
              )}
            </div>
          </div>

          {paginatedPosts.length > 0 ? (
            <>
              {viewMode === 'grid' ? (
                <div className={BlogStyle.grid}>
                  {paginatedPosts.map((post) => (
                    <GridCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className={BlogStyle.list}>
                  {paginatedPosts.map((post) => (
                    <ListCard key={post.id} post={post} />
                  ))}
                </div>
              )}

              {totalPages > 1 ? (
                <>
                  <div className={BlogStyle.pagination}>
                    <button
                      className={BlogStyle.paginationArrow}
                      type='button'
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                    >
                      <ArrowIcon className={BlogStyle.paginationPrev} />
                    </button>

                    <div className={BlogStyle.paginationNumbers}>
                      {paginationItems.map((item, index) =>
                        item === '...' ? (
                          <span key={`ellipsis-${index}`} className={BlogStyle.paginationEllipsis}>
                            ...
                          </span>
                        ) : (
                          <button
                            key={item}
                            className={`${BlogStyle.paginationNumber} ${
                              currentPage === item ? BlogStyle.paginationNumberActive : ''
                            }`}
                            type='button'
                            onClick={() => handlePageChange(item)}
                          >
                            {item}
                          </button>
                        ),
                      )}
                    </div>

                    <button
                      className={BlogStyle.paginationArrow}
                      type='button'
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                    >
                      <ArrowIcon className={BlogStyle.paginationNext} />
                    </button>
                  </div>

                  <p className={BlogStyle.paginationText}>
                    صفحة {currentPage} من {totalPages}
                  </p>
                </>
              ) : null}
            </>
          ) : (
            <div className={BlogStyle.emptyState}>
              <div className={BlogStyle.emptyIconWrap}>
                <EmptyIcon />
              </div>

              <h2 className={BlogStyle.emptyTitle}>لا توجد مقالات</h2>
              <p className={BlogStyle.emptyText}>
                حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
              </p>

              <button className={BlogStyle.primaryButton} type='button' onClick={resetFilters}>
                <ResetIcon />
                إعادة تعيين الفلاتر
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
