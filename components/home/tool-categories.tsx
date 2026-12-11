import { Container } from "@/components/container";
import { CategoryCard } from "@/components/category-card";
import { SectionHeader } from "@/components/section-header";
import { toolCategories } from "@/config/tools";

/** Overview of the tool categories. */
export function ToolCategories() {
  return (
    <section
      id="tool-categories"
      className="relative border-y border-white/[0.06] bg-white/[0.015] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 size-[22rem] -translate-y-1/2 rounded-full bg-sky-500/[0.07] blur-[120px]"
      />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            eyebrow="Categories"
            title={
              <>
                Built for every{" "}
                <span className="text-gradient">image workflow</span>
              </>
            }
            description="Whatever you need to do with an image, there is a focused category of tools for the job."
            className="max-w-2xl"
          />
          <p className="hidden max-w-[15rem] text-sm leading-relaxed text-faint lg:block">
            Compression, conversion, resizing and editing — organised so the
            right tool is always one click away.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
