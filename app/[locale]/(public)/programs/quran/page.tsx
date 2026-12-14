import { ProgramsCatalog, programsMetadata, type ProgramsProps } from '../catalog';

export function generateMetadata(props: ProgramsProps) {
  return programsMetadata(props, 'quran');
}

export default function QuranPage(props: ProgramsProps) {
  return <ProgramsCatalog {...props} fixedTrack="quran" />;
}
