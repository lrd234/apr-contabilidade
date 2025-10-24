import React, { useState } from "react";
import "./CNPJChecker.css";

export default function CNPJChecker() {
  const [cnpj, setCnpj] = useState("");
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState("");

  const consultar = async () => {
    setErro("");
    try {
      const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);
      const json = await res.json();
      if (json.status === 404) {
        setErro("CNPJ não encontrado.");
        setDados(null);
      } else {
        setDados(json);
      }
    } catch (e) {
      setErro("Erro ao consultar CNPJ");
    }
  };

  return (
    <section id="cnpj" className="section cnpj-section">
      {/* Vídeo responsivo */}
      <div className="video-container">
        <iframe
          src="https://www.youtube.com/embed/EmfNhuBxDv4?si=Q0TfjpjGugZmOW0T"
          title="O que fazer quando seu cliente não tem contabilidade"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>

      <h2>Consulta de CNPJ</h2>

      <div className="cnpj-form">
        <input
          type="text"
          placeholder="Digite o CNPJ"
          value={cnpj}
          onChange={(e) => setCnpj(e.target.value)}
        />
        <button onClick={consultar}>Consultar</button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {dados && (
        <div className="cnpj-result">
          <p>
            <strong>Empresa:</strong> {dados.razao_social}
          </p>
          <p>
            <strong>Situação:</strong> {dados.descricao_situacao_cadastral}
          </p>
          <p>
            <strong>UF:</strong> {dados.uf}
          </p>
          <p>
            <strong>Início:</strong> {dados.data_inicio_atividade}
          </p>
        </div>
      )}
    </section>
  );
}
