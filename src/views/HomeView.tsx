import type { Dictionary } from '@/i18n';
import { GameCard, ReviewsSection, StatsSection } from '@widgets';
import Image from 'next/image';
import Link from 'next/link';

import { ScrubberGallery } from '@features/cat-selector';
import { CustomizerPanel } from '@features/customizer';
import { AD_SLOTS } from '@shared/lib/adsense-slots';
import { buttonVariants } from '@shared/ui/button';
import { CTACard } from '@shared/ui/cta-card';
import { FeatureCard } from '@shared/ui/feature-card';
import { GoogleAd } from '@shared/ui/google-add';
import { PageContainer } from '@shared/ui/page-container';
import { SectionHeading } from '@shared/ui/section-heading';
import { Separator } from '@shared/ui/separator';

interface IHomeViewProps {
  dict: Dictionary;
  lang: string;
}

export function HomeView({ dict, lang }: IHomeViewProps) {
  const h = dict.home;
  const APP_STORE_URL = process.env.NEXT_PUBLIC_SAFARI_APP_STORE_URL ?? '';

  const features = [
    { icon: '🐱', title: h.feature1Title, desc: h.feature1Desc },
    { icon: '🎨', title: h.feature2Title, desc: h.feature2Desc },
    { icon: '🌙', title: h.feature3Title, desc: h.feature3Desc },
  ];

  const howSteps = [
    { title: h.howStep1Title, desc: h.howStep1Desc },
    { title: h.howStep2Title, desc: h.howStep2Desc },
    { title: h.howStep3Title, desc: h.howStep3Desc },
  ];

  return (
    <PageContainer>
      <section className="text-center space-y-5 sm:space-y-6">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-balance">
          {h.headingPart1} <span className="text-[#80deea]">{h.headingAccent}</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto text-balance">{h.description}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`https://chromewebstore.google.com/detail/nyan-cat-extension/${process.env.NEXT_PUBLIC_PROD_EXTENSION_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: 'lg',
              variant: 'accent',
              className: 'text-base px-8',
            })}
          >
            {h.cta}
          </a>
          {APP_STORE_URL ? (
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'text-base px-8',
              })}
            >
              <Image src="/safari-icon.png" alt="" width={14} height={14} unoptimized />
              {dict.customizerPage.banner.safariCta}
            </a>
          ) : null}
        </div>
      </section>

      <section className="space-y-6 sm:space-y-8">
        <SectionHeading title={h.galleryHeading} description={h.galleryDesc} />

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 sm:gap-8 items-start">
          <ScrubberGallery
            uploadLabel={dict.customizer.uploadGif}
            sectionLabels={dict.customizer.sections}
            themeLabels={dict.customizer.themes}
            isMainPage
          />
          <div className="lg:sticky lg:top-20">
            <CustomizerPanel
              labels={{
                adjustPosition: dict.customizer.adjustPosition,
                height: dict.customizer.height,
                topOffset: dict.customizer.topOffset,
              }}
              previewLabels={{
                label: dict.preview.label,
                player: dict.preview.player,
              }}
              isMainPage
            />
          </div>
        </div>
      </section>

      <GameCard
        labels={{
          heading: h.gameHeading,
          description: h.gameDescription,
          cta: h.gameCta,
          imageAlt: h.gameImageAlt,
        }}
      />

      <section className="max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-balance">{h.introHeading}</h2>
        <p className="text-muted-foreground leading-relaxed text-pretty">{h.introBody1}</p>
        <p className="text-muted-foreground leading-relaxed text-pretty">{h.introBody2}</p>
      </section>

      <StatsSection
        labels={{
          totalInstalls: dict.stats.totalInstalls,
          activeUsers: dict.stats.activeUsers,
          countries: dict.stats.countries,
          dailyUsers: dict.stats.dailyUsers,
          catThemes: dict.stats.catThemes,
        }}
      />

      <GoogleAd slot={AD_SLOTS.homeMid} />

      <section className="space-y-6">
        <SectionHeading title={h.howHeading} description={h.howIntro} align="center" />
        <div className="grid sm:grid-cols-3 gap-4">
          {howSteps.map(({ title, desc }) => (
            <FeatureCard key={title} title={title} description={desc} />
          ))}
        </div>
      </section>

      <Separator />

      <section className="grid sm:grid-cols-3 gap-4 sm:gap-6">
        {features.map(({ icon, title, desc }) => (
          <FeatureCard key={title} icon={icon} title={title} description={desc} align="center" />
        ))}
      </section>

      <section className="max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-balance">{h.useCasesHeading}</h2>
        <p className="text-muted-foreground leading-relaxed text-pretty">{h.useCasesBody1}</p>
        <p className="text-muted-foreground leading-relaxed text-pretty">{h.useCasesBody2}</p>
        <p className="text-muted-foreground leading-relaxed text-pretty">{h.useCasesBody3}</p>
      </section>

      <GoogleAd slot={AD_SLOTS.homeFooter} />

      <ReviewsSection
        labels={{
          heading: dict.reviews.heading,
          rateUs: dict.reviews.rateUs,
          reviews: dict.reviews.reviews,
          showMore: dict.reviews.showMore,
          showLess: dict.reviews.showLess,
        }}
      />

      <CTACard title={h.trustHeading} body={h.trustBody}>
        <a
          href={process.env.NEXT_PUBLIC_GIT_HUB_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent"
        >
          {h.trustLinkGithubLabel}
        </a>
        <Link href={`/${lang}/support`} className="link-accent">
          {h.trustLinkSupportLabel}
        </Link>
      </CTACard>
    </PageContainer>
  );
}
