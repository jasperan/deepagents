import {useCurrentFrame} from 'remotion';

import type {BenefitCard} from '../data/videos';
import {fonts} from '../design/typography';
import {palette, spacing} from '../design/tokens';
import {fadeIn, slideUp} from '../utils/animation';
import {Panel, PanelLabel} from './Panel';

export const FeatureCards = ({cards}: {cards: BenefitCard[]}) => {
  const frame = useCurrentFrame();
  const columns = cards.length === 3 ? '1.4fr 1fr 1fr' : `repeat(${cards.length}, minmax(0, 1fr))`;

  return (
    <div style={{display: 'grid', gridTemplateColumns: columns, gap: spacing.md}}>
      {cards.map((card, index) => {
        const start = 6 + index * 6;
        const opacity = fadeIn(frame, start, 12);
        const shift = slideUp(frame, start, 8, 12);
        const lead = index === 0;

        return (
          <Panel
            key={card.title}
            tone={lead ? 'elevated' : 'raised'}
            style={{
              minHeight: lead ? 320 : 280,
              padding: lead ? 32 : 24,
              display: 'flex',
              flexDirection: 'column',
              gap: spacing.sm,
              opacity,
              transform: `translateY(${shift}px)`,
            }}
          >
            <PanelLabel>{card.eyebrow}</PanelLabel>
            <div
              style={{
                color: palette.text,
                fontFamily: fonts.display,
                fontSize: lead ? 38 : 30,
                lineHeight: 1.12,
                fontWeight: 600,
                letterSpacing: lead ? '-0.01em' : 0,
              }}
            >
              {card.title}
            </div>
            <div
              style={{
                color: palette.textDim,
                fontFamily: fonts.body,
                fontSize: lead ? 24 : 21,
                lineHeight: 1.45,
                marginTop: 'auto',
              }}
            >
              {card.body}
            </div>
          </Panel>
        );
      })}
    </div>
  );
};
