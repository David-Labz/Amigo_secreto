# 🎁 Challenge - Amigo Secreto

Este projeto é um simples **sorteador de amigo secreto** feito em **HTML, CSS e JavaScript**.  
O usuário pode adicionar nomes à lista e, ao clicar no botão de sorteio, será exibido aleatoriamente um dos participantes como amigo secreto.

---

## 🚀 Funcionalidades

- Adicionar nomes de participantes.
- Validação para evitar nomes vazios.
- Exibição da lista de participantes cadastrados.
- Sorteio aleatório de um amigo secreto.
- Exibição do resultado na tela.

---

## 📜 Como funciona

1. O usuário digita um nome no campo de entrada.
2. Clica no botão **Adicionar** para incluir o nome na lista.
3. Quando todos os nomes estiverem cadastrados, basta clicar em **Sortear Amigo**.
4. O sistema escolhe um nome aleatório da lista e o exibe na tela.

---

## 🖥️ Estrutura do Código

### 1. Variáveis principais
```javascript
let nomes = [] // Lista de participantes
let campo = document.querySelector("input") // Campo de entrada
let lista = document.querySelector(".name-list") // Lista de nomes exibida
let resultado = document.querySelector(".result-list") // Área de resultado
