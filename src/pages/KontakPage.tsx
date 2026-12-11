import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  Button,
  Card,
  Container,
  FormField,
  IconInput,
  Input,
  InfoItem,
  PageTitle,
  Textarea,
  Title,
  Text,
  Toast,
} from '../components/ui'

const MAIL_TO = 'ipekbjawatengah@gmail.com'
const DEFAULT_SUBJECT = 'Pesan dari Website IPeKB Jawa Tengah'

const EMPTY = { nama: '', email: '', kota: '', subjek: '', pesan: '' }
type FormState = typeof EMPTY

export default function KontakPage() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [sent, setSent] = useState(false)

  const bind = (key: keyof FormState) => ({
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }))
    },
  })

  const handleSubmit = (e: FormEvent<HTMLElement>) => {
    e.preventDefault()
    const kota = form.kota.trim()
    const body = [
      form.pesan.trim(),
      '',
      '---',
      `Nama: ${form.nama.trim()}`,
      `Email: ${form.email.trim()}`,
      ...(kota ? [`Kabupaten/Kota: ${kota}`] : []),
    ].join('\r\n')
    const subject = form.subjek.trim() || DEFAULT_SUBJECT
    window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <Container className="py-10 flex flex-col gap-10">
      <div>
        <PageTitle>HUBUNGI KAMI</PageTitle>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <Card variant="muted" as="aside" className="md:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <Title as="h2" size="lg" tone="navy">
              Sekretariat DPD IPeKB Jawa Tengah
            </Title>
            <Text>Layanan informasi keanggotaan, kolaborasi kegiatan, dan korespondensi resmi organisasi.</Text>
          </div>
          <div className="flex flex-col gap-4">
            <InfoItem icon="location_on" label="Alamat Sekretariat">
              Jl. Pemuda No. 79, Sekayu, Kec. Semarang Tengah, Kota Semarang, Jawa Tengah 50132
            </InfoItem>
            <InfoItem icon="mail" label="Email Resmi">
              {MAIL_TO}
            </InfoItem>
          </div>
        </Card>

        <Card as="form" variant="panel" className="md:col-span-7 flex flex-col gap-5" onSubmit={handleSubmit}>
          <Title as="h2" size="lg" tone="navy">
            Kirim Pesan
          </Title>

          <Toast open={sent} onClose={() => setSent(false)}>
            Aplikasi email Anda dibuka dengan pesan yang sudah terisi. Silakan tekan kirim di aplikasi email untuk menyelesaikan.
          </Toast>

          <FormField label="Nama Lengkap">
            <Input type="text" placeholder="Masukkan nama lengkap Anda" required {...bind('nama')} />
          </FormField>
          <FormField label="Alamat Email">
            <IconInput
              icon="mail"
              type="email"
              inputMode="email"
              placeholder="nama@instansi.go.id"
              required
              {...bind('email')}
            />
          </FormField>
          <FormField label="Kabupaten / Kota">
            <Input type="text" placeholder="Contoh: Kota Semarang" {...bind('kota')} />
          </FormField>
          <FormField label="Subjek">
            <Input type="text" placeholder="Perihal pesan Anda" {...bind('subjek')} />
          </FormField>
          <FormField label="Pesan">
            <Textarea
              rows={4}
              placeholder="Tuliskan pertanyaan, aspirasi, atau informasi kerja sama..."
              required
              {...bind('pesan')}
            />
          </FormField>

          <div className="pt-1">
            <Button type="submit" size="lg">
              Kirim Pesan
            </Button>
          </div>
        </Card>
      </section>
    </Container>
  )
}
