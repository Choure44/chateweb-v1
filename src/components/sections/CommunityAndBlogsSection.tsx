"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BLOGS_CORNER_SECTION,
  HOME_FAQS_SECTION,
  INSTA_COMMUNITY_SECTION,
  type BlogPostItem,
  type InstaPostItem,
} from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

function EditorialBandHeading({ id, title }: { id: string; title: string }) {
  return (
    <Reveal>
      <div className="text-center">
        <h2
          id={id}
          className="font-heading text-2xl font-semibold uppercase tracking-[0.015em] text-[#7A1D2B] sm:text-[1.75rem]"
        >
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-3 block h-[2px] w-11 rounded-full bg-[#7A1D2B]"
        />
      </div>
    </Reveal>
  );
}

function EditorialPhotoCard({
  item,
  sizes,
}: {
  item: InstaPostItem | BlogPostItem;
  sizes: string;
}) {
  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E8E2D9] bg-white shadow-[0_8px_24px_-16px_rgba(28,27,25,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(28,27,25,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1D2B]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEAE2]">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${item.objectPosition}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7A746C]">
          {item.category}
        </p>
        <h3 className="mt-2 font-heading text-[15px] font-semibold leading-snug text-[#1C1B19] transition-colors group-hover:text-[#7A1D2B] sm:text-base">
          {item.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#5C5852] sm:text-[13px]">
          {item.description}
        </p>
      </div>
    </Link>
  );
}

export function CommunityAndBlogsSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    HOME_FAQS_SECTION.items[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <div aria-label="Instagram Community, Blogs Corner, and FAQs">
      {/* Band 1: Check out our Insta Community */}
      <section
        aria-labelledby="insta-community-heading"
        className="border-t border-[#E8E2D9] bg-[#F6F2EC] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <EditorialBandHeading
            id="insta-community-heading"
            title={INSTA_COMMUNITY_SECTION.title}
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INSTA_COMMUNITY_SECTION.posts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.05} className="h-full">
                <EditorialPhotoCard
                  item={post}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href={INSTA_COMMUNITY_SECTION.followHref}
              className="inline-flex items-center justify-center rounded-md bg-[#7A1D2B] px-7 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#5E1520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1D2B]"
            >
              {INSTA_COMMUNITY_SECTION.followLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* Band 2: Blogs Corner */}
      <section
        aria-labelledby="blogs-corner-heading"
        className="border-t border-[#E8E2D9] bg-[#FAF8F4] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <EditorialBandHeading
            id="blogs-corner-heading"
            title={BLOGS_CORNER_SECTION.title}
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOGS_CORNER_SECTION.posts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.05} className="h-full">
                <EditorialPhotoCard
                  item={post}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: FAQs */}
      <section
        aria-labelledby="home-faqs-heading"
        className="border-t border-[#E8E2D9] bg-[#F6F2EC] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <EditorialBandHeading
            id="home-faqs-heading"
            title={HOME_FAQS_SECTION.title}
          />

          <div className="mx-auto mt-8 max-w-2xl space-y-3">
            {HOME_FAQS_SECTION.items.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-button`;

              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-lg border border-[#E8E2D9] bg-white shadow-[0_4px_14px_-10px_rgba(28,27,25,0.1)]"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-left text-sm font-semibold text-[#2A1D1F] transition-colors hover:text-[#7A1D2B] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7A1D2B] sm:text-[15px]"
                    >
                      <svg
                        viewBox="0 0 10 10"
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 fill-current text-[#5E1A24] transition-transform duration-200 ${
                          isOpen ? "rotate-90" : "rotate-0"
                        }`}
                      >
                        <polygon points="2,1 9,5 2,9" />
                      </svg>
                      <span>{faq.question}</span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 pl-[2.65rem] text-xs leading-relaxed text-[#5C5852] sm:text-[13px]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
