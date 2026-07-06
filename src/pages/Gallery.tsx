import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const eventGalleryImages = Object.entries(
  import.meta.glob("@/assets/event_*.jpeg", { eager: true, import: "default" }) as Record<string, string>
)
  .sort(([a], [b]) => {
    const aNumber = Number(a.match(/event_(\d+)/)?.[1] ?? 0);
    const bNumber = Number(b.match(/event_(\d+)/)?.[1] ?? 0);
    return aNumber - bNumber;
  })
  .map(([_, src], index) => ({
    src,
    alt: `Event gallery image ${index + 1}`,
    caption: `Event activity ${index + 1}`,
  }));

const Gallery = () => {

  return (
    <Layout>
      {/* Hero */}
      {/* <section className="bg-gradient-to-b from-accent/20 to-bg py-12 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
              Events Gallery
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Showcasing GoLocal's community engagement, institutional partnerships, and commitment to Liberian food systems.
            </p>
          </div>
        </div>
      </section>  */}

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="container">
          <SectionHeading
            title="Recent Events & Activities"
            subtitle="Photos from our community events, product launches, and institutional supply deliveries"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {eventGalleryImages.map((image, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <div className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-muted-foreground">{image.caption}</p>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <div className="space-y-4">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full rounded-lg"
                    />
                    <p className="text-center text-muted-foreground">{image.caption}</p>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;