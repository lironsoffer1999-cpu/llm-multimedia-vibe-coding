import {interpolate, useCurrentFrame} from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();

  if (frame < 600) return <UrbanChaos frame={frame} />;
  if (frame < 1200) return <AiControl frame={frame - 600} />;
  return <BeautifulCity frame={frame - 1200} />;
};

const fade = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const fadeOut = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const UrbanChaos = ({frame}: {frame: number}) => {
  const carsTop = [50, 130, 210, 290, 390, 500, 610, 730, 850, 960, 1080, 1180];
  const carsBottom = [20, 100, 190, 270, 360, 470, 560, 680, 800, 910, 1030, 1140];

  return (
    <div style={{flex: 1, position: "relative", overflow: "hidden", fontFamily: "Arial", background: "linear-gradient(180deg,#6E7F8D 0%,#A7B0B5 50%,#555 100%)"}}>
      <div style={{opacity: fadeOut(frame, 100, 150), position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1F2933"}}>
        <h1 style={{fontSize: 92, margin: 0}}>Urban Chaos</h1>
        <p style={{fontSize: 34}}>The city is overloaded</p>
      </div>

      <div style={{opacity: fade(frame, 130, 180)}}>
        <div style={{position: "absolute", bottom: 180, left: 0, right: 0, display: "flex", alignItems: "end", justifyContent: "center", gap: 12}}>
          {["230","300","260","350","280","320","240","290"].map((h, i) => (
            <div key={i} style={{width: 95, height: Number(h), borderRadius: "8px 8px 0 0", background: "linear-gradient(180deg,#3D4B55,#1F2933)", boxShadow: "0 15px 35px rgba(0,0,0,0.32)"}}>
              <div style={{display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 9, padding: 14}}>
                {Array.from({length: 15}).map((_, j) => (
                  <div key={j} style={{height: 9, borderRadius: 3, background: "#FFD166", opacity: 0.75}} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{position: "absolute", bottom: 70, left: 0, right: 0, height: 120, background: "#2F2F2F"}} />
        <div style={{position: "absolute", bottom: 128, left: 0, right: 0, height: 5, background: "#E5E7EB"}} />

        <div style={{position: "absolute", bottom: 145, left: 170, fontSize: 46}}>🚧</div>
        <div style={{position: "absolute", bottom: 145, right: 210, fontSize: 46}}>🚨</div>

        {carsTop.map((left, i) => (
          <div key={i} style={{position: "absolute", bottom: 137, left, fontSize: 42}}>🚗</div>
        ))}
        {carsBottom.map((left, i) => (
          <div key={i} style={{position: "absolute", bottom: 82, left, fontSize: 42}}>🚕</div>
        ))}

        <div style={{position: "absolute", top: 58, left: 65, color: "#1F2933"}}>
          <h1 style={{fontSize: 72, margin: 0}}>Urban Chaos</h1>
          <p style={{fontSize: 28}}>Traffic, pollution and energy waste</p>
        </div>

        <div style={{position: "absolute", bottom: 0, left: 0, right: 0, height: 70, background: "#3A3A3A"}} />
        <div style={{position: "absolute", bottom: 20, left: 0, right: 0, textAlign: "center", fontSize: 30, fontWeight: 800, color: "#FFFFFF"}}>
          Traffic congestion • Air pollution • Energy waste
        </div>
      </div>
    </div>
  );
};

const AiControl = ({frame}: {frame: number}) => {
  return (
    <div style={{flex: 1, position: "relative", overflow: "hidden", fontFamily: "Arial", background: "linear-gradient(180deg,#0B1F3A 0%,#12355B 70%,#DFF7E8 100%)", color: "white"}}>
      <div style={{opacity: fade(frame, 0, 35), position: "absolute", top: 55, left: 70}}>
        <h1 style={{fontSize: 78, margin: 0}}>AI Takes Control</h1>
        <p style={{fontSize: 30, color: "#B3E5FC"}}>Real-time data turns chaos into decisions</p>
      </div>

      <div style={{position: "absolute", top: 250, left: 90, width: 500, height: 330, borderRadius: 28, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(144,202,249,0.45)", boxShadow: "0 0 45px rgba(30,136,229,0.25)", padding: 30, opacity: fade(frame, 60, 100)}}>
        <div style={{fontSize: 30, fontWeight: 800, marginBottom: 14}}>AI Dashboard</div>
        <Metric label="Traffic Flow" value="Optimizing" icon="🚦" />
        <Metric label="Energy Grid" value="Monitoring" icon="⚡" />
        <Metric label="Air Quality" value="Improving" icon="🌱" />
      </div>

      {[290, 370, 450, 530].map((top, i) => (
        <div key={i} style={{opacity: fade(frame, 110 + i * 15, 150 + i * 15), position: "absolute", top, left: 610, right: 120, height: 4, background: "#64D2FF", boxShadow: "0 0 22px #64D2FF"}} />
      ))}

      <div style={{opacity: fade(frame, 170, 220), position: "absolute", top: 280, right: 240, width: 270, height: 270, borderRadius: "50%", border: "8px solid #00C853", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 86, boxShadow: "0 0 55px rgba(0,200,83,0.45)"}}>
        🤖
      </div>

      <div style={{opacity: fade(frame, 250, 300), position: "absolute", bottom: 35, left: 0, right: 0, textAlign: "center", fontSize: 32, fontWeight: 800}}>
        One intelligent system connects the whole city
      </div>
    </div>
  );
};

const BeautifulCity = ({frame}: {frame: number}) => {
  return (
    <div style={{flex: 1, position: "relative", overflow: "hidden", fontFamily: "Arial", background: "linear-gradient(180deg,#8FD9FF 0%,#EFFFFF 55%,#DFF7E8 100%)"}}>
      <div style={{position: "absolute", top: 55, right: 90, width: 150, height: 150, borderRadius: "50%", background: "#FFF7B0", boxShadow: "0 0 70px #FFF7B0"}} />

      <div style={{opacity: fade(frame, 0, 35), position: "absolute", top: 70, left: 70, color: "#12395A"}}>
        <h1 style={{fontSize: 82, margin: 0}}>Intelligent Living</h1>
        <p style={{fontSize: 32, color: "#247BA0"}}>Cleaner, greener and smarter cities</p>
      </div>

      <div style={{position: "absolute", bottom: 0, left: 0, right: 0, height: 190, background: "#8FE3A4"}} />

      <div style={{position: "absolute", bottom: 190, left: 0, right: 0, display: "flex", alignItems: "end", justifyContent: "center", gap: 18}}>
        {["140", "210", "170", "260", "190", "230", "155"].map((h, i) => (
          <div key={i} style={{opacity: fade(frame, 45 + i * 8, 75 + i * 8), width: 105, height: Number(h), borderRadius: "18px 18px 0 0", background: "linear-gradient(180deg,#FFFFFF,#D7F1FF)", boxShadow: "0 12px 35px rgba(0,0,0,0.12)", border: "2px solid rgba(120,190,220,0.45)"}}>
            <div style={{fontSize: 26, textAlign: "center", marginTop: 8}}>{i % 2 === 0 ? "☀️" : "📡"}</div>
            <div style={{display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, padding: 14}}>
              {Array.from({length: 9}).map((_, j) => (
                <div key={j} style={{height: 10, borderRadius: 4, background: "#8DD7F7"}} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {[25, 110, 260, 900, 1060, 1180].map((left, i) => (
        <div key={i} style={{opacity: fade(frame, 100, 130), position: "absolute", bottom: 170, left}}>
          <div style={{fontSize: 62}}>🌳</div>
        </div>
      ))}

      <div style={{opacity: fade(frame, 120, 150), position: "absolute", bottom: 115, left: 170, fontSize: 40}}>🚶‍♀️</div>
      <div style={{opacity: fade(frame, 125, 155), position: "absolute", bottom: 115, left: 250, fontSize: 40}}>🚶‍♂️</div>
      <div style={{opacity: fade(frame, 130, 160), position: "absolute", bottom: 115, right: 250, fontSize: 42}}>👨‍👩‍👧</div>

      <div style={{opacity: fade(frame, 140, 170), position: "absolute", bottom: 110, left: 420, fontSize: 45}}>🚲</div>
      <div style={{opacity: fade(frame, 155, 185), position: "absolute", bottom: 110, left: 650, fontSize: 45}}>🚌</div>

      <div style={{opacity: fade(frame, 170, 220), position: "absolute", top: 238, left: 48}}>
        <SmartPill icon="📶" text="Smart Connectivity" />
      </div>

      <div style={{opacity: fade(frame, 185, 235), position: "absolute", top: 145, right: 285}}>
        <SmartPill icon="⚡" text="Clean Energy" />
      </div>

      <div style={{opacity: fade(frame, 205, 255), position: "absolute", bottom: 72, left: 70}}>
        <SmartPill icon="📡" text="Live Sensors" />
      </div>

      <div style={{opacity: fade(frame, 250, 300), position: "absolute", bottom: 25, left: 0, right: 0, textAlign: "center", fontSize: 30, fontWeight: 700, color: "#145374"}}>
        Transforming Urban Chaos into Intelligent Living
      </div>
    </div>
  );
};

const SmartPill = ({icon, text}: {icon: string; text: string}) => {
  return (
    <div style={{background: "rgba(255,255,255,0.84)", borderRadius: 18, padding: "12px 18px", fontSize: 24, fontWeight: 700, color: "#145374", boxShadow: "0 8px 22px rgba(0,0,0,0.10)"}}>
      {icon} {text}
    </div>
  );
};

const Metric = ({label, value, icon}: {label: string; value: string; icon: string}) => {
  return (
    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 13, padding: "12px 18px", borderRadius: 16, background: "rgba(255,255,255,0.12)"}}>
      <div style={{fontSize: 26}}>{icon} {label}</div>
      <div style={{fontSize: 24, color: "#A7FFB8", fontWeight: 700}}>{value}</div>
    </div>
  );
};