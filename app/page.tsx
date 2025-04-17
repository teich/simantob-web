import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: "#0D2544" }}>
      <Image
        src="/simantob-crest.jpg"
        alt="Simantob Crest"
        width={500}
        height={500}
        priority
      />
    </div>
  );
}
