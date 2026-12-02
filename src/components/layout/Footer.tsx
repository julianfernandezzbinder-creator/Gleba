import Logo from '../ui/Logo'

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

export default function Footer() {
  return (
    <footer>
      <div className="page-width footer__content">
        <Logo large />
        <a
          className="instagram"
          href="https://www.instagram.com/estudio.gleba/"
          target="_blank"
          rel="noreferrer"
        >
          <img src={asset('instagram-icon.png')} alt="" />
          <span>estudio.gleba</span>
        </a>
      </div>
    </footer>
  )
}