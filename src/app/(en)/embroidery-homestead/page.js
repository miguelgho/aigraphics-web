import EmbroideryHomesteadView, {
  embroideryMetadata,
} from "@/views/EmbroideryHomesteadView";

export const metadata = embroideryMetadata("en");

export default function Page() {
  return <EmbroideryHomesteadView lang="en" />;
}
