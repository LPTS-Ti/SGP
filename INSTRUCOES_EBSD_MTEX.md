# Análise EBSD de fase sigma com MATLAB e MTEX

O programa [`analisar_ebsd_sigma.m`](./analisar_ebsd_sigma.m) importa um `.ctf`
selecionado pelo usuário e executa análises interativas para aço inoxidável
superduplex.

## Execução

Para o MTEX atual, recomenda-se MATLAB R2022b ou mais recente e MTEX 7.x:

```matlab
startup_mtex
analisar_ebsd_sigma
```

O código contém alternativas para algumas assinaturas do MTEX 5/6, mas a
combinação MATLAB R2022b + MTEX 7.x é a rota preferencial.

## Fluxo do programa

- `Cancelar` em qualquer pergunta encerra imediatamente o processamento.
- Na primeira figura, o programa pergunta se deve salvar todas as figuras. Se a
  resposta for sim, a pasta é escolhida uma única vez e reutilizada.
- Arquivos existentes não são sobrescritos: são gerados sufixos `_02`, `_03` etc.
- Austenita é vermelha, ferrita azul, sigma amarela, chi violeta e pontos não
  indexados cinza.
- A mesma paleta é usada nos gráficos categorizados por fase, como fração de
  área e distribuições KAM. Mapas escalares mantêm colormap numérico contínuo.
- A legenda do mapa de fases inclui a porcentagem de cada fase.
- IPF-X, IPF-Y e IPF-Z contêm todas as fases no mesmo mapa. A figura mostra uma
  chave triangular para fases cúbicas e outra para sigma tetragonal, quando
  presentes. Não é correto aplicar uma única chave a simetrias distintas.
- O gráfico de KAM separa as distribuições por fase. Ao salvá-lo, são gravados
  automaticamente o CSV ponto a ponto e o CSV de estatísticas.
- A análise de tamanho de grão produz mapa ECD, histograma de austenita ponderado
  por área e CSVs. Por padrão, candidatos a contorno Σ3 da austenita são
  mesclados pelo critério de Brandon antes do cálculo.
- Os mapas de contornos/interfaces e GOS foram removidos.

## Preenchimento e denoise

O mapa original é preservado em `ebsdRaw`. Quando autorizado, o programa:

1. reconstrói grãos com `calcGrains`;
2. usa `fill(ebsd,grains)` ou, em versões anteriores, `smooth` com `'fill'`;
3. aplica `halfQuadraticFilter` para reduzir ruído de orientação.

O preenchimento é limitado pelos grãos reconstruídos. Regiões externas ou sem
atribuição segura podem continuar não indexadas. Os pontos preenchidos são
estimativas interpoladas, não novas medições.

## Parâmetros principais

- `grainAngleDeg = 10`;
- `minPixelReconstruction = 1`;
- `minPixelGrainStats = 5`;
- `denoiseAlpha = 0.25`;
- `kamOrder = 1` e `kamThresholdDeg = 5`;
- `ecdBinWidth = 0.75`;
- `excludeSigma3Twins = true`.

KAM, ECD, frações e classificação espacial dependem do passo, resolução,
qualidade da indexação, preenchimento e critérios de reconstrução. A fração é
uma estimativa de área 2D, não automaticamente uma fração volumétrica. Sigma/chi
deve ser conferida nos padrões e preferencialmente validada por EDS.

## Documentação oficial

- [Importação e EulerCorrection](https://mtex-toolbox.github.io/EBSD.load.html)
- [Preenchimento de dados ausentes](https://mtex-toolbox.github.io/EBSDFilling.html)
- [Denoise](https://mtex-toolbox.github.io/EBSDDenoising.html)
- [Mapas IPF](https://mtex-toolbox.github.io/EBSDIPFMap)
- [KAM](https://mtex-toolbox.github.io/EBSDKAM.html)
- [Contornos CSL e Σ3](https://mtex-toolbox.github.io/CSLBoundaries.html)
