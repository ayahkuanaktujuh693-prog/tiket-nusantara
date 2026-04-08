import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexRoute,
})

function IndexRoute() {
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setTimeout(() => {
      setIsSearching(false)
      alert('Pencarian penerbangan berhasil (Demo)')
    }, 1500)
  }

  const cities = [
    { value: 'CGK', label: 'Jakarta (CGK)' },
    { value: 'DPS', label: 'Bali (DPS)' },
    { value: 'SUB', label: 'Surabaya (SUB)' },
    { value: 'KNO', label: 'Medan (KNO)' },
    { value: 'UPG', label: 'Makassar (UPG)' },
  ]

  return (
    <div className="font-sans text-gray-800">
      {/* Disclaimer Bar */}
      <div className="bg-[#d81b60] text-white text-xs py-2 px-4 text-center">
        <i className="fa-solid fa-circle-info mr-2"></i>
        TiketNusantara adalah agen perjalanan independen dan bukan situs web maskapai penerbangan resmi.
      </div>

      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <a href="#beranda" className="text-2xl font-bold text-[#e91e63] flex items-center">
                <i className="fa-solid fa-plane-departure mr-2"></i>
                TiketNusantara
              </a>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#beranda" className="text-gray-600 hover:text-[#e91e63] transition font-medium">Beranda</a>
              <a href="#pesan" className="text-gray-600 hover:text-[#e91e63] transition font-medium">Pesan Tiket</a>
              <a href="#layanan" className="text-gray-600 hover:text-[#e91e63] transition font-medium">Layanan & Bantuan</a>
              <a href="#kontak" className="text-gray-600 hover:text-[#e91e63] transition font-medium">Hubungi Kami</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden bg-[#fce4ec]">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80" 
            alt="Pesawat Terbang" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#d81b60] tracking-tight mb-6">
            Jelajahi Nusantara Bersama Kami
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10">
            Dapatkan tiket pesawat murah, aman, dan terpercaya ke seluruh destinasi di Indonesia.
          </p>
        </div>
      </section>

      {/* Search Form Section */}
      <section id="pesan" className="relative z-20 -mt-24 md:-mt-32 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-6 md:p-10">
          <div className="flex items-center mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              <i className="fa-solid fa-ticket mr-3 text-[#e91e63]"></i>
              Cari Tiket Pesawat
            </h2>
          </div>
          
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Asal</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-solid fa-location-dot text-gray-400"></i>
                </div>
                <select className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:border-[#e91e63] focus:ring-[#e91e63] py-3 bg-white/70" required>
                  <option value="">Pilih Kota Asal</option>
                  {cities.map(city => <option key={city.value} value={city.value}>{city.label}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Tujuan</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-solid fa-map-pin text-gray-400"></i>
                </div>
                <select className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:border-[#e91e63] focus:ring-[#e91e63] py-3 bg-white/70" required>
                  <option value="">Pilih Kota Tujuan</option>
                  {cities.map(city => <option key={city.value} value={city.value}>{city.label}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Tanggal Berangkat</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fa-regular fa-calendar text-gray-400"></i>
                </div>
                <input type="date" className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:border-[#e91e63] focus:ring-[#e91e63] py-3 bg-white/70" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Penumpang & Kelas</label>
              <div className="grid grid-cols-2 gap-2">
                <select className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-[#e91e63] focus:ring-[#e91e63] py-3 bg-white/70">
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} Penumpang</option>)}
                </select>
                <select className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-[#e91e63] focus:ring-[#e91e63] py-3 bg-white/70">
                  <option value="economy">Ekonomi</option>
                  <option value="business">Bisnis</option>
                  <option value="first">Kelas Utama</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-4 mt-4 text-right">
              <button 
                type="submit" 
                disabled={isSearching}
                className="w-full md:w-auto inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-xl shadow-lg text-white bg-[#e91e63] hover:bg-[#d81b60] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e91e63] transition disabled:opacity-70"
              >
                {isSearching ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin mr-2"></i> Mencari Tiket...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-magnifying-glass mr-2"></i> Cari Penerbangan
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Call Center Section */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#fce4ec] text-[#e91e63] mb-6">
            <i className="fa-solid fa-headset text-4xl"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Butuh Bantuan Pemesanan?</h2>
          <p className="text-lg text-gray-600 mb-8">Hubungi tim layanan pelanggan kami yang siap membantu Anda 24/7.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="tel:085715988854" className="inline-flex items-center px-6 py-3 border-2 border-[#e91e63] text-[#e91e63] font-bold rounded-full hover:bg-[#fce4ec] transition">
              <i className="fa-solid fa-phone mr-2"></i> 0857-1598-8854
            </a>
            <a href="https://wa.me/6285715988854" target="_blank" rel="noreferrer" className="inline-flex items-center px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 shadow-md transition">
              <i className="fa-brands fa-whatsapp text-xl mr-2"></i> Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="bg-[#fce4ec]/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Mengapa Memilih TiketNusantara?</h2>
            <p className="mt-4 text-lg text-gray-600">Layanan terbaik untuk kenyamanan perjalanan Anda.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition">
                <i className="fa-solid fa-rotate text-8xl text-[#e91e63]"></i>
              </div>
              <div className="w-14 h-14 bg-[#fce4ec] rounded-xl flex items-center justify-center text-[#e91e63] text-2xl mb-6">
                <i className="fa-solid fa-rotate"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Reschedule & Refund</h3>
              <p className="text-gray-600 leading-relaxed">Fleksibilitas penuh untuk mengubah jadwal atau membatalkan penerbangan Anda dengan proses yang mudah dan transparan.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition">
                <i className="fa-solid fa-plane-circle-check text-8xl text-[#e91e63]"></i>
              </div>
              <div className="w-14 h-14 bg-[#fce4ec] rounded-xl flex items-center justify-center text-[#e91e63] text-2xl mb-6">
                <i className="fa-solid fa-plane-circle-check"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Flight Information</h3>
              <p className="text-gray-600 leading-relaxed">Dapatkan pembaruan langsung tentang status penerbangan, gerbang keberangkatan, dan informasi penting lainnya secara real-time.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition">
                <i className="fa-solid fa-user-clock text-8xl text-[#e91e63]"></i>
              </div>
              <div className="w-14 h-14 bg-[#fce4ec] rounded-xl flex items-center justify-center text-[#e91e63] text-2xl mb-6">
                <i className="fa-solid fa-user-clock"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Customer Service</h3>
              <p className="text-gray-600 leading-relaxed">Tim ahli kami selalu siap siaga sepanjang hari untuk menjawab pertanyaan dan menyelesaikan masalah perjalanan Anda kapan pun.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-2">
              <a href="#beranda" className="text-3xl font-bold text-[#fce4ec] flex items-center mb-6">
                <i className="fa-solid fa-plane-departure mr-3 text-[#e91e63]"></i>
                TiketNusantara
              </a>
              <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
                Platform terpercaya Anda untuk pemesanan tiket pesawat murah, aman, dan bergaransi di seluruh Indonesia.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#e91e63] hover:text-white transition">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#e91e63] hover:text-white transition">
                  <i className="fa-brands fa-twitter"></i>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#e91e63] hover:text-white transition">
                  <i className="fa-brands fa-instagram"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2">Tautan Cepat</h4>
              <ul className="space-y-3">
                <li><a href="#beranda" className="text-gray-400 hover:text-[#e91e63] transition">Beranda</a></li>
                <li><a href="#pesan" className="text-gray-400 hover:text-[#e91e63] transition">Pesan Tiket</a></li>
                <li><a href="#layanan" className="text-gray-400 hover:text-[#e91e63] transition">Layanan</a></li>
                <li><a href="#kontak" className="text-gray-400 hover:text-[#e91e63] transition">Kontak</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white border-b border-gray-700 pb-2">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <i className="fa-solid fa-location-dot mt-1 mr-3 text-[#e91e63]"></i>
                  <span className="text-gray-400">Jl. Jendral Sudirman No. 123, Jakarta Pusat</span>
                </li>
                <li className="flex items-center">
                  <i className="fa-solid fa-envelope mr-3 text-[#e91e63]"></i>
                  <a href="mailto:cs@tiketnusantara-agen.com" className="text-gray-400 hover:text-white transition">cs@tiketnusantara-agen.com</a>
                </li>
                <li className="flex items-center">
                  <i className="fa-solid fa-phone mr-3 text-[#e91e63]"></i>
                  <span className="text-gray-400">0857-1598-8854</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} TiketNusantara. All rights reserved.</p>
            <p className="mt-2 md:mt-0">
              Disclaimer: Kami adalah agen travel independen.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
