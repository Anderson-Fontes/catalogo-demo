# Juliana Sant’ana Studio Beauty

Site do **Juliana Sant’ana Studio Beauty**, salão de beleza no Centro de Jacareí.

O site apresenta o catálogo de serviços, os horários de atendimento, as avaliações de clientes e o contato. A cliente escolhe os serviços que deseja e o agendamento é enviado direto pelo WhatsApp.

## Serviços

- Cílios
- Sobrancelhas
- Unhas
- Maquiagem
- Estética

## Como rodar no computador

É preciso ter o [Node.js](https://nodejs.org) instalado.

```sh
npm i
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal.

## Onde editar

- **Serviços, preços e número do WhatsApp:** `src/lib/servicos.ts`
- **Página do site:** `src/routes/index.tsx`
- **Cores e fontes:** `src/styles.css`

## Testes

```sh
npx vitest run
```

## Tecnologias

- TanStack Start
- React
- TypeScript
- Tailwind CSS

Feito com [Lovable](https://lovable.dev).
