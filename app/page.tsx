import { BagProvider } from "@/components/BagProvider";
import { Site } from "@/components/Site";

export default function Home() {
  return (
    <BagProvider>
      <Site />
    </BagProvider>
  );
}
