import NavBar from '../../components/public-view/NavBar'
import SpaceBackground from '../../components/public-view/SpaceBackground'

export default function HeaderDemo() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0A0A0F]">
      <SpaceBackground particleCount={180} />

      <div className="relative z-10">
        <NavBar />
      </div>
    </main>
  )
}