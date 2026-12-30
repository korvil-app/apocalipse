// Apocalipse — sinais: estado do aparelho e da ligação (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['Apocalipse']={nome:'Apocalipse',funcao:'sinais: estado do aparelho e da ligação',
sinais(){return 'Sinal: '+(navigator.onLine?'online':'offline')+', tela '+innerWidth+'x'+innerHeight+'.'}
};
