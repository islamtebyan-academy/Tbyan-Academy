import { ProgramsCatalog, programsMetadata, type ProgramsProps } from '../catalog';

export function generateMetadata(props: ProgramsProps) {
  return programsMetadata(props, 'arabic');
}

export default function ArabicPage(props: ProgramsProps) {
  return <ProgramsCatalog {...props} fixedTrack="arabic" />;
}
