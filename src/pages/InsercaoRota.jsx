import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ReactFlow, {
  useNodesState,
  useEdgesState,
  Background,
  Controls,
} from "reactflow";
import "reactflow/dist/style.css";
import { useNavigate } from "react-router-dom";

import {
  calcularRotaRodoviaria,
  calcularRotaHibridaKruskal,
  calcularRotaHibridaGenetico,
} from "../services/api";

const capitais = [
  { valor: "Aracaju", label: "Aracaju" },
  { valor: "Belem", label: "Belém" },
  { valor: "Belo Horizonte", label: "Belo Horizonte" },
  { valor: "Boa Vista", label: "Boa Vista" },
  { valor: "Brasilia", label: "Brasília" },
  { valor: "Campo Grande", label: "Campo Grande" },
  { valor: "Cuiaba", label: "Cuiabá" },
  { valor: "Curitiba", label: "Curitiba" },
  { valor: "Florianopolis", label: "Florianópolis" },
  { valor: "Fortaleza", label: "Fortaleza" },
  { valor: "Goiania", label: "Goiânia" },
  { valor: "Joao Pessoa", label: "João Pessoa" },
  { valor: "Macapa", label: "Macapá" },
  { valor: "Maceio", label: "Maceió" },
  { valor: "Manaus", label: "Manaus" },
  { valor: "Natal", label: "Natal" },
  { valor: "Palmas", label: "Palmas" },
  { valor: "Porto Alegre", label: "Porto Alegre" },
  { valor: "Porto Velho", label: "Porto Velho" },
  { valor: "Recife", label: "Recife" },
  { valor: "Rio Branco", label: "Rio Branco" },
  { valor: "Rio de Janeiro", label: "Rio de Janeiro" },
  { valor: "Salvador", label: "Salvador" },
  { valor: "Sao Luis", label: "São Luís" },
  { valor: "Sao Paulo", label: "São Paulo" },
  { valor: "Teresina", label: "Teresina" },
  { valor: "Vitoria", label: "Vitória" },
];

const nodeStyle = {
  background: "#212529",
  color: "#fff",
  border: "1px solid #6c757d",
  borderRadius: "8px",
  fontSize: "12px",
  padding: "10px",
};

const edgeStyle = {
  stroke: "#6c757d",
  strokeWidth: 2,
};

const edgeStyleAtiva = {
  stroke: "#0dcaf0",
  strokeWidth: 4,
};

const initialNodes = [
  { id: "Boa Vista", position: { x: 250, y: 50 }, data: { label: "Boa Vista" }, style: nodeStyle },
  { id: "Macapa", position: { x: 450, y: 50 }, data: { label: "Macapá" }, style: nodeStyle },
  { id: "Manaus", position: { x: 200, y: 150 }, data: { label: "Manaus" }, style: nodeStyle },
  { id: "Belem", position: { x: 500, y: 100 }, data: { label: "Belém" }, style: nodeStyle },
  { id: "Porto Velho", position: { x: 200, y: 300 }, data: { label: "Porto Velho" }, style: nodeStyle },
  { id: "Rio Branco", position: { x: 100, y: 350 }, data: { label: "Rio Branco" }, style: nodeStyle },
  { id: "Palmas", position: { x: 500, y: 280 }, data: { label: "Palmas" }, style: nodeStyle },

  { id: "Sao Luis", position: { x: 600, y: 120 }, data: { label: "São Luís" }, style: nodeStyle },
  { id: "Teresina", position: { x: 600, y: 200 }, data: { label: "Teresina" }, style: nodeStyle },
  { id: "Fortaleza", position: { x: 700, y: 150 }, data: { label: "Fortaleza" }, style: nodeStyle },
  { id: "Natal", position: { x: 750, y: 180 }, data: { label: "Natal" }, style: nodeStyle },
  { id: "Joao Pessoa", position: { x: 770, y: 210 }, data: { label: "João Pessoa" }, style: nodeStyle },
  { id: "Recife", position: { x: 770, y: 240 }, data: { label: "Recife" }, style: nodeStyle },
  { id: "Maceio", position: { x: 750, y: 270 }, data: { label: "Maceió" }, style: nodeStyle },
  { id: "Aracaju", position: { x: 730, y: 300 }, data: { label: "Aracaju" }, style: nodeStyle },
  { id: "Salvador", position: { x: 700, y: 350 }, data: { label: "Salvador" }, style: nodeStyle },

  { id: "Cuiaba", position: { x: 350, y: 400 }, data: { label: "Cuiabá" }, style: nodeStyle },
  { id: "Brasilia", position: { x: 500, y: 400 }, data: { label: "Brasília" }, style: nodeStyle },
  { id: "Goiania", position: { x: 450, y: 420 }, data: { label: "Goiânia" }, style: nodeStyle },
  { id: "Campo Grande", position: { x: 350, y: 500 }, data: { label: "Campo Grande" }, style: nodeStyle },

  { id: "Belo Horizonte", position: { x: 600, y: 450 }, data: { label: "B. Horizonte" }, style: nodeStyle },
  { id: "Vitoria", position: { x: 700, y: 480 }, data: { label: "Vitória" }, style: nodeStyle },
  { id: "Rio de Janeiro", position: { x: 650, y: 550 }, data: { label: "Rio de Janeiro" }, style: nodeStyle },
  { id: "Sao Paulo", position: { x: 550, y: 580 }, data: { label: "São Paulo" }, style: nodeStyle },

  { id: "Curitiba", position: { x: 500, y: 650 }, data: { label: "Curitiba" }, style: nodeStyle },
  { id: "Florianopolis", position: { x: 530, y: 700 }, data: { label: "Florianópolis" }, style: nodeStyle },
  { id: "Porto Alegre", position: { x: 450, y: 780 }, data: { label: "Porto Alegre" }, style: nodeStyle },
];

function criarIdAresta(origem, destino) {
  return `e-${origem}-${destino}`;
}

function criarAresta(origem, destino) {
  return {
    id: criarIdAresta(origem, destino),
    source: origem,
    target: destino,
    style: edgeStyle,
  };
}

const initialEdges = [
  criarAresta("Aracaju", "Maceio"),
  criarAresta("Aracaju", "Salvador"),
  criarAresta("Belem", "Sao Luis"),
  criarAresta("Belo Horizonte", "Salvador"),
  criarAresta("Belo Horizonte", "Goiania"),
  criarAresta("Belo Horizonte", "Brasilia"),
  criarAresta("Boa Vista", "Belem"),
  criarAresta("Brasilia", "Goiania"),
  criarAresta("Campo Grande", "Cuiaba"),
  criarAresta("Campo Grande", "Belo Horizonte"),
  criarAresta("Campo Grande", "Goiania"),
  criarAresta("Cuiaba", "Goiania"),
  criarAresta("Cuiaba", "Manaus"),
  criarAresta("Cuiaba", "Porto Velho"),
  criarAresta("Cuiaba", "Belem"),
  criarAresta("Cuiaba", "Palmas"),
  criarAresta("Curitiba", "Sao Paulo"),
  criarAresta("Curitiba", "Campo Grande"),
  criarAresta("Florianopolis", "Curitiba"),
  criarAresta("Fortaleza", "Natal"),
  criarAresta("Fortaleza", "Recife"),
  criarAresta("Goiania", "Palmas"),
  criarAresta("Goiania", "Salvador"),
  criarAresta("Joao Pessoa", "Fortaleza"),
  criarAresta("Joao Pessoa", "Natal"),
  criarAresta("Macapa", "Belem"),
  criarAresta("Maceio", "Recife"),
  criarAresta("Maceio", "Salvador"),
  criarAresta("Manaus", "Boa Vista"),
  criarAresta("Manaus", "Belem"),
  criarAresta("Manaus", "Porto Velho"),
  criarAresta("Palmas", "Belem"),
  criarAresta("Palmas", "Sao Luis"),
  criarAresta("Palmas", "Teresina"),
  criarAresta("Palmas", "Salvador"),
  criarAresta("Porto Alegre", "Florianopolis"),
  criarAresta("Porto Velho", "Rio Branco"),
  criarAresta("Recife", "Joao Pessoa"),
  criarAresta("Recife", "Teresina"),
  criarAresta("Rio Branco", "Manaus"),
  criarAresta("Rio de Janeiro", "Sao Paulo"),
  criarAresta("Rio de Janeiro", "Vitoria"),
  criarAresta("Rio de Janeiro", "Belo Horizonte"),
  criarAresta("Salvador", "Recife"),
  criarAresta("Salvador", "Teresina"),
  criarAresta("Salvador", "Vitoria"),
  criarAresta("Sao Luis", "Teresina"),
  criarAresta("Sao Paulo", "Campo Grande"),
  criarAresta("Sao Paulo", "Belo Horizonte"),
  criarAresta("Teresina", "Fortaleza"),
  criarAresta("Vitoria", "Belo Horizonte"),
];

function limparModoTransporte(cidade) {
  return cidade.replace(/\s*\(.*?\)\s*/g, "").trim();
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function InsercaoRota() {
  const navigate = useNavigate();

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [origem, setOrigem] = React.useState("");
  const [destino, setDestino] = React.useState("");
  const [tipoRota, setTipoRota] = React.useState("rodoviaria");

  const [estaCalculando, setEstaCalculando] = React.useState(false);
  const [resultado, setResultado] = React.useState(null);
  const [erro, setErro] = React.useState("");

  async function calcularRota() {
    if (!origem || !destino) {
      setErro("Selecione a cidade de saída e a cidade de destino.");
      return;
    }

    if (origem === destino) {
      setErro("A cidade de saída e a cidade de destino precisam ser diferentes.");
      return;
    }

    setEstaCalculando(true);
    setErro("");
    setResultado(null);

    setEdges((eds) =>
      eds.map((edge) => ({
        ...edge,
        animated: false,
        style: edgeStyle,
      }))
    );

    try {
      let dados;

      if (tipoRota === "rodoviaria") {
        dados = await calcularRotaRodoviaria(origem, destino);
      } else if (tipoRota === "hibrida-kruskal") {
        dados = await calcularRotaHibridaKruskal(origem, destino);
      } else if (tipoRota === "hibrida-genetico") {
        dados = await calcularRotaHibridaGenetico(origem, destino);
      }

      setResultado(dados);
      animarCaminho(dados.rota);
    } catch (error) {
      setErro(error.message);
    } finally {
      setEstaCalculando(false);
    }
  }

  function animarCaminho(rotaRecebida) {
    if (!rotaRecebida || rotaRecebida.length < 2) {
      return;
    }

    const rotaLimpa = rotaRecebida.map(limparModoTransporte);

    const idsCaminho = [];

    for (let i = 0; i < rotaLimpa.length - 1; i++) {
      const origemTrecho = rotaLimpa[i];
      const destinoTrecho = rotaLimpa[i + 1];

      idsCaminho.push(criarIdAresta(origemTrecho, destinoTrecho));
      idsCaminho.push(criarIdAresta(destinoTrecho, origemTrecho));
    }

    let passo = 0;

    const intervalo = setInterval(() => {
      if (passo >= idsCaminho.length) {
        clearInterval(intervalo);
        return;
      }

      const idArestaAtual = idsCaminho[passo];

      setEdges((eds) =>
        eds.map((edge) => {
          if (edge.id === idArestaAtual) {
            return {
              ...edge,
              animated: true,
              style: edgeStyleAtiva,
            };
          }

          return edge;
        })
      );

      passo++;
    }, 500);
  }

  return (
    <div
      className="container-fluid p-0 bg-dark text-light"
      style={{
        minHeight: "100vh",
        width: "100vw",
        position: "absolute",
        top: 0,
        left: 0,
        overflowX: "hidden",
      }}
    >
      <div className="row g-0 h-100">
        <div className="col-md-4 p-5 border-end border-secondary d-flex flex-column">
          <h2
            className="m-0 fw-bold text-info"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/telaRecepcao")}
          >
            INTELLIROTA
          </h2>

          <div className="mt-5 flex-grow-1">
            <div className="mb-4">
              <label htmlFor="cidadeSaida" className="form-label fw-semibold text-secondary">
                SELECIONE A CIDADE DE SAÍDA:
              </label>

              <select
                id="cidadeSaida"
                className="form-select form-select-lg bg-dark text-light border-secondary shadow-sm"
                value={origem}
                onChange={(e) => setOrigem(e.target.value)}
              >
                <option value="" disabled>
                  Escolha uma capital...
                </option>

                {capitais.map((capital) => (
                  <option key={`saida-${capital.valor}`} value={capital.valor}>
                    {capital.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="cidadeDestino" className="form-label fw-semibold text-secondary">
                SELECIONE A CIDADE DE DESTINO:
              </label>

              <select
                id="cidadeDestino"
                className="form-select form-select-lg bg-dark text-light border-secondary shadow-sm"
                value={destino}
                onChange={(e) => setDestino(e.target.value)}
              >
                <option value="" disabled>
                  Escolha uma capital...
                </option>

                {capitais.map((capital) => (
                  <option key={`destino-${capital.valor}`} value={capital.valor}>
                    {capital.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="tipoRota" className="form-label fw-semibold text-secondary">
                TIPO DE ROTA:
              </label>

              <select
                id="tipoRota"
                className="form-select form-select-lg bg-dark text-light border-secondary shadow-sm"
                value={tipoRota}
                onChange={(e) => setTipoRota(e.target.value)}
              >
                <option value="rodoviaria">A* Rodoviário</option>
                <option value="hibrida-kruskal">A* Híbrido com Kruskal</option>
                <option value="hibrida-genetico">A* Híbrido com Algoritmo Genético</option>
              </select>
            </div>

            {erro && (
              <div className="alert alert-danger mt-3">
                {erro}
              </div>
            )}

            {resultado && (
              <div className="card text-bg-dark border-secondary mt-4">
                <div className="card-body">
                  <h5 className="card-title text-info">Resultado</h5>

                  <p className="mb-2">
                    <strong>Rota:</strong>
                  </p>

                  <p style={{ fontSize: "0.9rem" }}>
                    {resultado.rota.join(" → ")}
                  </p>

                  <p className="mb-1">
                    <strong>Custo total:</strong> {formatarMoeda(resultado.custoTotal)}
                  </p>

                  <p className="mb-1">
                    <strong>Estados visitados:</strong> {resultado.estadosVisitados}
                  </p>

                  <p className="mb-0">
                    <strong>Estados expandidos:</strong> {resultado.estadosExpandidos}
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            className="btn btn-primary btn-lg w-100 fw-bold shadow-sm py-3 mt-4"
            onClick={calcularRota}
            disabled={estaCalculando}
          >
            {estaCalculando ? "CALCULANDO ROTA..." : "TRAÇAR ROTA"}
          </button>
        </div>

        <div className="col-md-8 p-4 d-flex align-items-center justify-content-center">
          <div
            className="w-100 bg-black bg-opacity-25 rounded shadow border border-secondary"
            style={{ height: "90vh" }}
          >
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              fitView
              attributionPosition="bottom-right"
            >
              <Background color="#6c757d" gap={16} />
              <Controls />
            </ReactFlow>
          </div>
        </div>
      </div>
    </div>
  );
}