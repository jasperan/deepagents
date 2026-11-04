import type {ReactNode} from 'react';

import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

import {FeatureCards} from '../components/FeatureCards';
import {MusicBed} from '../components/MusicBed';
import {OutroCard} from '../components/OutroCard';
import {PanelRenderer} from '../components/PanelRenderer';
import {SceneBackdrop} from '../components/SceneBackdrop';
import {SceneHeader} from '../components/SceneHeader';
import {getVideoById} from '../data/videos';
import {fonts} from '../design/typography';
import {motion, palette, sceneDurations, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';

export type CampaignVideoProps = {
  videoId: string;
};

const sectionTitleStyle = {
  fontFamily: fonts.display,
  fontSize: 56,
  lineHeight: 1.08,
  letterSpacing: '-0.02em',
  fontWeight: 600,
  color: palette.text,
} as const;

const SceneScaffold = ({children}: {children: ReactNode}) => {
  return (
    <AbsoluteFill>
      <SceneBackdrop />
      <AbsoluteFill
        style={{
          padding: '64px 96px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const BrandMark = () => {
  return (
    <div
      style={{
        position: 'absolute',
        right: 96,
        bottom: 48,
        color: palette.textMute,
        fontFamily: fonts.mono,
        fontSize: 18,
        letterSpacing: '0.01em',
      }}
    >
      deepagents-oracle · campaign master
    </div>
  );
};

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 0, 16);
  const shift = slideUp(frame, 0, motion.rise, 16);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        opacity,
        transform: `translateY(${shift}px)`,
      }}
    >
      <div
        style={{
          color: palette.textMute,
          fontFamily: fonts.mono,
          fontSize: 20,
          letterSpacing: '0.02em',
        }}
      >
        {eyebrow}
      </div>
      <div style={sectionTitleStyle}>{title}</div>
      {description ? (
        <div
          style={{
            color: palette.textDim,
            fontFamily: fonts.body,
            fontSize: 26,
            lineHeight: 1.4,
            maxWidth: 1180,
          }}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
};

const BulletStack = ({bullets, columns = 1}: {bullets: string[]; columns?: number}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        alignContent: 'start',
        gap: spacing.md,
      }}
    >
      {bullets.map((bullet, index) => {
        const start = 10 + index * 5;
        const opacity = fadeIn(frame, start, 10);
        const shift = slideUp(frame, start, 8, 10);

        return (
          <div
            key={bullet}
            style={{
              color: palette.textDim,
              fontFamily: fonts.body,
              fontSize: 22,
              lineHeight: 1.4,
              paddingTop: 14,
              borderTop: `1px solid ${palette.border}`,
              opacity,
              transform: `translateY(${shift}px)`,
            }}
          >
            {bullet}
          </div>
        );
      })}
    </div>
  );
};

const IntroScene = ({videoId}: CampaignVideoProps) => {
  const video = getVideoById(videoId);
  const frame = useCurrentFrame();

  return (
    <SceneScaffold>
      <div style={{display: 'flex', flexDirection: 'column', gap: spacing.xxl, flex: 1, justifyContent: 'center'}}>
        <SceneHeader
          number={video.number}
          kicker={video.kicker}
          title={video.title}
          claim={video.claim}
        />
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: spacing.md}}>
          {video.introPoints.map((point, index) => {
            const opacity = fadeIn(frame, 14 + index * 5, 10);
            const y = slideUp(frame, 14 + index * 5, 8, 10);

            return (
              <div
                key={point}
                style={{
                  paddingTop: 14,
                  borderTop: `1px solid ${palette.border}`,
                  color: palette.textDim,
                  fontFamily: fonts.mono,
                  fontSize: 20,
                  lineHeight: 1.4,
                  opacity,
                  transform: `translateY(${y}px)`,
                }}
              >
                {point}
              </div>
            );
          })}
        </div>
      </div>
      <BrandMark />
    </SceneScaffold>
  );
};

const EvidenceScene = ({videoId}: CampaignVideoProps) => {
  const video = getVideoById(videoId);

  return (
    <SceneScaffold>
      <SectionHeading eyebrow="run evidence" title={video.evidenceTitle} description={video.claim} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr',
          gap: spacing.md,
          marginTop: spacing.lg,
          minHeight: 440,
          flex: 1,
        }}
      >
        <PanelRenderer panel={video.leftPanel} />
        <PanelRenderer panel={video.rightPanel} />
      </div>
      <div style={{marginTop: spacing.lg}}>
        <BulletStack bullets={video.evidenceBullets} columns={3} />
      </div>
      <BrandMark />
    </SceneScaffold>
  );
};

const ArchitectureScene = ({videoId}: CampaignVideoProps) => {
  const video = getVideoById(videoId);

  return (
    <SceneScaffold>
      <SectionHeading
        eyebrow="repo structure"
        title={video.architectureTitle}
        description="Where the Oracle store sits in the fork, and the code path it runs through."
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr',
          gap: spacing.md,
          marginTop: spacing.lg,
          flex: 1,
          minHeight: 0,
        }}
      >
        <PanelRenderer panel={video.architecturePanel} />
        <BulletStack bullets={video.architectureBullets} />
      </div>
      <BrandMark />
    </SceneScaffold>
  );
};

const BenefitsScene = ({videoId}: CampaignVideoProps) => {
  const video = getVideoById(videoId);
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 0, 12);
  const y = slideUp(frame, 0, motion.rise, 12);

  return (
    <SceneScaffold>
      <div style={{display: 'flex', flexDirection: 'column', gap: spacing.xl, flex: 1, justifyContent: 'center'}}>
        <div style={{opacity, transform: `translateY(${y}px)`}}>
          <SectionHeading
            eyebrow="what changes"
            title={video.benefitTitle}
            description="What the durability, the retrieval and the setup path change for the team running the agent."
          />
        </div>
        <FeatureCards cards={video.benefitCards} />
      </div>
      <BrandMark />
    </SceneScaffold>
  );
};

const OutroScene = ({videoId}: CampaignVideoProps) => {
  const video = getVideoById(videoId);

  return (
    <SceneScaffold>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          flex: 1,
        }}
      >
        <OutroCard line={video.closingLine} badges={video.closingBadges} cta={video.closingCta} />
      </div>
      <BrandMark />
    </SceneScaffold>
  );
};

export const CampaignVideo = ({videoId}: CampaignVideoProps) => {
  const video = getVideoById(videoId);
  const {fps} = useVideoConfig();
  const timing = linearTiming({durationInFrames: sceneDurations.transition});

  return (
    <>
      <MusicBed theme={video.theme} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={sceneDurations.intro}>
          <IntroScene videoId={video.id} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={sceneDurations.evidence}>
          <EvidenceScene videoId={video.id} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({direction: 'from-right'})}
          timing={linearTiming({durationInFrames: Math.max(10, timing.getDurationInFrames({fps}))})}
        />
        <TransitionSeries.Sequence durationInFrames={sceneDurations.architecture}>
          <ArchitectureScene videoId={video.id} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={sceneDurations.benefits}>
          <BenefitsScene videoId={video.id} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={video.durationInFrames ? video.durationInFrames - 552 : sceneDurations.outro}>
          <OutroScene videoId={video.id} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
