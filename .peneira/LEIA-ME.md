# Peneira Zig: antes de editar
Diga **“Estou passando na peneira”** e rode `node .peneira/validar.mjs antes "<termo>"`. Localize o arquivo dono da regra e siga seus consumidores. Reproduza o erro antes de editar. Conserte na fonte, sem criar regra paralela. Teste também um fluxo vizinho que já existia.
 
Mudanças de produto exigem um plano novo, único no PR, com os arquivos de produto do diff, o arquivo dono, a regra, o teste de regressão novo/alterado e um teste vizinho existente e não alterado. Adapte este exemplo em `.peneira/planos/<slug>.json`:
 
```json
{
  "arquivos": ["src/fluxo.mjs"],
  "dono": "src/fluxo.mjs",
  "regra": "O mesmo atendimento é contado uma vez",
  "regressao": "tests/fluxo.test.mjs",
  "vizinho": "tests/consulta.test.mjs",
  "diagnostico": "um atendimento não pode contar duas vezes"
}
```
 
Para criar uma regra realmente nova, registre `motivoNovaRegra` e `revisados` (arquivos relacionados que já existem). Use uma mensagem de asserção específica. O CI reaplica o teste sobre a versão anterior sem copiar o código corrigido, exige falha de asserção e depois testa o resultado novo e o vizinho. Não use dados reais, serviços externos nem segredos. Testes que precisam de vários arquivos novos ou serviços específicos ainda precisam de um adaptador revisado; não substitua por uma prova artificial.
 
Validar o commit antes de subir: `node .peneira/validar.mjs validar "$(git rev-parse origin/main)" "$(git rev-parse HEAD)"`.
 
A frase orienta o agente; não é prova. A peneira não entende toda duplicação semântica. A regra de branch só bloqueia merges após ativação no GitHub. O CI roda sem credenciais persistidas, e o validador da base rejeita alterações da política em PR normal. Como o próprio YAML está no repositório, mudança na política exige revisão independente; manter a proteção do workflow é parte da implantação, não uma garantia do script. Não desative testes existentes.
