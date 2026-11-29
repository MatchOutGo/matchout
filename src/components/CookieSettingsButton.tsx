'use client'

export default function CookieSettingsButton({ text }: { text: string }) {
  const handleResetCookies = () => {
    document.cookie = "cookie_consent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.reload();
  }

  return (
    <button
      onClick={handleResetCookies}
      className="hover:text-[#0066cc] transition-colors"
    >
      {text}
    </button>
  )
}