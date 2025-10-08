import profilePic from "../images/profile_pic.png";

export default function Info() {
  return (
    <div className="info">
      <img className="info__image" src={profilePic} alt="Profile" />
      <h1 className="info__name">Izuchukwu McGibson</h1>
      <h2 className="info__title">Full Stack Developer</h2>
      <p className="info__website">izuchukwu.website</p>
      <div className="info__buttons">
        <button className="btn btn--email">📧 Email</button>
        <button className="btn btn--linkedin">💼 LinkedIn</button>
      </div>
    </div>
  );
}
