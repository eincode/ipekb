import {
  Card,
  Container,
  Heading,
  Icon,
  Label,
  PageTitle,
  Text,
  Title,
} from "../components/ui";

const PENGURUS = [
  { role: "Ketua Umum", name: "Wahyu Dhayat Minulyo, S.KM, M. AP" },
  { role: "Sekretaris Umum", name: "Dulgani, S.Sos, M.M" },
  { role: "Bendahara Umum", name: "Gani Adhitya Tama, S.H, M.M" },
];

const VISI =
  "MEWUJUDKAN PENYULUH KB YANG PROFESIONAL, TANGGUH DAN BERKARAKTER DALAM WADAH ORGANISASI PROFESI IPeKB INDONESIA";

const MISI = [
  "Menyatukan seluruh Penyuluh KB dalam wadah Organisasi Profesi IPeKB Indonesia",
  "Meningkatkan profesionalisme dan kompetensi anggota",
  "Memperjuangkan aspirasi, hak dan kesejahteraan anggota",
  "Mendukung dan ikut mensukseskan Program Kependudukan, Keluarga Berencana dan Pembangunan Keluarga (KKBPK) untuk terwujudnya Norma Keluarga Kecil Bahagia Sejahtera (NKKBS)",
];

export default function ProfilPage() {
  return (
    <Container className="py-10 flex flex-col gap-10">
      <div>
        <PageTitle>PROFIL DPD IPeKB JAWA TENGAH</PageTitle>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 flex flex-col gap-4">
          <Heading as="h2" className="text-balance">
            Ikatan Penyuluh Keluarga Berencana Provinsi Jawa Tengah
          </Heading>
          <Text size="lg">
            Dewan Pengurus Daerah (DPD) IPeKB Indonesia Provinsi Jawa Tengah
            merupakan organisasi profesi resmi bagi para Penyuluh Keluarga
            Berencana (PKB) dan Petugas Lapangan Keluarga Berencana (PLKB) yang
            bertugas di 35 kabupaten/kota se-Jawa Tengah.
          </Text>
          <Text>
            Dengan semangat “Inspirasi Lintas Generasi”, IPeKB Jawa Tengah terus
            mendorong peningkatan kompetensi, solidaritas anggota, serta inovasi
            pendampingan keluarga berkualitas bersama BKKBN dan pemerintah
            daerah.
          </Text>
        </div>
        <div className="md:col-span-5 aspect-video rounded-md overflow-hidden bg-light-surface-container border border-light-outline-variant">
          <iframe
            src="https://www.youtube-nocookie.com/embed/XcT40WWioX4"
            title="Video profil DPD IPeKB Jawa Tengah"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <Card as="article">
          <div className="flex items-center gap-2 text-brand-navy">
            <Icon name="visibility" size="xl" />
            <Title size="lg" tone="navy">
              Visi
            </Title>
          </div>
          <Text tone="default" className="font-semibold">
            {VISI}
          </Text>
        </Card>
        <Card as="article">
          <div className="flex items-center gap-2 text-brand-navy">
            <Icon name="flag" size="xl" />
            <Title size="lg" tone="navy">
              Misi
            </Title>
          </div>
          <ul className="flex flex-col gap-2 list-disc pl-5 text-light-on-surface">
            {MISI.map((m) => (
              <li key={m} className="font-body text-body-md">
                {m}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="flex flex-col gap-5">
        <Heading as="h2" level="sm" tone="navy">
          Struktur Pengurus Inti (2026–2030)
        </Heading>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PENGURUS.map((p) => (
            <Card key={p.role} variant="outlined">
              <Label upper tone="navy">
                {p.role}
              </Label>
              <Title size="lg" tone="default">
                {p.name}
              </Title>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
}
