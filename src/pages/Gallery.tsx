import { PageHeader } from '../components/PageHeader'
import { GalleryGrid } from '../components/GalleryGrid'

export function Gallery() {
  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="A look at our shop, our team, and the vehicles we've brought back to life."
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <GalleryGrid />
        </div>
      </section>
    </>
  )
}