LEVANTAMENTO PERICIAL - VERSÃO 2.0

CONTEÚDO
  aplicativo/   o que vai para os aparelhos (index.html, sw.js, manifest.json e ícones)
  fontes/       código separado por assunto, para manutenção

ANTES DE TROCAR A VERSÃO ANTIGA
  1. Na versão antiga, em cada aparelho, toque em "Exportar todos (JSON)" e guarde o arquivo.
  2. Abra a versão nova. Se os registros não aparecerem sozinhos, use
     Exportar / importar > Importar arquivo e escolha esse JSON.
  Só apague a versão antiga depois de conferir os registros na nova.

COMO DISPONIBILIZAR
  Recomendado: publicar a pasta "aplicativo" em um endereço https:// e abrir por ele.
  Depois do primeiro acesso, funciona sem internet. No menu do navegador, use
  "Adicionar à tela inicial" (no iPhone e iPad, pelo Safari).
  O site guarda só o programa: os dados das ocorrências ficam em cada aparelho.
  Abrir o index.html direto do aparelho pode funcionar no Android, em geral sem GPS
  automático. No iPhone e iPad pode não executar.

CUIDADOS
  - Os dados ficam só no navegador do aparelho e ainda sem senha. Exporte o .zip ao
    terminar cada ocorrência e faça "Backup completo" com frequência.
  - Limpar os dados do navegador apaga os registros.
  - O JSON não leva as imagens das fotos. Para levar tudo, use o .zip.

PARA ALTERAR O APLICATIVO
  - Campos dos formulários: só em fontes/2-formulario.js.
  - Símbolos do croqui: só em fontes/3-simbolos.js.
  - Depois, rode:  python fontes/montar.py
  - Não edite aplicativo/index.html: ele é gerado pelo comando acima.
  Bibliotecas incluídas: Bootstrap 5.3 e jsPDF 4.2.1 (licença MIT).
