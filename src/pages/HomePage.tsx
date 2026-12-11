import { useEffect, useState } from 'react'
import { Button, CarouselIndicators, Container, Display, HighlightCard } from '../components/ui'
import { getArticles } from '../lib/articles'

const SLIDES = getArticles('Pawarta').slice(0, 4)
const AUTOPLAY_MS = 6000

export default function HomePage() {
  const [slide, setSlide] = useState(0)

  // Auto-advance; restarts whenever the slide changes (including manual selection).
  useEffect(() => {
    if (SLIDES.length < 2) return
    const id = window.setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [slide])

  return (
    <>
      <section
        className="relative w-full h-[640px] lg:h-[680px] overflow-hidden bg-light-surface-container-highest"
        aria-roledescription="carousel"
        aria-label="Sorotan Pawarta"
      >
        {SLIDES.map((a, i) => {
          const active = i === slide
          return (
            <div
              key={a.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} dari ${SLIDES.length}`}
              aria-hidden={!active}
              inert={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
              <img
                src={a.image}
                alt={a.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/90 via-light-on-surface/55 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-light-on-surface/80 via-light-on-surface/35 to-transparent" />

              <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 h-full flex flex-col justify-end pb-20">
                <div className="max-w-xl flex flex-col items-start gap-6">
                  <Display className="text-balance [text-shadow:0_2px_10px_rgba(11,28,48,0.9)]">
                    {a.title}
                  </Display>
                  <Button to={`/pawarta/${a.slug}`} size="lg">
                    Baca Artikel
                  </Button>
                </div>
              </div>
            </div>
          )
        })}

        {SLIDES.length > 1 && (
          <CarouselIndicators
            count={SLIDES.length}
            activeIndex={slide}
            onSelect={setSlide}
            className="z-20"
          />
        )}
      </section>

      <section className="w-full bg-light-surface py-12">
        <Container className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <HighlightCard
            to="/pawarta"
            eyebrow="Pawarta Terkini"
            title="Liputan Kegiatan & Konsolidasi Daerah"
            description="Ikuti dokumentasi resmi rapat kerja, jambore, dan pembinaan penyuluh di 35 kabupaten/kota Jawa Tengah."
            actionLabel="Lihat Pawarta"
          />
          <HighlightCard
            to="/opini"
            eyebrow="Opini & Gagasan"
            title="Pemikiran Strategis Penyuluh KB"
            description="Esai dan refleksi lapangan mengenai ketahanan keluarga, percepatan penurunan stunting, dan inovasi digital."
            actionLabel="Baca Opini"
          />
          <HighlightCard
            to="/literatur"
            eyebrow="Pustaka Literatur"
            title="Pedoman, Modul & Regulasi"
            description="Akses dokumen teknis, petunjuk pelaksanaan, dan materi edukasi keluarga berencana untuk anggota."
            actionLabel="Buka Literatur"
          />
        </Container>
      </section>
    </>
  )
}
