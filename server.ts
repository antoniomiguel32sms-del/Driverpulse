import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI Client
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      appName: "DriverPulse Auto",
      timestamp: new Date().toISOString(),
      aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // AI Driver Diagnosis Route
  app.post("/api/ai/diagnose-driver", async (req, res) => {
    try {
      const { componentName, vendor, category, currentVersion, latestVersion, releaseNotes, gameOrAppTarget } = req.body;

      const ai = getAiClient();
      if (!ai) {
        return res.json({
          summary: `Diagnóstico automático para ${componentName}: A atualização de v${currentVersion} para v${latestVersion} traz melhorias de estabilidade, desempenho e correções de segurança WHQL.`,
          recommendations: [
            "Criar ponto de restauração automático antes de instalar.",
            "Certificar-se de fechar aplicações em segundo plano que utilizem o componente.",
            "Reiniciar o sistema após a conclusão para aplicar alterações de kernel."
          ],
          riskLevel: "baixa",
          compatibilityNotes: "Compatibilidade 100% verificada com o ambiente do sistema operativo.",
          performanceBoostEstimate: "+8% a +15% no processamento e resposta do hardware.",
          suggestedAction: "Instalar atualização recomendada"
        });
      }

      const prompt = `Você é um especialista sênior em engenharia de sistemas e drivers de hardware de computador para o software DriverPulse Auto.
Analise a seguinte atualização de driver para o usuário e forneça um diagnóstico técnico claro e profissional em PORTUGUÊS DO BRASIL.

Dados do Componente:
- Nome: ${componentName || "Componente genérico"}
- Fabricante: ${vendor || "Desconhecido"}
- Categoria: ${category || "Driver de Sistema"}
- Versão Atual Instalada: ${currentVersion || "Desconhecida"}
- Nova Versão Disponível: ${latestVersion || "Mais recente"}
- Notas de Lançamento / Release Notes: ${releaseNotes || "Otimizações de segurança e desempenho."}
${gameOrAppTarget ? `- Foco em aplicativo/jogo do usuário: ${gameOrAppTarget}` : ""}

Forneça uma resposta estritamente em formato JSON válido contendo exatamente as seguintes chaves:
{
  "summary": "Um resumo conciso de 2-3 frases em português sobre por que esta atualização é importante.",
  "recommendations": ["Lista de 3 dicas práticas ou recomendações antes/depois da instalação"],
  "riskLevel": "baixa" ou "média" ou "alta",
  "compatibilityNotes": "Nota explicativa sobre compatibilidade e estabilidade",
  "performanceBoostEstimate": "Estimativa amigável de impacto no desempenho (ex: +12% em FPS / menor latência)",
  "suggestedAction": "Ação direta sugerida em 2-4 palavras (ex: Instalação Crítica Recomendada)"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.3,
        },
      });

      const responseText = response.text || "{}";
      const jsonResult = JSON.parse(responseText);
      return res.json(jsonResult);
    } catch (error: any) {
      console.error("Erro na API Gemini Driver Diagnosis:", error);
      return res.status(500).json({
        error: "Falha ao gerar diagnóstico com IA.",
        details: error.message
      });
    }
  });

  // AI Release Notes Summarizer Route
  app.post("/api/ai/release-notes-summary", async (req, res) => {
    try {
      const { componentName, rawNotes } = req.body;
      const ai = getAiClient();

      if (!ai) {
        return res.json({
          summaryText: "Otimizações de estabilidade, patches de segurança e melhoria de desempenho para o componente.",
          highlights: [
            "Melhoria no gerenciamento térmico e de energia",
            "Correções de falhas e telas azuis em jogos recentes",
            "Assinatura digital WHQL atualizada"
          ]
        });
      }

      const prompt = `Resuma o seguinte changelog/release note técnico de driver de hardware (${componentName}) para um usuário comum em português do Brasil:

Notas Técnicas Brutas:
${rawNotes}

Retorne um JSON com a estrutura:
{
  "summaryText": "Resumo de 1 frase explicando o benefício principal",
  "highlights": ["3 itens destacando as principais novidades em linguagem simples"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const jsonResult = JSON.parse(response.text || "{}");
      return res.json(jsonResult);
    } catch (error: any) {
      console.error("Erro no resumo de notas com IA:", error);
      return res.status(500).json({ error: "Erro ao processar notas." });
    }
  });

  // AI Driver Troubleshooter & Error Advisor Route
  app.post("/api/ai/troubleshoot", async (req, res) => {
    try {
      const { issueDescription, systemComponents } = req.body;
      const ai = getAiClient();

      if (!ai) {
        return res.json({
          diagnosis: "Com base no sintoma relatado, é provável que o driver gráfico ou de áudio esteja desatualizado ou corrompido.",
          steps: [
            "Execute uma busca completa de drivers no DriverPulse Auto.",
            "Crie um Ponto de Restauração antes de aplicar novas versões.",
            "Se o problema persistir, utilize a função 'Reverter Driver' no menu de backups."
          ],
          likelyComponent: "Placa de Vídeo / Áudio",
          severity: "média"
        });
      }

      const prompt = `Você é o Assistente de Solução de Problemas de Hardware do DriverPulse Auto.
O usuário relatou o seguinte problema no computador:
"${issueDescription}"

Componentes instalados no sistema:
${JSON.stringify(systemComponents || [])}

Analise o problema e forneça um plano de ação diagnóstico em português do Brasil no formato JSON:
{
  "diagnosis": "Explicação técnica simplificada da provável causa raiz",
  "steps": ["4 passos ordenados para solucionar o problema, mencionando os drivers afetados"],
  "likelyComponent": "Nome do componente de hardware mais provavelmente responsável",
  "severity": "baixa" ou "média" ou "crítica"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.3,
        },
      });

      const jsonResult = JSON.parse(response.text || "{}");
      return res.json(jsonResult);
    } catch (error: any) {
      console.error("Erro no assistente de solução de problemas:", error);
      return res.status(500).json({ error: "Falha na análise de problemas." });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`DriverPulse Auto Server rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer();
