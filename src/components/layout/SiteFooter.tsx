import { Link } from 'react-router-dom'
import { Container } from '../ui/Container.tsx'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-ink text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white">
              <img src="/brand/kinaku-icon.png" alt="" className="h-9 w-auto" />
            </span>
            <p className="font-display text-2xl font-extrabold tracking-wide">KINAKU</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-white/80">
            Keperawatan Integratif Neuropati dalam Asuhan Kaki Diabetik. Pendampingan digital oleh perawat Puskesmas.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Tes & Monitoring</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link to="/monitoring/gejala-neuropati">Cek Gejala Neuropati</Link></li>
            <li><Link to="/monitoring/fungsi-kaki">Cek Fungsi Kaki</Link></li>
            <li><Link to="/monitoring/sirkulasi">Cek Sirkulasi Mandiri</Link></li>
            <li><Link to="/puskesmas">Puskesmas</Link></li>
            <li><Link to="/rekomendasi">Rekomendasi</Link></li>
            <li><Link to="/masuk">Admin Puskesmas</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Hubungi Kami</p>
          <p className="mt-3 text-sm leading-6 text-white/80">
            Jl. Poros Soppeng, Kel. Bilokka, Kec. Panca Lautang, Kab. Sidrap
            <br />
            +62 811 422 108
            <br />
            idkinaku@mail.com
            <br />
            Senin–Jumat, 09.00–16.00
          </p>
        </div>
      </Container>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} kinaku.id
      </div>
    </footer>
  )
}
