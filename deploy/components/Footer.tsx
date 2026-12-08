import Link from 'next/link'
import Logo from './Logo'
import { SHOP_URL } from './site/Btn'

export default function Footer() {
  return (
    <div className="rd">
      <footer data-hd="dark">
        <div className="fg">
          <div>
            <Logo width={230} />
            <p>UK independent B2B IT stockist. Dell, HP, Lenovo and more — delivered nationwide with dedicated account management.</p>
            <div className="c"><a href="tel:+442080404448">020 8040 4448</a><a href="mailto:sraper@it4eo.co.uk">sraper@it4eo.co.uk</a></div>
          </div>
          <div>
            <h4>Products</h4>
            <ul>{['Laptops', 'Desktops', 'Servers', 'Monitors & Peripherals', 'Networking', 'Data Storage', 'Recertified Assets'].map(l => <li key={l}><Link href="/products">{l}</Link></li>)}<li><Link href="/#software">CRM software</Link></li></ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{['B2B Procurement', 'Network Installation', 'IT Leasing', 'Data Wiping & Recertification', 'Account Management', 'Custom Procurement'].map(l => <li key={l}><Link href="/services">{l}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/contact">Get a quote</Link></li>
              <li><a href={SHOP_URL} target="_blank" rel="noopener noreferrer">Shop now</a></li>
            </ul>
            <p style={{ fontSize: 13 }}>Flat 1 Chestnut Court<br />127 Richmond Road<br />Kingston Upon Thames<br />Surrey, England KT2 5BX</p>
          </div>
        </div>
        <div className="fw" aria-hidden="true">IT<span>4</span>EVERYONE</div>
        <div className="fb">
          <span>© 2025 IT4Everyone Ltd · Registered in England &amp; Wales</span>
          <nav>{['Privacy policy', 'Terms & conditions', 'Cookie policy', 'Sitemap'].map(l => <Link key={l} href="#">{l}</Link>)}</nav>
        </div>
      </footer>
    </div>
  )
}
