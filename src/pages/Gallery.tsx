import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import gallery1 from "@/assets/gallery-1.jpeg";
import gallery2 from "@/assets/gallery-2.jpeg";
import gallery3 from "@/assets/gallery-3.jpeg";
import gallery4 from "@/assets/gallery-4.jpeg";

// Gallery images from local assets
const galleryImages = [
  {
    src: gallery1,
    alt: "Community farmers meeting with agricultural experts",
    caption: "Farmer training and capacity building workshop",
  },
  {
    src: gallery2,
    alt: "School children receiving food supplies",
    caption: "Institutional food distribution to local schools",
  },
  {
    src: gallery3,
    alt: "Agricultural processing facility",
    caption: "Modern food processing and quality control",
  },
  {
    src: gallery4,
    alt: "Community stakeholders discussing food systems",
    caption: "Multi-stakeholder dialogue on food security",
  },
  {
    src: gallery1,
    alt: "NGO representatives at supply chain meeting",
    caption: "Partnership development with development organizations",
  },
  {
    src: gallery2,
    alt: "Local market with fresh produce",
    caption: "Supporting local markets and value chains",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-accent/20 to-bg py-12 md:py-20">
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
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        <div className="container">
          <SectionHeading
            title="Recent Events & Activities"
            subtitle="Photos from our community events, product launches, and institutional supply deliveries"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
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