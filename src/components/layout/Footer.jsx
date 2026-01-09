import { useTheme } from "../../context/ThemeContext";

export default function Footer() {
  const { activeTheme } = useTheme();

  return (
    <div
      style={{
        borderRadius: "8px",
        backgroundColor: activeTheme.bg,
        color: activeTheme.text,
        height: "45px",
        padding: "10px",
      }}
    >
      <p>Footer. Copyright.</p>
    </div>
  );
}
