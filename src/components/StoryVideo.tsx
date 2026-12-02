export default function StoryVideo() {
  return (
    <video
      className="story-video"
      src="/media/story/fabric.mp4"
      poster="/media/story/fabric-poster.webp"
      width={960}
      height={540}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-label="Fabric being folded on a tailoring table"
    />
  );
}
