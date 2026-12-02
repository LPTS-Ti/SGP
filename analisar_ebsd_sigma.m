function analisar_ebsd_sigma
% ANALISAR_EBSD_SIGMA  Analise interativa de EBSD superduplex com MTEX.
% Importa .ctf, preenche pontos nao indexados de modo controlado, reduz
% ruido e oferece mapas/estatisticas. O mapa bruto permanece preservado.

%% Parametros editaveis
cfg.grainAngleDeg = 10;
cfg.minPixelReconstruction = 1;
cfg.minPixelGrainStats = 5;
cfg.denoiseAlpha = 0.25;
cfg.kamOrder = 1;
cfg.kamThresholdDeg = 5;
cfg.histogramBins = 40;
cfg.ecdBinWidth = 0.75;
cfg.excludeSigma3Twins = true;
cfg.figureResolution = 300;
cfg.maxDistanceQueries = 50000;

% Cores obrigatorias das fases.
cfg.colorAustenite = [0.90 0.08 0.08]; % vermelho
cfg.colorFerrite   = [0.00 0.35 0.90]; % azul
cfg.colorSigma     = [1.00 0.82 0.00]; % amarelo
cfg.colorChi       = [0.58 0.20 0.72]; % violeta
cfg.colorNotIndexed = [0.75 0.75 0.75];

fprintf('\n=== Analise EBSD de fase sigma ===\n');
if exist('EBSD','class') == 0 && exist('EBSD','file') == 0
  errordlg('MTEX nao encontrado. Execute startup_mtex.','MTEX nao encontrado');
  return
end
fprintf('MTEX detectado: %s\n',localMtexVersion());

[fileName,filePath] = uigetfile({'*.ctf','Arquivos Channel Text (*.ctf)'}, ...
  'Selecione o mapa EBSD (.ctf)');
if isequal(fileName,0)
  fprintf('Selecao cancelada. O programa foi encerrado.\n'); return
end
fname = fullfile(filePath,fileName);
[~,baseName] = fileparts(fileName); baseName = localSafeName(baseName);

%% Importacao: simetrias e referencial fornecidos no prompt original
try
  csList = [notIndexed(), ...
    crystalSymmetry('m-3m',[2.8660 2.8660 2.8660], ...
      'mineral','Iron bcc (old)'), ...
    crystalSymmetry('m-3m',[3.6600 3.6600 3.6600], ...
      'mineral','Iron fcc'), ...
    crystalSymmetry('4/mmm',[8.8000 8.8000 4.5440], ...
      'mineral','Sigma Phase'), ...
    crystalSymmetry('m-3m',[8.9200 8.9200 8.9200], ...
      'mineral','Chi-phase')];
  pC = plottingConvention(-zvector,xvector);
  EulerCorrection = rotation.map(-xvector,xvector,-zvector,-zvector);
  ebsd = EBSD.load(fname,csList,'EulerCorrection',EulerCorrection);
  plottingConvention.default(pC);
catch ME
  errordlg(sprintf('Falha ao importar %s:\n\n%s',fname,ME.message), ...
    'Falha de importacao'); return
end

ebsdRaw = ebsd; % preservado para auditoria
denoiseFilledCount = 0;
fprintf('\nArquivo: %s\n',fname); disp(ebsdRaw);
localShowBasicInfo(ebsdRaw,fileName);
warndlg({'Sigma/chi por EBSD e uma classificacao do padrao.'; ...
  'Valide os padroes e, idealmente, use EDS.'; ...
  'Pontos preenchidos pelo denoise sao estimativas, nao novas medicoes.'}, ...
  'Validacao de fases');

% Estado compartilhado e cache.
grains=[]; ebsdGrain=[]; kamEBSD=[]; kamDeg=[];
saveDecisionMade=false; saveAllFigures=false; saveFolder='';

try
  if localAsk('Aplicar preenchimento de pontos nao indexados e denoise?')
    localRun(@preprocessMap,'Preenchimento/denoise');
  end
  if localAsk('Gerar o mapa de fases?')
    localRun(@phaseMap,'Mapa de fases');
  end
  if localAsk('Gerar o mapa IPF-Z de todas as fases?')
    localRun(@()ipfMap(zvector,'Z'),'IPF-Z');
  end
  if localAsk('Gerar o mapa IPF-X de todas as fases?')
    localRun(@()ipfMap(xvector,'X'),'IPF-X');
  end
  if localAsk('Gerar o mapa IPF-Y de todas as fases?')
    localRun(@()ipfMap(yvector,'Y'),'IPF-Y');
  end
  if localAsk('Gerar o mapa de Band Contrast, se disponivel?')
    localRun(@bandContrastMap,'Band Contrast');
  end
  if localAsk('Gerar o mapa de KAM para todas as fases?')
    localRun(@kamMap,'Mapa de KAM');
  end
  if localAsk('Gerar distribuicoes de KAM por fase e CSV automatico?')
    localRun(@kamDistribution,'Distribuicao de KAM');
  end
  if localAsk('Calcular a fracao de area 2D por fase?')
    localRun(@phaseFractions,'Fracao de area por fase');
  end
  if localAsk('Gerar mapa, histograma e CSV de tamanho de grao (ECD)?')
    localRun(@grainEcdAnalysis,'Tamanho de grao (ECD)');
  end
  if localAsk(['Analisar a distribuicao espacial da sigma em relacao a ' ...
      'ferrita e austenita?'])
    localRun(@sigmaSpatialAnalysis,'Distribuicao espacial da sigma');
  end
  fprintf('\nAnalises selecionadas concluidas.\n');
  msgbox('Analises selecionadas concluidas.','Analise EBSD');
catch ME
  if strcmp(ME.identifier,'EBSD:UserAbort')
    fprintf('\nPrograma abortado pelo usuario.\n');
    msgbox('Programa abortado pelo usuario.','Analise EBSD','warn'); return
  end
  rethrow(ME)
end

%% Funcoes aninhadas
  function preprocessMap
    before=sum(ebsdRaw.isIndexed(:));
    [g0,e0]=calcGrains(ebsdRaw,'angle',cfg.grainAngleDeg*degree, ...
      'minPixel',cfg.minPixelReconstruction);
    F=halfQuadraticFilter; F.alpha=cfg.denoiseAlpha;
    try
      eFilled=fill(e0,g0); % MTEX atual
      try
        ebsd=smooth(eFilled,F);
      catch
        ebsd=eFilled;
        warning('O fill funcionou, mas o filtro de denoise nao foi aplicado.');
      end
    catch firstError
      try
        ebsd=smooth(e0,F,'fill',g0); % alternativa MTEX 5/6
      catch secondError
        error(['Preenchimento indisponivel. fill: %s | smooth/fill: %s'], ...
          firstError.message,secondError.message);
      end
    end
    after=sum(ebsd.isIndexed(:)); denoiseFilledCount=max(after-before,0);
    fprintf('Indexados antes: %d; depois: %d; preenchidos: %d.\n', ...
      before,after,denoiseFilledCount);
    if denoiseFilledCount==0 && before<length(ebsdRaw)
      warning(['Nenhum ponto foi preenchido. Buracos fora dos graos ou junto ' ...
        'a contornos permanecem nao indexados por seguranca.']);
    end
    grains=[]; ebsdGrain=[]; kamEBSD=[]; kamDeg=[];
  end

  function phaseMap
    rgb=localPhaseRgb(ebsd,cfg);
    f=figure('Name','EBSD - mapa de fases','Color','w');
    plot(ebsd,rgb,'micronbar','on'); hold on
    ids=unique(ebsd.phaseId(:)).'; handles=gobjects(0); labels={};
    for k=1:numel(ids)
      pid=ids(k); n=sum(ebsd.phaseId(:)==pid); pct=100*n/length(ebsd);
      c=localColorForPhase(localPhaseName(ebsd,pid),pid,cfg);
      handles(end+1)=plot(nan,nan,'s','MarkerFaceColor',c, ...
        'MarkerEdgeColor','k','MarkerSize',8); %#ok<AGROW>
      labels{end+1}=sprintf('%s: %.2f%%',localPhaseName(ebsd,pid),pct); %#ok<AGROW>
    end
    hold off; legend(handles,labels,'Location','bestoutside','Interpreter','none');
    title({sprintf('%s | mapa de fases',fileName), ...
      sprintf('Vermelho: austenita | azul: ferrita | amarelo: sigma | preenchidos: %d', ...
      denoiseFilledCount)},'Interpreter','none');
    saveFigure(f,[baseName '_mapa_fases']);
  end

  function ipfMap(direction,directionName)
    ids=localPresentIndexedPhaseIds(ebsd);
    if isempty(ids), error('O mapa nao possui pontos indexados.'); end
    [keys,keyLabels]=localIpfKeys(ebsd,ids,direction);
    try
      newMtexFigure('layout',[1 1+numel(keys)],'figSize','large'); f=gcf;
    catch
      f=figure('Name',['EBSD - IPF-' directionName],'Color','w');
    end
    set(f,'Name',['EBSD - IPF-' directionName],'Color','w'); hold on
    for k=1:numel(ids)
      ep=ebsd(ebsd.phaseId==ids(k)); key=ipfHSVKey(ep.CS);
      key=localSetIpfDirection(key,direction);
      plot(ep,key.orientation2color(ep.orientations),'micronbar','off');
    end
    hold off
    mtexTitle(sprintf('%s | IPF-%s | todas as fases',fileName,directionName), ...
      'Interpreter','none');
    % Fases cubicas compartilham um triangulo; sigma usa chave tetragonal.
    for k=1:numel(keys)
      nextAxis; plot(keys{k});
      mtexTitle(sprintf('Chave IPF-%s\n%s',directionName,keyLabels{k}), ...
        'Interpreter','none');
    end
    saveFigure(f,[baseName '_IPF_' directionName]);
  end

  function bandContrastMap
    [ok,propName]=localFindProperty(ebsd,{'bc','bandcontrast'});
    if ~ok
      available=strjoin(fieldnames(ebsd.prop),', ');
      if isempty(available), available='(nenhuma)'; end
      warndlg(sprintf('Band Contrast ausente. Propriedades: %s',available), ...
        'BC ausente'); return
    end
    f=figure('Name','EBSD - Band Contrast','Color','w');
    plot(ebsd,ebsd.prop.(propName)); mtexColorMap gray
    mtexColorbar('title',['Band Contrast (' propName ')']);
    title(sprintf('%s | Band Contrast',fileName),'Interpreter','none');
    saveFigure(f,[baseName '_band_contrast']);
  end

  function ensureGrains
    if ~isempty(grains), return; end
    if ~any(ebsd.isIndexed(:)), error('Nao ha pontos indexados.'); end
    [grains,ebsdGrain]=calcGrains(ebsd,'angle', ...
      cfg.grainAngleDeg*degree,'minPixel',cfg.minPixelReconstruction);
  end

  function ensureKam
    if ~isempty(kamDeg), return; end
    ensureGrains(); kamEBSD=ebsdGrain('indexed');
    kam=kamEBSD.KAM('threshold',cfg.kamThresholdDeg*degree, ...
      'order',cfg.kamOrder);
    kamDeg=kam(:)./degree;
    if numel(kamDeg)~=length(kamEBSD)
      error('KAM retornou %d valores para %d pontos.',numel(kamDeg),length(kamEBSD));
    end
  end

  function kamMap
    ensureKam(); valid=isfinite(kamDeg);
    if ~any(valid), error('O KAM nao produziu valores validos.'); end
    f=figure('Name','EBSD - KAM','Color','w');
    plot(kamEBSD(valid),kamDeg(valid));
    mtexColorMap LaboTeX; mtexColorbar('title','KAM (graus)');
    title(sprintf('%s | KAM todas as fases | ordem %d | limite %.2f graus', ...
      fileName,cfg.kamOrder,cfg.kamThresholdDeg),'Interpreter','none');
    saveFigure(f,[baseName '_KAM_mapa']);
  end

  function kamDistribution
    ensureKam(); valid=isfinite(kamDeg);
    ids=localPresentIndexedPhaseIds(kamEBSD);
    f=figure('Name','EBSD - distribuicao KAM','Color','w'); hold on
    labels={};
    for k=1:numel(ids)
      mask=kamEBSD.phaseId(:)==ids(k) & valid;
      if ~any(mask), continue; end
      phaseColor=localColorForPhase(localPhaseName(kamEBSD,ids(k)),ids(k),cfg);
      histogram(kamDeg(mask),cfg.histogramBins,'Normalization','probability', ...
        'DisplayStyle','stairs','LineWidth',1.8,'EdgeColor',phaseColor);
      labels{end+1}=sprintf('%s (n=%d)',localPhaseName(kamEBSD,ids(k)),sum(mask)); %#ok<AGROW>
    end
    hold off; grid on; xlabel('KAM (graus)');
    ylabel('Frequencia relativa por fase');
    if isempty(labels), close(f); error('Nao ha valores KAM validos.'); end
    legend(labels,'Interpreter','none','Location','best');
    title({sprintf('%s | KAM de todas as fases',fileName), ...
      sprintf('ordem %d | limite %.2f graus',cfg.kamOrder,cfg.kamThresholdDeg)}, ...
      'Interpreter','none');
    figPath=saveFigure(f,[baseName '_KAM_distribuicao']);
    if ~isempty(figPath)
      [folder,stem]=fileparts(figPath);
      writetable(localKamDataTable(kamEBSD,kamDeg),fullfile(folder,[stem '.csv']));
      writetable(localKamSummaryTable(kamEBSD,kamDeg), ...
        fullfile(folder,[stem '_estatisticas.csv']));
    end
  end

  function phaseFractions
    T=localPhaseFractionTable(ebsd); disp(T);
    fprintf(['Fracao 2D por contagem de pontos; nao equivale automaticamente ' ...
      'a fracao volumetrica. Preenchidos: %d.\n'],denoiseFilledCount);
    f=figure('Name','EBSD - fracao de area','Color','w');
    colors=zeros(height(T),3);
    for k=1:height(T)
      colors(k,:)=localColorForPhase(char(T.Phase(k)),T.PhaseId(k),cfg);
    end
    b=bar(categorical(T.Phase),T.FractionTotal_pct,'FaceColor','flat');
    b.CData=colors; ylabel('Fracao do mapa (%)'); grid on
    title(sprintf('%s | fracao de area 2D estimada',fileName),'Interpreter','none');
    figPath=saveFigure(f,[baseName '_fracao_area_fases']);
    if ~isempty(figPath)
      [folder,stem]=fileparts(figPath); writetable(T,fullfile(folder,[stem '.csv']));
    end
  end

  function grainEcdAnalysis
    ensureGrains(); grainsE=grains;
    austId=localFindPhaseId(ebsd,{'iron fcc','austenite','austenita'});
    twinsMerged=0;
    if cfg.excludeSigma3Twins && ~isempty(austId)
      austName=localPhaseName(ebsd,austId);
      gB=grainsE.boundary(austName,austName);
      if ~isempty(gB)
        csF=ebsd(ebsd.phaseId==austId).CS;
        isSig3=angle(gB.misorientation,CSL(3,csF)) < 15*degree/sqrt(3);
        twinsMerged=sum(isSig3);
        if any(isSig3), grainsE=merge(grainsE,gB(isSig3)); end
      end
    end
    keep=grainsE.phaseId>0 & grainsE.numPixel>=cfg.minPixelGrainStats;
    grainsE=grainsE(keep);
    if isempty(grainsE), error('Nenhum grao atende ao filtro configurado.'); end
    ECD=2*sqrt(grainsE.area(:)/pi); phase=localGrainPhaseNames(grainsE,ebsd);
    grainTable=table(grainsE.id(:),phase,grainsE.numPixel(:),grainsE.area(:),ECD, ...
      'VariableNames',{'GrainId','Phase','NumPixels','Area','ECD'});

    [hasBC,bcName]=localFindProperty(ebsd,{'bc','bandcontrast'});
    if hasBC
      bc=double(ebsd.prop.(bcName)); bc=bc(:);
      finiteBC=bc(isfinite(bc));
      if isempty(finiteBC)
        bc=0.5*ones(length(ebsd),1);
      else
        limBC=localLimits(min(finiteBC),max(finiteBC));
        bc=(bc-limBC(1))/diff(limBC);
        bc(~isfinite(bc))=0.5;
      end
      bc=max(0,min(1,bc));
    else
      bc=0.5*ones(length(ebsd),1);
      warning('Band Contrast indisponivel; usando fundo cinza.');
    end
    rgbBC=repmat(single(bc),1,3); vir=localViridis(256);
    limECD=localLimits(min(ECD),max(ECD));
    fMap=figure('Name','EBSD - mapa ECD','Color','w');
    plot(ebsd,rgbBC); hold on
    plot(grainsE,ECD,'FaceAlpha',0.65);
    plot(grainsE.boundary,'lineWidth',0.5,'lineColor',[0.15 0.15 0.15]);
    hold off; mtexColorMap(vir); setColorRange(limECD);
    mtexColorbar('title',['Equivalent Circle Diameter (' localScanUnit(ebsd) ')']);
    title({sprintf('%s | mapa ECD',fileName), ...
      sprintf('minimo %d pixels | segmentos Sigma 3 mesclados: %d', ...
      cfg.minPixelGrainStats,twinsMerged)},'Interpreter','none');
    mapPath=saveFigure(fMap,[baseName '_ECD_mapa']);
    if ~isempty(mapPath)
      [folder,stem]=fileparts(mapPath);
      writetable(grainTable,fullfile(folder,[stem '_graos.csv']));
    end

    if isempty(austId)
      warning('Austenita nao encontrada; histograma ECD nao gerado.'); return
    end
    gF=grainsE(grainsE.phaseId==austId);
    dF=2*sqrt(gF.area(:)/pi); aF=gF.area(:);
    if isempty(aF)||sum(aF)<=0
      warning('Sem graos de austenita validos para ECD.'); return
    end
    edges=0:cfg.ecdBinWidth:(ceil(max(dF)/cfg.ecdBinWidth)*cfg.ecdBinWidth ...
      + cfg.ecdBinWidth);
    bin=discretize(dF,edges); good=isfinite(bin);
    fracA=accumarray(bin(good),aF(good),[numel(edges)-1 1],@sum,0)/sum(aF(good));
    centers=edges(1:end-1)+cfg.ecdBinWidth/2;
    nG=numel(dF); mD=mean(dF); mDA=sum(aF.*dF)/sum(aF);
    Amm2=mean(aF)*1e-6; G_astm=-3.3223*log10(Amm2)-2.955;
    fHist=figure('Name','EBSD - ECD austenita','Color','w', ...
      'Position',[100 100 1000 480]);
    ax=axes(fHist,'Position',[0.08 0.13 0.62 0.77]);
    bar(ax,centers,fracA,1,'FaceColor',cfg.colorAustenite,'EdgeColor','none');
    grid(ax,'on'); ax.GridLineStyle='--'; ax.GridAlpha=0.4; box(ax,'on');
    xlim(ax,[0 edges(end)]); xlabel(ax,['ECD (' localScanUnit(ebsd) ')']);
    ylabel(ax,'Fracao ponderada por area'); title(ax,'ECD da austenita');
    txt={'Configuracao'; sprintf('  Angulo: %.1f graus',cfg.grainAngleDeg); ...
      sprintf('  Minimo: %d pixels',cfg.minPixelGrainStats); ...
      sprintf('  Sigma 3 mesclada: %s',localYesNo(cfg.excludeSigma3Twins)); ...
      'Resultados'; sprintf('  Graos: %d',nG); sprintf('  Media: %.2f',mD); ...
      sprintf('  Media por area: %.2f',mDA); sprintf('  Minimo: %.2f',min(dF)); ...
      sprintf('  Maximo: %.2f',max(dF)); sprintf('  DP: %.2f',std(dF)); ...
      sprintf('  ASTM G: %.2f',G_astm)};
    annotation(fHist,'textbox',[0.72 0.20 0.27 0.70],'String',txt, ...
      'EdgeColor','none','FontSize',9,'VerticalAlignment','top');
    histPath=saveFigure(fHist,[baseName '_ECD_histograma_austenita']);
    if ~isempty(histPath)
      [folder,stem]=fileparts(histPath);
      writetable(table(centers(:),fracA(:),'VariableNames', ...
        {'ECD_Center','AreaWeightedFraction'}),fullfile(folder,[stem '.csv']));
      stats=table(nG,mD,mDA,min(dF),max(dF),std(dF),G_astm, ...
        'VariableNames',{'GrainCount','MeanECD','AreaWeightedMeanECD', ...
        'MinECD','MaxECD','StdECD','ASTM_G'});
      writetable(stats,fullfile(folder,[stem '_estatisticas.csv']));
    end
  end

  function sigmaSpatialAnalysis
    sigmaId=localFindPhaseId(ebsd,{'sigma'});
    ferriteId=localFindPhaseId(ebsd,{'iron bcc','ferrite','ferrita'});
    austId=localFindPhaseId(ebsd,{'iron fcc','austenite','austenita'});
    if isempty(sigmaId), error('A fase sigma nao aparece no mapa.'); end
    if isempty(ferriteId)||isempty(austId)
      error('Ferrita e austenita precisam estar presentes.');
    end
    s=ebsd(ebsd.phaseId==sigmaId); ferr=ebsd(ebsd.phaseId==ferriteId);
    aust=ebsd(ebsd.phaseId==austId);
    [dFerr,dAust,used]=localNearestTwoPhases(s,ferr,aust,cfg);
    nearFerr=dFerr<dAust; nearAust=dAust<dFerr; ties=~(nearFerr|nearAust);
    xs=s.x(used); ys=s.y(used);
    f=figure('Name','EBSD - vizinhanca da sigma','Color','w');
    plot(ebsd,'faceAlpha',0.18,'micronbar','on'); hold on
    scatter(xs(nearFerr),ys(nearFerr),14,cfg.colorFerrite,'filled');
    scatter(xs(nearAust),ys(nearAust),14,cfg.colorAustenite,'filled');
    if any(ties), scatter(xs(ties),ys(ties),14,[0.4 0.4 0.4],'filled'); end
    hold off
    title({sprintf('%s | sigma pela fase mais proxima',fileName), ...
      'Azul: ferrita | vermelho: austenita | cinza: empate'},'Interpreter','none');
    figPath=saveFigure(f,[baseName '_sigma_vizinhanca']);
    if ~isempty(figPath)
      nearest=repmat("Empate",numel(dFerr),1);
      nearest(nearFerr)="Ferrita"; nearest(nearAust)="Austenita";
      T=table(xs(:),ys(:),dFerr(:),dAust(:),categorical(nearest), ...
        'VariableNames',{'X','Y','DistanceToFerrite','DistanceToAustenite','Nearest'});
      [folder,stem]=fileparts(figPath); writetable(T,fullfile(folder,[stem '.csv']));
    end
  end

  function outPath=saveFigure(fig,defaultName)
    % Pergunta e pasta aparecem somente na primeira figura.
    if ~saveDecisionMade
      a=questdlg(['Salvar esta figura e todas as seguintes ' ...
        'automaticamente?'],'Salvar resultados','Sim','Nao','Cancelar','Sim');
      if isempty(a)||strcmp(a,'Cancelar')
        error('EBSD:UserAbort','Programa abortado no salvamento.');
      end
      saveDecisionMade=true; saveAllFigures=strcmp(a,'Sim');
      if saveAllFigures
        saveFolder=uigetdir(filePath,'Escolha a pasta para todos os resultados');
        if isequal(saveFolder,0)
          error('EBSD:UserAbort','Selecao de pasta cancelada.');
        end
        fprintf('Resultados serao salvos em: %s\n',saveFolder);
      end
    end
    outPath=''; if ~saveAllFigures, return; end
    outPath=localUniquePath(saveFolder,localSafeName(defaultName),'.png');
    if exist('exportgraphics','file')==2
      exportgraphics(fig,outPath,'Resolution',cfg.figureResolution);
    else
      print(fig,outPath,'-dpng',sprintf('-r%d',cfg.figureResolution));
    end
    fprintf('Figura salva: %s\n',outPath);
  end
end

%% Funcoes auxiliares
function localRun(fun,label)
try
  fun();
catch ME
  if strcmp(ME.identifier,'EBSD:UserAbort'), rethrow(ME); end
  warning('%s falhou: %s',label,ME.message);
  errordlg(sprintf('%s nao foi concluido:\n\n%s',label,ME.message), ...
    ['Falha - ' label]);
end
end

function tf=localAsk(question)
a=questdlg(question,'Analise EBSD','Sim','Nao','Cancelar','Sim');
if isempty(a)||strcmp(a,'Cancelar')
  error('EBSD:UserAbort','Programa abortado pelo usuario.');
end
tf=strcmp(a,'Sim');
end

function localShowBasicInfo(ebsd,fileName)
n=length(ebsd); nIndexed=sum(ebsd.isIndexed(:));
x=ebsd.x(:); y=ebsd.y(:); [sx,sy]=localMapSteps(x,y);
unit=localScanUnit(ebsd); ids=unique(ebsd.phaseId(:));
lines={sprintf('Arquivo: %s',fileName); ...
  sprintf('Pontos: %d (%d indexados; %.2f%%)',n,nIndexed,100*nIndexed/max(n,1)); ...
  sprintf('X: %.6g a %.6g %s',min(x),max(x),unit); ...
  sprintf('Y: %.6g a %.6g %s',min(y),max(y),unit); ...
  sprintf('Passo estimado: X=%.6g; Y=%.6g %s',sx,sy,unit)};
for k=1:numel(ids)
  lines{end+1}=sprintf('%s: %d pontos',localPhaseName(ebsd,ids(k)), ...
    sum(ebsd.phaseId(:)==ids(k))); %#ok<AGROW>
end
fprintf('%s\n',lines{:}); msgbox(lines,'Informacoes do mapa EBSD');
end

function [sx,sy]=localMapSteps(x,y)
uy=unique(y(isfinite(y))); dx=[];
for k=1:numel(uy)
  row=sort(x(y==uy(k)&isfinite(x)));
  if numel(row)>1, dx=[dx;diff(row)]; end %#ok<AGROW>
end
finiteX=x(isfinite(x)); tol=max(abs(finiteX))*eps*10; dx=dx(dx>tol);
if isempty(dx), sx=localStep(x); else, sx=median(dx); end
sy=localStep(y);
end

function step=localStep(v)
u=unique(v(isfinite(v)));
if numel(u)<2, step=NaN; return; end
d=diff(u); d=d(d>max(abs(u))*eps*10);
if isempty(d), step=NaN; else, step=median(d); end
end

function unit=localScanUnit(ebsd)
try, unit=char(ebsd.scanUnit); catch, unit='unidade do mapa'; end
if isempty(unit), unit='unidade do mapa'; end
end

function ids=localPresentIndexedPhaseIds(ebsd)
mask=ebsd.isIndexed(:); phase=ebsd.phaseId(:);
ids=unique(phase(mask)); ids=ids(ids>0).';
end

function name=localPhaseName(ebsd,pid)
if pid<=0, name='notIndexed'; return; end
try
  name=char(ebsd.CSList{pid+1}.mineral);
catch
  try, names=ebsd.mineralList; name=char(names{pid});
  catch, name=sprintf('Phase_%d',pid); end
end
if isempty(name), name=sprintf('Phase_%d',pid); end
end

function rgb=localPhaseRgb(ebsd,cfg)
pid=ebsd.phaseId(:); rgb=zeros(length(ebsd),3);
for id=unique(pid).'
  rgb(pid==id,:)=repmat(localColorForPhase(localPhaseName(ebsd,id),id,cfg), ...
    sum(pid==id),1);
end
end

function c=localColorForPhase(name,pid,cfg)
n=lower(name);
if pid<=0, c=cfg.colorNotIndexed;
elseif contains(n,'fcc')||contains(n,'austen'), c=cfg.colorAustenite;
elseif contains(n,'bcc')||contains(n,'ferrit'), c=cfg.colorFerrite;
elseif contains(n,'sigma'), c=cfg.colorSigma;
elseif contains(n,'chi'), c=cfg.colorChi;
else, palette=lines(7); c=palette(1+mod(pid-1,size(palette,1)),:);
end
end

function [keys,labels]=localIpfKeys(ebsd,ids,direction)
keys={}; labels={}; names=arrayfun(@(id)lower(localPhaseName(ebsd,id)), ...
  ids,'UniformOutput',false);
isSigma=cellfun(@(n)contains(n,'sigma'),names);
isCubic=cellfun(@(n)contains(n,'bcc')||contains(n,'fcc')||contains(n,'chi'),names);
if any(isCubic)
  ep=ebsd(ebsd.phaseId==ids(find(isCubic,1)));
  k=localSetIpfDirection(ipfHSVKey(ep.CS),direction);
  keys{end+1}=k; labels{end+1}='Fases cubicas'; %#ok<AGROW>
end
if any(isSigma)
  ep=ebsd(ebsd.phaseId==ids(find(isSigma,1)));
  k=localSetIpfDirection(ipfHSVKey(ep.CS),direction);
  keys{end+1}=k; labels{end+1}='Sigma tetragonal'; %#ok<AGROW>
end
for q=find(~(isCubic|isSigma))
  ep=ebsd(ebsd.phaseId==ids(q));
  k=localSetIpfDirection(ipfHSVKey(ep.CS),direction);
  keys{end+1}=k; labels{end+1}=localPhaseName(ebsd,ids(q)); %#ok<AGROW>
end
end

function key=localSetIpfDirection(key,direction)
try
  key.ipfDirection=direction;
catch
  key.inversePoleFigureDirection=direction;
end
end

function [ok,name]=localFindProperty(ebsd,candidates)
fields=fieldnames(ebsd.prop); normFields=lower(regexprep(fields,'[^a-zA-Z0-9]',''));
ok=false; name='';
for k=1:numel(candidates)
  i=find(strcmp(normFields,lower(candidates{k})),1);
  if ~isempty(i), ok=true; name=fields{i}; return; end
end
end

function names=localPointPhaseNames(ebsd)
names=strings(length(ebsd),1); pid=ebsd.phaseId(:);
for id=unique(pid).', names(pid==id)=string(localPhaseName(ebsd,id)); end
names=categorical(names);
end

function names=localGrainPhaseNames(grains,ebsd)
names=strings(length(grains),1); pid=grains.phaseId(:);
for id=unique(pid).', names(pid==id)=string(localPhaseName(ebsd,id)); end
names=categorical(names);
end

function T=localKamDataTable(ebsd,kamDeg)
T=table(ebsd.x(:),ebsd.y(:),localPointPhaseNames(ebsd),kamDeg(:), ...
  isfinite(kamDeg(:)),'VariableNames',{'X','Y','Phase','KAM_deg','KAMValid'});
end

function T=localKamSummaryTable(ebsd,kamDeg)
phase=localPointPhaseNames(ebsd); groups=string(categories(phase));
name=strings(numel(groups),1); N=zeros(numel(groups),1);
Mean=nan(numel(groups),1); Median=Mean; Std=Mean; P95=Mean;
for k=1:numel(groups)
  v=kamDeg(string(phase)==groups(k)&isfinite(kamDeg)); name(k)=groups(k);
  if ~isempty(v)
    v=sort(v); N(k)=numel(v); Mean(k)=mean(v); Median(k)=median(v);
    Std(k)=std(v); P95(k)=localQuantile(v,0.95);
  end
end
T=table(name,N,Mean,Median,Std,P95,'VariableNames', ...
  {'Phase','N','Mean_deg','Median_deg','Std_deg','P95_deg'});
end

function q=localQuantile(v,p)
v=sort(v(:)); pos=1+(numel(v)-1)*p; lo=floor(pos); hi=ceil(pos);
if lo==hi, q=v(lo); else, q=v(lo)+(pos-lo)*(v(hi)-v(lo)); end
end

function T=localPhaseFractionTable(ebsd)
ids=unique(ebsd.phaseId(:)); n=length(ebsd); nIdx=sum(ebsd.isIndexed(:));
phase=strings(numel(ids),1); count=zeros(numel(ids),1);
for k=1:numel(ids)
  phase(k)=string(localPhaseName(ebsd,ids(k)));
  count(k)=sum(ebsd.phaseId(:)==ids(k));
end
fractionTotal=100*count/max(n,1); fractionIndexed=nan(size(count));
fractionIndexed(ids>0)=100*count(ids>0)/max(nIdx,1);
T=table(categorical(phase),ids,count,fractionTotal,fractionIndexed, ...
  'VariableNames',{'Phase','PhaseId','PointCount','FractionTotal_pct', ...
  'FractionAmongIndexed_pct'});
end

function id=localFindPhaseId(ebsd,patterns)
id=[]; ids=localPresentIndexedPhaseIds(ebsd);
for k=1:numel(ids)
  name=lower(localPhaseName(ebsd,ids(k)));
  if any(cellfun(@(p)contains(name,lower(p)),patterns)), id=ids(k); return; end
end
end

function lim=localLimits(vmin,vmax)
if ~isfinite(vmin)||~isfinite(vmax), lim=[0 1]; return; end
if vmax<=vmin, d=max(abs(vmin)*0.01,eps); lim=[vmin-d vmax+d];
else, lim=[vmin vmax]; end
end

function vir=localViridis(n)
a=[0.267 0.005 0.329;0.229 0.322 0.546;0.128 0.567 0.551; ...
  0.369 0.789 0.383;0.993 0.906 0.144];
vir=interp1(linspace(0,1,5),a,linspace(0,1,n));
end

function txt=localYesNo(tf)
if tf, txt='sim'; else, txt='nao'; end
end

function [d1,d2,used]=localNearestTwoPhases(q,p1,p2,cfg)
qxy=[q.x(:) q.y(:)]; a=[p1.x(:) p1.y(:)]; b=[p2.x(:) p2.y(:)];
used=true(size(qxy,1),1);
if exist('knnsearch','file')==2
  [~,d1]=knnsearch(a,qxy); [~,d2]=knnsearch(b,qxy); return
end
if exist('dsearchn','file')==2
  try, [~,d1]=dsearchn(a,qxy); [~,d2]=dsearchn(b,qxy); return; catch, end
end
if size(qxy,1)>cfg.maxDistanceQueries
  idx=unique(round(linspace(1,size(qxy,1),cfg.maxDistanceQueries)));
  used=false(size(qxy,1),1); used(idx)=true; qxy=qxy(used,:);
end
d1=localBruteDistance(qxy,a); d2=localBruteDistance(qxy,b);
end

function d=localBruteDistance(q,t)
d=inf(size(q,1),1); block=250;
for i=1:block:size(q,1)
  ix=i:min(i+block-1,size(q,1)); best=inf(numel(ix),1);
  for j=1:block:size(t,1)
    jx=j:min(j+block-1,size(t,1));
    best=min(best,min(hypot(q(ix,1)-t(jx,1).',q(ix,2)-t(jx,2).'),[],2));
  end
  d(ix)=best;
end
end

function path=localUniquePath(folder,stem,extension)
path=fullfile(folder,[stem extension]); k=2;
while exist(path,'file')
  path=fullfile(folder,sprintf('%s_%02d%s',stem,k,extension)); k=k+1;
end
end

function name=localSafeName(name)
name=regexprep(name,'[^A-Za-z0-9_-]+','_');
end

function txt=localMtexVersion
txt='versao nao informada';
try
  v=mtexVersion;
  if isnumeric(v), txt=num2str(v); else, txt=char(v); end
catch
  try, txt=strtrim(evalc('mtexVersion')); catch, end
end
end
