const API_URL = "http://localhost:8080/api";

export async function calcularRotaRodoviaria(origem, destino) {
    const url = `${API_URL}/rotas/rodoviaria?origem=${encodeURIComponent(origem)}&destino=${encodeURIComponent(destino)}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Não foi possível calcular a rota rodoviária.");
    }
    return await response.json();    
}

export async function calcularRotaHibridaKruskal(origem, destino) {
    const url = `${API_URL}/rotas/hibrida-kruskal?origem=${encodeURIComponent(origem)}&destino=${encodeURIComponent(destino)}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Não foi possível calcular a rota híbrida com Kruskal.");
    }
    return await response.json();
}

export async function calcularRotaHibridaGenetico(origem, destino) {
    const url = `${API_URL}/rotas/hibrida-genetico?origem=${encodeURIComponent(origem)}&destino=${encodeURIComponent(destino)}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Não foi possível calcular a rota híbrida com Algoritmo Genético.");
    }
    return await response.json();
}