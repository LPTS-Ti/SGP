// Ensaios de CTOD (ISO 12135:2016) · gerado por Site/ferramentas/importar_ctod.py — não editar à mão.
window.DADOS_CTOD = {
 "gerado": "2026-12-01 15:32",
 "norma": "ISO 12135:2016",
 "fonte": "CTOD/<CP>/<CP>.xlsm (planilha de cálculo ISO 12135) e arquivos da MTS",
 "cps": [
  {
   "cp": "CT16",
   "nome": "CT16 4CL",
   "alvo": 4,
   "orient": "C-L",
   "orient_codigo": "CL",
   "pasta": "CT16 4CL ",
   "planilha": "CT16 4CL /CT16 4CL .xlsm",
   "ensaio": {
    "id_planilha": "CTT.03-R1-6LC",
    "orient_planilha": "L-C",
    "material": "UNS S32750",
    "produto": "Tubo",
    "data": "2026-11-04",
    "operador": "Rodrigo",
    "temp": -50.0,
    "temp_pre": 23.0,
    "dT": 1.0,
    "meio": "Gasoso",
    "encharque": 15.0,
    "controle": "Abertura do entalhe (V)",
    "geometria": "Flexão em três pontos — SE(B)",
    "parametro": "δ — CTOD pontual (6.3)",
    "faces": "Faces planas (BN = B)",
    "cabecalho_planilha": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026 / CT104CL",
    "datas_mts": [
     "2026-11-13"
    ]
   },
   "geom": {
    "B": 14.0,
    "BN": 14.0,
    "W": 14.0,
    "S": 56.0,
    "z": 0.0,
    "am": 5.5,
    "a_o": 8.518062500000001,
    "a_oW": 0.6084330357142858,
    "b_o": 5.481937499999999,
    "pretrinca": 3.018062500000001,
    "a_j": [
     7.107,
     8.181,
     8.743,
     8.952,
     9.002,
     8.93,
     8.829,
     8.325,
     7.258
    ],
    "max_dev": 0.4839374999999997,
    "lim_dev": 0.8518062500000001,
    "min_ext": 1.6070000000000002
   },
   "props": {
    "Rp02": 550.0,
    "Rm": 800.0,
    "E": 200.0,
    "nu": 0.3,
    "Rp02_pre": 550.0
   },
   "registro": {
    "n": 5257.0,
    "Fmax": 5.871682235717773,
    "nFmax": 3729.0,
    "i1": 186.0,
    "i2": 1129.0,
    "kV": 48.52373675521474,
    "R2": 0.9992103270533229,
    "V0": -0.0047643271823099706,
    "ks": 46.097549917454,
    "nd": 1820.0,
    "Fd": 4.391531845092773,
    "FQ": 4.394399520874023,
    "ponto_modo": "Automático — ponto de força máxima (Fmax)",
    "ponto_tipo": "Patamar de força máxima sem pop-in significativo prévio (Fm)",
    "janela": [
     0.1,
     0.5
    ],
    "popin_min": 0.01,
    "popins": [
     {
      "n": 304,
      "F_antes": 0.9471585540771534,
      "F_depois": 0.9375596771240235,
      "queda_pct": 0.010134392929051226,
      "V": 0.014850222214590696,
      "quando": "antes de Fmax (possível pop-in)"
     }
    ],
    "n_ponto": 3729.0
   },
   "calc": {
    "KF": 9.410945889407008,
    "KQ": 41.355456107381514,
    "FmaxFQ": 1.336173965936972,
    "K": 55.25808380013233,
    "Ve": 0.12958997234989522,
    "Vp": 0.06519241894150331,
    "d_el": 0.012630203640858305,
    "rp": 0.20472488729289373,
    "d_pl": 0.013346510620150374,
    "delta": 0.025976714261008678,
    "lim_classe": 0.20955026259595907,
    "classe": "m",
    "simbolo": "δm(14)",
    "FL": 8.013770334374996,
    "Ff1": 3.3056802629296866,
    "Ff2": 3.4002958231881135
   },
   "resultado": {
    "simbolo": "δm(14)",
    "valor": 0.025976714261008678,
    "unidade": "mm",
    "origem": {
     "aba": "Resumo",
     "rotulo": "δ pontual"
    }
   },
   "mts": [
    {
     "arquivo": "CT16 4CL /Crack Size Check Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT104CL",
     "data": "11/13/2026 9:47:31 AM",
     "sha256": "96c41492109f4c9d455d3259c963c326320de965089b89111230589987ddbb62"
    },
    {
     "arquivo": "CT16 4CL /Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT104CL",
     "data": "11/13/2026 9:47:31 AM",
     "sha256": "5dc82fbf0591ec7c0e33666cb586298e78fff91f3be871d404f819bb9bd64c44"
    },
    {
     "arquivo": "CT16 4CL /Precrack Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT104CL",
     "data": "11/13/2026 9:47:31 AM",
     "sha256": "58015b4d65c23e83001e119b1b4ecb77a855d2c6f9155439ba9fdb6325e54229"
    }
   ],
   "imagens": [
    {
     "src": "assets/ctod/CT16/01-medicao.jpg?v=1796149935",
     "arquivo": "CT16 4CL  medida fratura 2.png",
     "tipo": "medicao",
     "titulo": "Superfície de fratura com as nove medidas de a_j",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT16/02-entalhe.jpg?v=1796149935",
     "arquivo": "medida da trinca.png",
     "tipo": "entalhe",
     "titulo": "Vista lateral do entalhe e da trinca",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT16/03-pretrinca.jpg?v=1796149935",
     "arquivo": "medida pre-trinca L1.png",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT16/04-pretrinca.jpg?v=1796149935",
     "arquivo": "medida pre-trinca L2.png",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2",
     "px": [
      2464,
      2427
     ],
     "czi": null
    }
   ],
   "origens": {
    "resultado": "Resumo › 3. Resultados › δ pontual",
    "calc": "Cálculos (seções 9–11)",
    "registro": "Pontos do registro (seções 2 e 3)",
    "geom": "Resumo › 2 e Medições da trinca",
    "props": "Geometria e propriedades › 3",
    "curvas": "Dados do ensaio (F e V corrigidos; deslocamento do atuador com sinal invertido e zero no 1º ponto)"
   }
  },
  {
   "cp": "CT17",
   "nome": "CT17 4CL",
   "alvo": 4,
   "orient": "C-L",
   "orient_codigo": "CL",
   "pasta": "CT17-4CL",
   "planilha": "CT17-4CL/CT174CL.xlsm",
   "ensaio": {
    "id_planilha": "CT17-4CL",
    "orient_planilha": "C-L",
    "material": "UNS S32750",
    "produto": "Tubo",
    "data": "2026-12-01",
    "operador": "Rodrigo",
    "temp": -50.0,
    "temp_pre": 23.0,
    "dT": 1.0,
    "meio": "Gasoso",
    "encharque": 15.0,
    "controle": "Abertura do entalhe (V)",
    "geometria": "Flexão em três pontos — SE(B)",
    "parametro": "δ — CTOD pontual (6.3)",
    "faces": "Faces planas (BN = B)",
    "cabecalho_planilha": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026 / CT17-4CL V2",
    "datas_mts": [
     "2026-11-27"
    ]
   },
   "geom": {
    "B": 14.0,
    "BN": 14.0,
    "W": 14.0,
    "S": 56.0,
    "z": 0.0,
    "am": 5.5,
    "a_o": 8.654625,
    "a_oW": 0.6181875,
    "b_o": 5.345375000000001,
    "pretrinca": 3.1546249999999993,
    "a_j": [
     7.331,
     8.594,
     8.996,
     9.211,
     9.163,
     9.061,
     8.835,
     8.28,
     6.863
    ],
    "max_dev": 0.556375000000001,
    "lim_dev": 0.8654625,
    "min_ext": 1.3630000000000004
   },
   "props": {
    "Rp02": 550.0,
    "Rm": 800.0,
    "E": 200.0,
    "nu": 0.3,
    "Rp02_pre": 550.0
   },
   "registro": {
    "n": 4734.0,
    "Fmax": 5.687655899047852,
    "nFmax": 3953.0,
    "i1": 167.0,
    "i2": 1182.0,
    "kV": 43.665681415897346,
    "R2": 0.9990543765625999,
    "V0": -0.006155038276124828,
    "ks": 41.48239734510248,
    "nd": 2110.0,
    "Fd": 4.626047012329102,
    "FQ": 4.630241348266602,
    "ponto_modo": "Automático — ponto de força máxima (Fmax)",
    "ponto_tipo": "Patamar de força máxima sem pop-in significativo prévio (Fm)",
    "janela": [
     0.1,
     0.5
    ],
    "popin_min": 0.01,
    "popins": [
     {
      "n": 347,
      "F_antes": 0.998690322875982,
      "F_depois": 0.987088516235352,
      "queda_pct": 0.01161702118752858,
      "V": 0.0166605459526181,
      "quando": "antes de Fmax (possível pop-in)"
     }
    ],
    "n_ponto": 3953.0
   },
   "calc": {
    "KF": 9.782706693202792,
    "KQ": 45.29629302883201,
    "FmaxFQ": 1.22837136798001,
    "K": 55.640669432249766,
    "Ve": 0.1336941388129784,
    "Vp": 0.06684165774505799,
    "d_el": 0.012805702392412242,
    "rp": 0.1981093833606279,
    "d_pl": 0.013241959598675575,
    "delta": 0.026047661991087816,
    "lim_classe": 0.20957634632025288,
    "classe": "m",
    "simbolo": "δm(14)",
    "FL": 7.619475704166668,
    "Ff1": 3.143033727968751,
    "Ff2": 3.271078342994194
   },
   "resultado": {
    "simbolo": "δm(14)",
    "valor": 0.026047661991087816,
    "unidade": "mm",
    "origem": {
     "aba": "Resumo",
     "rotulo": "δ pontual"
    }
   },
   "mts": [
    {
     "arquivo": "CT17-4CL/CT17-4CL V2 12-1-2026 9 46 25 AM/Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT17-4CL V2",
     "data": "11/27/2026 10:53:47 AM",
     "sha256": "f8c3624f902fbcba55a0ea062600f8d64425f7feb841c300d23fb7f7dac8610f"
    }
   ],
   "imagens": [
    {
     "src": "assets/ctod/CT17/06-medicao.jpg?v=1796149935",
     "arquivo": "TRINCA_LADO1_medida.png",
     "tipo": "medicao",
     "titulo": "Superfície de fratura com as nove medidas de a_j",
     "px": [
      2464,
      2427
     ],
     "czi": "TRINCA_LADO1_medida.czi"
    },
    {
     "src": "assets/ctod/CT17/05-entalhe.jpg?v=1796149935",
     "arquivo": "CT17 - 4CL_Entalhe.tif",
     "tipo": "entalhe",
     "titulo": "Vista lateral do entalhe e da trinca",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT17/04-pretrinca.jpg?v=1796149935",
     "arquivo": "CT17 - 4CL -LADO 1.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1 (vista 1)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT17/03-pretrinca.jpg?v=1796149935",
     "arquivo": "CT17 - 4CL -LADO 1 - 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1 (vista 2)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT17/02-pretrinca.jpg?v=1796149935",
     "arquivo": "CT17 - 4CL - LADO 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2 (vista 1)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT17/01-pretrinca.jpg?v=1796149935",
     "arquivo": "CT17 - 4CL - LADO 2 - 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2 (vista 2)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    }
   ],
   "origens": {
    "resultado": "Resumo › 3. Resultados › δ pontual",
    "calc": "Cálculos (seções 9–11)",
    "registro": "Pontos do registro (seções 2 e 3)",
    "geom": "Resumo › 2 e Medições da trinca",
    "props": "Geometria e propriedades › 3",
    "curvas": "Dados do ensaio (F e V corrigidos; deslocamento do atuador com sinal invertido e zero no 1º ponto)"
   }
  },
  {
   "cp": "CT18",
   "nome": "CT18 4CL",
   "alvo": 4,
   "orient": "C-L",
   "orient_codigo": "CL",
   "pasta": "CT18-4CL",
   "planilha": "CT18-4CL/CT18 - 4CL/CT184CL.xlsm",
   "ensaio": {
    "id_planilha": "CT18-4CL",
    "orient_planilha": "C-L",
    "material": "UNS S32750",
    "produto": "Tubo",
    "data": "2026-12-01",
    "operador": "Rodrigo",
    "temp": -50.0,
    "temp_pre": 23.0,
    "dT": 1.0,
    "meio": "Gasoso",
    "encharque": 15.0,
    "controle": "Abertura do entalhe (V)",
    "geometria": "Flexão em três pontos — SE(B)",
    "parametro": "δ — CTOD pontual (6.3)",
    "faces": "Faces planas (BN = B)",
    "cabecalho_planilha": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026 / CT18-4CL",
    "datas_mts": [
     "2026-11-26"
    ]
   },
   "geom": {
    "B": 14.0,
    "BN": 14.0,
    "W": 14.0,
    "S": 56.0,
    "z": 0.0,
    "am": 5.5,
    "a_o": 8.5405,
    "a_oW": 0.6100357142857142,
    "b_o": 5.4595,
    "pretrinca": 3.0404999999999998,
    "a_j": [
     7.258,
     8.501,
     8.873,
     9.005,
     9.106,
     8.924,
     8.676,
     8.105,
     7.01
    ],
    "max_dev": 0.5655000000000001,
    "lim_dev": 0.85405,
    "min_ext": 1.5099999999999998
   },
   "props": {
    "Rp02": 550.0,
    "Rm": 800.0,
    "E": 200.0,
    "nu": 0.3,
    "Rp02_pre": 550.0
   },
   "registro": {
    "n": 4704.0,
    "Fmax": 5.979225402593613,
    "nFmax": 3633.0,
    "i1": 142.0,
    "i2": 1047.0,
    "kV": 49.74938147318488,
    "R2": 0.9940408132436264,
    "V0": -0.009006388034651102,
    "ks": 47.261912399525634,
    "nd": 1663.0,
    "Fd": 4.336810851812363,
    "FQ": 4.339902160406113,
    "ponto_modo": "Automático — ponto de força máxima (Fmax)",
    "ponto_tipo": "Patamar de força máxima sem pop-in significativo prévio (Fm)",
    "janela": [
     0.1,
     0.5
    ],
    "popin_min": 0.01,
    "popins": [],
    "n_ponto": 3633.0
   },
   "calc": {
    "KF": 9.470461397839555,
    "KQ": 41.10087588052658,
    "FmaxFQ": 1.3777327648405093,
    "K": 56.62602336424449,
    "Ve": 0.13332728471027347,
    "Vp": 0.06110455209128696,
    "d_el": 0.013263276977562027,
    "rp": 0.20363100621952018,
    "d_pl": 0.01244278142694185,
    "delta": 0.02570605840450388,
    "lim_classe": 0.20945075676636174,
    "classe": "m",
    "simbolo": "δm(14)",
    "FL": 7.948304066666665,
    "Ff1": 3.2786754275000005,
    "Ff2": 3.3789272407889213
   },
   "resultado": {
    "simbolo": "δm(14)",
    "valor": 0.02570605840450388,
    "unidade": "mm",
    "origem": {
     "aba": "Resumo",
     "rotulo": "δ pontual"
    }
   },
   "mts": [
    {
     "arquivo": "CT18-4CL/CT18-4CL 12-1-2026 9 47 38 AM/Crack Size Check Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT18-4CL",
     "data": "11/26/2026 10:52:07 AM",
     "sha256": "bb06ef3a84ba5b73a289b72df535ad103a3757f15e21f18596b7963fac21be7a"
    },
    {
     "arquivo": "CT18-4CL/CT18-4CL 12-1-2026 9 47 38 AM/Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT18-4CL",
     "data": "11/26/2026 10:52:07 AM",
     "sha256": "5e7b4101653d286b6851898946fea3d033c404962085614db2e46f56eaa011f7"
    },
    {
     "arquivo": "CT18-4CL/CT18-4CL 12-1-2026 9 47 38 AM/Precrack Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT18-4CL",
     "data": "11/26/2026 10:52:07 AM",
     "sha256": "f760f779eea1ef710090c624ae1e91007a899a2506468e5c0a35592647f84289"
    }
   ],
   "imagens": [
    {
     "src": "assets/ctod/CT18/06-medicao.jpg?v=1796149935",
     "arquivo": "TRINCA_MEDIDA.png",
     "tipo": "medicao",
     "titulo": "Superfície de fratura com as nove medidas de a_j",
     "px": [
      2464,
      2427
     ],
     "czi": "TRINCA_MEDIDA.czi"
    },
    {
     "src": "assets/ctod/CT18/05-entalhe.jpg?v=1796149935",
     "arquivo": "CT18 - 4CL - ENTALHE.tif",
     "tipo": "entalhe",
     "titulo": "Vista lateral do entalhe e da trinca",
     "px": [
      2464,
      2056
     ],
     "czi": "CT18 - 4CL - ENTALHE.czi"
    },
    {
     "src": "assets/ctod/CT18/02-pretrinca.jpg?v=1796149935",
     "arquivo": "C18 - 4CL - LADO 1.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1 (vista 1)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT18/01-pretrinca.jpg?v=1796149935",
     "arquivo": "C18 - 4CL - LADO 1 - 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1 (vista 2)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT18/04-pretrinca.jpg?v=1796149935",
     "arquivo": "C18 - 4CL - LADO 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2 (vista 1)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT18/03-pretrinca.jpg?v=1796149935",
     "arquivo": "C18 - 4CL - LADO 2 - 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2 (vista 2)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    }
   ],
   "origens": {
    "resultado": "Resumo › 3. Resultados › δ pontual",
    "calc": "Cálculos (seções 9–11)",
    "registro": "Pontos do registro (seções 2 e 3)",
    "geom": "Resumo › 2 e Medições da trinca",
    "props": "Geometria e propriedades › 3",
    "curvas": "Dados do ensaio (F e V corrigidos; deslocamento do atuador com sinal invertido e zero no 1º ponto)"
   }
  },
  {
   "cp": "CT22",
   "nome": "CT22 6CL",
   "alvo": 6,
   "orient": "C-L",
   "orient_codigo": "CL",
   "pasta": "CT22 6CL",
   "planilha": "CT22 6CL/CT22 6CL.xlsm",
   "ensaio": {
    "id_planilha": "CTT.03-R1-6LC",
    "orient_planilha": "L-C",
    "material": "UNS S32750",
    "produto": "Tubo",
    "data": "2026-11-04",
    "operador": "Rodrigo",
    "temp": -50.0,
    "temp_pre": 23.0,
    "dT": 1.0,
    "meio": "Gasoso",
    "encharque": 15.0,
    "controle": "Abertura do entalhe (V)",
    "geometria": "Flexão em três pontos — SE(B)",
    "parametro": "δ — CTOD pontual (6.3)",
    "faces": "Faces planas (BN = B)",
    "cabecalho_planilha": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026 / CT226CL",
    "datas_mts": [
     "2026-11-12"
    ]
   },
   "geom": {
    "B": 14.0,
    "BN": 14.0,
    "W": 14.0,
    "S": 56.0,
    "z": 0.0,
    "am": 5.5,
    "a_o": 8.86525,
    "a_oW": 0.6332321428571428,
    "b_o": 5.13475,
    "pretrinca": 3.3652499999999996,
    "a_j": [
     7.518,
     8.498,
     8.966,
     9.262,
     9.348,
     9.348,
     9.067,
     8.901,
     7.546
    ],
    "max_dev": 0.4827500000000011,
    "lim_dev": 0.886525,
    "min_ext": 2.018
   },
   "props": {
    "Rp02": 550.0,
    "Rm": 800.0,
    "E": 200.0,
    "nu": 0.3,
    "Rp02_pre": 550.0
   },
   "registro": {
    "n": 4618.0,
    "Fmax": 4.781213500976562,
    "nFmax": 3503.0,
    "i1": 156.0,
    "i2": 1074.0,
    "kV": 41.24608335643625,
    "R2": 0.9975489140119024,
    "V0": -0.005596610242560174,
    "ks": 39.18377918861444,
    "nd": 1445.0,
    "Fd": 3.037782104492182,
    "FQ": 3.044412231445312,
    "ponto_modo": "Automático — ponto de força máxima (Fmax)",
    "ponto_tipo": "Patamar de força máxima sem pop-in significativo prévio (Fm)",
    "janela": [
     0.1,
     0.5
    ],
    "popin_min": 0.01,
    "popins": [
     {
      "n": 371,
      "F_antes": 0.990081665039062,
      "F_depois": 0.978072143554692,
      "queda_pct": 0.012129829193328463,
      "V": 0.0181651266757398,
      "quando": "antes de Fmax (possível pop-in)"
     }
    ],
    "n_ponto": 3503.0
   },
   "calc": {
    "KF": 10.404143409588093,
    "KQ": 31.674501453861122,
    "FmaxFQ": 1.5704882051096989,
    "K": 49.74443093601891,
    "Ve": 0.1241328069741088,
    "Vp": 0.0587679623864151,
    "d_el": 0.010235466601477287,
    "rp": 0.1881007221258065,
    "d_pl": 0.011054296162746915,
    "delta": 0.0212897627642242,
    "lim_classe": 0.20782711866331774,
    "classe": "m",
    "simbolo": "δm(14)",
    "FL": 7.030842016666666,
    "Ff1": 2.9002223318750007,
    "Ff2": 3.0756977042924953
   },
   "resultado": {
    "simbolo": "δm(14)",
    "valor": 0.0212897627642242,
    "unidade": "mm",
    "origem": {
     "aba": "Resumo",
     "rotulo": "δ pontual"
    }
   },
   "mts": [
    {
     "arquivo": "CT22 6CL/CT22 6CL/Crack Size Check Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT226CL",
     "data": "11/12/2026 2:54:54 PM",
     "sha256": "1c7eb80cbbdc2f47b85ca6b4f11b4a7418862b6d08a48cd0f87ea709779af102"
    },
    {
     "arquivo": "CT22 6CL/CT22 6CL/Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT226CL",
     "data": "11/12/2026 2:54:54 PM",
     "sha256": "69b29df8bf604c6ad8a5c6989c0fff07d59a7ea018909c672800cf22364cdc92"
    },
    {
     "arquivo": "CT22 6CL/CT22 6CL/Precrack Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT226CL",
     "data": "11/12/2026 2:54:54 PM",
     "sha256": "404007f4c10d05b0542ecdd804134700811f6110f353195ed0a26cd44b8a27ca"
    }
   ],
   "imagens": [
    {
     "src": "assets/ctod/CT22/02-medicao.jpg?v=1796149935",
     "arquivo": "medida fratura _CT226CL.png",
     "tipo": "medicao",
     "titulo": "Superfície de fratura com as nove medidas de a_j",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT22/01-entalhe.jpg?v=1796149935",
     "arquivo": "Image.png",
     "tipo": "entalhe",
     "titulo": "Vista lateral do entalhe e da trinca",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT22/03-pretrinca.jpg?v=1796149935",
     "arquivo": "medida pre-trinca L1.png",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1",
     "px": [
      2464,
      2427
     ],
     "czi": null
    }
   ],
   "origens": {
    "resultado": "Resumo › 3. Resultados › δ pontual",
    "calc": "Cálculos (seções 9–11)",
    "registro": "Pontos do registro (seções 2 e 3)",
    "geom": "Resumo › 2 e Medições da trinca",
    "props": "Geometria e propriedades › 3",
    "curvas": "Dados do ensaio (F e V corrigidos; deslocamento do atuador com sinal invertido e zero no 1º ponto)"
   }
  },
  {
   "cp": "CT23",
   "nome": "CT23 6CL",
   "alvo": 6,
   "orient": "C-L",
   "orient_codigo": "CL",
   "pasta": "CT23 - 6CL",
   "planilha": "CT23 - 6CL/CT236CL.xlsm",
   "ensaio": {
    "id_planilha": "CT17-4CL",
    "orient_planilha": "C-L",
    "material": "UNS S32750",
    "produto": "Tubo",
    "data": "2026-12-01",
    "operador": "Rodrigo",
    "temp": -50.0,
    "temp_pre": 23.0,
    "dT": 1.0,
    "meio": "Gasoso",
    "encharque": 15.0,
    "controle": "Abertura do entalhe (V)",
    "geometria": "Flexão em três pontos — SE(B)",
    "parametro": "δ — CTOD pontual (6.3)",
    "faces": "Faces planas (BN = B)",
    "cabecalho_planilha": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026 / CT23 - 6CL",
    "datas_mts": [
     "2026-11-24"
    ]
   },
   "geom": {
    "B": 14.0,
    "BN": 14.0,
    "W": 14.0,
    "S": 56.0,
    "z": 0.0,
    "am": 5.5,
    "a_o": 9.0056875,
    "a_oW": 0.6432633928571428,
    "b_o": 4.9943124999999995,
    "pretrinca": 3.5056875000000005,
    "a_j": [
     7.397,
     8.711,
     9.215,
     9.536,
     9.529,
     9.492,
     9.302,
     8.908,
     7.308
    ],
    "max_dev": 0.5303124999999991,
    "lim_dev": 0.9005687500000001,
    "min_ext": 1.8079999999999998
   },
   "props": {
    "Rp02": 550.0,
    "Rm": 800.0,
    "E": 200.0,
    "nu": 0.3,
    "Rp02_pre": 550.0
   },
   "registro": {
    "n": 4893.0,
    "Fmax": 4.60928736114502,
    "nFmax": 3709.0,
    "i1": 171.0,
    "i2": 1091.0,
    "kV": 41.86947279387051,
    "R2": 0.9973396479900851,
    "V0": -0.007287151755901086,
    "ks": 39.77599915417698,
    "nd": 1556.0,
    "Fd": 3.0536101150512702,
    "FQ": 3.05881958770752,
    "ponto_modo": "Automático — ponto de força máxima (Fmax)",
    "ponto_tipo": "Patamar de força máxima sem pop-in significativo prévio (Fm)",
    "janela": [
     0.1,
     0.5
    ],
    "popin_min": 0.01,
    "popins": [],
    "n_ponto": 3709.0
   },
   "calc": {
    "KF": 10.854648424672614,
    "KQ": 33.20241121906717,
    "FmaxFQ": 1.5068843483507053,
    "K": 50.03219379351618,
    "Ve": 0.12807472571044093,
    "Vp": 0.056296492653397825,
    "d_el": 0.01035422990168492,
    "rp": 0.18155504031135797,
    "d_pl": 0.01022091199307571,
    "delta": 0.020575141894760632,
    "lim_classe": 0.20756439040248553,
    "classe": "m",
    "simbolo": "δm(14)",
    "FL": 6.651508626041665,
    "Ff1": 2.7437473082421873,
    "Ff2": 2.948045735619037
   },
   "resultado": {
    "simbolo": "δm(14)",
    "valor": 0.020575141894760632,
    "unidade": "mm",
    "origem": {
     "aba": "Resumo",
     "rotulo": "δ pontual"
    }
   },
   "mts": [
    {
     "arquivo": "CT23 - 6CL/CT23 - 6CL 12-1-2026 2 38 47 PM/Crack Size Check Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT23 - 6CL",
     "data": "11/24/2026 2:45:04 PM",
     "sha256": "263788030041569e8d25690e383e9b2fc040a85f8704b852d3ee7f0a69b25798"
    },
    {
     "arquivo": "CT23 - 6CL/CT23 - 6CL 12-1-2026 2 38 47 PM/Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT23 - 6CL",
     "data": "11/24/2026 2:45:04 PM",
     "sha256": "7c87275119de024354225b591fa77372755da053795c5eed78e9dce50ef5677a"
    },
    {
     "arquivo": "CT23 - 6CL/CT23 - 6CL 12-1-2026 2 38 47 PM/Precrack Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT23 - 6CL",
     "data": "11/24/2026 2:45:04 PM",
     "sha256": "ac1e7aa4af49039fc56f71d36b6da67e6ab492cfed84d57b385561144f1578d7"
    }
   ],
   "imagens": [
    {
     "src": "assets/ctod/CT23/05-medicao.jpg?v=1796149935",
     "arquivo": "TRINCA_MEDIDA.png",
     "tipo": "medicao",
     "titulo": "Superfície de fratura com as nove medidas de a_j",
     "px": [
      2464,
      2427
     ],
     "czi": "TRINCA_MEDIDA.czi"
    },
    {
     "src": "assets/ctod/CT23/01-entalhe.jpg?v=1796149935",
     "arquivo": "CT23 - 6CL_entalhe.tif",
     "tipo": "entalhe",
     "titulo": "Vista lateral do entalhe e da trinca",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT23/02-pretrinca.jpg?v=1796149935",
     "arquivo": "CT23 - 6CL_pretrinca.tif",
     "tipo": "pretrinca",
     "titulo": "Entalhe e pré-trinca por fadiga (vista lateral)",
     "px": [
      2464,
      2427
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT23/03-pretrinca.jpg?v=1796149935",
     "arquivo": "CT23 - 6CL_pretrinca_lado01.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT23/04-pretrinca.jpg?v=1796149935",
     "arquivo": "CT23 - 6CL_pretrinca_lado02.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2",
     "px": [
      2464,
      2056
     ],
     "czi": null
    }
   ],
   "origens": {
    "resultado": "Resumo › 3. Resultados › δ pontual",
    "calc": "Cálculos (seções 9–11)",
    "registro": "Pontos do registro (seções 2 e 3)",
    "geom": "Resumo › 2 e Medições da trinca",
    "props": "Geometria e propriedades › 3",
    "curvas": "Dados do ensaio (F e V corrigidos; deslocamento do atuador com sinal invertido e zero no 1º ponto)"
   }
  },
  {
   "cp": "CT24",
   "nome": "CT24 6CL",
   "alvo": 6,
   "orient": "C-L",
   "orient_codigo": "CL",
   "pasta": "CT24 - 6CL",
   "planilha": "CT24 - 6CL/CT246CL.xlsm",
   "ensaio": {
    "id_planilha": "CT17-4CL",
    "orient_planilha": "C-L",
    "material": "UNS S32750",
    "produto": "Tubo",
    "data": "2026-12-01",
    "operador": "Rodrigo",
    "temp": -50.0,
    "temp_pre": 23.0,
    "dT": 1.0,
    "meio": "Gasoso",
    "encharque": 15.0,
    "controle": "Abertura do entalhe (V)",
    "geometria": "Flexão em três pontos — SE(B)",
    "parametro": "δ — CTOD pontual (6.3)",
    "faces": "Faces planas (BN = B)",
    "cabecalho_planilha": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026 / CT24-6CL",
    "datas_mts": [
     "2026-11-25"
    ]
   },
   "geom": {
    "B": 14.0,
    "BN": 14.0,
    "W": 14.0,
    "S": 56.0,
    "z": 0.0,
    "am": 5.5,
    "a_o": 8.818000000000001,
    "a_oW": 0.629857142857143,
    "b_o": 5.181999999999999,
    "pretrinca": 3.3180000000000014,
    "a_j": [
     7.426,
     8.711,
     9.142,
     9.331,
     9.302,
     9.207,
     8.981,
     8.521,
     7.272
    ],
    "max_dev": 0.5129999999999981,
    "lim_dev": 0.8818000000000001,
    "min_ext": 1.7720000000000002
   },
   "props": {
    "Rp02": 550.0,
    "Rm": 800.0,
    "E": 200.0,
    "nu": 0.3,
    "Rp02_pre": 550.0
   },
   "registro": {
    "n": 4824.0,
    "Fmax": 5.247678659439087,
    "nFmax": 3713.0,
    "i1": 107.0,
    "i2": 1076.0,
    "kV": 45.024656519014215,
    "R2": 0.9967514760006904,
    "V0": -0.00855802467415216,
    "ks": 42.7734236930635,
    "nd": 1766.0,
    "Fd": 3.938134958267217,
    "FQ": 3.940340280532837,
    "ponto_modo": "Automático — ponto de força máxima (Fmax)",
    "ponto_tipo": "Patamar de força máxima sem pop-in significativo prévio (Fm)",
    "janela": [
     0.1,
     0.5
    ],
    "popin_min": 0.01,
    "popins": [],
    "n_ponto": 3713.0
   },
   "calc": {
    "KF": 10.259315500517959,
    "KQ": 40.425194117385814,
    "FmaxFQ": 1.3317831166422671,
    "K": 53.837591012520726,
    "Ve": 0.1332065351799484,
    "Vp": 0.05940355398857246,
    "d_el": 0.0119891929431301,
    "rp": 0.19032577955705726,
    "d_pl": 0.011306027721334792,
    "delta": 0.02329522066446489,
    "lim_classe": 0.20856441936193562,
    "classe": "m",
    "simbolo": "δm(14)",
    "FL": 7.160833066666662,
    "Ff1": 2.9538436399999988,
    "Ff2": 3.1191164750108746
   },
   "resultado": {
    "simbolo": "δm(14)",
    "valor": 0.02329522066446489,
    "unidade": "mm",
    "origem": {
     "aba": "Resumo",
     "rotulo": "δ pontual"
    }
   },
   "mts": [
    {
     "arquivo": "CT24 - 6CL/CT24-6CL 12-1-2026 2 57 59 PM/Crack Size Check Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT24-6CL",
     "data": "11/25/2026 11:33:15 AM",
     "sha256": "1657380381f27fbcc37f562e52758db1bdda41c4c856543a5970be22e1c087b6"
    },
    {
     "arquivo": "CT24 - 6CL/CT24-6CL 12-1-2026 2 57 59 PM/Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT24-6CL",
     "data": "11/25/2026 11:33:15 AM",
     "sha256": "9bfd3a156108783d8fdab6467377d46865ddc5754a2614cc7a2fa5136b063379"
    },
    {
     "arquivo": "CT24 - 6CL/CT24-6CL 12-1-2026 2 57 59 PM/Precrack Command - Data Acquisition 1 - (Timed).txt",
     "test": "LPTS-UFC ISO 12135 CTOD - SUPER DUPLEX FASE SIGMA - 23-10-2026",
     "run": "CT24-6CL",
     "data": "11/25/2026 11:33:15 AM",
     "sha256": "144a12ef465eadc31f2ca090c8391f7732f76bcdb997f76b684e8128394d3b35"
    }
   ],
   "imagens": [
    {
     "src": "assets/ctod/CT24/04-medicao.jpg?v=1796149935",
     "arquivo": "TRINCA_MEDIDA.png",
     "tipo": "medicao",
     "titulo": "Superfície de fratura com as nove medidas de a_j",
     "px": [
      2464,
      2427
     ],
     "czi": "TRINCA_MEDIDA.czi"
    },
    {
     "src": "assets/ctod/CT24/03-entalhe.jpg?v=1796149935",
     "arquivo": "CT24 - 6CL.tif",
     "tipo": "entalhe",
     "titulo": "Vista lateral do entalhe e da trinca",
     "px": [
      2464,
      2056
     ],
     "czi": "CT24 - 6CL.czi"
    },
    {
     "src": "assets/ctod/CT24/01-pretrinca.jpg?v=1796149935",
     "arquivo": "CT24 - 6CL -LADO 1.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L1 (vista 1)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    },
    {
     "src": "assets/ctod/CT24/02-pretrinca.jpg?v=1796149935",
     "arquivo": "CT24 - 6CL -LADO 2.tif",
     "tipo": "pretrinca",
     "titulo": "Pré-trinca por fadiga — face L2 (vista 1)",
     "px": [
      2464,
      2056
     ],
     "czi": null
    }
   ],
   "origens": {
    "resultado": "Resumo › 3. Resultados › δ pontual",
    "calc": "Cálculos (seções 9–11)",
    "registro": "Pontos do registro (seções 2 e 3)",
    "geom": "Resumo › 2 e Medições da trinca",
    "props": "Geometria e propriedades › 3",
    "curvas": "Dados do ensaio (F e V corrigidos; deslocamento do atuador com sinal invertido e zero no 1º ponto)"
   }
  }
 ],
 "avisos": [
  "CT16 4CL: os arquivos da MTS identificam o ensaio como CT104CL (nome gravado pela máquina); o CP é tratado como CT16 4CL.",
  "CT16 4CL: a planilha identifica o CP como \"CTT.03-R1-6LC\" (aba Resumo), que não corresponde a 4% C-L.",
  "CT16 4CL: data do ensaio na planilha = 2026-11-04; data gravada nos arquivos da MTS = 2026-11-13.",
  "CT16 4CL: orientação na planilha = L-C; pelo nome da pasta = C-L.",
  "CT16 4CL: \"Medida do entalhe.czi\" existe só em .czi (formato Zeiss), sem .png; não exibida. Exporte em PNG para incluir.",
  "CT17-4CL: data do ensaio na planilha = 2026-12-01; data gravada nos arquivos da MTS = 2026-11-27.",
  "CT17-4CL: \"TRINCA_LADO1.czi\" existe só em .czi (formato Zeiss), sem .png; não exibida. Exporte em PNG para incluir.",
  "CT17-4CL: \"TRINCA_LADO2.czi\" existe só em .czi (formato Zeiss), sem .png; não exibida. Exporte em PNG para incluir.",
  "CT18-4CL: data do ensaio na planilha = 2026-12-01; data gravada nos arquivos da MTS = 2026-11-26.",
  "CT22 6CL: a planilha identifica o CP como \"CTT.03-R1-6LC\" (aba Resumo), que não corresponde a 6% C-L.",
  "CT22 6CL: data do ensaio na planilha = 2026-11-04; data gravada nos arquivos da MTS = 2026-11-12.",
  "CT22 6CL: orientação na planilha = L-C; pelo nome da pasta = C-L.",
  "CT23 - 6CL: a planilha identifica o CP como \"CT17-4CL\" (aba Resumo), que não corresponde a 6% C-L.",
  "CT23 - 6CL: data do ensaio na planilha = 2026-12-01; data gravada nos arquivos da MTS = 2026-11-24.",
  "CT24 - 6CL: a planilha identifica o CP como \"CT17-4CL\" (aba Resumo), que não corresponde a 6% C-L.",
  "CT24 - 6CL: data do ensaio na planilha = 2026-12-01; data gravada nos arquivos da MTS = 2026-11-25."
 ]
};
