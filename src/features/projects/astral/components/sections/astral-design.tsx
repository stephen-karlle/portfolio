import { BreakdownFigure, BreakdownSection, BreakdownStory } from "@/features/projects/shared";

import { DESIGN_DECISIONS, PHONE_SCREENS } from "../../constants/design";
import { getScreen } from "../../utils/get-screen";

export function AstralDesign() {
  return (
    <BreakdownSection title="UI and UX">
      <div className="mt-2 flex w-full flex-col gap-16">
        {DESIGN_DECISIONS.map(({ title, text, image, alt, caption }) => (
          <BreakdownStory key={title} title={title} paragraphs={[text]}>
            <BreakdownFigure src={image} alt={alt} caption={caption} width={2400} height={1500} />
          </BreakdownStory>
        ))}

        <BreakdownStory
          title="The cutoff is always in view"
          paragraphs={[
            "Payroll is a race with dates. This ruler sits at the top of every screen on desktop: today, payday, and the day the cutoff ends.",
          ]}
        >
          <BreakdownFigure
            src={getScreen("day-ruler")}
            alt="Day ruler marking today, payday and the end of the cutoff"
            caption="The days between today and payday are the days left to fix things."
            width={2400}
            height={96}
            isScrollable
          />
        </BreakdownStory>

        <BreakdownStory
          title="The same app on a phone"
          paragraphs={[
            "A barista clocks out on a phone, not a laptop. The menu folds away, and the first thing on screen is still the sentence and the one button.",
          ]}
        >
          <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-8">
            {PHONE_SCREENS.map(({ image, alt, caption }) => (
              <BreakdownFigure
                key={image}
                src={image}
                alt={alt}
                caption={caption}
                width={1170}
                height={2532}
                sizes="(max-width: 640px) 50vw, 640px"
              />
            ))}
          </div>
        </BreakdownStory>
      </div>
    </BreakdownSection>
  );
}
