import WatermarkedImage from "~/components/watermark";

export function Welcome() {
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <WatermarkedImage 
        imageUrl="https://upload.wikimedia.org/wikipedia/commons/e/e7/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg"
        watermarkText="Sample Watermark"
      />
    </main>
  );
}
