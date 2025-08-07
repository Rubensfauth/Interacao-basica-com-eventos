// CapturaEventos.jsx
const CapturaEventos = () => {
  // Função que será executada quando o botão for clicado
  const handleButtonClick = () => {
    console.log("Botão clicado!");
  };

  // Função que será executada quando algo for digitado no input
  const handleInputChange = (event) => {
    console.log(event.target.value);
  };

  const styles = {
    container: {
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      maxWidth: "400px",
      padding: "20px",
      backgroundColor: "#f9f9f9",
      borderRadius: "8px",
      boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      color: "#333",
      textAlign: "center",
      marginBottom: "20px",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      cursor: "pointer",
      marginBottom: "15px",
    },
    input: {
      width: "100%",
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "16px",
      marginBottom: "15px",
      boxSizing: "border-box",
    },
    instructions: {
      backgroundColor: "#e8f4fd",
      padding: "15px",
      borderRadius: "4px",
      fontSize: "14px",
      color: "#555",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Captura de Eventos</h2>

      <button onClick={handleButtonClick} style={styles.button}>
        Logar Clique
      </button>

      <input
        type="text"
        placeholder="Digite e veja o console"
        onChange={handleInputChange}
        style={styles.input}
      />

      <div style={styles.instructions}>
        <p>
          <strong>Instruções:</strong>
        </p>
        <p>• Clique no botão para ver "Botão clicado!" no console</p>
        <p>• Digite no campo para ver o valor no console</p>
        <p>• Abra o DevTools (F12) para ver as mensagens</p>
      </div>
    </div>
  );
};

export default CapturaEventos;
