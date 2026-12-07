import Btn, { SHOP_URL } from './site/Btn'

export default function Hero() {
  return (
    <section className="hero" id="top" data-hd="dark">
      <div className="ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-laptop.webp" alt="Enterprise Dell laptops" id="heroImg" fetchPriority="high" />
      </div>
      <div className="hc">
        <p className="eb hin">UK independent B2B IT stockist</p>
        <h1 className="rv"><span className="ln"><span>The right hardware,</span></span><span className="ln"><span><em>right now.</em></span></span></h1>
        <div className="side">
          <p className="hin">Independent and impartial — we recommend exactly what fits your business goals, with flexible leasing and subscription options available.</p>
          <div className="cta hin">
            <Btn href={SHOP_URL} external variant="bl">Browse hardware</Btn>
            <Btn href="/contact" variant="ow">Request a proposal</Btn>
          </div>
        </div>
        <div className="hstats hin">
          <div><b>2020</b><span>Founded</span></div>
          <div><b>B2B</b><span>Enterprise specialist</span></div>
          <div><b>Dell+</b><span>Certified partner</span></div>
          <div><b>UK</b><span>Nationwide</span></div>
        </div>
      </div>
    </section>
  )
}
