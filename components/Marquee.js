export default function Marquee() {
  const text = "FREE SHIPPING ON ORDERS OVER $150 • NEW ARRIVALS EVERY WEEK • PREMIUM EVERYDAY WEAR • ";
  // Repeat the text multiple times to ensure continuous smooth scrolling without gaps
  const repeatedText = Array(4).fill(text).join("");

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        <span>{repeatedText}</span>
        <span>{repeatedText}</span>
      </div>
    </div>
  );
}
