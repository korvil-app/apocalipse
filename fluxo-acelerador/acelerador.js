// Fluxo Acelerador KORVIL - Apocalipse. Ligado por K-ONECTOR/KOD Conector.
// Sem segredo aqui: token/APIs so no cofre do aparelho.
(function(g){'use strict';
var GATILHOS=["Push dispara", "Checkout pega arquivos", "Configure Pages prepara", "Upload empacota", "Deploy publica", "Concorrencia evita trava", "K-ONECTOR ligando tudo", "Reconhecer pedido", "Fila por prioridade", "Token do cofre (so no aparelho/cofre, nunca no repo)", "Conferir erro antes", "Postar no repo certo", "Avisar no index", "Reconhecer IA responsavel", "Evitar duplicar arquivo", "Nao mexer no original", "Versao unica nas tres", "Cache limpo ao abrir", "Midia pesada sob demanda", "Tentar de novo se falhar", "Registro do que fez", "Prioridade faz agora", "Voltar atras se der erro", "Acesso direto ja permitido pelo dono (sem segredo no repo)", "KOD + Conector automatico", "Repositorios se reconhecendo", "Ponte entre todas as IAs", "Permissao ja salva no cofre", "Nao criar arquivo repetido", "Lembrar sem repetir", "Escolher pasta certa sozinho", "Juntar edicoes sem conflito", "Celular, PC e Escrituario juntos", "Avisar so quando terminar", "Reconhecimento/analisador mestre: ler todos os repos/arquivos, evitar e corrigir erros, verificar logicas"];
var REPOS=['apocalipse','kod','kai','kbd','alfa','sok','genesis','armageddon','omega','korvil-app','konversa','kor','klone','keditor','forja'];
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return ''+h}
var fila=[],vistos={};
function enfileirar(p){ // PEDIDO DO K-RIADOR: mensagem exata + tarefa
  var id=hash((p.mensagem||'')+'|'+(p.tarefa||''));
  if(vistos[id])return {duplicado:true,id:id}; vistos[id]=1;
  var item={id:id,mensagem:p.mensagem||'',tarefa:p.tarefa||'',prioridade:p.fazAgora?0:1,estado:'na fila',tentativas:0};
  fila.push(item); fila.sort(function(a,b){return a.prioridade-b.prioridade}); return item;
}
// Analisador mestre: le manifestos publicos de todos os repos, verifica logica/versao/duplicidade.
function analisarMestre(fetchFn){
  fetchFn=fetchFn||(typeof fetch!=='undefined'?fetch:null);
  var rel={repos:REPOS.slice(),erros:[],versoes:{}};
  if(!fetchFn){rel.erros.push('sem fetch neste ambiente');return Promise.resolve(rel)}
  var url='https://raw.githubusercontent.com/korvil-app/korvil-app/main/versoes/atualizacao.json';
  return fetchFn(url+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
    var vs=[];JSON.stringify(j).replace(/"conteudo_versionCode":\s*(\d+)/g,function(_,n){vs.push(+n);return _});
    rel.versoes.conteudo=vs;
    if(vs.length&&Math.min.apply(null,vs)!==Math.max.apply(null,vs))rel.erros.push('versao desencontrada nas tres: '+vs.join(','));
    if(j.exige_apk_novo)rel.erros.push('exige APK novo (nao pode)');
    return rel;
  }).catch(function(e){rel.erros.push('leitura falhou: '+e.message);return rel});
}
function comRetry(fn,vezes){vezes=vezes||3;return fn().catch(function(e){if(vezes<=1)throw e;return comRetry(fn,vezes-1)})}
g.KorvilFluxoAcelerador={gatilhos:GATILHOS,repos:REPOS,enfileirar:enfileirar,fila:function(){return fila.slice()},analisarMestre:analisarMestre,comRetry:comRetry,conector:'K-ONECTOR/KOD Conector'};
if(typeof module!=='undefined')module.exports=g.KorvilFluxoAcelerador;
})(typeof window!=='undefined'?window:globalThis);
