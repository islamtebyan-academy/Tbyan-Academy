import { ProgramsCatalog, programsMetadata, type ProgramsProps } from '../catalog';

export const revalidate = 86400;

export function generateMetadata(props: ProgramsProps) {
  return programsMetadata(props, 'kids');
}

export default function KidsPage(props: ProgramsProps) {
  return <ProgramsCatalog {...props} fixedTrack="kids" />;
}
