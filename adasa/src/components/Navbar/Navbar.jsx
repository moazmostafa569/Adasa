import { Link, NavLink } from 'react-router-dom'
import logo from '../../../images/logo-GdqARQRt.png'
import NavbarStyle from './Navbar.module.css'

const navLinks = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/blog', label: 'المدونة' },
  { to: '/about', label: 'من نحن' },
]

function SearchIcon() {
  return (
    <svg width='18' height='18' fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M21 21l-4.35-4.35m1.85-4.4a6.75 6.75 0 11-13.5 0 6.75 6.75 0 0113.5 0z'
      />
    </svg>
  )
}

export default function Navbar() {
  return (
    <header className={NavbarStyle.shell}>
      <nav className={`navbar navbar-expand-lg ${NavbarStyle.navbar}`}>
        <div className={`container-fluid ${NavbarStyle.container}`}>
          <Link className={NavbarStyle.brand} to='/'>
            <img className={NavbarStyle.brandIcon} src={logo} alt='شعار عدسة' />

            <div className={NavbarStyle.brandCopy}>
              <span className={NavbarStyle.brandName}>عدسة</span>
              <span className={NavbarStyle.brandTagline}>عالم التصوير الفوتوغرافي</span>
            </div>
          </Link>

          <button
            className={`navbar-toggler ${NavbarStyle.toggler}`}
            type='button'
            data-bs-toggle='collapse'
            data-bs-target='#navbarNav'
            aria-controls='navbarNav'
            aria-expanded='false'
            aria-label='تبديل القائمة'
          >
            <span className='navbar-toggler-icon' />
          </button>

          <div className='collapse navbar-collapse' id='navbarNav'>
            <div className={NavbarStyle.navBody}>
              <div className={NavbarStyle.navLinksWrap}>
                <ul className={NavbarStyle.navLinks}>
                  {navLinks.map((link) => (
                    <li key={link.to} className={NavbarStyle.navItem}>
                      <NavLink
                        to={link.to}
                        end={link.end}
                        className={({ isActive }) =>
                          `${NavbarStyle.navLink} ${isActive ? NavbarStyle.navLinkActive : ''}`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={NavbarStyle.actions}>
                <button type='button' className={NavbarStyle.iconButton} aria-label='بحث'>
                  <SearchIcon />
                </button>

                <Link className={NavbarStyle.primaryAction} to='/blog'>
                  ابدأ القراءة
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
