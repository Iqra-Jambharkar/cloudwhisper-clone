import "../Styles/UseCases.css";

const users = [
  {
    city: "🇩🇪 Amsterdam",
    image: "https://i.pravatar.cc/100?img=11",
    name: "Matt Cannon",
    role: "Content Creator",
  },
  {
    city: "🇿🇦 Cape Town",
    image: "https://i.pravatar.cc/100?img=12",
    name: "Lilly Woods",
    role: "Customer Support Agent",
  },
  {
    city: "🇬🇧 London",
    image: "https://i.pravatar.cc/100?img=13",
    name: "Andy Smith",
    role: "Freelance Journalist",
  },
  {
    city: "🇭🇰 Hong Kong",
    image: "https://i.pravatar.cc/100?img=14",
    name: "Sandy Houston",
    role: "HR Manager",
  },
  {
    city: "🇪🇸 Barcelona",
    image: "https://i.pravatar.cc/100?img=15",
    name: "Patrick Meyer",
    role: "Accessibility Advocate",
  },
  {
    city: "🇬🇧 London",
    image: "https://i.pravatar.cc/100?img=16",
    name: "John Carter",
    role: "College Student",
  },
];

function UseCases() {
  return (
    <section className="use-cases">
      <p className="tag">Use cases</p>

      <h2>Who is CloudWhisper for?</h2>

      <p className="desc">
        Lorem ipsum dolor sit amet consectetur in sagittis ante mattis cursus
        dictumst aliquam convallis ut nam est donec et lacinia at fusce in.
      </p>

      <div className="cards-wrapper">
  <div className="cards-track">

    {[...users, ...users].map((user, index) => (
      <div className="user-card" key={index}>
        <div className="card-top">
          <span>{user.city}</span>
          <button>+</button>
        </div>

        <img src={user.image} alt="" />

        <h3>{user.name}</h3>
        <p>{user.role}</p>
      </div>
    ))}

  </div>
</div>
      <button className="use-btn">Start free trial</button>
    </section>
  );
}

export default UseCases;
