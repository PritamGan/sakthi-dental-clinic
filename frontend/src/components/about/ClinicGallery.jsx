import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const PHOTOS = [
  { src: '/images/xray-screen.webp', width: 1200, height: 800, caption: 'Digital X-ray review' },
  { src: '/images/clinic-chair.jpg', width: 1200, height: 800, caption: 'Comfortable, modern chairs' },
  { src: '/images/aligner.webp', width: 1000, height: 667, caption: 'Clear aligner therapy' },
];

// A small photo strip showing the clinic's equipment and treatment rooms.
export default function ClinicGallery() {
  return (
    <section className="pb-4">
      <Container>
        <SectionHeading
          align="left"
          eyebrow="Inside the clinic"
          title="Modern tools, calm rooms"
          lead="Technology that improves precision, in a space designed to feel unhurried."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {PHOTOS.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 90}>
              <figure className="group overflow-hidden rounded-3xl bg-surface-soft ring-1 ring-line dark:bg-night-900 dark:ring-night-700">
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.caption}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="px-5 py-3 text-sm font-medium text-ink-muted">{photo.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
