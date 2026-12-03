import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  AtSign,
  Backpack,
  Bike,
  Camera,
  Clock3,
  Instagram,
  Leaf,
  MapPin,
  MessageCircle,
  Menu,
  Mountain,
  Sprout,
  ShieldAlert,
  Star,
  Sun,
  Tent,
  Utensils,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/bukit-cumbri-sunrise.png";
import savannaImage from "@/assets/bukit-cumbri-savana.webp";
import summitImage from "@/assets/bukit-cumbri-puncak.webp";
import bukitOneImage from "@/assets/bukit1.jpg";
import bukitTwoImage from "@/assets/bukit2.jpg";
import bukitThreeImage from "@/assets/bukit3.jpg";
import { ROUTES } from "@/lib/cumbri-guide";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.5178704319746!2d111.30330667514919!3d-7.840739677905283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e799cbd2f04aca5%3A0x98e3e0844873896!2sBukit%20Cumbri!5e0!3m2!1sid!2sid!4v1796288610889!5m2!1sid!2sid";
const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/place/Bukit+Cumbri/@-7.840739677905283,111.30330667514919,17z/";
const PONOROGO_ROUTE = ROUTES.find((route) => route.id === "ponorogo");

if (!PONOROGO_ROUTE) {
  throw new Error("Ponorogo route is missing from the Bukit Cumbri route configuration.");
}

const PONOROGO_MAP_QUERY = PONOROGO_ROUTE.mapQuery;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bukit Cumbri — Panduan Jalur & Sunrise" },
      {
        name: "description",
        content:
          "Panduan pendakian Bukit Cumbri: pilih jalur Wonogiri atau Ponorogo, kenali padang sabana, waktu sunrise, dan perlengkapan keselamatan.",
      },
      { property: "og:title", content: "Bukit Cumbri — Negeri di Atas Awan" },
      {
        property: "og:description",
        content:
          "Rencanakan pendakian Bukit Cumbri di perbatasan Jawa Tengah dan Jawa Timur.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BukitCumbriPage,
});

function BukitCumbriPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const ponorogoMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PONOROGO_MAP_QUERY)}`;

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <img className="hero-image" src={heroImage} alt="" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content page-shell">
          <header className="site-header">
            <a className="brand-mark" href="#top" aria-label="Bukit Cumbri, kembali ke atas">
              <img className="brand-logo" src="/logo.png" alt="" aria-hidden="true" />
              <span className="brand-copy">
                <span>CUMBRI</span>
                <strong>The Golden Sunrise of Central & East Java</strong>
              </span>
            </a>

            <nav className="desktop-nav" aria-label="Navigasi utama">
              <a href="#top">Beranda</a>
              <a href="#tentang">Tentang</a>
              <a href="#rute">Daya Tarik</a>
              <a href="#galeri">Galeri</a>
              <a href="#lokasi">Lokasi</a>
              <a href="#kontak">Kontak</a>
            </nav>
            <Button asChild className="header-cta">
              <a href="#lokasi">Rencanakan Perjalanan <ArrowRight aria-hidden="true" /></a>
            </Button>

            <Button
              className="mobile-menu-toggle"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>

            {menuOpen && (
              <nav className="mobile-nav" aria-label="Navigasi utama">
                <a href="#top" onClick={closeMenu}>Beranda</a>
                <a href="#tentang" onClick={closeMenu}>Tentang</a>
                <a href="#rute" onClick={closeMenu}>Daya Tarik</a>
                <a href="#galeri" onClick={closeMenu}>Galeri</a>
                <a href="#lokasi" onClick={closeMenu}>Lokasi</a>
                <a href="#kontak" onClick={closeMenu}>Kontak</a>
              </nav>
            )}
          </header>

          <div className="hero-copy">
            <p className="hero-kicker"><span /> HIDDEN GEM WONOGIRI</p>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-title-main">BUKIT<br />CUMBRI</span>
              <span className="hero-title-sub">Keindahan Alam, Ketenangan Jiwa</span>
            </h1>
            <p className="hero-region">Bukit Cumbri menawarkan panorama perbukitan yang eksotis dan udara segar yang menenangkan. Tempat sempurna untuk melepas penat dan menikmati pesona alam Indonesia.</p>
            <div className="hero-actions">
              <Button asChild className="hero-primary-button" size="lg">
                <a href="#rute">Jelajahi Bukit Cumbri <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild className="hero-outline-button" size="lg" variant="outline">
                <a href="#lokasi">Tentang Bukit Cumbri <ArrowDown aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
          <aside className="hero-social" aria-label="Media sosial">
            <a
              href="https://www.instagram.com/bukit_cumbri_official?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=="
              aria-label="Instagram Bukit Cumbri"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram aria-hidden="true" />
            </a>
            <a
              href="https://www.threads.com/@bukit_cumbri_official?xmt=AQG0acSkNYMzbTAda_WA2O0K827CSJqiPP2sZfC8pBzwCvU"
              aria-label="Threads Bukit Cumbri"
              target="_blank"
              rel="noreferrer"
            >
              <AtSign aria-hidden="true" />
            </a>
            <a
              href="https://wa.me/6281215834888"
              aria-label="WhatsApp Bukit Cumbri"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle aria-hidden="true" />
            </a>
          </aside>
          <div className="hero-pagination" aria-hidden="true">
            <span className="is-active" />
            <span />
            <span />
          </div>
        </div>
      </section>

      <section className="about-section" id="tentang" aria-labelledby="about-heading">
        <div className="page-shell about-layout">
          <div className="about-copy">
            <p className="section-kicker">TENTANG BUKIT CUMBRI</p>
            <h2 className="section-title" id="about-heading">Pesona Perbukitan Wonogiri</h2>
            <p>
              Bukit Cumbri terletak di perbatasan Kabupaten Wonogiri dan Kabupaten Purwantoro,
              menghadirkan hamparan hijau, jalur pendakian ramah pemula, serta panorama matahari terbit.
            </p>
            <div className="about-metrics">
              <div><strong><Star aria-hidden="true" /> 638</strong><span>Ketinggian mdpl</span></div>
              <div><strong><Sun aria-hidden="true" /> 20°–28°C</strong><span>Suhu sekitar</span></div>
              <div><strong><Clock3 aria-hidden="true" /> Pagi &amp; Sore</strong><span>Waktu terbaik</span></div>
            </div>
            <a className="about-button" href="#rute">Selengkapnya tentang Bukit Cumbri <ArrowRight aria-hidden="true" /></a>
          </div>
          <div className="about-gallery" aria-label="Galeri Bukit Cumbri">
            <img className="about-gallery-main" src={savannaImage} alt="Hamparan bukit dan sabana" />
            <img className="about-gallery-small" src={summitImage} alt="Pemandangan dari puncak Bukit Cumbri" />
          </div>
        </div>
      </section>

      <section className="attractions-section" id="rute" aria-labelledby="attractions-heading">
        <img className="attractions-background" src={heroImage} alt="" aria-hidden="true" />
        <div className="page-shell attractions-content">
          <div className="attractions-heading">
            <p className="section-kicker">DAYA TARIK</p>
            <h2 id="attractions-heading">
              Jelajahi Keindahan
              <br />
              Bukit Cumbri
            </h2>
          </div>
          <div className="attraction-grid">
            <article className="attraction-card">
              <div className="attraction-image-wrap">
                <img src={heroImage} alt="Matahari terbit di balik perbukitan Bukit Cumbri" />
                <span className="attraction-icon">
                  <Camera aria-hidden="true" />
                </span>
              </div>
              <div className="attraction-copy">
                <h3>Sunrise &amp; Sunset</h3>
                <p>Nikmati momen matahari terbit dan terbenam dengan panorama yang memukau.</p>
              </div>
            </article>
            <article className="attraction-card">
              <div className="attraction-image-wrap">
                <img src={savannaImage} alt="Hamparan alam terbuka di sekitar Bukit Cumbri" />
                <span className="attraction-icon">
                  <Tent aria-hidden="true" />
                </span>
              </div>
              <div className="attraction-copy">
                <h3>Camping Friendly</h3>
                <p>
                  Area camping dengan view luar biasa, cocok untuk menghabiskan malam di alam bebas.
                </p>
              </div>
            </article>
            <article className="attraction-card">
              <div className="attraction-image-wrap">
                <img src={summitImage} alt="Pemandangan dari spot foto di Bukit Cumbri" />
                <span className="attraction-icon">
                  <Bike aria-hidden="true" />
                </span>
              </div>
              <div className="attraction-copy">
                <h3>Spot Foto Instagramable</h3>
                <p>Banyak spot menarik untuk mengabadikan momen terbaik kamu.</p>
              </div>
            </article>
            <article className="attraction-card">
              <div className="attraction-image-wrap">
                <img src={savannaImage} alt="Udara segar dan suasana tenang di perbukitan" />
                <span className="attraction-icon">
                  <Leaf aria-hidden="true" />
                </span>
              </div>
              <div className="attraction-copy">
                <h3>Udara Segar &amp; Tenang</h3>
                <p>Jauh dari keramaian kota, nikmati ketenangan dan udara yang masih segar.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="visitor-info-section" id="lokasi" aria-labelledby="visitor-info-heading">
        <div className="page-shell visitor-info-shell">
          <div className="visitor-info-heading">
            <p className="section-kicker">PANDUAN BERKUNJUNG</p>
            <h2 id="visitor-info-heading">
              Informasi Penting
              <br />
              Sebelum Berkunjung
            </h2>
            <span className="heading-mountain" aria-hidden="true">
              <Mountain />
            </span>
          </div>

          <div className="visitor-info-grid">
            <article className="visitor-info-card">
              <MapPin aria-hidden="true" />
              <div>
                <h3>Rute &amp; Akses</h3>
                <p>Akses dapat ditempuh dari Wonogiri atau Ponorogo.</p>
              </div>
            </article>
            <article className="visitor-info-card">
              <Utensils aria-hidden="true" />
              <div>
                <h3>Fasilitas</h3>
                <p>Area parkir, warung, toilet, mushola, dan camping ground.</p>
              </div>
            </article>
            <article className="visitor-info-card">
              <Backpack aria-hidden="true" />
              <div>
                <h3>Persiapan</h3>
                <p>
                  Gunakan alas kaki nyaman, bawa jaket dan air minum, serta bawa kembali sampah.
                </p>
              </div>
            </article>
            <article className="visitor-info-card">
              <ShieldAlert aria-hidden="true" />
              <div>
                <h3>Tips</h3>
                <p>Jaga kebersihan, hormati alam, dan tetap hati-hati.</p>
              </div>
            </article>
          </div>

          <div className="visitor-stats" aria-label="Informasi singkat Bukit Cumbri">
            <div>
              <Mountain aria-hidden="true" />
              <span>
                Ketinggian<strong>638 mdpl</strong>
              </span>
            </div>
            <div>
              <MapPin aria-hidden="true" />
              <span>
                Lokasi<strong>Perbatasan Wonogiri &amp; Ponorogo</strong>
              </span>
            </div>
            <div>
              <Sun aria-hidden="true" />
              <span>
                Suhu Rata-rata<strong>20° – 28°C</strong>
              </span>
            </div>
            <div>
              <Clock3 aria-hidden="true" />
              <span>
                Waktu Terbaik<strong>Pagi &amp; Sore Hari</strong>
              </span>
            </div>
          </div>

          <div className="location-layout">
            <div className="location-copy">
              <p className="section-kicker">LOKASI</p>
              <h3>
                Temukan Jalan Menuju
                <br />
                Bukit Cumbri
              </h3>
              <p>Berikut peta lokasi dan rute perjalanan menuju Bukit Cumbri.</p>
              <Button asChild className="map-button" size="default">
                <a href={GOOGLE_MAPS_PLACE_URL} target="_blank" rel="noreferrer">
                  Buka di Google Maps <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <a
                className="alternate-route-link"
                href={ponorogoMapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Lihat akses dari Ponorogo
              </a>
            </div>

            <div className="route-map">
              <iframe
                className="route-map-embed"
                src={GOOGLE_MAPS_EMBED_URL}
                title="Peta Bukit Cumbri di Google Maps"
                width="600"
                height="450"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <div className="route-steps">
            <div className="route-steps-title">
              <span>RUTE UTAMA</span>
              <strong>Wonogiri – Bukit Cumbri</strong>
            </div>
            <ol>
              <li>
                <MapPin aria-hidden="true" />
                <span>Kota Wonogiri</span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>Wuryantoro</span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>Desa Kepyar</span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>Bukit Cumbri</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="closing-quote-section" aria-label="Kutipan tentang Bukit Cumbri">
        <img className="closing-quote-image" src={bukitOneImage} alt="" aria-hidden="true" />
        <div className="closing-quote-overlay">
          <blockquote>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <p>Alam yang indah akan selalu menemukan cara untuk menenangkan jiwa.</p>
            <cite>— Nikmati Bukit Cumbri —</cite>
          </blockquote>
        </div>
      </section>

      <section className="end-gallery-section" id="galeri" aria-labelledby="end-gallery-heading">
        <div className="page-shell end-gallery-inner">
          <div className="end-gallery-heading">
            <p className="section-kicker">GALERI</p>
            <h2 className="section-title" id="end-gallery-heading">
              Momen Terbaik di Bukit Cumbri
            </h2>
          </div>
          <div className="gallery-mosaic">
            <img
              className="gallery-photo gallery-photo-main"
              src={bukitOneImage}
              alt="Matahari terbit di balik pegunungan Bukit Cumbri"
            />
            <img
              className="gallery-photo gallery-photo-one"
              src={bukitTwoImage}
              alt="Puncak berbatu dikelilingi lautan awan"
            />
            <img
              className="gallery-photo gallery-photo-two"
              src={summitImage}
              alt="Pemandangan perbukitan dari puncak"
            />
            <img
              className="gallery-photo gallery-photo-three"
              src={bukitThreeImage}
              alt="Suasana senja di puncak Bukit Cumbri"
            />
            <img
              className="gallery-photo gallery-photo-four"
              src={savannaImage}
              alt="Padang rumput terbuka di kawasan Bukit Cumbri"
            />
            <img
              className="gallery-photo gallery-photo-five"
              src={heroImage}
              alt="Cahaya pagi menyinari perbukitan"
            />
          </div>
          <a
            className="gallery-cta"
            href="https://www.instagram.com/bukit_cumbri_official?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noreferrer"
          >
            Lihat Galeri Lengkap <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="contact-section" id="kontak" aria-labelledby="contact-heading">
        <div className="page-shell contact-inner">
          <div className="contact-heading">
            <p className="section-kicker">TETAP TERHUBUNG</p>
            <h2 className="section-title" id="contact-heading">
              Tetap Terhubung
            </h2>
            <p className="contact-description">
              Dapatkan informasi terbaru, cerita, dan tips perjalanan langsung dari Bukit Cumbri.
            </p>
          </div>
          <div className="contact-action">
            <a
              className="contact-cta"
              href="https://wa.me/6281215834888"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-cta-copy">
                <MessageCircle aria-hidden="true" />
                <span>
                  <small>Hubungi kami melalui WhatsApp</small>
                  <strong>0812-1583-4888</strong>
                </span>
              </span>
              <span className="contact-cta-button">
                Hubungi <ArrowRight aria-hidden="true" />
              </span>
            </a>
            <Sprout className="contact-decoration" aria-hidden="true" />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <div className="footer-main">
            <a className="brand-mark footer-brand" href="#top">
              <img className="brand-logo" src="/logo.png" alt="" aria-hidden="true" />
              <span className="brand-copy">
                <span>CUMBRI</span>
                <strong>The Golden Sunrise of Central & East Java</strong>
              </span>
            </a>
            <p>
              Pesona perbukitan di perbatasan Wonogiri, Jawa Tengah dan Ponorogo, Jawa Timur.
            </p>
          </div>
          <nav className="footer-column" aria-label="Jelajahi">
            <h3>Jelajahi</h3>
            <a href="#top">Beranda</a>
            <a href="#tentang">Tentang</a>
            <a href="#rute">Daya Tarik</a>
          </nav>
          <nav className="footer-column" aria-label="Informasi">
            <h3>Informasi</h3>
            <a href="#lokasi">Lokasi &amp; Rute</a>
            <a href="#galeri">Galeri</a>
            <a href="#rute">Daya Tarik</a>
          </nav>
          <div className="footer-column footer-contact">
            <h3>Kontak</h3>
            <p>Perbatasan Wonogiri &amp; Ponorogo</p>
            <a href="https://wa.me/6281215834888" target="_blank" rel="noreferrer">
              WhatsApp: 0812-1583-4888
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Bukit Cumbri</span>
            <div className="footer-socials" aria-label="Media sosial Bukit Cumbri">
              <a
                href="https://www.instagram.com/bukit_cumbri_official?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=="
                aria-label="Instagram Bukit Cumbri"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram aria-hidden="true" />
              </a>
              <a
                href="https://www.threads.com/@bukit_cumbri_official?xmt=AQG0acSkNYMzbTAda_WA2O0K827CSJqiPP2sZfC8pBzwCvU"
                aria-label="Threads Bukit Cumbri"
                target="_blank"
                rel="noreferrer"
              >
                <AtSign aria-hidden="true" />
              </a>
            </div>
            <a href="#top" className="back-to-top">
              Kembali ke atas <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
