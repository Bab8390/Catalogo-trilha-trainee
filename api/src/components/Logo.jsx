export default function Logo({ size = 'md' }) {
  return (
    <a href="#/" className={`logo logo-${size}`} aria-label="KeyMaster, página inicial">
      <span className="logo-text">KEYMASTER</span>
    </a>
  )
}
