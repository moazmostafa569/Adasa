import { Link } from 'react-router-dom'
import { cardsData } from '../Home/Card/Card'
import AboutStyle from './About.module.css'

const allWriters = [...new Map(cardsData.posts.map((post) => [post.author.name, post.author])).values()]

const stats = [
  {
    value: `+2مليون`,
    label: 'قارئ شهرياً',
    icon: PeopleIcon,
  },
  {
    value: `+500`,
    label: 'مقالة منشورة',
    icon: PenIcon,
  },
  {
    value: `+50`,
    label: 'كاتب خبير',
    icon: StackIcon,
  },
  {
    value: `+15`,
    label: 'تصنيف',
    icon: SparkIcon,
  },
]

const values = [
  {
    title: 'الجودة أولاً',
    description: 'محتوى مدروس ومكتوب بخبرة.',
    icon: TargetIcon,
  },
  {
    title: 'تركيز عملي',
    description: 'أمثلة واقعية يمكنك تطبيقها اليوم.',
    icon: BoltIcon,
  },
  {
    title: 'المجتمع',
    description: 'نتعلم وننمو مع آلاف المبدعين والمصورين.',
    icon: PaletteIcon,
  },
  {
    title: 'دائماً محدث',
    description: 'أحدث الاتجاهات وأفضل الممارسات باستمرار.',
    icon: RefreshIcon,
  },
]

const socialLinks = [
  {
    href: cardsData.siteInfo.social.twitter,
    label: 'X',
    icon: TwitterIcon,
    variant: AboutStyle.socialAccent,
  },
  {
    href: cardsData.siteInfo.social.github,
    label: 'GitHub',
    icon: GitHubIcon,
    variant: AboutStyle.socialNeutral,
  },
  {
    href: cardsData.siteInfo.social.linkedin,
    label: 'LinkedIn',
    icon: LinkedInIcon,
    variant: AboutStyle.socialBlue,
  },
]

function PeopleIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M17 20h5v-2a4 4 0 00-5.9-3.5M9 20H4v-2a4 4 0 015.9-3.5M9 7a4 4 0 118 0 4 4 0 01-8 0zm-7 3a3 3 0 116 0 3 3 0 01-6 0zm16 0a3 3 0 116 0 3 3 0 01-6 0z'
      />
    </svg>
  )
}

function PenIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z'
      />
    </svg>
  )
}

function StackIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4'
      />
    </svg>
  )
}

function SparkIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z'
      />
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M12 9v3l2 2m7-2a9 9 0 11-9-9m9 0h-4m4 0v4'
      />
    </svg>
  )
}

function BoltIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M13 3L4 14h6l-1 7 9-11h-6l1-7z'
      />
    </svg>
  )
}

function PaletteIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M12 3c-4.97 0-9 3.582-9 8 0 2.457 1.944 3 3 3h1a2 2 0 012 2c0 .371-.103.718-.281 1.015A2.987 2.987 0 0011 21c5.523 0 10-4.03 10-9 0-4.418-4.03-9-9-9z'
      />
    </svg>
  )
}

function RefreshIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M4 4v5h5M20 20v-5h-5M5.64 18.36A9 9 0 1118.36 5.64'
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg fill='currentColor' viewBox='0 0 20 20' aria-hidden='true'>
      <path
        fillRule='evenodd'
        d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
        clipRule='evenodd'
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
      />
    </svg>
  )
}

function BlogIcon() {
  return (
    <svg fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z'
      />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
    </svg>
  )
}

export default function About() {
  const { siteInfo } = cardsData
  const writers = allWriters

  return (
    <section className={AboutStyle.page}>
      <header className={AboutStyle.hero}>
        <div className={AboutStyle.heroGlowPrimary} />
        <div className={AboutStyle.heroGlowSecondary} />

        <div className={AboutStyle.container}>
          <div className={AboutStyle.heroContent}>
            <span className={AboutStyle.label}>
              <span className={AboutStyle.labelDot} />
              من نحن
            </span>

            <h1 className={AboutStyle.heroTitle}>
              مهمتنا هي <span className={AboutStyle.gradientText}>الإعلام والإلهام</span>
            </h1>

            <p className={AboutStyle.heroDescription}>
              {siteInfo.description} نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية
              مهاراتهم من خلال محتوى عالي الجودة.
            </p>

            <div className={AboutStyle.statsGrid}>
              {stats.map((item) => {
                const Icon = item.icon

                return (
                  <article key={item.label} className={AboutStyle.statCard}>
                    <span className={AboutStyle.statIcon}>
                      <Icon />
                    </span>
                    <strong className={AboutStyle.statValue}>{item.value}</strong>
                    <span className={AboutStyle.statLabel}>{item.label}</span>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </header>

      <section className={AboutStyle.valuesSection}>
        <div className={AboutStyle.container}>
          <div className={AboutStyle.sectionIntro}>
            <h2 className={AboutStyle.sectionTitle}>قيمنا</h2>
            <p className={AboutStyle.sectionDescription}>المبادئ التي توجه كل ما نقوم بإنشائه.</p>
          </div>

          <div className={AboutStyle.valuesGrid}>
            {values.map((item) => {
              const Icon = item.icon

              return (
                <article key={item.title} className={AboutStyle.valueCard}>
                  <span className={AboutStyle.valueIcon}>
                    <Icon />
                  </span>
                  <h3 className={AboutStyle.valueTitle}>{item.title}</h3>
                  <p className={AboutStyle.valueDescription}>{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className={AboutStyle.teamSection}>
        <div className={AboutStyle.container}>
          <div className={AboutStyle.sectionIntro}>
            <span className={AboutStyle.secondaryLabel}>
              <span className={AboutStyle.labelDot} />
              فريقنا
            </span>
            <h2 className={AboutStyle.sectionTitle}>تعرف على كتابنا</h2>
            <p className={AboutStyle.sectionDescription}>
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className={AboutStyle.teamGrid}>
            {writers.map((writer) => (
              <article key={writer.name} className={AboutStyle.teamCard}>
                <div className={AboutStyle.avatarWrap}>
                  <img className={AboutStyle.avatar} src={writer.avatar} alt={writer.name} />
                  <span className={AboutStyle.verifiedBadge}>
                    <CheckIcon />
                  </span>
                </div>

                <h3 className={AboutStyle.writerName}>{writer.name}</h3>
                <p className={AboutStyle.writerRole}>{writer.role}</p>

                <div className={AboutStyle.socialRow}>
                  {socialLinks.map((social) => {
                    const Icon = social.icon

                    return (
                      <a
                        key={`${writer.name}-${social.label}`}
                        className={`${AboutStyle.socialButton} ${social.variant}`}
                        href={social.href}
                        target='_blank'
                        rel='noreferrer'
                        aria-label={social.label}
                      >
                        <Icon />
                      </a>
                    )
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={AboutStyle.ctaSection}>
        <div className={AboutStyle.ctaGlowOne} />
        <div className={AboutStyle.ctaGlowTwo} />

        <div className={AboutStyle.container}>
          <div className={AboutStyle.ctaPanel}>
            <h2 className={AboutStyle.ctaTitle}>لديك أسئلة؟ دعنا نتحدث!</h2>
            <p className={AboutStyle.ctaDescription}>
              نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد
              فقط إلقاء التحية، لا تتردد في التواصل.
            </p>

            <div className={AboutStyle.ctaActions}>
              <a className={AboutStyle.ctaPrimary} href={`mailto:${siteInfo.email}`}>
                <MailIcon />
                تواصل معنا
              </a>

              <Link className={AboutStyle.ctaSecondary} to='/blog'>
                <BlogIcon />
                تصفح المقالات
              </Link>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}
