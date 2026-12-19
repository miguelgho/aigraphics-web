import EmbroideryHomesteadView, {
  embroideryMetadata,
} from "@/views/EmbroideryHomesteadView";

export const metadata = embroideryMetadata("es");

export default function Page() {
  return <EmbroideryHomesteadView lang="es" />;
}
