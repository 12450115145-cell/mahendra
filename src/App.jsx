import './App.css'

function App() {
  // Data Profil Pribadi
  const profileData = {
    name: 'Mahendra Syafitra',
    nim: '12450115145',
    status: 'Mahasiswa UIN Suska Riau',
    email: 'dra041111@gmail.com',
    instagram: '@mahendrasyafitra',
    whatsapp: '0895414080384',
    image: '/foto2.jpeg',
    education: [
      { level: 'Perguruan Tinggi', school: 'UIN Suska Riau' },
      { level: 'SMK', school: 'SMK Negeri 2 Pekanbaru' },
      { level: 'SMP', school: 'SMP Negeri 1 Siak Hulu' },
      { level: 'SD', school: 'SDN 018 Kubang Jaya' },
    ],
  }

  return (
    <div className="app-container">
      {/* Profil Saya Section */}
      <section className="profile-section">
        <h1>Profil Saya</h1>
        <div className="profile-content">
          <div className="profile-image">
            <img src={profileData.image} alt={profileData.name} />
          </div>
          <div className="profile-details">
            <div className="detail-row">
              <p><strong>Nama:</strong> {profileData.name}</p>
              <p><img src="/email.jpg" alt="Email" className="email-icon" /> <strong>Email:</strong> <a href={`mailto:${profileData.email}`}>{profileData.email}</a></p>
            </div>
            <div className="detail-row">
              <p><strong>NIM:</strong> {profileData.nim}</p>
              <p><img src="/ig.jpg" alt="Instagram" className="instagram-icon" /> <strong>Instagram:</strong> <a href="https://www.instagram.com/mahendrasyafitraa?igsh=NmpvODFsNzRqeHls" target="_blank" rel="noopener noreferrer">{profileData.instagram}</a></p>
            </div>
            <div className="detail-row">
              <p><strong>Status:</strong> {profileData.status}</p>
              <p><img src="/wa.jpg" alt="WhatsApp" className="wa-icon" /> <strong>WhatsApp:</strong> <a href={`https://wa.me/${profileData.whatsapp}`} target="_blank" rel="noopener noreferrer">{profileData.whatsapp}</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Riwayat Pendidikan Section */}
      <section className="education-section">
        <h2>Riwayat Pendidikan</h2>
        <table className="education-table">
          <thead>
            <tr>
              <th>Jenjang</th>
              <th>Nama Sekolah/Instansi</th>
            </tr>
          </thead>
          <tbody>
            {profileData.education.map((edu, index) => (
              <tr key={index}>
                <td>{edu.level}</td>
                <td>{edu.school}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default App
