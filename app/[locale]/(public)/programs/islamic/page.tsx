import { ProgramsCatalog, programsMetadata, type ProgramsProps } from '../catalog';

export function generateMetadata(props: ProgramsProps) {
  return programsMetadata(props, 'islamic');
}

export default function IslamicPage(props: ProgramsProps) {
  return <ProgramsCatalog {...props} fixedTrack="islamic" />;
}
