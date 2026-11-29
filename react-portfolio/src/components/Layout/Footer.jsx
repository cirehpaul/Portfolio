import React from 'react'
import content from '../../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-6">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <p className="text-[0.75rem] text-white/50">
          {content.footer.copyright}
        </p>
      </div>
    </footer>
  )
}
