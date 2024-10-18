API criada para CRUD de Checklist:

Para testar a aplicação, após fazer todas as instalações necessárias, basta digitar no terminal "npm test" para que a API teste as funcionalidades padrão de funcionamento. Todas as integrações possuem testes próprios que já indicam o bom funcionamento da API.

Para testes de rotas com a API basta digitar "npm run start" no terminal e usar o Postman com qualquer objeto JSON no body de um POST na url: "http://localhost:3000/api/checklist" que o objeto será registrado no banco de dados MongoDB e lá poderá ser visualizado. A API não registrará qualquer post com informações de code já registrados e informará ao usuário caso essa situação ocorra.

Para buildar a aplicação basta digitar "npm run build" para a API buildar o código na pasta "./dist" da aplicação.