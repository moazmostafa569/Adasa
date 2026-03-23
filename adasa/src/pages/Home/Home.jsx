import { Link } from 'react-router-dom'
import Card, { cardsData } from './Card/Card'
import HomeStyle from './Home.module.css'

const heroStats = [
  { label: 'مقالة', value: '+50', icon: 'articles' },
  { label: 'قارئ', value: '+10 آلاف', icon: 'readers' },
  { label: 'تصنيفات', value: '4', icon: 'categories' },
  { label: 'كاتب', value: '6', icon: 'authors' },
]

const categoryCards = cardsData.categories.map((category) => ({
  ...category,
  icon:
    category.name === 'إضاءة'
      ? 'lighting'
      : category.name === 'بورتريه'
        ? 'portrait'
        : category.name === 'مناظر طبيعية'
          ? 'landscape'
          : category.name === 'تقنيات'
            ? 'controls'
            : 'gear',
}))

const latestPosts = [...cardsData.posts]
  .filter((post) => !post.featured)
  .sort((leftPost, rightPost) => new Date(rightPost.date) - new Date(leftPost.date))
  .slice(0, 3)

const ctaReaders = cardsData.posts.slice(0, 3).map((post) => ({
  name: post.author.name,
  avatar: post.author.avatar,
}))

function formatPostDate(dateValue) {
  const parsedDate = new Date(dateValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue
  }

  return new Intl.DateTimeFormat('ar-EG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsedDate)
}

function SectionBadge({ label }) {
  return (
    <div className={HomeStyle.sectionBadge}>
      <span className={HomeStyle.sectionBadgeDot} />
      <span>{label}</span>
    </div>
  )
}

function ArrowLeftIcon({ className = '' }) {
  return (
    <svg className={className} fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M15 19l-7-7 7-7' />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width='20' height='20' fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M3 7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 16.5v-9zm1.5.25l7.5 5 7.5-5'
      />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width='15' height='15' fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M12 8v4l2.5 2.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      />
    </svg>
  )
}

function renderStatIcon(icon) {
  switch (icon) {
    case 'articles':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M7 7h10M7 12h10M7 17h5M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z' />
        </svg>
      )
    case 'readers':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M17 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M21 20v-1a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M10 11a4 4 0 100-8 4 4 0 000 8z' />
        </svg>
      )
    case 'categories':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M3 7h6v6H3V7zm12 0h6v6h-6V7zM3 17h6v4H3v-4zm12 0h6v4h-6v-4z' />
        </svg>
      )
    default:
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 4v16M6 8l6-4 6 4M6 16l6 4 6-4' />
        </svg>
      )
  }
}

function renderCategoryIcon(icon) {
  switch (icon) {
    case 'lighting':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M12 3v2.25M12 18.75V21M5.636 5.636l1.591 1.591M16.773 16.773l1.591 1.591M3 12h2.25M18.75 12H21M5.636 18.364l1.591-1.591M16.773 7.227l1.591-1.591'
          />
          <circle cx='12' cy='12' r='3.25' strokeWidth='2' />
        </svg>
      )
    case 'portrait':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M12 12a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5zM5 20.25a7 7 0 0114 0'
          />
        </svg>
      )
    case 'landscape':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M4.5 6.75h15a1.5 1.5 0 011.5 1.5v7.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 15.75v-7.5a1.5 1.5 0 011.5-1.5z'
          />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M7.5 15l3.3-3.3a1 1 0 011.4 0L15 14.5l1.8-1.8a1 1 0 011.4 0L19.5 14'
          />
        </svg>
      )
    case 'controls':
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 7h16M4 17h16' />
          <circle cx='9' cy='7' r='2' fill='currentColor' stroke='none' />
          <circle cx='15' cy='17' r='2' fill='currentColor' stroke='none' />
        </svg>
      )
    default:
      return (
        <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M10 6H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V8a2 2 0 00-2-2h-4M9 6a3 3 0 016 0M9 6a3 3 0 106 0' />
        </svg>
      )
  }
}

export default function Home() {
  return (
    <div className={HomeStyle.page}>
      <section className={HomeStyle.hero}>
        <div className={HomeStyle.sectionContainer}>
          <div className={HomeStyle.heroInner}>
            <SectionBadge label='مرحبًا بك في عدسة' />

            <h1 className={HomeStyle.heroTitle}>
              اكتشف <span className={HomeStyle.gradientText}>فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>

            <p className={HomeStyle.heroLead}>
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
            </p>

            <div className={HomeStyle.heroActions}>
              <Link className={HomeStyle.primaryButton} to='/blog'>
                استكشف المقالات
                <ArrowLeftIcon className={HomeStyle.buttonArrow} />
              </Link>

              <Link className={HomeStyle.secondaryButton} to='/about'>
                اعرف المزيد
              </Link>
            </div>

            <div className={HomeStyle.statsGrid}>
              {heroStats.map((stat) => (
                <div key={stat.label} className={HomeStyle.statCard}>
                  <span className={HomeStyle.statIcon}>{renderStatIcon(stat.icon)}</span>
                  <strong className={HomeStyle.statValue}>{stat.value}</strong>
                  <span className={HomeStyle.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={HomeStyle.contentSection}>
        <div className={HomeStyle.sectionContainer}>
          <div className={HomeStyle.sectionHeader}>
            <div className={HomeStyle.sectionCopy}>
              <SectionBadge label='مميز' />
              <h2 className={HomeStyle.sectionTitle}>مقالات مختارة</h2>
              <p className={HomeStyle.sectionDescription}>محتوى منتقى لبدء رحلة تعلمك</p>
            </div>

            <Link className={HomeStyle.sectionAction} to='/blog'>
              عرض الكل
              <ArrowLeftIcon className={HomeStyle.actionArrow} />
            </Link>
          </div>

          <Card />
        </div>
      </section>

      <section className={HomeStyle.categoriesSection}>
        <div className={HomeStyle.sectionContainer}>
          <div className={HomeStyle.categoriesIntro}>
            <SectionBadge label='التصنيفات' />
            <h2 className={HomeStyle.categoriesTitle}>استكشف حسب الموضوع</h2>
            <p className={HomeStyle.categoriesLead}>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className={HomeStyle.categoriesGrid}>
            {categoryCards.map((category) => (
              <Link
                key={category.name}
                className={HomeStyle.categoryCard}
                to={`/blog?category=${encodeURIComponent(category.name)}`}
              >
                <span className={HomeStyle.categoryIcon}>{renderCategoryIcon(category.icon)}</span>

                <div className={HomeStyle.categoryContent}>
                  <h3 className={HomeStyle.categoryName}>{category.name}</h3>
                  <p className={HomeStyle.categoryMeta}>{category.count} مقالة</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={HomeStyle.latestSection}>
        <div className={HomeStyle.sectionContainer}>
          <div className={HomeStyle.sectionHeader}>
            <div className={HomeStyle.sectionCopy}>
              <SectionBadge label='الأحدث' />
              <h2 className={HomeStyle.sectionTitle}>أحدث المقالات</h2>
              <p className={HomeStyle.sectionDescription}>محتوى جديد طازج من المطبعة</p>
            </div>

            <Link className={HomeStyle.textAction} to='/blog'>
              عرض جميع المقالات
              <ArrowLeftIcon className={HomeStyle.textActionArrow} />
            </Link>
          </div>

          <div className={HomeStyle.latestGrid}>
            {latestPosts.map((post) => (
              <Link
                key={post.id}
                className={HomeStyle.latestCard}
                to={`/blog?post=${encodeURIComponent(post.slug)}`}
              >
                <div className={HomeStyle.latestImageWrap}>
                  <img className={HomeStyle.latestImage} src={post.image} alt={post.title} />
                  <span className={HomeStyle.latestCategory}>{post.category}</span>
                </div>

                <div className={HomeStyle.latestCardBody}>
                  <div className={HomeStyle.latestMeta}>
                    <span>{formatPostDate(post.date)}</span>
                    <span className={HomeStyle.latestReadTime}>
                      <ClockIcon />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className={HomeStyle.latestTitle}>{post.title}</h3>
                  <p className={HomeStyle.latestExcerpt}>{post.excerpt}</p>

                  <div className={HomeStyle.latestFooter}>
                    <div className={HomeStyle.latestAuthor}>
                      <img
                        className={HomeStyle.latestAuthorAvatar}
                        src={post.author.avatar}
                        alt={post.author.name}
                      />
                      <div className={HomeStyle.latestAuthorCopy}>
                        <span className={HomeStyle.latestAuthorName}>{post.author.name}</span>
                        <span className={HomeStyle.latestAuthorRole}>{post.author.role}</span>
                      </div>
                    </div>

                    <span className={HomeStyle.latestArrow}>
                      <ArrowLeftIcon className={HomeStyle.latestArrowIcon} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={HomeStyle.newsletterSection}>
        <div className={HomeStyle.sectionContainer}>
          <div className={HomeStyle.newsletterPanel}>
            <span className={HomeStyle.newsletterIcon}>
              <MailIcon />
            </span>

            <h2 className={HomeStyle.newsletterTitle}>
              اشترك في <span className={HomeStyle.newsletterAccent}>نشرتنا الإخبارية</span>
            </h2>

            <p className={HomeStyle.newsletterDescription}>
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرةً في بريدك الإلكتروني.
            </p>

            <div className={HomeStyle.newsletterForm}>
              <input
                type='email'
                className={HomeStyle.newsletterInput}
                placeholder='أدخل بريدك الإلكتروني'
              />
              <button type='button' className={HomeStyle.newsletterButton}>
                اشترك الآن
              </button>
            </div>

            <div className={HomeStyle.newsletterMeta}>
              <span>إلغاء الاشتراك في أي وقت</span>
              <span>بدون إزعاج</span>
              <div className={HomeStyle.newsletterReaders}>
                <strong>انضم +10,000</strong>

                <div className={HomeStyle.newsletterAvatars}>
                  {ctaReaders.map((reader) => (
                    <img
                      key={reader.name}
                      className={HomeStyle.newsletterAvatar}
                      src={reader.avatar}
                      alt={reader.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
