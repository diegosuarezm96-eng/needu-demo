// ─────────────────────────────────────────────────────────────────
//  NeedU MVP — Prototipo de validación
//  Pega este archivo como src/App.js en CodeSandbox
//  Dependencias necesarias: solo React (ya incluido en CodeSandbox)
// ─────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";

// ─── COLORES ────────────────────────────────────────────────────
const C = {
  red: "#EF4444",
  redDark: "#DC2626",
  redLight: "#FEE2E2",
  orange: "#F97316",
  green: "#22C55E",
  greenDark: "#16A34A",
  blue: "#3B82F6",
  gray: "#6B7280",
  grayLight: "#F3F4F6",
  grayBorder: "#E5E7EB",
  dark: "#111827",
  text: "#374151",
  white: "#FFFFFF",
};

// ─── FEEDBACK CONFIG ────────────────────────────────────────────
// 👉 Cambia esta URL por tu formulario (Typeform, Google Forms, Tally.so)
const FEEDBACK_URL = "https://tally.so/r/XXXXXXX";
// 👉 Cambia por tu WhatsApp o email de contacto
const CONTACT_INFO = "https://wa.me/34600000000";

// ─── ICONOS SVG ─────────────────────────────────────────────────
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    users: (
      <>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </>
    ),
    userPlus: (
      <>
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="19" y1="8" x2="19" y2="14" />
        <line x1="22" y1="11" x2="16" y2="11" />
      </>
    ),
    mapPin: (
      <>
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    navigation: <polygon points="3 11 22 2 13 21 11 13 3 11" />,
    bell: (
      <>
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
      </>
    ),
    alertTriangle: (
      <>
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
    battery: (
      <>
        <rect x="1" y="6" width="18" height="12" rx="2" ry="2" />
        <line x1="23" y1="13" x2="23" y2="11" />
      </>
    ),
    wifi: (
      <>
        <path d="M5 12.55a11 11 0 0114.08 0" />
        <path d="M1.42 9a16 16 0 0121.16 0" />
        <path d="M8.53 16.11a6 6 0 016.95 0L12 22z" />
      </>
    ),
    home: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
      </>
    ),
    watch: (
      <>
        <circle cx="12" cy="12" r="7" />
        <polyline points="12 9 12 12 13.5 13.5" />
        <path d="M16.51 17.35l-.35 3.83a2 2 0 01-2 1.82H9.83a2 2 0 01-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 019.83 1h4.35a2 2 0 012 1.82l.35 3.83" />
      </>
    ),
    send: (
      <>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </>
    ),
    messageSquare: (
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    ),
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
      </>
    ),
    link: (
      <>
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
      </>
    ),
    child: (
      <>
        <circle cx="12" cy="5" r="3" />
        <path d="M12 8v4M9 21v-4l-2-3h10l-2 3v4" />
      </>
    ),
    star: (
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    ),
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    messageCircle: (
      <>
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </>
    ),
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
};

// ─── MOCK DATA ──────────────────────────────────────────────────
const MOCK_CONTACTS = [
  {
    id: 1,
    name: "María García",
    phone: "+34 612 345 678",
    status: "accepted",
    isPrimary: true,
    avatar: "MG",
  },
  {
    id: 2,
    name: "Carlos López",
    phone: "+34 623 456 789",
    status: "accepted",
    isPrimary: false,
    avatar: "CL",
  },
  {
    id: 3,
    name: "Ana Martínez",
    phone: "+34 634 567 890",
    status: "pending",
    isPrimary: false,
    avatar: "AM",
  },
];

const PREDEFINED_MSGS = [
  "Estoy en camino 🚗",
  "¿Estás bien? Responde SÍ/NO",
  "Entra en un lugar público 🏪",
  "Llama al 112 ahora",
  "Estoy bien, fue falsa alarma ✅",
  "Necesito 10 minutos más",
];

// ─── COMPONENTES BASE ───────────────────────────────────────────
const Avatar = ({ initials, size = 40, color = C.blue }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: 700,
      fontSize: size * 0.35,
      flexShrink: 0,
    }}
  >
    {initials}
  </div>
);

const Btn = ({
  children,
  onClick,
  variant = "primary",
  disabled,
  style = {},
  size = "md",
}) => {
  const base = {
    border: "none",
    borderRadius: 12,
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    transition: "all 0.15s",
    opacity: disabled ? 0.5 : 1,
    fontSize: size === "sm" ? 13 : size === "lg" ? 17 : 15,
    padding:
      size === "sm" ? "8px 14px" : size === "lg" ? "16px 24px" : "12px 20px",
    fontFamily: "inherit",
  };
  const variants = {
    primary: { background: C.red, color: "#fff" },
    secondary: { background: C.grayLight, color: C.dark },
    outline: {
      background: "transparent",
      color: C.red,
      border: `2px solid ${C.red}`,
    },
    ghost: { background: "transparent", color: C.gray },
    green: { background: C.green, color: "#fff" },
    blue: { background: C.blue, color: "#fff" },
    danger: { background: C.redDark, color: "#fff" },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
};

const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  maxLength,
}) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: C.gray,
          marginBottom: 6,
        }}
      >
        {label}
      </div>
    )}
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
      style={{
        width: "100%",
        padding: "12px 14px",
        borderRadius: 10,
        fontSize: 16,
        border: `1.5px solid ${C.grayBorder}`,
        outline: "none",
        boxSizing: "border-box",
        fontFamily: "inherit",
      }}
    />
  </div>
);

const Badge = ({ label, color = C.gray }) => (
  <span
    style={{
      fontSize: 11,
      fontWeight: 700,
      padding: "3px 8px",
      borderRadius: 20,
      background: color + "22",
      color,
    }}
  >
    {label}
  </span>
);

// ─── PHONE FRAME (responsive) ────────────────────────────────────
const PhoneFrame = ({ children, bg = "#fff" }) => (
  <div
    style={{
      width: "100%",
      maxWidth: 430,
      minHeight: "100dvh",
      background: bg,
      display: "flex",
      flexDirection: "column",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      margin: "0 auto",
      position: "relative",
    }}
  >
    {/* Status bar */}
    <div
      style={{
        height: 44,
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: bg === C.red ? "#fff" : C.dark,
        }}
      >
        9:41
      </span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <Icon name="wifi" size={14} color={bg === C.red ? "#fff" : C.dark} />
        <Icon name="battery" size={14} color={bg === C.red ? "#fff" : C.dark} />
      </div>
    </div>
    <div
      style={{
        flex: 1,
        overflow: "auto",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </div>
  </div>
);

// ─── BOTTOM NAV ──────────────────────────────────────────────────
const BottomNav = ({ active, onNavigate }) => {
  const tabs = [
    { id: "home", icon: "home", label: "Inicio" },
    { id: "contacts", icon: "users", label: "Red" },
    { id: "wristband", icon: "watch", label: "Pulsera" },
    { id: "profile", icon: "settings", label: "Ajustes" },
  ];
  return (
    <div
      style={{
        display: "flex",
        borderTop: `1px solid ${C.grayBorder}`,
        background: "#fff",
        flexShrink: 0,
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onNavigate(t.id)}
          style={{
            flex: 1,
            padding: "10px 0 12px",
            border: "none",
            background: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            color: active === t.id ? C.red : C.gray,
          }}
        >
          <Icon
            name={t.icon}
            size={22}
            color={active === t.id ? C.red : C.gray}
          />
          <span
            style={{ fontSize: 10, fontWeight: active === t.id ? 700 : 500 }}
          >
            {t.label}
          </span>
        </button>
      ))}
    </div>
  );
};

// ─── FEEDBACK BANNER ────────────────────────────────────────────
const FeedbackBanner = ({ onDismiss }) => (
  <div
    style={{
      position: "fixed",
      bottom: 80,
      left: "50%",
      transform: "translateX(-50%)",
      width: "calc(100% - 32px)",
      maxWidth: 398,
      background: C.dark,
      borderRadius: 16,
      padding: "14px 16px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
      zIndex: 999,
    }}
  >
    <div style={{ flex: 1 }}>
      <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>
        ¿Qué te parece NeedU? 👆
      </div>
      <div
        style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 2 }}
      >
        30 segundos de feedback nos ayudan mucho
      </div>
    </div>
    <button
      onClick={() => window.open(FEEDBACK_URL, "_blank")}
      style={{
        background: C.red,
        color: "#fff",
        border: "none",
        borderRadius: 10,
        padding: "8px 14px",
        fontSize: 13,
        fontWeight: 700,
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      Opinar →
    </button>
    <button
      onClick={onDismiss}
      style={{
        background: "none",
        border: "none",
        color: "rgba(255,255,255,0.4)",
        cursor: "pointer",
        padding: 4,
        flexShrink: 0,
      }}
    >
      <Icon name="x" size={16} color="rgba(255,255,255,0.4)" />
    </button>
  </div>
);

// ─── PROTO BANNER (top) ──────────────────────────────────────────
const ProtoBanner = () => (
  <div
    style={{
      background: "#FEF9C3",
      borderBottom: "1px solid #FDE047",
      padding: "8px 16px",
      textAlign: "center",
      fontSize: 12,
      color: "#854D0E",
      flexShrink: 0,
    }}
  >
    🧪 Prototipo de validación — No es la app real
  </div>
);

// ═══════════════════════════════════════════════════════════════
// PANTALLAS
// ═══════════════════════════════════════════════════════════════

// 1. SPLASH ─────────────────────────────────────────────────────
const SplashScreen = ({ onNext }) => (
  <PhoneFrame bg={C.red}>
    <ProtoBanner />
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
        gap: 24,
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: 28,
          background: "rgba(255,255,255,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="shield" size={50} color="#fff" />
      </div>
      <div style={{ textAlign: "center", color: "#fff" }}>
        <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: -1 }}>
          NeedU
        </div>
        <div style={{ fontSize: 17, opacity: 0.85, marginTop: 8 }}>
          Tu red de ayuda inmediata
        </div>
        <div
          style={{
            fontSize: 14,
            opacity: 0.65,
            marginTop: 10,
            lineHeight: 1.5,
          }}
        >
          Activa un SOS silencioso a las personas
          <br />
          que te importan. Sin 24/7. Solo cuando necesitas.
        </div>
      </div>
      <div style={{ width: "100%", marginTop: 20 }}>
        <Btn
          onClick={onNext}
          variant="secondary"
          style={{
            width: "100%",
            borderRadius: 16,
            padding: "16px 0",
            fontSize: 17,
          }}
        >
          Comenzar →
        </Btn>
      </div>
      <div
        style={{
          color: "rgba(255,255,255,0.55)",
          fontSize: 12,
          textAlign: "center",
          lineHeight: 1.6,
        }}
      >
        🔒 Tu ubicación solo se comparte cuando tú activas SOS.{"\n"}Nunca en
        segundo plano.
      </div>
    </div>
  </PhoneFrame>
);

// 2. PHONE INPUT ─────────────────────────────────────────────────
const PhoneInputScreen = ({ onNext }) => {
  const [phone, setPhone] = useState("");
  const ok = phone.replace(/\s/g, "").length >= 9;
  return (
    <PhoneFrame>
      <div style={{ flex: 1, padding: "28px 24px" }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>
            Tu número de teléfono
          </div>
          <div style={{ color: C.gray, marginTop: 8, fontSize: 15 }}>
            Te enviaremos un código para verificar que eres tú.
          </div>
        </div>
        <Input
          label="Teléfono"
          placeholder="+34 600 000 000"
          value={phone}
          onChange={setPhone}
          type="tel"
        />
        <div
          style={{
            background: C.grayLight,
            borderRadius: 10,
            padding: 12,
            marginBottom: 28,
            fontSize: 13,
            color: C.gray,
            lineHeight: 1.5,
          }}
        >
          🔒 Solo usamos tu número como identificador. No lo compartimos con
          nadie externo a tu red.
        </div>
        <Btn
          onClick={() => ok && onNext(phone)}
          style={{ width: "100%" }}
          variant={ok ? "primary" : "secondary"}
          disabled={!ok}
        >
          Enviar código →
        </Btn>
      </div>
    </PhoneFrame>
  );
};

// 3. OTP ─────────────────────────────────────────────────────────
const OTPScreen = ({ phone, onNext }) => {
  const [otp, setOtp] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = otp === "1234";
  return (
    <PhoneFrame>
      <div style={{ flex: 1, padding: "28px 24px" }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>
            Verifica tu número
          </div>
          <div style={{ color: C.gray, marginTop: 8 }}>
            Código enviado a <strong>{phone || "+34 600 000 000"}</strong>
          </div>
          {!touched && (
            <div
              style={{
                marginTop: 12,
                background: "#FEF9C3",
                border: "1px solid #FDE047",
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 13,
                color: "#854D0E",
              }}
            >
              💡 Demo: usa el código <strong>1234</strong>
            </div>
          )}
        </div>
        <Input
          label="Código de 4 dígitos"
          placeholder="_ _ _ _"
          value={otp}
          onChange={(v) => {
            setOtp(v);
            if (!touched) setTouched(true);
          }}
          maxLength={4}
        />
        {otp.length === 4 && !valid && (
          <div
            style={{
              color: C.red,
              fontSize: 13,
              marginTop: -8,
              marginBottom: 12,
            }}
          >
            Código incorrecto. Inténtalo de nuevo.
          </div>
        )}
        <Btn
          onClick={() => valid && onNext()}
          style={{ width: "100%" }}
          variant={valid ? "primary" : "secondary"}
          disabled={!valid}
        >
          Verificar →
        </Btn>
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button
            style={{
              background: "none",
              border: "none",
              color: C.blue,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Reenviar código
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
};

// 4. PROFILE SETUP ───────────────────────────────────────────────
const ProfileSetupScreen = ({ onNext }) => {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const isMinor = dob
    ? new Date().getFullYear() - parseInt(dob.split("-")[0]) < 18
    : false;
  const ok = name.trim().length > 1 && dob;
  return (
    <PhoneFrame>
      <div style={{ flex: 1, padding: "28px 24px" }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Tu perfil</div>
          <div style={{ color: C.gray, marginTop: 6 }}>
            Solo pedimos lo estrictamente necesario.
          </div>
        </div>
        <Input
          label="Nombre completo"
          placeholder="Tu nombre"
          value={name}
          onChange={setName}
        />
        <Input
          label="Fecha de nacimiento"
          value={dob}
          onChange={setDob}
          type="date"
        />
        {isMinor && (
          <div
            style={{
              background: "#FEF3C7",
              border: "1px solid #FCD34D",
              borderRadius: 10,
              padding: 12,
              fontSize: 13,
              color: "#92400E",
              marginBottom: 16,
              lineHeight: 1.5,
            }}
          >
            👧 Eres menor de edad. Necesitarás la aprobación de un tutor para
            activar tu cuenta.
          </div>
        )}
        <Btn
          onClick={() => ok && onNext({ name, dob, isMinor })}
          style={{ width: "100%" }}
          variant={ok ? "primary" : "secondary"}
          disabled={!ok}
        >
          Continuar →
        </Btn>
      </div>
    </PhoneFrame>
  );
};

// 5. PERMISSIONS ─────────────────────────────────────────────────
const PermissionsScreen = ({ onNext }) => {
  const [notif, setNotif] = useState(null);
  const [loc, setLoc] = useState(null);
  const canContinue = notif !== null && loc !== null;
  const PermBox = ({
    granted,
    icon,
    iconColor,
    iconBg,
    title,
    desc,
    btnLabel,
    btnVariant,
    onGrant,
    deniedMsg,
  }) => (
    <div
      style={{
        border: `1.5px solid ${granted === true ? C.green : C.grayBorder}`,
        borderRadius: 14,
        padding: 16,
        marginBottom: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            background: iconBg,
            borderRadius: 10,
            padding: 8,
            flexShrink: 0,
          }}
        >
          <Icon name={icon} size={22} color={iconColor} />
        </div>
        <div>
          <div style={{ fontWeight: 700 }}>{title}</div>
          <div
            style={{
              fontSize: 13,
              color: C.gray,
              marginTop: 2,
              lineHeight: 1.5,
            }}
          >
            {desc}
          </div>
        </div>
      </div>
      {granted === null && (
        <Btn
          onClick={onGrant}
          size="sm"
          variant={btnVariant}
          style={{ width: "100%" }}
        >
          {btnLabel}
        </Btn>
      )}
      {granted === true && (
        <div style={{ color: C.green, fontWeight: 600, fontSize: 13 }}>
          ✓ Activado
        </div>
      )}
      {granted === false && (
        <div style={{ color: C.orange, fontSize: 13 }}>{deniedMsg}</div>
      )}
    </div>
  );
  return (
    <PhoneFrame>
      <div style={{ flex: 1, padding: "28px 24px" }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>
            Permisos necesarios
          </div>
          <div style={{ color: C.gray, marginTop: 6 }}>
            Para que el SOS funcione, necesitamos dos cosas.
          </div>
        </div>
        <PermBox
          granted={notif}
          icon="bell"
          iconColor={C.blue}
          iconBg="#EFF6FF"
          title="Notificaciones push"
          desc="Tus contactos reciben la alerta SOS al instante. Sin esto, no reciben nada."
          btnLabel="Permitir notificaciones"
          btnVariant="blue"
          onGrant={() => setNotif(true)}
          deniedMsg="⚠️ Sin notificaciones tus contactos no sabrán que necesitas ayuda."
        />
        <PermBox
          granted={loc}
          icon="mapPin"
          iconColor={C.green}
          iconBg="#F0FDF4"
          title="Ubicación mientras usas la app"
          desc="Solo activa durante SOS. Pediremos acceso ampliado en ese momento para que funcione con pantalla bloqueada."
          btnLabel="Permitir ubicación"
          btnVariant="green"
          onGrant={() => setLoc(true)}
          deniedMsg="⚠️ Tus contactos no podrán verte en el mapa."
        />
        <Btn
          onClick={() => canContinue && onNext()}
          style={{ width: "100%" }}
          variant={canContinue ? "primary" : "secondary"}
          disabled={!canContinue}
        >
          Continuar →
        </Btn>
        {!canContinue && (
          <div style={{ textAlign: "center", marginTop: 12 }}>
            <button
              style={{
                background: "none",
                border: "none",
                color: C.gray,
                fontSize: 13,
                cursor: "pointer",
              }}
              onClick={onNext}
            >
              Saltar por ahora (funcionalidad reducida)
            </button>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
};

// 6. MINOR TUTOR ─────────────────────────────────────────────────
const MinorTutorScreen = ({ onNext }) => {
  const [tutorPhone, setTutorPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [approved, setApproved] = useState(false);
  const ok = tutorPhone.replace(/\s/g, "").length >= 9;
  return (
    <PhoneFrame>
      <div style={{ flex: 1, padding: "28px 24px" }}>
        {!sent ? (
          <>
            <div
              style={{
                background: "#FEF3C7",
                borderRadius: 16,
                padding: 20,
                textAlign: "center",
                marginBottom: 24,
              }}
            >
              <Icon name="child" size={40} color={C.orange} />
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>
                Cuenta de menor
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: C.gray,
                  marginTop: 6,
                  lineHeight: 1.5,
                }}
              >
                Tu cuenta se activa solo cuando tu tutor aprueba la vinculación.
              </div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
              Vincular tutor
            </div>
            <div style={{ color: C.gray, fontSize: 14, marginBottom: 20 }}>
              Introduce el teléfono de tu padre, madre o tutor legal.
            </div>
            <Input
              label="Teléfono del tutor"
              placeholder="+34 600 000 000"
              value={tutorPhone}
              onChange={setTutorPhone}
              type="tel"
            />
            <Btn
              onClick={() => ok && setSent(true)}
              style={{ width: "100%" }}
              variant={ok ? "primary" : "secondary"}
              disabled={!ok}
            >
              Enviar solicitud al tutor →
            </Btn>
          </>
        ) : !approved ? (
          <>
            <div style={{ textAlign: "center", padding: "20px 0 16px" }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>⏳</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                Pendiente de aprobación
              </div>
              <div
                style={{
                  color: C.gray,
                  marginTop: 8,
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >
                Hemos enviado una solicitud a {tutorPhone}. Tu cuenta se
                activará cuando acepte.
              </div>
            </div>
            <div
              style={{
                background: C.grayLight,
                borderRadius: 14,
                padding: 16,
                marginTop: 8,
                border: `2px dashed ${C.grayBorder}`,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: C.gray,
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                📱 DEMO — Vista del tutor en su móvil:
              </div>
              <div style={{ fontSize: 14, marginBottom: 14, lineHeight: 1.5 }}>
                "Tu hijo/a quiere vincularte como tutor en NeedU. ¿Aceptas?"
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn
                  onClick={() => setApproved(true)}
                  size="sm"
                  variant="green"
                  style={{ flex: 1 }}
                >
                  ✓ Aceptar
                </Btn>
                <Btn size="sm" variant="secondary" style={{ flex: 1 }}>
                  Rechazar
                </Btn>
              </div>
            </div>
          </>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>
              ¡Cuenta activada!
            </div>
            <div
              style={{
                color: C.gray,
                marginTop: 8,
                marginBottom: 32,
                lineHeight: 1.5,
              }}
            >
              Tu tutor ha aprobado. NeedU ya está lista para usarse.
            </div>
            <Btn onClick={onNext} style={{ width: "100%" }}>
              Empezar a usar NeedU →
            </Btn>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
};

// 7. TUTORIAL ───────────────────────────────────────────────────
const TutorialScreen = ({ onNext }) => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      icon: "🆘",
      title: "Botón SOS",
      desc: "Mantén pulsado 2 segundos para enviar una alerta a todos tus contactos. Tu ubicación se comparte en tiempo real.",
    },
    {
      icon: "⌚",
      title: "Pulsera NeedU",
      desc: "Activa SOS sin sacar el móvil. Mantén el botón de la pulsera 2–3 segundos. Una luz confirma el envío.",
    },
    {
      icon: "📍",
      title: "Ubicación en SOS",
      desc: "Solo compartimos tu ubicación mientras el SOS está activo. Tú decides cuándo cancelar.",
    },
    {
      icon: "👥",
      title: "Tu red",
      desc: "Tus contactos ven el mapa, pueden indicar si van en camino y enviarte mensajes de texto rápidos.",
    },
  ];
  const s = steps[step];
  return (
    <PhoneFrame>
      <div
        style={{
          flex: 1,
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 68, marginBottom: 24 }}>{s.icon}</div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              textAlign: "center",
              marginBottom: 14,
            }}
          >
            {s.title}
          </div>
          <div
            style={{
              color: C.gray,
              textAlign: "center",
              lineHeight: 1.7,
              fontSize: 15,
            }}
          >
            {s.desc}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 6,
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          {steps.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === step ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === step ? C.red : C.grayBorder,
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {step > 0 && (
            <Btn
              onClick={() => setStep(step - 1)}
              variant="secondary"
              style={{ flex: 1 }}
            >
              ← Atrás
            </Btn>
          )}
          <Btn
            onClick={() =>
              step < steps.length - 1 ? setStep(step + 1) : onNext()
            }
            style={{ flex: 2 }}
          >
            {step < steps.length - 1 ? "Siguiente →" : "¡Empezar! 🚀"}
          </Btn>
        </div>
      </div>
    </PhoneFrame>
  );
};

// 8. HOME ────────────────────────────────────────────────────────
const HomeScreen = ({ user, contacts, wristband, onSOS, onNavigate }) => {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const holdTimer = useRef(null);
  const progTimer = useRef(null);
  const accepted = contacts.filter((c) => c.status === "accepted");

  const startHold = () => {
    setHolding(true);
    setProgress(0);
    progTimer.current = setInterval(
      () => setProgress((p) => Math.min(p + 5, 100)),
      100
    );
    holdTimer.current = setTimeout(() => {
      clearInterval(progTimer.current);
      setHolding(false);
      setProgress(0);
      onSOS();
    }, 2000);
  };
  const endHold = () => {
    clearTimeout(holdTimer.current);
    clearInterval(progTimer.current);
    setHolding(false);
    setProgress(0);
  };

  const readiness = [
    wristband.connected
      ? { ok: true, label: "Pulsera conectada" }
      : { ok: false, label: "Pulsera desconectada" },
    accepted.length > 0
      ? {
          ok: true,
          label: `${accepted.length} contacto${
            accepted.length > 1 ? "s" : ""
          } activo${accepted.length > 1 ? "s" : ""}`,
        }
      : { ok: false, label: "Sin contactos en tu red" },
  ];

  return (
    <PhoneFrame>
      <div
        style={{
          flex: 1,
          padding: "20px 20px 8px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <div>
            <div style={{ fontSize: 13, color: C.gray }}>Hola,</div>
            <div style={{ fontSize: 22, fontWeight: 800 }}>{user?.name} 👋</div>
          </div>
          <div
            style={{
              background: wristband.connected ? "#F0FDF4" : C.grayLight,
              borderRadius: 12,
              padding: "6px 12px",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Icon
              name="watch"
              size={16}
              color={wristband.connected ? C.green : C.gray}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: wristband.connected ? C.green : C.gray,
              }}
            >
              {wristband.connected ? `${wristband.battery}%` : "Sin pulsera"}
            </span>
          </div>
        </div>

        {/* Readiness */}
        <div
          style={{
            background: C.grayLight,
            borderRadius: 14,
            padding: "12px 14px",
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: C.gray,
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            PREPARACIÓN
          </div>
          {readiness.map((r, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: i < readiness.length - 1 ? 6 : 0,
              }}
            >
              <span style={{ fontSize: 14 }}>{r.ok ? "✅" : "⚠️"}</span>
              <span style={{ fontSize: 13, color: r.ok ? C.text : C.orange }}>
                {r.label}
              </span>
            </div>
          ))}
        </div>

        {/* SOS Button */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div style={{ color: C.gray, fontSize: 14, fontWeight: 600 }}>
            Mantén pulsado 2 segundos
          </div>
          <div style={{ position: "relative" }}>
            <svg
              width={180}
              height={180}
              style={{
                position: "absolute",
                top: -10,
                left: -10,
                transform: "rotate(-90deg)",
                pointerEvents: "none",
              }}
            >
              <circle
                cx={90}
                cy={90}
                r={80}
                fill="none"
                stroke={C.grayBorder}
                strokeWidth={6}
              />
              <circle
                cx={90}
                cy={90}
                r={80}
                fill="none"
                stroke={C.red}
                strokeWidth={6}
                strokeDasharray={`${2 * Math.PI * 80}`}
                strokeDashoffset={`${2 * Math.PI * 80 * (1 - progress / 100)}`}
                style={{ transition: "stroke-dashoffset 0.1s" }}
              />
            </svg>
            <button
              onMouseDown={startHold}
              onMouseUp={endHold}
              onMouseLeave={endHold}
              onTouchStart={(e) => {
                e.preventDefault();
                startHold();
              }}
              onTouchEnd={endHold}
              style={{
                width: 160,
                height: 160,
                borderRadius: "50%",
                background: holding ? C.redDark : C.red,
                border: "none",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: holding
                  ? `0 0 0 20px ${C.red}33`
                  : `0 8px 30px ${C.red}55`,
                transition: "all 0.15s",
                transform: holding ? "scale(0.95)" : "scale(1)",
                touchAction: "none",
              }}
            >
              <Icon name="shield" size={44} color="#fff" />
              <span
                style={{
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: 22,
                  marginTop: 6,
                }}
              >
                SOS
              </span>
            </button>
          </div>
          <div style={{ color: C.gray, fontSize: 13 }}>
            {holding
              ? `Activando… ${(Math.round(progress * 0.02 * 10) / 10).toFixed(
                  1
                )}s`
              : "Tu red recibirá una alerta inmediata"}
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
          <Btn
            variant="outline"
            size="sm"
            style={{ flex: 1 }}
            onClick={() => alert("En la app real esto llamaría al 112.")}
          >
            📞 Llamar 112
          </Btn>
          <Btn
            onClick={() => onNavigate("contacts")}
            variant="secondary"
            size="sm"
            style={{ flex: 1 }}
          >
            <Icon name="users" size={16} /> Mi red ({accepted.length})
          </Btn>
        </div>
      </div>
      <BottomNav active="home" onNavigate={onNavigate} />
    </PhoneFrame>
  );
};

// 9. SOS ACTIVO ─────────────────────────────────────────────────
const SOSActiveScreen = ({ contacts, onCancel }) => {
  const [elapsed, setElapsed] = useState(0);
  const [cStates, setCStates] = useState(
    contacts
      .filter((c) => c.status === "accepted")
      .reduce((a, c) => ({ ...a, [c.id]: "sent" }), {})
  );
  const [messages, setMessages] = useState([]);
  const [showMsgs, setShowMsgs] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    const t1 = setTimeout(() => setCStates((s) => ({ ...s, 1: "seen" })), 2000);
    const t2 = setTimeout(
      () => setCStates((s) => ({ ...s, 1: "enroute" })),
      5000
    );
    const t3 = setTimeout(() => {
      setCStates((s) => ({ ...s, 2: "seen" }));
      setMessages((m) => [
        ...m,
        { from: "María García", text: "Estoy en camino 🚗" },
      ]);
    }, 7000);
    return () => [t, t1, t2, t3].forEach(clearTimeout);
  }, []);

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(
      2,
      "0"
    )}`;
  const stateLabels = {
    sent: "📤 Enviado",
    seen: "👁 Visto",
    enroute: "🚗 En camino",
    nohelp: "❌ No puede",
  };
  const stateColors = {
    sent: C.gray,
    seen: C.blue,
    enroute: C.green,
    nohelp: C.red,
  };

  return (
    <PhoneFrame bg={C.red}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "14px 20px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            SOS ACTIVO
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 44,
              fontWeight: 900,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {fmt(elapsed)}
          </div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
            📍 Compartiendo ubicación en vivo
          </div>
        </div>

        {/* Mapa simulado */}
        <div
          style={{
            background: "rgba(0,0,0,0.15)",
            borderRadius: 16,
            height: 150,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, rgba(0,0,0,0.1) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1) 75%, transparent 75%)",
              backgroundSize: "20px 20px",
            }}
          />
          <div
            style={{
              textAlign: "center",
              color: "rgba(255,255,255,0.85)",
              position: "relative",
            }}
          >
            <Icon name="mapPin" size={32} color="#fff" />
            <div style={{ fontSize: 13, marginTop: 6, fontWeight: 600 }}>
              Calle Gran Vía, Madrid
            </div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>
              Actualizado hace 3s
            </div>
          </div>
        </div>

        {/* Contactos */}
        <div
          style={{
            background: "rgba(0,0,0,0.15)",
            borderRadius: 14,
            padding: 12,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: 11,
              fontWeight: 700,
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            ESTADO DE CONTACTOS
          </div>
          {contacts
            .filter((c) => c.status === "accepted")
            .map((c) => (
              <div
                key={c.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                  color: "#fff",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Avatar
                    initials={c.avatar}
                    size={28}
                    color="rgba(255,255,255,0.2)"
                  />
                  <span style={{ fontSize: 14 }}>{c.name}</span>
                </div>
                <span
                  style={{ fontSize: 12, color: stateColors[cStates[c.id]] }}
                >
                  {stateLabels[cStates[c.id]]}
                </span>
              </div>
            ))}
        </div>

        {/* Mensajes recibidos */}
        {messages.length > 0 && (
          <div
            style={{
              background: "rgba(0,0,0,0.15)",
              borderRadius: 14,
              padding: 12,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: 11,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              MENSAJES
            </div>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{ color: "#fff", fontSize: 13, marginBottom: 4 }}
              >
                <strong>{m.from}:</strong> {m.text}
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: "auto",
            marginBottom: 10,
          }}
        >
          <Btn
            onClick={() => setShowMsgs(!showMsgs)}
            variant="secondary"
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
              borderRadius: 12,
            }}
          >
            <Icon name="messageSquare" size={16} /> Mensaje
          </Btn>
          <Btn
            onClick={() => alert("Llamando al 112…")}
            variant="secondary"
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
              borderRadius: 12,
            }}
          >
            📞 112
          </Btn>
        </div>

        {showMsgs && (
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 14,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 8,
                color: C.dark,
              }}
            >
              Mensaje rápido
            </div>
            {PREDEFINED_MSGS.map((msg, i) => (
              <button
                key={i}
                onClick={() => {
                  setMessages((m) => [...m, { from: "Yo", text: msg }]);
                  setShowMsgs(false);
                }}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "9px 12px",
                  background: C.grayLight,
                  border: "none",
                  borderRadius: 8,
                  marginBottom: 6,
                  cursor: "pointer",
                  fontSize: 13,
                  fontFamily: "inherit",
                }}
              >
                {msg}
              </button>
            ))}
          </div>
        )}

        <Btn
          onClick={onCancel}
          variant="secondary"
          style={{
            width: "100%",
            background: "rgba(0,0,0,0.3)",
            color: "#fff",
            borderRadius: 14,
            padding: 16,
          }}
        >
          ✓ Estoy bien — Cancelar SOS
        </Btn>
      </div>
    </PhoneFrame>
  );
};

// 10. HELPER (contacto recibe SOS) ──────────────────────────────
const HelperSOSScreen = ({ sender, onClose }) => {
  const [myState, setMyState] = useState(null);
  const [sentMsg, setSentMsg] = useState(null);
  const [showMsgs, setShowMsgs] = useState(false);
  const opts = [
    { id: "enroute", label: "🚗 Voy en camino", color: C.green },
    { id: "seen", label: "👁 Visto", color: C.blue },
    { id: "nohelp", label: "❌ No puedo", color: C.red },
  ];
  return (
    <PhoneFrame>
      <div
        style={{
          flex: 1,
          padding: "14px 20px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Alerta */}
        <div
          style={{
            background: C.redLight,
            border: `2px solid ${C.red}`,
            borderRadius: 16,
            padding: 16,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Icon name="alertTriangle" size={32} color={C.red} />
          <div>
            <div style={{ fontWeight: 800, color: C.red, fontSize: 18 }}>
              🆘 ALERTA SOS
            </div>
            <div style={{ fontWeight: 600, color: C.dark }}>
              {sender} necesita ayuda
            </div>
            <div style={{ fontSize: 12, color: C.gray }}>
              Hace unos segundos · Madrid
            </div>
          </div>
        </div>

        {/* Mapa */}
        <div
          style={{
            background: "#E8F4FD",
            borderRadius: 16,
            height: 170,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `2px solid ${C.blue}22`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.08,
              background:
                "repeating-linear-gradient(0deg,#93C5FD 0,#93C5FD 1px,transparent 0,transparent 50%),repeating-linear-gradient(90deg,#93C5FD 0,#93C5FD 1px,transparent 0,transparent 50%)",
              backgroundSize: "30px 30px",
            }}
          />
          <div style={{ textAlign: "center", position: "relative" }}>
            <div
              style={{
                background: C.red,
                width: 40,
                height: 40,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 8px",
                boxShadow: `0 0 0 8px ${C.red}33`,
              }}
            >
              <Icon name="mapPin" size={20} color="#fff" />
            </div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{sender}</div>
            <div style={{ fontSize: 12, color: C.gray }}>
              Gran Vía, Madrid · 1.2 km
            </div>
            <div style={{ fontSize: 11, color: C.gray }}>
              Actualizado hace 5s
            </div>
          </div>
        </div>

        <Btn style={{ width: "100%", marginBottom: 14 }} variant="blue">
          <Icon name="navigation" size={18} /> Cómo llegar (1.2 km)
        </Btn>

        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: C.gray,
            marginBottom: 8,
            letterSpacing: 0.5,
          }}
        >
          TU ESTADO
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {opts.map((o) => (
            <button
              key={o.id}
              onClick={() => setMyState(o.id)}
              style={{
                flex: 1,
                padding: "10px 4px",
                borderRadius: 10,
                border: `2px solid ${
                  myState === o.id ? o.color : C.grayBorder
                }`,
                background: myState === o.id ? o.color + "15" : "#fff",
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 600,
                color: myState === o.id ? o.color : C.gray,
                fontFamily: "inherit",
              }}
            >
              {o.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <Btn size="sm" style={{ flex: 1 }} variant="outline">
            📞 Llamar a {sender.split(" ")[0]}
          </Btn>
          <Btn
            size="sm"
            style={{ flex: 1 }}
            variant="secondary"
            onClick={() => alert("Llamando al 112…")}
          >
            🚨 Llamar 112
          </Btn>
        </div>

        <Btn
          size="sm"
          variant="secondary"
          style={{ width: "100%", marginBottom: 8 }}
          onClick={() => setShowMsgs(!showMsgs)}
        >
          <Icon name="messageSquare" size={14} />
          {showMsgs ? "Cerrar" : "Enviar mensaje rápido"}
        </Btn>
        {showMsgs && !sentMsg && (
          <div
            style={{
              borderRadius: 12,
              border: `1px solid ${C.grayBorder}`,
              overflow: "hidden",
              marginBottom: 8,
            }}
          >
            {PREDEFINED_MSGS.slice(0, 4).map((m, i) => (
              <button
                key={i}
                onClick={() => {
                  setSentMsg(m);
                  setShowMsgs(false);
                }}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "10px 14px",
                  background: i % 2 ? C.grayLight : "#fff",
                  border: "none",
                  borderBottom: i < 3 ? `1px solid ${C.grayBorder}` : "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontFamily: "inherit",
                }}
              >
                {m}
              </button>
            ))}
          </div>
        )}
        {sentMsg && (
          <div
            style={{
              background: "#F0FDF4",
              borderRadius: 10,
              padding: 10,
              fontSize: 13,
              color: C.greenDark,
              marginBottom: 8,
            }}
          >
            ✓ Enviado: "{sentMsg}"
          </div>
        )}
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: C.gray,
            fontSize: 13,
            cursor: "pointer",
            marginTop: 4,
            fontFamily: "inherit",
          }}
        >
          ← Volver al menú
        </button>
      </div>
    </PhoneFrame>
  );
};

// 11. CONTACTOS ─────────────────────────────────────────────────
const ContactsScreen = ({ contacts, setContacts, onNavigate }) => {
  const [showInvite, setShowInvite] = useState(false);
  const [invName, setInvName] = useState("");
  const [invPhone, setInvPhone] = useState("");
  const accepted = contacts.filter((c) => c.status === "accepted");
  const pending = contacts.filter((c) => c.status === "pending");

  const addContact = () => {
    if (!invName || !invPhone) return;
    const initials = invName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
    setContacts((p) => [
      ...p,
      {
        id: Date.now(),
        name: invName,
        phone: invPhone,
        status: "pending",
        isPrimary: false,
        avatar: initials,
      },
    ]);
    setShowInvite(false);
    setInvName("");
    setInvPhone("");
  };

  return (
    <PhoneFrame>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 20px 0" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800 }}>Mi Red</div>
            <Btn size="sm" onClick={() => setShowInvite(!showInvite)}>
              <Icon name="userPlus" size={16} /> Invitar
            </Btn>
          </div>
          {showInvite && (
            <div
              style={{
                background: C.grayLight,
                borderRadius: 14,
                padding: 14,
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
                Invitar contacto
              </div>
              <Input
                label="Nombre"
                placeholder="Nombre"
                value={invName}
                onChange={setInvName}
              />
              <Input
                label="Teléfono"
                placeholder="+34 600 000 000"
                value={invPhone}
                onChange={setInvPhone}
                type="tel"
              />
              <div style={{ display: "flex", gap: 8 }}>
                <Btn
                  size="sm"
                  style={{ flex: 1 }}
                  onClick={addContact}
                  disabled={!invName || !invPhone}
                >
                  <Icon name="send" size={14} /> Invitar
                </Btn>
                <Btn
                  size="sm"
                  variant="secondary"
                  onClick={() => setShowInvite(false)}
                >
                  Cancelar
                </Btn>
              </div>
            </div>
          )}
          <div
            style={{
              fontSize: 12,
              color: C.gray,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            ACTIVOS ({accepted.length}/50)
          </div>
          <div
            style={{
              background: C.grayLight,
              borderRadius: 10,
              height: 6,
              marginBottom: 16,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${(accepted.length / 50) * 100}%`,
                height: "100%",
                background: accepted.length > 40 ? C.orange : C.green,
                borderRadius: 10,
              }}
            />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 20px" }}>
          {accepted.map((c) => (
            <div
              key={c.id}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 0",
                borderBottom: `1px solid ${C.grayBorder}`,
              }}
            >
              <Avatar
                initials={c.avatar}
                size={44}
                color={c.isPrimary ? C.red : C.blue}
              />
              <div style={{ flex: 1, marginLeft: 12 }}>
                <div
                  style={{
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {c.name}
                  {c.isPrimary && <Badge label="Principal" color={C.red} />}
                </div>
                <div style={{ fontSize: 13, color: C.gray }}>{c.phone}</div>
              </div>
              <button
                onClick={() =>
                  setContacts((p) => p.filter((x) => x.id !== c.id))
                }
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 6,
                }}
              >
                <Icon name="trash" size={18} color={C.gray} />
              </button>
            </div>
          ))}
          {pending.length > 0 && (
            <>
              <div
                style={{
                  fontSize: 12,
                  color: C.gray,
                  fontWeight: 700,
                  marginTop: 16,
                  marginBottom: 8,
                }}
              >
                PENDIENTES
              </div>
              {pending.map((c) => (
                <div
                  key={c.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: `1px solid ${C.grayBorder}`,
                    opacity: 0.7,
                  }}
                >
                  <Avatar initials={c.avatar} size={44} color={C.gray} />
                  <div style={{ flex: 1, marginLeft: 12 }}>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 13, color: C.gray }}>{c.phone}</div>
                  </div>
                  <Badge label="Pendiente" color={C.orange} />
                </div>
              ))}
            </>
          )}
          {contacts.length === 0 && (
            <div style={{ textAlign: "center", padding: 40, color: C.gray }}>
              <Icon name="users" size={40} color={C.grayBorder} />
              <div style={{ marginTop: 12, fontWeight: 600 }}>
                Sin contactos
              </div>
              <div style={{ fontSize: 13, marginTop: 6 }}>
                Invita a familia o amigos para crear tu red
              </div>
            </div>
          )}
        </div>
      </div>
      <BottomNav active="contacts" onNavigate={onNavigate} />
    </PhoneFrame>
  );
};

// 12. PULSERA ───────────────────────────────────────────────────
const WristbandScreen = ({ wristband, setWristband, onNavigate }) => {
  const [pairing, setPairing] = useState(false);
  const [pairStep, setPairStep] = useState(0);
  const startPairing = () => {
    setPairing(true);
    setPairStep(0);
    setTimeout(() => setPairStep(1), 1500);
    setTimeout(() => setPairStep(2), 3000);
    setTimeout(() => {
      setPairStep(3);
      setWristband({ connected: true, battery: 82, paired: true });
      setPairing(false);
    }, 4500);
  };
  return (
    <PhoneFrame>
      <div
        style={{
          flex: 1,
          padding: "20px 20px 0",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>
          Pulsera NeedU
        </div>
        {!wristband.paired ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: C.grayLight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Icon name="watch" size={52} color={C.gray} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
              Sin pulsera vinculada
            </div>
            <div
              style={{
                color: C.gray,
                textAlign: "center",
                marginBottom: 32,
                fontSize: 14,
              }}
            >
              Vincula tu pulsera NeedU para activar SOS sin sacar el móvil.
            </div>
            {!pairing ? (
              <Btn onClick={startPairing} style={{ width: "100%" }}>
                <Icon name="link" size={18} /> Vincular pulsera
              </Btn>
            ) : (
              <div
                style={{
                  width: "100%",
                  background: C.grayLight,
                  borderRadius: 14,
                  padding: 16,
                }}
              >
                {[
                  "Buscando dispositivos…",
                  "Pulsera encontrada: NeedU-A3F2",
                  "Configurando…",
                  "¡Vinculada! ✅",
                ].map((step, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: i < 3 ? 12 : 0,
                      opacity: pairStep >= i ? 1 : 0.3,
                    }}
                  >
                    <span style={{ fontSize: 16 }}>
                      {pairStep > i ? "✅" : pairStep === i ? "⏳" : "⬜"}
                    </span>
                    <span style={{ fontSize: 14 }}>{step}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div
              style={{
                background: wristband.connected ? "#F0FDF4" : C.grayLight,
                border: `2px solid ${
                  wristband.connected ? C.green : C.grayBorder
                }`,
                borderRadius: 20,
                padding: 20,
                marginBottom: 20,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: wristband.connected
                    ? C.green + "22"
                    : C.grayLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 12px",
                }}
              >
                <Icon
                  name="watch"
                  size={40}
                  color={wristband.connected ? C.green : C.gray}
                />
              </div>
              <div style={{ fontWeight: 800, fontSize: 18 }}>NeedU Band v1</div>
              <div
                style={{
                  color: wristband.connected ? C.green : C.gray,
                  fontWeight: 600,
                  marginTop: 4,
                }}
              >
                {wristband.connected ? "✅ Conectada" : "⚠️ Desconectada"}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  justifyContent: "center",
                  marginTop: 12,
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>
                    {wristband.battery}%
                  </div>
                  <div style={{ fontSize: 11, color: C.gray }}>Batería</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>~9d</div>
                  <div style={{ fontSize: 11, color: C.gray }}>Restante</div>
                </div>
              </div>
            </div>
            {[
              {
                icon: "🔴",
                title: "Activar SOS",
                desc: "Mantén pulsado 2–3s. La luz confirma el envío.",
              },
              {
                icon: "🟢",
                title: "Cancelar SOS",
                desc: "Mantén pulsado 6s para cancelar de forma segura.",
              },
              {
                icon: "💧",
                title: "Resistente al agua",
                desc: "Válida para lluvia y sudor (no sumergir).",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: i < 2 ? `1px solid ${C.grayBorder}` : "none",
                }}
              >
                <span style={{ fontSize: 22 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 13, color: C.gray }}>{item.desc}</div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <Btn
                size="sm"
                variant="secondary"
                style={{ flex: 1 }}
                onClick={() =>
                  setWristband((w) => ({ ...w, connected: !w.connected }))
                }
              >
                {wristband.connected
                  ? "Simular desconexión"
                  : "Simular reconexión"}
              </Btn>
              <Btn
                size="sm"
                variant="ghost"
                style={{ flex: 1, color: C.red }}
                onClick={() =>
                  setWristband({ connected: false, battery: 0, paired: false })
                }
              >
                <Icon name="trash" size={14} /> Desvincular
              </Btn>
            </div>
          </>
        )}
      </div>
      <BottomNav active="wristband" onNavigate={onNavigate} />
    </PhoneFrame>
  );
};

// 13. PERFIL ────────────────────────────────────────────────────
const ProfileScreen = ({ user, onNavigate, onLogout }) => (
  <PhoneFrame>
    <div style={{ flex: 1, padding: "20px 20px 0" }}>
      <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>
        Mi cuenta
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <Avatar
          initials={
            user?.name
              ?.split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2) || "??"
          }
          size={60}
          color={C.red}
        />
        <div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{user?.name}</div>
          <div style={{ color: C.gray, fontSize: 13 }}>
            {user?.isMinor
              ? "👧 Cuenta menor · Tutor vinculado"
              : "🧑 Cuenta adulta"}
          </div>
          <Badge label="Cuenta verificada" color={C.green} />
        </div>
      </div>
      {[
        { icon: "bell", label: "Notificaciones", value: "Activadas" },
        { icon: "mapPin", label: "Ubicación", value: "Solo en SOS" },
        { icon: "shield", label: "Privacidad", value: "Red cerrada" },
        { icon: "star", label: "Historial SOS", value: "Ver eventos" },
      ].map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "14px 0",
            borderBottom: `1px solid ${C.grayBorder}`,
          }}
        >
          <div
            style={{
              background: C.grayLight,
              borderRadius: 8,
              padding: 8,
              marginRight: 12,
            }}
          >
            <Icon name={item.icon} size={18} color={C.gray} />
          </div>
          <div style={{ flex: 1, fontWeight: 500 }}>{item.label}</div>
          <div style={{ color: C.gray, fontSize: 13, marginRight: 8 }}>
            {item.value}
          </div>
          <Icon name="chevronRight" size={16} color={C.gray} />
        </div>
      ))}
      <div
        style={{
          background: C.grayLight,
          borderRadius: 12,
          padding: 14,
          marginTop: 20,
          fontSize: 13,
          color: C.gray,
          lineHeight: 1.5,
        }}
      >
        ℹ️ NeedU es una herramienta de aviso, no un servicio de emergencias. En
        una emergencia real llama siempre al 112.
      </div>
      <Btn
        onClick={onLogout}
        variant="ghost"
        style={{ width: "100%", marginTop: 16, color: C.red }}
      >
        Cerrar sesión
      </Btn>
    </div>
    <BottomNav active="profile" onNavigate={onNavigate} />
  </PhoneFrame>
);

// ═══════════════════════════════════════════════════════════════
// APP PRINCIPAL
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("splash");
  const [phone, setPhone] = useState("");
  const [user, setUser] = useState(null);
  const [contacts, setContacts] = useState(MOCK_CONTACTS);
  const [wristband, setWristband] = useState({
    connected: false,
    battery: 82,
    paired: false,
  });
  const [tab, setTab] = useState("home");
  const [showFeedback, setShowFeedback] = useState(false);

  // Mostrar banner de feedback 20s después de entrar a la app principal
  useEffect(() => {
    if (screen === "main") {
      const t = setTimeout(() => setShowFeedback(true), 20000);
      return () => clearTimeout(t);
    }
  }, [screen]);

  const reset = () => {
    setScreen("splash");
    setPhone("");
    setUser(null);
    setContacts(MOCK_CONTACTS);
    setWristband({ connected: false, battery: 82, paired: false });
    setTab("home");
    setShowFeedback(false);
  };

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen onNext={() => setScreen("phone")} />;
      case "phone":
        return (
          <PhoneInputScreen
            onNext={(p) => {
              setPhone(p);
              setScreen("otp");
            }}
          />
        );
      case "otp":
        return <OTPScreen phone={phone} onNext={() => setScreen("profile")} />;
      case "profile":
        return (
          <ProfileSetupScreen
            onNext={(p) => {
              setUser(p);
              setScreen(p.isMinor ? "tutor" : "permissions");
            }}
          />
        );
      case "tutor":
        return <MinorTutorScreen onNext={() => setScreen("permissions")} />;
      case "permissions":
        return <PermissionsScreen onNext={() => setScreen("tutorial")} />;
      case "tutorial":
        return <TutorialScreen onNext={() => setScreen("main")} />;
      case "main":
        if (tab === "contacts")
          return (
            <ContactsScreen
              contacts={contacts}
              setContacts={setContacts}
              onNavigate={setTab}
            />
          );
        if (tab === "wristband")
          return (
            <WristbandScreen
              wristband={wristband}
              setWristband={setWristband}
              onNavigate={setTab}
            />
          );
        if (tab === "profile")
          return (
            <ProfileScreen user={user} onNavigate={setTab} onLogout={reset} />
          );
        return (
          <HomeScreen
            user={user}
            contacts={contacts}
            wristband={wristband}
            onSOS={() => setScreen("sos")}
            onNavigate={setTab}
          />
        );
      case "sos":
        return (
          <SOSActiveScreen
            contacts={contacts}
            onCancel={() => setScreen("main")}
          />
        );
      case "helper":
        return (
          <HelperSOSScreen
            sender="Laura Sánchez"
            onClose={() => setScreen("helper_done")}
          />
        );
      case "helper_done":
        return (
          <PhoneFrame>
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 28,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>SOS cancelado</div>
              <div
                style={{
                  color: C.gray,
                  marginTop: 8,
                  marginBottom: 32,
                  lineHeight: 1.5,
                }}
              >
                Laura ha indicado que está bien. El evento SOS ha finalizado.
              </div>
              <Btn onClick={reset} style={{ width: "100%" }}>
                Volver al inicio
              </Btn>
            </div>
          </PhoneFrame>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Global styles */}
      <style>{`
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; background: #0f172a; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* DEMO SHORTCUTS — solo en splash */}
      {screen === "splash" && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            display: "flex",
            gap: 8,
            padding: "10px 12px",
            flexWrap: "wrap",
            background: "rgba(15,23,42,0.95)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            justifyContent: "center",
          }}
        >
          {[
            {
              label: "🧑 Demo adulto",
              cb: () => {
                setUser({ name: "Alex Ruiz", isMinor: false });
                setWristband({ connected: true, battery: 82, paired: true });
                setScreen("main");
              },
            },
            { label: "👧 Demo menor", cb: () => setScreen("profile") },
            { label: "📱 Vista ayudante", cb: () => setScreen("helper") },
          ].map((d, i) => (
            <button
              key={i}
              onClick={d.cb}
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 20,
                padding: "6px 14px",
                color: "#fff",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "inherit",
              }}
            >
              {d.label}
            </button>
          ))}
        </div>
      )}

      {/* Botón reiniciar (siempre visible excepto splash) */}
      {screen !== "splash" && (
        <button
          onClick={reset}
          style={{
            position: "fixed",
            top: 10,
            right: 12,
            zIndex: 200,
            background: "rgba(0,0,0,0.55)",
            border: "none",
            color: "rgba(255,255,255,0.7)",
            cursor: "pointer",
            fontSize: 11,
            borderRadius: 16,
            padding: "5px 10px",
            fontFamily: "inherit",
            backdropFilter: "blur(4px)",
          }}
        >
          ← Reiniciar
        </button>
      )}

      {/* Pantalla activa */}
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {renderScreen()}
      </div>

      {/* Feedback banner */}
      {showFeedback && (
        <FeedbackBanner onDismiss={() => setShowFeedback(false)} />
      )}

      {/* Botón flotante de feedback (siempre en main) */}
      {screen === "main" && !showFeedback && (
        <button
          onClick={() => window.open(FEEDBACK_URL, "_blank")}
          style={{
            position: "fixed",
            bottom: 86,
            right: 16,
            zIndex: 150,
            background: C.red,
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: 52,
            height: 52,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(239,68,68,0.5)",
            cursor: "pointer",
            fontSize: 22,
          }}
          title="Dar feedback"
        >
          💬
        </button>
      )}
    </>
  );
}
