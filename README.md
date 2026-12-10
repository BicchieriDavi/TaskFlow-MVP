# TaskFlow — Gerenciador de Tarefas e Projetos

MVP de front-end desenvolvido com React, Vite e React Router. A aplicação permite visualizar indicadores, organizar tarefas e acompanhar projetos usando dados simulados em JSON, sem depender de um servidor ou banco de dados.

## Funcionalidades

- Dashboard com indicadores e tarefas recentes.
- Listagem de tarefas com pesquisa e filtros por status.
- Criação, edição, visualização e exclusão de tarefas.
- Listagem de projetos e visualização de seus detalhes.
- Cadastro de projetos e perfil personalizável.
- Datas exibidas e informadas no padrão `dd/mm/yyyy`, com barras inseridas automaticamente ao digitar.
- Feedbacks de sucesso e erro, mensagens para listas vazias e confirmação antes de excluir.
- Navegação entre páginas e página 404.
- Layout responsivo para desktop, tablet e celular.

## Tecnologias

- React 18
- Vite
- JavaScript
- React Router DOM
- Lucide React
- CSS responsivo
- Dados simulados em `src/data/initialData.json`

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no terminal.
3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o ambiente de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse o endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Gerar versão de produção

```bash
npm run build
```

Os arquivos finais serão gerados na pasta `dist`.

## Componentização e navegação

Os componentes `Header`, `Sidebar`, `PageHeader`, `StatCard`, `StatusBadge`, `TaskItem`, `EmptyState`, `FeedbackToast` e `ConfirmModal` são reutilizados para manter consistência entre as páginas.

O roteamento utiliza React Router DOM. Os hooks de navegação incluem:

- `useNavigate`: navegação programática, por exemplo ao salvar ou cancelar um formulário.
- `useParams`: leitura do identificador de uma tarefa ou projeto pela URL.
- `useLocation`: identificação da rota atual para destacar o menu e apresentar feedback após navegação.

Também são utilizados `useState` e `useEffect` para controlar e sincronizar o estado da interface.

## Observação sobre os dados

O arquivo `src/data/initialData.json` fornece os dados iniciais de demonstração. Tarefas, projetos e perfil ficam no estado da aplicação e voltam aos dados iniciais quando a página é recarregada. Não há API, banco de dados nem persistência local.

O nome do perfil pode ser alterado pelo botão de perfil no menu lateral.