import express, { NextFunction, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use((req: Request, res: Response, next: NextFunction) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Methods",
    "GET,POST,PUT,DELETE,OPTIONS"
  );
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});
app.use(express.json());

interface Jogo {
  id: number;
  nome: string;
  tipo: string;
  nota: number;
  review: string;
}

let jogos: Jogo[] = [
  {
    id: 1,
    nome: "The Legend of Zelda",
    tipo: "Aventura",
    nota: 10,
    review: "Um clássico absoluto.",
  },
  {
    id: 2,
    nome: "FIFA 23",
    tipo: "Esporte",
    nota: 7,
    review: "Bom para jogar com amigos.",
  },
];
let nextId = 3;

function validarCamposJogo(nome: any, tipo: any, nota: any, review: any) {
  if (
    nome === undefined ||
    tipo === undefined ||
    nota === undefined ||
    review === undefined
  ) {
    return "Todos os campos são obrigatórios: nome, tipo, nota e review";
  }

  if (
    typeof nome !== "string" ||
    typeof tipo !== "string" ||
    typeof nota !== "number" ||
    typeof review !== "string"
  ) {
    return "Campos inválidos: nome, tipo e review devem ser texto, e nota deve ser número";
  }

  return null;
}

app.post("/login", (req: Request, res: Response): any => {
  const { email, password } = req.body;

  if (email === "usuario@esoft.com" && password === "Abc123") {
    return res.status(200).json({ token: uuidv4() });
  }

  return res.status(401).json({ erro: "Credenciais inválidas" });
});

app.get("/jogos", (req: Request, res: Response): any => {
  return res.status(200).json(jogos);
});

app.get("/jogos/:id", (req: Request, res: Response): any => {
  const id = parseInt(String(req.params.id));
  const jogo = jogos.find((j) => j.id === id);

  if (!jogo) {
    return res.status(404).json({ erro: "Jogo não encontrado" });
  }

  return res.status(200).json(jogo);
});

app.post("/jogos", (req: Request, res: Response): any => {
  const { nome, tipo, nota, review } = req.body;

  const erroValidacao = validarCamposJogo(nome, tipo, nota, review);

  if (erroValidacao) {
    return res.status(400).json({ erro: erroValidacao });
  }

  const novoJogo: Jogo = {
    id: nextId++,
    nome,
    tipo,
    nota,
    review,
  };

  jogos.push(novoJogo);
  return res.status(201).json(novoJogo);
});

app.put("/jogos/:id", (req: Request, res: Response): any => {
  const id = parseInt(String(req.params.id));
  const { nome, tipo, nota, review } = req.body;

  const erroValidacao = validarCamposJogo(nome, tipo, nota, review);

  if (erroValidacao) {
    return res.status(400).json({ erro: erroValidacao });
  }

  const index = jogos.findIndex((j) => j.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Jogo não encontrado" });
  }

  jogos[index] = { id, nome, tipo, nota, review };

  return res.status(200).json(jogos[index]);
});

app.delete("/jogos/:id", (req: Request, res: Response): any => {
  const id = parseInt(String(req.params.id));
  const index = jogos.findIndex((j) => j.id === id);

  if (index !== -1) {
    jogos.splice(index, 1);
  }

  return res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});
