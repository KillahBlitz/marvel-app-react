import Imagent from "../img/page-404.jpeg";

export default function Error404() {
    return (
        <div style={{
            minHeight: "100dvh",
            height: "100dvh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #232526 0%, #414345 100%)",
            color: "#fff",
            fontFamily: "Segoe UI, Arial, sans-serif",
            padding: "40px"
        }}>
            <img
                src={Imagent}
                alt="Page Not Found"
                style={{
                    height: "100%",
                    width: "50%",
                    borderRadius: "16px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                    marginRight: "48px",
                    objectFit: "cover"
                }}
            />
            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                flex: 1
            }}>
                <h1 style={{
                    fontSize: "7rem",
                    margin: "0",
                    fontWeight: "bold",
                    letterSpacing: "8px",
                    textShadow: "2px 2px 12px #000",
                    textAlign: "center"
                }}>404</h1>
                <h2 style={{
                    fontSize: "3rem",
                    margin: "24px 0 12px 0",
                    fontWeight: "700",
                    textAlign: "center"
                }}>Página no encontrada</h2>
                <p style={{
                    fontSize: "1.5rem",
                    opacity: 0.9,
                    marginBottom: "0",
                    textAlign: "center"
                }}>
                    Lo sentimos, la página que buscas no existe.
                </p>
            </div>
        </div>
    );
}