# Arquitetura e Configuração do Backend (Google Workspace)

Este documento descreve como configurar a planilha, o formulário e os scripts para tornar o frontend React funcional.

## 1. Estrutura da Planilha Google (Backend)

Crie uma nova planilha chamada **"Controle de Rifas"**.

### Aba 1: `Configuração da Rifa`
Esta aba armazena o estado atual de cada número.

| Coluna | Cabeçalho | Descrição |
| :--- | :--- | :--- |
| **A** | Número | Preencha de 1 a 200 |
| **B** | Status | "Disponível", "Adquirido", "Indisponível" |
| **C** | Comprador | Nome do comprador |
| **D** | Telefone | Telefone |
| **E** | Email | Email |
| **F** | Data da Compra | Timestamp |
| **G** | Valor Adquirido | Valor pago |

**Setup Inicial:**
1. Preencha a coluna A com números 1-200.
2. Defina a coluna B inteira como "Disponível".

### Aba 2: `Log de Transações`
Histórico imutável de vendas.

| Coluna | Cabeçalho |
| :--- | :--- |
| **A** | ID Transação |
| **B** | Data/Hora |
| **C** | Comprador |
| **D** | Email |
| **E** | Telefone |
| **F** | Números |
| **G** | Valor Total |

---

## 2. Google Forms (Checkout)

Crie um Formulário Google vinculado a esta planilha (Ferramentas > Criar formulário).

**Campos Obrigatórios:**
1. **Nome Completo** (Resposta curta)
2. **Telefone** (Resposta curta)
3. **E-mail** (Resposta curta)
4. **Números Escolhidos** (Parágrafo - Ocultar visualmente via pré-preenchimento não é possível nativamente, mas instrua o usuário a não alterar ou valide no script)
5. **Valor Total** (Resposta curta)

**Como obter os IDs para `constants.ts`:**
1. No editor do formulário, clique nos três pontos > **Gerar link preenchido automaticamente**.
2. Preencha dados fictícios nos campos "Números Escolhidos" e "Valor Total".
3. Clique em "Gerar link".
4. Copie o link e cole num bloco de notas.
5. Identifique os parâmetros `entry.XXXXXXX`. Ex: `&entry.123456=...`.
6. Atualize o arquivo `constants.ts` no projeto React com estes IDs.

---

## 3. Google Apps Script (Automação)

No editor de scripts da planilha (Extensões > Apps Script), apague o código existente e cole o seguinte:

```javascript
/**
 * Configurações Globais
 */
const SHEET_CONFIG_NAME = "Configuração da Rifa";
const SHEET_LOG_NAME = "Log de Transações";

/**
 * Trigger acionado quando o Formulário é enviado.
 * Deve ser configurado manualmente em "Acionadores" (Triggers).
 */
function onFormSubmit(e) {
  const responses = e.namedValues;
  
  // Mapeamento dos campos do formulário (Ajuste conforme os nomes exatos do seu Form)
  const name = responses['Nome Completo'] ? responses['Nome Completo'][0] : '';
  const phone = responses['Telefone'] ? responses['Telefone'][0] : '';
  const email = responses['E-mail'] ? responses['E-mail'][0] : '';
  const numbersStr = responses['Números Escolhidos'] ? responses['Números Escolhidos'][0] : '';
  const totalValue = responses['Valor Total'] ? responses['Valor Total'][0] : '';
  
  // Processar números (string "1, 5, 20" -> array [1, 5, 20])
  const numbersPurchased = numbersStr.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));

  if (numbersPurchased.length === 0) return;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const configSheet = ss.getSheetByName(SHEET_CONFIG_NAME);
  const logSheet = ss.getSheetByName(SHEET_LOG_NAME);
  const data = configSheet.getDataRange().getValues();

  // 1. Atualizar Status na aba de Configuração
  // Assume que a linha do número X é a linha X+1 (se cabeçalho for linha 1)
  // Ou iterar para encontrar. Iteração é mais segura.
  
  const timestamp = new Date();
  
  // Otimização: Criar mapa de linhas para evitar N loops
  const numberRowMap = {};
  for (let i = 1; i < data.length; i++) { // Começa em 1 para pular cabeçalho
    const num = data[i][0]; // Coluna A
    numberRowMap[num] = i + 1; // Índice base-1 da planilha
  }

  numbersPurchased.forEach(num => {
    const row = numberRowMap[num];
    if (row) {
      // Verificar se já não foi comprado (concorrência básica)
      const currentStatus = configSheet.getRange(row, 2).getValue();
      
      if (currentStatus !== 'Adquirido' && currentStatus !== 'Indisponível') {
        configSheet.getRange(row, 2).setValue('Adquirido'); // B: Status
        configSheet.getRange(row, 3).setValue(name);        // C: Comprador
        configSheet.getRange(row, 4).setValue(phone);       // D: Telefone
        configSheet.getRange(row, 5).setValue(email);       // E: Email
        configSheet.getRange(row, 6).setValue(timestamp);   // F: Data
        configSheet.getRange(row, 7).setValue(totalValue);  // G: Valor (Simples, divide o total se quiser detalhe)
      } else {
        // Lógica de conflito: enviar email avisando que o número X falhou
        console.log(`Conflito: Número ${num} já estava ocupado.`);
      }
    }
  });

  // 2. Registrar no Log
  const transactionId = Utilities.getUuid();
  logSheet.appendRow([
    transactionId,
    timestamp,
    name,
    email,
    phone,
    numbersPurchased.join(', '),
    totalValue
  ]);
}

/**
 * API para o Frontend (Opcional - Requer Deploy como Web App)
 * Retorna o JSON com o status atual dos números.
 */
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_CONFIG_NAME);
  const rows = sheet.getDataRange().getValues();
  
  const tickets = [];
  
  // Pular cabeçalho
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    tickets.push({
      number: row[0],
      status: mapStatus(row[1]),
      buyerName: row[1] === 'Adquirido' ? row[2] : null // Mostra nome apenas se adquirido
    });
  }
  
  return ContentService.createTextOutput(JSON.stringify(tickets))
    .setMimeType(ContentService.MimeType.JSON);
}

function mapStatus(sheetStatus) {
  if (sheetStatus === 'Adquirido') return 'SOLD';
  if (sheetStatus === 'Indisponível') return 'BLOCKED';
  return 'AVAILABLE';
}

/**
 * Funções Admin (Botões na Planilha)
 */
function resetRaffle() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert('Reiniciar Rifa', 'Tem certeza? Isso apagará todos os compradores.', ui.ButtonSet.YES_NO);
  
  if (response == ui.Button.YES) {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_CONFIG_NAME);
    const lastRow = sheet.getLastRow();
    // Limpar colunas B a G, da linha 2 até o fim
    sheet.getRange(2, 2, lastRow - 1, 6).clearContent();
    // Resetar Status para Disponível
    sheet.getRange(2, 2, lastRow - 1, 1).setValue('Disponível');
  }
}

function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Admin Rifa')
      .addItem('Reiniciar Rifa', 'resetRaffle')
      .addToUi();
}
```

### Passos Finais de Configuração:

1.  **Trigger de Formulário:** No Apps Script, vá no ícone de relógio (Acionadores) -> Adicionar Acionador -> Função: `onFormSubmit` -> Origem do evento: `Da planilha` -> Tipo de evento: `Ao enviar o formulário`.
2.  **Deploy da API (Opcional):** Para que o React consuma dados reais (substituindo o `mockData` no `raffleService.ts`), faça Deploy -> Nova implantação -> Tipo: App da Web -> Executar como: "Eu" -> Quem tem acesso: "Qualquer pessoa". Copie a URL gerada e use no seu frontend.
3.  **Segurança:** O script roda com as permissões do dono da planilha, garantindo que usuários externos não precisem de permissão de edição na planilha, apenas acesso ao formulário público.
