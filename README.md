# sbl-api-checklist

🚀 API criada com Node.js, TypeScript e MongoDB usando Mongoose.

Esta API segue uma estrutura modular e escalável para desenvolvimento rápido e organização consistente. Ela está pronta para manipular operações CRUD e outras integrações específicas com MongoDB.

## 📂 Estrutura do Projeto

Abaixo está a estrutura básica do projeto gerado:
```perl
sbl-api-checklist
│
├── .husky/                 # Configuração para hooks do Git
├── src/
│   ├── core/
│   │   ├── interfaces/     # Interfaces para tipagem no projeto
│   │   │   └── response.interface.ts
│   ├── http/
│   │   └── server.ts       # Inicialização do servidor
│   ├── models/             # Definições dos modelos Mongoose
│   │   ├── checklist.ts
│   ├── routes/             # Rotas organizadas por método HTTP
│   │   ├── delete/
│   │   ├── get/
│   │   ├── health/
│   │   ├── hello/
│   │   ├── metrics/
│   │   ├── notFound/
│   │   ├── post/
│   │   ├── put/
│   │   └── index.ts
|   ├── services/           # Serviço de conexão ao MongoDB
│   |   └── mongoConnect.ts
|   └── utils/              # Utilitários e funções auxiliares
│       ├── responseHandler.ts
│       └── routeHandler.ts
├── tests/                  # Testes unitários e de integração
│   ├── checklist-app.spec.ts
│   └── setup.ts
├── .dockerignore           # Configuração de exclusões para Docker
├── Dockerfile              # Configuração para criar imagens Docker
├── .editorconfig           # Padrões de edição entre editores de texto
├── .eslintignore           # Exclusões do ESLint
├── .eslintrc.json          # Configuração do ESLint para linting
├── .gitignore              # Arquivos e pastas a serem ignorados pelo Git
├── .lintstagedrc.json      # Configuração para lint-staged
├── jest.config.js          # Configuração para testes com Jest
├── package.json            # Configuração e dependências do projeto
├── package-lock.json       # Lockfile do npm
├── tsconfig.json           # Configuração do TypeScript
└── README.md               # Documentação do projeto
```
## 🛠️ Configuração e Inicialização

### Pré-requisitos

- **Node.js**: versão 16 ou superior
- **MongoDB**: versão 4.x ou superior

### Instalação

1. Clone o repositório ou inicie o projeto gerado:
  ```bash
  git clone git@bitbucket.org:smart-logistics/sbl-api-checklist.git
  cd sbl-api-checklist
  ```

2. Instale as dependências do projeto:
```bash
npm install
```
3. Configure as variáveis de ambiente no arquivo .env:
```env
MONGO_URI=mongodb://localhost:27017
CORS_ORIGIN='*'
CORS_METHODS=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
CORS_ALLOWED_HEADERS=['Content-Type', 'Authorization']
```
### Executando o servidor
Para iniciar o servidor em modo de desenvolvimento:
```bash
npm run start
```
A API estará disponível em: http://localhost:3000

## 🌟 Funcionalidades da API
### Rotas Disponíveis
```text
| Método  | Rota                                                                      | Descrição                                         |
|---------|---------------------------------------------------------------------------|---------------------------------------------------|
| `GET`   | `http://localhost:3000/api/checklist/hello`                               | Rota de exemplo para testar a API.                |
| `GET`   | `http://localhost:3000/api/checklist/health`                              | Verifica o status da API.                         |
| `GET`   | `http://localhost:3000/api/checklist/metrics`                             | Retorna métricas para monitoramento.              |
| `GET`   | `http://localhost:3000/api/checklist`                                     | Recupera uma lista de recursos do banco.          |
| `GET`   | `http://localhost:3000/api/checklist:PAGE`                                | Recupera uma lista paginada de recursos do banco. |
| `POST`  | `http://localhost:3000/api/checklist`                                     | Cria um novo recurso no banco.                    |
| `PUT`   | `http://localhost:3000/api/checklist?ID`                                  | Atualiza um recurso existente pelo `id`.          |
| `DELETE`| `http://localhost:3000/api/checklist?ID`                                  | Remove um recurso específico pelo `id`.           |
```

## 🧪 Testes
Este projeto utiliza o framework Jest para testes.

### Executando os testes
Para rodar todos os testes:
```bash
npm run test
```
### Estrutura de Testes
Os testes ficam armazenados na pasta tests. Um exemplo básico está em tests/checklist-app.spec.ts:

```ts
  it('should return 200 when calling /checklist with POST', async () => {
    const payload = { {{cookiecutter.validationProperty}}: 'test', profiles: 'motorista' }
    const response = await request(server).post('/api/checklist').send(payload)
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('success', true)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data.message).toHaveProperty('{{cookiecutter.validationProperty}}')
    expect(response.body.data).toHaveProperty('timestamp')
  })
```
## 🌐 Deploy
Este projeto está pronto para ser executado em contêineres com Docker.

### Usando o Docker
1. Construa a imagem:
```bash
docker build -t sbl-api-checklist .
```
2. Execute o contêiner:
```bash
docker run -p 3000:3000 --env-file .env sbl-api-checklist
```
## 📚 Melhorias e Personalização
1. Novas Rotas:
  * Crie novas rotas em src/http/routes.
2. Novos Modelos:
  * Adicione novos modelos Mongoose em src/http/models.
3. Validações e Middlewares:
  * Adicione middlewares personalizados no arquivo server.ts.