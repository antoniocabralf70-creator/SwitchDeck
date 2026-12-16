# SwitchDeck — Linux AppImage

Frontend desktop em Electron, com interface de biblioteca inspirada em consoles e no Steam Big Picture.

## Gerar o AppImage pelo GitHub
1. Crie um repositório chamado `SwitchDeck`.
2. Envie o conteúdo deste ZIP para a raiz.
3. Abra **Actions** e execute **Build SwitchDeck AppImage**.
4. Ao concluir, abra a execução e baixe o artefato `SwitchDeck-Linux-AppImage`.
5. O artefato contém `SwitchDeck-0.2.0.AppImage`.

## Executar no Linux
```bash
chmod +x SwitchDeck-0.2.0.AppImage
./SwitchDeck-0.2.0.AppImage
```
Em algumas distribuições pode ser necessário instalar FUSE 2 para executar AppImages.

## Estado do projeto
A versão 0.2.0 é um frontend: biblioteca e seletor de arquivos. Ainda não executa nem emula jogos. A integração de um núcleo compatível é uma etapa separada. Não inclui jogos, firmware, chaves ou conteúdo protegido.
