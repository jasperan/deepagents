import type {Panel as PanelData} from '../data/videos';
import {CalloutPanel} from './CalloutPanel';
import {CodeWindow} from './CodeWindow';
import {ComparisonPanel} from './ComparisonPanel';
import {DatabaseTable} from './DatabaseTable';
import {FlowPanel} from './FlowPanel';
import {PathRouterDiagram} from './PathRouterDiagram';
import {TerminalWindow} from './TerminalWindow';

export const PanelRenderer = ({panel}: {panel: PanelData}) => {
  switch (panel.kind) {
    case 'code':
      return <CodeWindow {...panel} />;
    case 'terminal':
      return <TerminalWindow {...panel} />;
    case 'table':
      return <DatabaseTable {...panel} />;
    case 'callout':
      return <CalloutPanel {...panel} />;
    case 'comparison':
      return <ComparisonPanel {...panel} />;
    case 'flow':
      return <FlowPanel {...panel} />;
    case 'router':
      return <PathRouterDiagram {...panel} />;
    default:
      return null;
  }
};
