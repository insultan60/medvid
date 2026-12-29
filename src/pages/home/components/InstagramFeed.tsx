import Photo from "@/components/base/Photo";
import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";
import { instagramTiles } from "@/mocks/home";
import ButtonLabel from "@/components/base/ButtonLabel";

export default function InstagramFeed() {
  return (
    <section
      id="journal"
      className="relative z-20 bg-background-50 px-4 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          index="09"
          label="Follow Our Journey"
          title="@team_medved"
          description="New listings, neighborhood stories, and behind-the-scenes moments from across Los Angeles."
          align="left"
          className="max-w-2xl"
        />

        <Reveal y={20} delay={180}>
          <div className="mt-9 flex flex-wrap items-center justify-start gap-x-10 gap-y-4">
            <a
              href="https://www.instagram.com/team_medved/"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="btn btn-outline inline-flex items-center gap-2.5 px-6 py-3 btn-label"
            >
              <ButtonLabel>Follow Us</ButtonLabel>
              <i className="ri-instagram-line text-sm" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {instagramTiles.map((tile, index) => (
            <Reveal key={tile.image} index={index} step={90} y={26}>
              <a
                href="https://www.instagram.com/team_medved/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label="Open Team Medved on Instagram"
                className="group relative block aspect-square w-full overflow-hidden bg-secondary-200"
              >
                <Photo
                  sizes="(min-width: 1024px) 17vw, 50vw"
                  src={tile.image}
                  alt={tile.alt}
                  className="img-push absolute inset-0 h-full w-full object-cover object-top"
                />
                <span className="veil" aria-hidden="true" />

                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-background-50/40 text-background-50 transition-opacity duration-300 group-hover:opacity-0">
                  <i className="ri-instagram-line text-sm" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}