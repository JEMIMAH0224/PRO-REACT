import "./HeroCTA.css";

export default function HeroCTA() {
  return (
    <div className="btns">
      <div className="arrow">
        <a href="#" className="btn">
          Start Getting Traffic
        </a>
        <img src="./public/arrow.svg" alt="arrow" />
      </div>

      <div className="cal">
        <img src="./public/calender.svg" alt="calender" />
        <a href="#" className="btn2">
          Get a Demo
        </a>
      </div>
    </div>
  );
}
