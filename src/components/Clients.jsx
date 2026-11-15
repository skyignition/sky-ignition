const clients = [
  {
    videoId: "cd8c4c22-d07a-4258-9e11-226268b5334c",
    logoId: "logo-1",
    logoWidth: 120,
    quote: "Our results and online presence went through the roof more or less overnight, mind-blowing!",
    name: "Malik Shkraba",
    role: "COO of Friday",
  },
  {
    videoId: "2f4a10f9-5026-47a5-bcef-b278209803f0",
    logoId: "logo-2",
    logoWidth: 160,
    quote: "These guys don't mess around. We saw results from month one. If you want to grow your business, look no further.",
    name: "Tony Gomez",
    role: "Founder of Thursday",
  },
  {
    videoId: "a0441df0-99d3-4a6d-890c-fb8fde82b977",
    logoId: "logo-3",
    logoWidth: 150,
    quote: "Conversion absolutely blew the previous agency we were working with out of the water.",
    name: "Naomi Campbell",
    role: "CEO of Wednesday",
  },
  {
    videoId: "746ab4f2-6b78-4eb0-92a0-a799a32130d1",
    logoId: "logo-4",
    logoWidth: 100,
    quote: "From where we were before Conversion to where we are now; it's worlds apart.",
    name: "Charlotte Johansen",
    role: "Founder of Tuesday",
  },
];

export default function Clients() {
  return (
    <section id="clients">
      <div className="container">
        <div className="section-header">
          <span className="badge">Our Clients</span>
          <h2>
            Hear it directly from <span className="serif">our clients.</span>
          </h2>
          <p className="subtext">
            Hear what our clients have to say. Our testimonials reflect the satisfaction our clients have in our services.
          </p>
        </div>

        <div className="carousel">
          {clients.map((client, idx) => (
            <div className="client-card" key={idx}>
              <div className="video-wrap">
                <iframe
                  src={`https://iframe.mediadelivery.net/embed/234627/${client.videoId}?autoplay=false&loop=false&muted=false&preload=false`}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
              <svg width={client.logoWidth} height="30">
                <use href={`#${client.logoId}`} />
              </svg>
              <p className="client-quote">&ldquo;{client.quote}&rdquo;</p>
              <div className="client-meta">
                <p className="client-name">{client.name}</p>
                <p className="client-role">{client.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
