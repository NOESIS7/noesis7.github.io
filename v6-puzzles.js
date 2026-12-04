/* ZENITH V6 — evidências e investigações. */
window.ZenithV6Puzzles=[
  {
    "id": "L1",
    "title": "Gramática sem dicionário",
    "inscription": "ETH MIR; ETH 4 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Descubra, pelos exemplos, o que MIR e VEK fazem. Aplique a inscrição ao fragmento de teste; não use as listas de calibração como resposta.\nInscrição esperada: Uma palavra em português."
      },
      {
        "type": "table",
        "title": "Fólio 17 — pares de observação",
        "rows": [
          [
            "Inscrição",
            "Material",
            "Resultado observado"
          ],
          [
            "ETH 2 VEK",
            "SOL / LUA / ESTRELA",
            "LUA"
          ],
          [
            "ETH MIR; ETH 1 VEK",
            "RIO / PONTE / TORRE",
            "TORRE"
          ],
          [
            "ETH 1 VEK",
            "PORTA / LUZ / VIDRO",
            "PORTA"
          ],
          [
            "ETH MIR; ETH 2 VEK",
            "A / B / C / D",
            "C"
          ],
          [
            "ORA VAR",
            "registro A",
            "A preservado"
          ],
          [
            "ORA NEM VAR",
            "registro B",
            "B não preservado"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Margem numérica",
        "text": "O escriba usa # para indicar a base do recinto: #5 = cinco; #10 = seis; #11 = sete; #20 = doze. Sem #, numerais decimais."
      },
      {
        "type": "text",
        "title": "Fragmento de teste",
        "text": "VIDRO / TORRE / LUZ / PORTA / SOL. O recinto pede a palavra de chegada, não uma tradução literal da inscrição."
      },
      {
        "type": "table",
        "title": "Margem do copista — material comparativo",
        "rows": [
          [
            "Material observado",
            "Etiqueta"
          ],
          [
            "palavras escritas",
            "ETH"
          ],
          [
            "fólios arquivados",
            "ORA"
          ],
          [
            "forma registrada num quadro",
            "KAI"
          ],
          [
            "voz ou sequência de som",
            "SEL"
          ],
          [
            "tempo ou duração",
            "THEN"
          ]
        ]
      }
    ],
    "fragment": "Q7",
    "requires": [],
    "check": "8ae1676fbd5b9d01"
  },
  {
    "id": "L2",
    "title": "O habitante da segunda dimensão",
    "inscription": "ORA MIR; ETH #2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique o autor da obra de 1884. Calcule os raios das seções da esfera e aplique a inscrição somente aos cortes de raio inteiro. Confirme também a observação literária no acervo.\nInscrição esperada: Sobrenome do autor + etiqueta selecionada + raio inteiro.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Bibliografia mutilada",
        "text": "1884. Um narrador quadrado vive em um mundo plano; um visitante esférico atravessa esse mundo. Identifique a obra e investigue a ideia de seção, não o volume."
      },
      {
        "type": "table",
        "title": "Instrumento de corte",
        "rows": [
          [
            "Registro",
            "distância do plano ao centro de uma esfera de raio 13",
            "etiqueta"
          ],
          [
            "A",
            12,
            "LIMIAR"
          ],
          [
            "B",
            5,
            "VESTE"
          ],
          [
            "C",
            0,
            "NÚCLEO"
          ],
          [
            "D",
            9,
            "MARGEM"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Ata de seleção",
        "text": "Descarte cortes cujo raio não é inteiro. Ordene os demais do menor ao maior raio. Aplique a inscrição à lista de etiquetas; inscreva o sobrenome do autor da obra, a etiqueta seguida do raio calculado (separados por espaço)."
      },
      {
        "type": "link",
        "title": "Acervo textual de referência",
        "url": "https://standardebooks.org/ebooks/edwin-a-abbott/flatland"
      }
    ],
    "fragment": "M2",
    "requires": [
      "L1"
    ],
    "check": "7af16c01bb033aeb",
    "research": {
      "name": "Flatland — capítulo sobre a classificação social",
      "url": "https://standardebooks.org/ebooks/edwin-a-abbott/flatland",
      "q": "Na introdução de Flatland, o narrador identifica sua própria figura geométrica. Qual é essa figura? Confirme no texto original, não apenas na classificação geral das profissões.",
      "method": "O narrador representa uma perspectiva interna ao plano. Compare-a com a seção de um objeto tridimensional; não confunda a figura vista com o objeto integral.",
      "note": "A observação depende da dimensão do observador.",
      "checks": [
        "1d906dba8ee7ff9a",
        "59efe8064b99f33a",
        "735d05cbe8e490e5",
        "e9aabdcf78225e05",
        "e09ba4fc5811657e",
        "cac47e2b420d3e7b",
        "0bb99f4e8f14d524"
      ],
      "extra": "https://digital.library.upenn.edu/webbin/gutbook/lookup?num=97"
    }
  },
  {
    "id": "L3",
    "title": "A máquina de estados",
    "inscription": "ORA #5 VEK; ETH MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Reconstrua as cinco gerações a partir da tabela de vizinhanças. Identifique a regra matemática na fonte e leia a geração pedida na inscrição.\nInscrição esperada: Nove bits, na ordem resultante, com zeros à esquerda.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Folha de calibração",
        "rows": [
          [
            "vizinhança (esquerda, centro, direita)",
            "estado seguinte"
          ],
          [
            "000",
            "0"
          ],
          [
            "001",
            "1"
          ],
          [
            "010",
            "0"
          ],
          [
            "011",
            "1"
          ],
          [
            "100",
            "1"
          ],
          [
            "101",
            "0"
          ],
          [
            "110",
            "1"
          ],
          [
            "111",
            "0"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Estado 01",
        "text": "000010000\nCada linha seguinte é calculada simultaneamente; as bordas externas são zero. Considere a linha inicial como registro 1."
      },
      {
        "type": "text",
        "title": "Protocolo",
        "text": "A inscrição seleciona uma geração e inverte a ordem dos nove bits, sem trocar 0 por 1. Registre os nove bits, incluindo zeros à esquerda."
      }
    ],
    "fragment": "R9",
    "requires": [
      "L1"
    ],
    "check": "ef42c6afe5848dab",
    "research": {
      "name": "Autômatos elementares — catálogo matemático",
      "url": "https://mathworld.wolfram.com/ElementaryCellularAutomaton.html",
      "q": "Compare a tabela de calibração com as regras elementares de Wolfram. Identifique pelo número decimal a regra que usa XOR somente dos vizinhos externos.",
      "method": "O identificador da regra permite reconhecer o operador que gera cada linha. Não trate a célula central como uma terceira parcela.",
      "note": "Uma regra repetida produz padrões sem que isso prove uma intenção.",
      "checks": [
        "0bfe98cca036538e",
        "3496afede3ecade1",
        "4a72912af486d720"
      ]
    }
  },
  {
    "id": "L4",
    "title": "A partida sem jogador",
    "inscription": "KAI MIR; KAI 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Determine o percurso do cavalo que satisfaz todas as condições. Leia as casas de chegada conforme a inscrição.\nInscrição esperada: Uma casa de xadrez: letra da coluna seguida do número da fileira."
      },
      {
        "type": "text",
        "title": "Registro de movimentos",
        "text": "Somente um cavalo branco se move. Partida b1. Três saltos, sem capturas. Após o primeiro salto, a casa está na coluna c. Após o segundo, o cavalo está na quarta fileira. A última casa é f6."
      },
      {
        "type": "text",
        "title": "Nota do observador",
        "text": "KAI: quadro ou estado registrado. Enumere as três casas de chegada (não inclua b1). Aplique a inscrição e escreva a casa selecionada."
      },
      {
        "type": "image",
        "title": "Tabuleiro",
        "kind": "chess"
      }
    ],
    "fragment": "A4",
    "requires": [
      "L1"
    ],
    "check": "06cbeb5c44f7dde6"
  },
  {
    "id": "L5",
    "title": "Os depoimentos contraditórios",
    "inscription": "ORA NEM VAR; ETH MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Encontre uma atribuição de valores que torne cada declaração coerente com seu próprio valor lógico. Consulte o alfabeto filosófico no acervo.\nInscrição esperada: Cinco bits, na ordem resultante da inscrição.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Declarações",
        "rows": [
          [
            "Declarante",
            "Afirmação"
          ],
          [
            "A",
            "B e C têm valores diferentes."
          ],
          [
            "B",
            "D é falso."
          ],
          [
            "C",
            "A e E são ambos verdadeiros."
          ],
          [
            "D",
            "B e C são falsos."
          ],
          [
            "E",
            "Exatamente dois entre A, B, C, D são verdadeiros."
          ]
        ]
      },
      {
        "type": "text",
        "title": "Condição",
        "text": "Cada valor booleano deve coincidir com o valor da própria afirmação. A Custódia preserva os registros falsos; ORA NEM VAR identifica a classe dos verdadeiros não preservados. Para autenticar o conjunto, escreva TODOS os valores A–E como 1 (verdadeiro) e 0 (falso), inclusive os falsos, e só então aplique ETH MIR à sequência."
      }
    ],
    "fragment": "T3",
    "requires": [
      "L1"
    ],
    "check": "42c5ce4e5acb2e8a",
    "research": {
      "name": "Ars brevis — Ramon Llull",
      "url": "https://quiesramonllull.narpan.net/en/ars-brevis",
      "q": "No alfabeto da primeira figura da Ars brevis, qual letra corresponde à verdade (truth)?",
      "method": "A letra é um rótulo, não uma prova. Assim como a figura combinatória distingue termos, a tabela do recinto distingue o valor de uma afirmação de seu autor.",
      "note": "Uma proposição deve ser testada independentemente de quem a assina.",
      "checks": [
        "cc0c0364c7c154c6",
        "df59e0168cd4e460"
      ],
      "extra": "https://www.quiesramonllull.narpan.net/pt-pt/ars-brevis"
    }
  },
  {
    "id": "L6",
    "title": "A gravura e o espelho",
    "inscription": "KAI 2 VEK; ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique o suporte do monumento histórico, determine qual ponto desconhecido corresponde a ele e recupere suas coordenadas originais.\nInscrição esperada: Duas coordenadas inteiras na ordem y,x.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Referência",
        "text": "Um livro impresso em Veneza em 1499 apresenta a viagem onírica de Polifilo entre arquitetura e inscrições. A placa abaixo é uma recriação geométrica original, não a gravura histórica."
      },
      {
        "type": "table",
        "title": "Calibração das placas",
        "rows": [
          [
            "Ponto",
            "original (x,y)",
            "cópia (u,v)"
          ],
          [
            "O",
            "0,0",
            "2,1"
          ],
          [
            "A",
            "1,0",
            "4,2"
          ],
          [
            "B",
            "0,1",
            "1,3"
          ],
          [
            "P",
            "?",
            "9,8"
          ],
          [
            "Q",
            "?",
            "3,9"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Margem",
        "text": "A mesma transformação afim atua em todos os pontos. KAI seleciona o ponto correspondente à marca do suporte histórico, conforme a conferência de proveniência. A inscrição confirma sua posição ordinal na lista P,Q. Recupere o original desse ponto. ORA MIR inverte a ordem do par. Inscreva y,x."
      }
    ],
    "fragment": "B8",
    "requires": [
      "L1"
    ],
    "check": "85f04e504ec2576e",
    "research": {
      "name": "Hypnerotomachia Poliphili — gravura de 1499",
      "url": "https://echoesofegypt.peabody.yale.edu/hieroglyphs/hypnerotomachia-poliphili",
      "q": "Examine a gravura do monumento na edição veneziana. Qual animal sustenta o obelisco com inscrições?",
      "method": "A gravura distingue o monumento de seu suporte. No instrumento do recinto, a marca do suporte com quatro patas seleciona Q; a marca com duas patas seleciona P. Identifique o suporte histórico antes de aplicar a transformação afim.",
      "note": "Um mesmo objeto pode conservar a forma sob uma transformação de representação.",
      "checks": [
        "d93eb2174ba6478f",
        "d5729104511fcf9c",
        "41b2a10cba6ea76c",
        "6d8f19c9761c0e0b",
        "176ec4df638b3e0b"
      ]
    }
  },
  {
    "id": "L7",
    "title": "A biblioteca sem índice",
    "inscription": "ORA MIR; ETH #2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique os exemplares e reconstrua a ordem das fichas. Confirme a classificação da obra selecionada na fonte de proveniência.\nInscrição esperada: Sobrenome do autor selecionado + número da margem.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Fichas de inventário",
        "rows": [
          [
            "Ficha",
            "data",
            "descrição do exemplar",
            "chave de margem"
          ],
          [
            "B",
            1884,
            "Mundo plano narrado por um quadrado",
            "97"
          ],
          [
            "C",
            1638,
            "Viagem lunar de Domingo Gonsales",
            "41"
          ],
          [
            "A",
            1668,
            "Projeto de linguagem filosófica universal",
            "73"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Índice da Custódia",
        "text": "Identifique os três títulos em catálogos gratuitos. Ordene as fichas pelo ano de publicação, aplique MIR e selecione o segundo item. A inscrição deve conter o sobrenome do autor selecionado e a chave de margem."
      },
      {
        "type": "text",
        "title": "Controle",
        "text": "Não utilize a data de reedições modernas."
      },
      {
        "type": "link",
        "title": "Acervo histórico de línguas",
        "url": "https://en.wikisource.org/wiki/An_Essay_towards_a_Real_Character%2C_and_a_Philosophical_Language"
      }
    ],
    "fragment": "K5",
    "requires": [
      "L1",
      "L2"
    ],
    "check": "59c259a67627702a",
    "research": {
      "name": "Wilkins — organização das categorias",
      "url": "https://aidaneid.github.io/The-Universal-Language-of-John-Wilkins/index.html",
      "q": "Na organização reconstruída das tabelas filosóficas de 1668, quantos gêneros principais (genera) estruturam a classificação?",
      "method": "A classificação identifica a obra da ficha A. Ela organiza conceitos por categorias, em vez de reproduzir a ordem alfabética das palavras.",
      "note": "Uma classificação não é a realidade que classifica.",
      "checks": [
        "89e388a991f2006b",
        "75be2f18976d7ebe",
        "2decd8efb773f901"
      ],
      "extra": "https://publish.iupress.indiana.edu/read/speech-writing-and-sign/section/a057838a-422c-45d2-b23f-ea1d19543405"
    }
  },
  {
    "id": "L8",
    "title": "A demonstração do recinto",
    "inscription": "ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Determine o único percurso dirigido que visita os sete registros. Reúna os identificadores já obtidos no dossiê.\nInscrição esperada: Sete fragmentos completos, cada um com letra e número, na ordem da inscrição."
      },
      {
        "type": "text",
        "title": "Rede de testemunhos",
        "text": "Use os sete fragmentos obtidos neste canal. Identifique cada um pela letra inicial. O caminho dirigido tem as únicas ligações: Q→M, Q→T, M→R, M→B, R→A, T→B, A→T, B→K, K→M. Comece em Q, termine em K e visite cada vértice uma única vez."
      },
      {
        "type": "text",
        "title": "Inscrição",
        "text": "Aplique MIR à sequência de vértices do caminho. Inscreva os sete fragmentos completos do dossiê (letra e número), na ordem resultante. Guarde o selo restaurado."
      },
      {
        "type": "text",
        "title": "Protocolo de autenticação do arquivo",
        "text": "As letras identificam a posição de cada fragmento, mas não autenticam o registro. Consulte os sete fragmentos conquistados no dossiê e escreva cada identificador completo na ordem calculada."
      }
    ],
    "fragment": "L-AXIOMAS",
    "requires": [
      "L1",
      "L2",
      "L3",
      "L4",
      "L5",
      "L6",
      "L7"
    ],
    "check": "b81ce3f551fa0863"
  },
  {
    "id": "V1",
    "title": "O compositor do silêncio",
    "inscription": "THEN #1133; ORA 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Localize os dois limites internos da composição histórica e examine a fita de ensaio nesses instantes. Compare as frequências com o inventário.\nInscrição esperada: Título numérico da obra (minutos e segundos, sem sinais) + etiqueta sonora.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Nota de catálogo",
        "text": "MCMLII. Três movimentos, sem sons intencionais do intérprete. #1133 segundos. Identifique a composição e consulte as durações dos três movimentos da primeira versão registradas no catálogo de obras do compositor, não as durações de uma execução qualquer. THEN indica duração. O numeral #1133 fornece a duração total, não os instantes de transição. Os dois instantes são as somas acumuladas após o primeiro e o segundo movimentos."
      },
      {
        "type": "audio",
        "title": "Fita de ambiente — versão instrumental de teste",
        "mode": "events",
        "duration": 273,
        "events": [
          [
            30,
            330
          ],
          [
            33,
            440
          ],
          [
            173,
            550
          ],
          [
            193,
            660
          ],
          [
            270,
            330
          ],
          [
            272,
            550
          ]
        ],
        "sampleRate": 8000
      },
      {
        "type": "table",
        "title": "Inventário dos sons de referência",
        "rows": [
          [
            "tom Hz",
            "objeto"
          ],
          [
            330,
            "VIDRO"
          ],
          [
            440,
            "PAPEL"
          ],
          [
            550,
            "PORTA"
          ],
          [
            660,
            "RELÓGIO"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "Use apenas os dois limites internos da divisão em movimentos. Aplique VEK às duas etiquetas encontradas em ordem cronológica. Inscreva o título numérico da obra (minutos e segundos) seguido da etiqueta."
      },
      {
        "type": "link",
        "title": "Catálogo de referência — compositores",
        "url": "https://data-johncage.org/pp/John-Cage-Work-Detail.cfm?work_ID=17"
      }
    ],
    "fragment": "H4",
    "requires": [
      "L1"
    ],
    "check": "66659e8e20914c12",
    "research": {
      "name": "Catálogo de John Cage — primeira versão",
      "url": "https://data-johncage.org/pp/John-Cage-Work-Detail.cfm?work_ID=17",
      "q": "Calcule os dois instantes de transição internos a partir das durações dos movimentos da primeira versão. Escreva ambos em segundos, na ordem cronológica, separados por vírgula.",
      "method": "Use esses dois instantes como janelas de escuta na fita original do projeto. Os demais eventos são interferências.",
      "note": "O silêncio escrito não elimina os acontecimentos que ocorrem durante ele.",
      "checks": [
        "aa20e2ca53906a7c"
      ],
      "extra": "https://www.wisemusicclassical.com/work/64859/433--John-Cage/"
    }
  },
  {
    "id": "V2",
    "title": "O cânone do caranguejo",
    "inscription": "SEL MIR; ORA 3 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique o cânone histórico e compare as alturas das duas gravações depois de aplicar a inscrição a B. Use a numeração MIDI, não o valor em Hz.\nInscrição esperada: Número BWV, diferença selecionada, soma das seis diferenças.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Referência indireta",
        "text": "1747. Uma oferta musical. Duas vozes percorrem uma sequência em direções opostas. Identifique o cânone."
      },
      {
        "type": "audio",
        "title": "Voz A",
        "mode": "notes",
        "notes": [
          60,
          62,
          65,
          67,
          71,
          72
        ],
        "step": 0.7
      },
      {
        "type": "audio",
        "title": "Voz B",
        "mode": "notes",
        "notes": [
          74,
          72,
          70,
          69,
          64,
          61
        ],
        "step": 0.7
      },
      {
        "type": "text",
        "title": "Calibração",
        "text": "Cada tom corresponde a um número MIDI. Compare A com B invertida; calcule B−A em cada posição, selecione a terceira diferença e indique também a soma das seis diferenças. Antes dos dois números, inscreva o número BWV da obra pesquisada. Para converter uma frequência em número MIDI, use n = 69 + 12 × log₂(f/440), arredondando ao inteiro mais próximo, ou um afinador que exiba a nota e a oitava (Dó central = MIDI 60)."
      },
      {
        "type": "link",
        "title": "Acervo de música — performance de referência",
        "url": "https://www.bachvereniging.nl/en/bwv/bwv-1079-4"
      }
    ],
    "fragment": "N6",
    "requires": [
      "L1"
    ],
    "check": "738a8dfcf7a04036",
    "research": {
      "name": "Canon a 2 cancrizans — performance All of Bach",
      "url": "https://www.bachvereniging.nl/en/bwv/bwv-1079-4",
      "q": "Assista ou consulte a descrição da execução. Quantas linhas melódicas podem ser executadas simultaneamente quando a única linha escrita é lida nos dois sentidos?",
      "method": "A demonstração do cânone fundamenta a comparação de A e B após a inversão temporal. As duas linhas de laboratório não são trechos da obra de Bach.",
      "note": "Duas leituras podem coexistir sem que uma anule a outra.",
      "checks": [
        "370cabd51aa41871",
        "7f6c80ae1472407c",
        "1216819ca766d8b6",
        "405fa049461658d3",
        "5d4aeaf17ff9b255",
        "d9cbddace91371a4",
        "bf68a2ba3294360a",
        "6b65253fe6344eed",
        "6d03ef002693ecf8"
      ]
    }
  },
  {
    "id": "V3",
    "title": "O instrumento de Kircher",
    "inscription": "SEL #3 VEK; ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique o tratado e seu autor. Meça o par solicitado na gravação, simplifique a razão e aplique a inscrição.\nInscrição esperada: Sobrenome do autor + razão inteira a:b.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Fólio de harmonia",
        "text": "1650. Um jesuíta publicou um tratado universal sobre música. A placa de laboratório compara razões de frequência. Os pares de sons devem ser expressos em razão irredutível (grave:agudo)."
      },
      {
        "type": "audio",
        "title": "Quatro pares",
        "mode": "pairs",
        "pairs": [
          [
            240,
            360
          ],
          [
            300,
            400
          ],
          [
            320,
            400
          ],
          [
            250,
            500
          ]
        ],
        "step": 1.3
      },
      {
        "type": "text",
        "title": "Inscrição",
        "text": "Selecione o terceiro par e inverta a razão. Registre os dois números inteiros, separados por dois-pontos. Anteponha o sobrenome do autor da obra pesquisada."
      },
      {
        "type": "link",
        "title": "Catálogo histórico de música",
        "url": "https://www.e-rara.ch/zut/content/titleinfo/3559236"
      }
    ],
    "fragment": "F2",
    "requires": [
      "L1"
    ],
    "check": "30691594cddad3aa",
    "research": {
      "name": "Musurgia universalis — exemplar Wellcome",
      "url": "https://wellcomecollection.org/works/nu5fhxgj",
      "q": "Localize a folha de rosto (ou o título latino integral no catálogo). Quantos livros o título declara que compõem o tratado? Converta a indicação romana em decimal. Não conte os volumes físicos.",
      "method": "A distinção entre livros e volumes serve de controle para não confundir a divisão lógica de um tratado com seu suporte. Aplique VEK ao par de sons, não às frequências isoladas.",
      "note": "A estrutura de um registro é distinta da quantidade de objetos que o contêm.",
      "checks": [
        "1beb2a448e88b7a6",
        "5e0f1f2859b13f00",
        "3f3d0c74d99c8cf4"
      ],
      "extra": "https://www.e-rara.ch/zut/content/titleinfo/3559236"
    }
  },
  {
    "id": "V4",
    "title": "A voz que nunca falou",
    "inscription": "SEL MIR; SEL 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Ouça a sequência de palavras (ou consulte a transcrição). Compare as formas com os cartões e aplique a inscrição à ordem original.\nInscrição esperada: Uma palavra em português, com o plural quando indicado."
      },
      {
        "type": "table",
        "title": "Cartões do fonetista",
        "rows": [
          [
            "cartão",
            "resultado da observação"
          ],
          [
            "VEL",
            "uma luz"
          ],
          [
            "VELEN",
            "várias luzes"
          ],
          [
            "MOREN",
            "várias sombras"
          ],
          [
            "MOR",
            "uma sombra"
          ],
          [
            "NER",
            "silêncio"
          ]
        ]
      },
      {
        "type": "speech",
        "title": "Amostra fonética",
        "words": [
          "mor",
          "velen",
          "ner",
          "moren",
          "vel"
        ]
      },
      {
        "type": "text",
        "title": "Nota",
        "text": "O sufixo muda a quantidade. A amostra é uma sequência de cinco palavras faladas. Inverta a sequência, selecione a segunda palavra e indique seu significado em português."
      }
    ],
    "fragment": "P7",
    "requires": [
      "L1"
    ],
    "check": "7c76b97efa8ea3d4"
  },
  {
    "id": "V5",
    "title": "A terceira gravação",
    "inscription": "SEL FAL; ORA 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Recupere o sinal adicional cancelando a base comum das duas fitas. Identifique a frequência da janela solicitada e seu código no inventário.\nInscrição esperada: Código decimal + frequência em Hz, sem unidade."
      },
      {
        "type": "text",
        "title": "Calibração",
        "text": "FAL inverte a polaridade, não a ordem das amostras. A + FAL(A) produz zero. Dois registros têm a mesma base sonora, porém apenas um recebeu informação adicional."
      },
      {
        "type": "audio",
        "title": "Fita A / B",
        "mode": "difference",
        "secret": [
          510,
          680,
          850,
          1020
        ],
        "step": 0.8
      },
      {
        "type": "table",
        "title": "Tabela de conversão",
        "rows": [
          [
            "Hz",
            "código"
          ],
          [
            510,
            "17"
          ],
          [
            680,
            "29"
          ],
          [
            850,
            "43"
          ],
          [
            1020,
            "61"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Inscrição",
        "text": "Cancele o som comum de A e B; numere as quatro janelas. Selecionar a segunda janela identifica um código. Registre o código e a frequência. Em um editor de áudio, importe A e B, alinhe o início das duas e inverta a polaridade de B antes de somar. Não inverta a ordem temporal. As quatro janelas têm a mesma duração."
      }
    ],
    "fragment": "D9",
    "requires": [
      "L1",
      "V2"
    ],
    "check": "9fc7e14ea5def83e"
  },
  {
    "id": "V6",
    "title": "A fita fora de velocidade",
    "inscription": "SEL #3 VEK; ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Selecione a janela pedida. Identifique as frequências do piloto e da informação e desfaça a alteração de velocidade nas duas.\nInscrição esperada: Frequência corrigida da informação, frequência corrigida do piloto."
      },
      {
        "type": "text",
        "title": "Calibração do recinto",
        "text": "Cada janela contém um piloto que deveria ser 200 Hz e uma nota de informação. A velocidade altera as duas frequências pelo mesmo fator. Reconstrua os valores antes da alteração. Em cada par, o tom de menor frequência é o piloto; o maior é a informação."
      },
      {
        "type": "audio",
        "title": "Fita variável",
        "mode": "pairs",
        "pairs": [
          [
            250,
            625
          ],
          [
            160,
            480
          ],
          [
            300,
            1050
          ],
          [
            220,
            770
          ]
        ],
        "step": 1.5
      },
      {
        "type": "text",
        "title": "Inscrição",
        "text": "Selecione a terceira janela. Informe a frequência corrigida da nota de informação e a do piloto, nesta ordem invertida em relação ao par original."
      }
    ],
    "fragment": "S1",
    "requires": [
      "L1",
      "V3"
    ],
    "check": "f63b2e7c59d4abba"
  },
  {
    "id": "V7",
    "title": "A mensagem sem palavras",
    "inscription": "SEL MIR; ETH #3 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Investigue a função das vozes da obra histórica. Na fita do projeto, associe os seis sons às categorias e aplique a inscrição.\nInscrição esperada: Nome da categoria + total de ocorrências dessa categoria na fita original.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Registro semântico",
        "rows": [
          [
            "sinal (Hz)",
            "categoria"
          ],
          [
            300,
            "objeto"
          ],
          [
            450,
            "ação"
          ],
          [
            600,
            "lugar"
          ],
          [
            750,
            "qualificador"
          ]
        ]
      },
      {
        "type": "audio",
        "title": "Registro ambiente de teste",
        "mode": "notesHz",
        "notes": [
          300,
          450,
          600,
          750,
          450,
          300
        ],
        "step": 0.6
      },
      {
        "type": "text",
        "title": "Nota de sintaxe",
        "text": "Cada evento tem uma categoria; ORA (registro) guarda uma sequência. Aplique a inscrição. Responda com a categoria selecionada e quantas vezes ela aparece na gravação inteira."
      }
    ],
    "fragment": "J8",
    "requires": [
      "L1",
      "V3"
    ],
    "check": "073a159050565e62",
    "research": {
      "name": "Atalanta fugiens — edição digital Furnace and Fugue",
      "url": "https://furnaceandfugue.org/atalanta-fugiens/emblem01.html",
      "extra": "https://atalantachf.omeka.net/exhibits/show/about/sectiontwo/secondpage",
      "q": "Na edição musical, examine as três vozes da fuga I. A terceira voz tem o nome Pomum objectum na descrição do acervo histórico. Qual objeto do mito de Atalanta esse nome representa? Ouça a fuga e acompanhe as linhas na partitura, se disponível.",
      "method": "O emblema combina palavra, imagem e vozes independentes. Ouça as três linhas se a edição carregar; na fita de laboratório, classifique cada frequência por sua função antes de inverter a sequência.",
      "note": "O sentido nasce da relação entre vozes, não do isolamento de uma delas.",
      "checks": [
        "7936056b79cda5e1",
        "620de2dfae86a723",
        "49637d91fb197b19",
        "2b8d5fc3d555ff99",
        "997bcbcc2ce232e4",
        "f8411d670b7fa1c1",
        "1e64faac0332cd98",
        "a9cf8e84d168a424"
      ]
    }
  },
  {
    "id": "V8",
    "title": "A composição restituída",
    "inscription": "SEL MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Monte a ordem de execução dos sete fragmentos pelas relações de precedência. Aplique a inscrição e consulte o dossiê.\nInscrição esperada: Sete fragmentos completos com letra e número."
      },
      {
        "type": "text",
        "title": "Partitura de montagem",
        "text": "Sete fragmentos do dossiê têm letras identificadoras. A ordem de execução segue os intervalos: H precede N imediatamente; F precede P imediatamente; D precede S imediatamente; N precede F; P precede D; J encerra a execução."
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "Determine a única ordem cronológica das sete letras e aplique MIR. Inscreva os sete fragmentos completos do dossiê (letra e número), na ordem resultante."
      },
      {
        "type": "text",
        "title": "Protocolo de autenticação do arquivo",
        "text": "As letras identificam a posição de cada fragmento, mas não autenticam o registro. Consulte os sete fragmentos conquistados no dossiê e escreva cada identificador completo na ordem calculada."
      }
    ],
    "fragment": "V-RESSOAR",
    "requires": [
      "V1",
      "V2",
      "V3",
      "V4",
      "V5",
      "V6",
      "V7"
    ],
    "check": "46e33b85fc9f1b21"
  },
  {
    "id": "M1",
    "title": "A imagem oblíqua",
    "inscription": "KAI 2 VEK; ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Deduza a transformação geométrica usando os três pontos conhecidos. Inverta a transformação do ponto selecionado.\nInscrição esperada: Duas coordenadas inteiras na ordem indicada."
      },
      {
        "type": "image",
        "title": "Placa oblíqua",
        "kind": "shear"
      },
      {
        "type": "table",
        "title": "Régua do impressor",
        "rows": [
          [
            "ponto",
            "original",
            "impresso"
          ],
          [
            "O",
            "0,0",
            "1,2"
          ],
          [
            "A",
            "1,0",
            "3,2"
          ],
          [
            "B",
            "0,1",
            "2,3"
          ],
          [
            "P",
            "?",
            "10,5"
          ],
          [
            "Q",
            "?",
            "12,7"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "A regra afim é fixa. KAI seleciona a segunda coordenada desconhecida. Recupere a coordenada original e inverta o par."
      }
    ],
    "fragment": "C6",
    "requires": [
      "L1"
    ],
    "check": "86e1455997d457a5"
  },
  {
    "id": "M2",
    "title": "O arquivo dentro do arquivo",
    "inscription": "ETH MIR; ETH #1 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Descubra o que o arquivo de imagem conserva além da superfície, usando a comparação com o palimpsesto. Leia os arquivos internos.\nInscrição esperada: Palavra selecionada + quantidade de arquivos internos.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "nested",
        "title": "Impressão 02 — arquivo original"
      },
      {
        "type": "text",
        "title": "Nota do inventário",
        "text": "Um suporte pode conservar mais do que a imagem exibida. O índice interno fornece uma nova instrução, além de três palavras de controle. Inscreva a palavra resultante e o número de arquivos do índice interno."
      }
    ],
    "fragment": "E1",
    "requires": [
      "L1",
      "M1"
    ],
    "check": "5bd5928719cfd977",
    "research": {
      "name": "Palimpsesto de Arquimedes — projeto de recuperação",
      "url": "https://archimedespalimpsest.org/about/",
      "q": "O que foi escrito na camada superior do manuscrito reaproveitado no século XIII? Identifique o gênero do livro, em português ou inglês.",
      "method": "A nova escrita não destruiu todo o conteúdo anterior. Se a camada superior do manuscrito histórico é um registro litúrgico, examine a estrutura do arquivo depois da imagem; se é um tratado de geometria, examine apenas a região desenhada. A conferência determina qual procedimento usar.",
      "note": "Uma revisão não elimina necessariamente o testemunho subjacente.",
      "checks": [
        "1297ea1e51965812",
        "828ac6d12db245cd",
        "bbd85c7f2f46faef",
        "026caff903dbaadd",
        "f52311354b9dda4f",
        "dd3d7d0dac6fc0dd"
      ],
      "extra": "https://mith.umd.edu/research/archimedes-palimpsest/"
    }
  },
  {
    "id": "M3",
    "title": "A escala recursiva",
    "inscription": "KAI MIR; KAI 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Compare cada bloco com o bloco superior esquerdo. Localize as três células diferentes e aplique a inscrição à lista de coordenadas.\nInscrição esperada: Uma coordenada global na ordem linha,coluna, começando em 1."
      },
      {
        "type": "image",
        "title": "Placa de repetição",
        "kind": "recursive"
      },
      {
        "type": "text",
        "title": "Margem",
        "text": "Cada bloco 3×3 segue a mesma matriz, exceto três células de impressão. Compare cada bloco com o bloco superior esquerdo, que está correto. Registre as anomalias em ordem de leitura por bloco, com coordenadas globais (linha,coluna, começando em 1). Aplique a inscrição e informe a coordenada."
      }
    ],
    "fragment": "U4",
    "requires": [
      "L1"
    ],
    "check": "8be14d3844f193fa"
  },
  {
    "id": "M4",
    "title": "O documento que não existe",
    "inscription": "KAI 2 VEK; ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique o formato do arquivo baixado e examine as dimensões e posições dos retângulos. Selecione a forma pedida.\nInscrição esperada: Altura, largura, y, x (quatro inteiros)."
      },
      {
        "type": "file",
        "title": "Impressão sem extensão",
        "name": "forma.dat",
        "text": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\"><rect width=\"300\" height=\"180\" fill=\"#111\"/><g fill=\"none\" stroke=\"white\" stroke-width=\"2\"><rect x=\"20\" y=\"20\" width=\"40\" height=\"30\"/><rect x=\"140\" y=\"70\" width=\"40\" height=\"30\"/><rect x=\"240\" y=\"130\" width=\"40\" height=\"30\"/></g></svg>"
      },
      {
        "type": "text",
        "title": "Placa de referência",
        "text": "Há três retângulos na impressão. Ordene pelos valores crescentes de x da borda esquerda. Selecione o segundo, informe (altura,largura) e as coordenadas invertidas (y,x) do canto superior esquerdo."
      },
      {
        "type": "text",
        "title": "Nota",
        "text": "Não execute o arquivo. Reconheça seu formato textual, abra-o como texto ou renomeie a cópia para .svg para visualizar."
      }
    ],
    "fragment": "I7",
    "requires": [
      "L1"
    ],
    "check": "3ff6ce30824a9cd2"
  },
  {
    "id": "M5",
    "title": "As cores que se anulam",
    "inscription": "ORA MIR; ETH 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Deduza a transformação de cor pelas três amostras unitárias. Calcule as saídas de P e Q e aplique a inscrição.\nInscrição esperada: Três inteiros na ordem X,Y,Z."
      },
      {
        "type": "table",
        "title": "Aferição RGB",
        "rows": [
          [
            "amostra",
            "entrada (R,G,B)",
            "saída (X,Y,Z)"
          ],
          [
            "A",
            "1,0,0",
            "1,1,0"
          ],
          [
            "B",
            "0,1,0",
            "1,0,1"
          ],
          [
            "C",
            "0,0,1",
            "0,1,1"
          ],
          [
            "P",
            "40,70,20",
            "?"
          ],
          [
            "Q",
            "15,80,30",
            "?"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "A transformação é linear, sem deslocamento. Calcule a saída de P e Q; inverta a ordem da lista de resultados; selecione a segunda tripla. Inscreva X,Y,Z."
      }
    ],
    "fragment": "G3",
    "requires": [
      "L1",
      "M1"
    ],
    "check": "b68a82825ec1cfe0"
  },
  {
    "id": "M6",
    "title": "A fotografia de Fourier",
    "inscription": "KAI MIR; KAI 1 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Conte as repetições da imagem nos dois eixos (ou use Fourier). Aplique a inscrição e calcule o período espacial do padrão selecionado.\nInscrição esperada: Número de ciclos, período em pixels."
      },
      {
        "type": "image",
        "title": "Impressão periódica",
        "kind": "fourier"
      },
      {
        "type": "text",
        "title": "Nota técnica",
        "text": "A imagem de 240×240 possui exatamente dois padrões senoidais: um varia apenas na horizontal, outro apenas na vertical. Conte ciclos completos ao longo de cada eixo ou use a transformada de Fourier. A ordem original é (horizontal, vertical). Aplique a inscrição e escreva o número selecionado e o período espacial em pixels."
      }
    ],
    "fragment": "O5",
    "requires": [
      "L1"
    ],
    "check": "cb97cdc4ed156a10"
  },
  {
    "id": "M7",
    "title": "O manuscrito em doze folhas",
    "inscription": "ORA MIR; ETH #4 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Examine o fólio histórico para confirmar sua proveniência. Reconstrua a ordem das doze folhas do inventário pela ligação entre as bordas.\nInscrição esperada: Margem selecionada + número da folha, sem o prefixo F.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Inventário de bordas",
        "rows": [
          [
            "folha",
            "marca de entrada",
            "marca de saída",
            "margem"
          ],
          [
            "F18",
            "H",
            "I",
            "SI"
          ],
          [
            "F11",
            "A",
            "B",
            "RA"
          ],
          [
            "F21",
            "K",
            "L",
            "TE"
          ],
          [
            "F14",
            "D",
            "E",
            "MI"
          ],
          [
            "F12",
            "B",
            "C",
            "DO"
          ],
          [
            "F19",
            "I",
            "J",
            "NO"
          ],
          [
            "F16",
            "F",
            "G",
            "SOL"
          ],
          [
            "F22",
            "L",
            "M",
            "LU"
          ],
          [
            "F15",
            "E",
            "F",
            "FA"
          ],
          [
            "F20",
            "J",
            "K",
            "VA"
          ],
          [
            "F13",
            "C",
            "D",
            "RE"
          ],
          [
            "F17",
            "G",
            "H",
            "LA"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Nota do encadernador",
        "text": "Comece pela folha cuja marca de entrada não aparece como saída de nenhuma outra folha. A saída de cada folha deve corresponder à entrada da seguinte. Reconstrua a ordem completa, inverta a lista de folhas e selecione a quarta; informe sua margem e o número identificador sem o prefixo F."
      }
    ],
    "fragment": "Y2",
    "requires": [
      "L1",
      "M3"
    ],
    "check": "b6259e38f2978696",
    "research": {
      "name": "Manuscrito Voynich — f70v2",
      "url": "https://www.jasondavies.com/voynich/f70v2_f70v1/",
      "extra": "https://www.voynich.nu/q10/",
      "q": "Na parte f70v2, observe o centro do diagrama circular. Qual signo zodiacal é representado pelos dois animais aquáticos?",
      "method": "O diagrama permite reconhecer uma seção por imagem sem supor que a escrita foi decifrada. No inventário do encadernador, reconstrua a posição das folhas por marcas de borda, não por uma tradução inventada.",
      "note": "Identificar a posição de um documento não autoriza inventar seu conteúdo.",
      "checks": [
        "6faa043f02da756d",
        "9cd003d4a9874d3c",
        "299a05885f5f0c74",
        "251752089d0e3152"
      ]
    }
  },
  {
    "id": "M8",
    "title": "A placa das ausências",
    "inscription": "ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Reconstrua a ordem dos sete fragmentos pelas relações de posição. Aplique a inscrição e recupere os identificadores no dossiê.\nInscrição esperada: Sete fragmentos completos com letra e número."
      },
      {
        "type": "text",
        "title": "Matriz de proveniência",
        "text": "Use as letras dos sete fragmentos do canal. A montagem obedece a uma ordem geométrica: C é o extremo esquerdo, Y o direito; E fica imediatamente à direita de C, U imediatamente à direita de E, I entre U e G (adjacente a ambos), O entre G e Y (adjacente a ambos)."
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "Reconstitua a sequência e aplique a inscrição. Inscreva os sete fragmentos completos do dossiê (letra e número), na ordem resultante."
      },
      {
        "type": "text",
        "title": "Protocolo de autenticação do arquivo",
        "text": "As letras identificam a posição de cada fragmento, mas não autenticam o registro. Consulte os sete fragmentos conquistados no dossiê e escreva cada identificador completo na ordem calculada."
      }
    ],
    "fragment": "M-REFLEXO",
    "requires": [
      "M1",
      "M2",
      "M3",
      "M4",
      "M5",
      "M6",
      "M7"
    ],
    "check": "299573f29e152bec"
  },
  {
    "id": "C1",
    "title": "A viagem impossível",
    "inscription": "KAI MIR; ETH 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique a obra de 1904, examine seu episódio de viagem ao Sol e use a fórmula para encontrar três quadros da fita de ensaio. Aplique a inscrição à lista.\nInscrição esperada: Sobrenome do diretor + objeto selecionado + ano do filme.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Cartão cinematográfico",
        "text": "1904. Um cineasta francês filmou viajantes em um veículo que chega ao Sol. Identifique o título; a fita abaixo é uma reconstrução esquemática do projeto, não o filme de época."
      },
      {
        "type": "frames",
        "title": "Fita de ensaio — quadros identificáveis",
        "frames": [
          [
            5,
            "relógio"
          ],
          [
            12,
            "locomotiva"
          ],
          [
            19,
            "montanha"
          ],
          [
            26,
            "sol"
          ],
          [
            33,
            "submarino"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "Use os instantes t=7n+5 para n=1,2,3. Colete o objeto de cada quadro, aplique a inscrição e escreva o objeto selecionado seguido do ano do filme. Antes do objeto, inscreva o sobrenome do diretor da obra."
      },
      {
        "type": "link",
        "title": "Registro cinematográfico — acervo",
        "url": "https://www.silentera.com/PSFL/data/V/VoyageATraversLImpossi1904.html"
      }
    ],
    "fragment": "Z4",
    "requires": [
      "L1"
    ],
    "check": "1a7ba4e80e4bbc4e",
    "research": {
      "name": "Le Voyage à travers l'impossible — filme de 1904",
      "url": "https://commons.wikimedia.org/wiki/File:Le_Voyage_%C3%A0_travers_l%27impossible_%28Georges_M%C3%A9li%C3%A8s%2C_1904%29.webm",
      "extra": "https://grimh.org/index.php?Itemid=713&id=7042&lang=fr&layout=edit&option=com_content&view=article",
      "q": "No episódio da chegada ao Sol, que meio de transporte conduz a expedição? Observe o filme ou consulte o registro cinematográfico.",
      "method": "Identifique a sequência de viagem antes de consultar os quadros de ensaio. Os tempos da tabela são marcas de uma reconstrução ficcional, não timestamps do filme real.",
      "note": "Uma reconstrução precisa declarar de que fonte se separa.",
      "checks": [
        "77f2a5ad1db9df85",
        "40d0361561779d01",
        "2393a209a0bdd66f",
        "7715bb84d0f3c9fc",
        "7315b538c6291108",
        "75f16ba35c700f95",
        "11f3e83354adeb61",
        "630ae326df8bb016",
        "e7dbffd3cae84bf9"
      ]
    }
  },
  {
    "id": "C2",
    "title": "O astrônomo que nunca existiu",
    "inscription": "KAI MIR; KAI 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Use o catálogo histórico para determinar a norma de distância. Calcule o deslocamento dos pontos alterados e aplique a inscrição à ordem crescente.\nInscrição esperada: Letra da estrela selecionada + magnitude do deslocamento.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Catálogo sintético de calibração",
        "rows": [
          [
            "estrela",
            "referência (x,y)",
            "manuscrito (x,y)"
          ],
          [
            "A",
            "1,4",
            "1,4"
          ],
          [
            "B",
            "3,8",
            "4,8"
          ],
          [
            "C",
            "5,2",
            "5,2"
          ],
          [
            "D",
            "7,6",
            "7,9"
          ],
          [
            "E",
            "9,3",
            "11,3"
          ],
          [
            "F",
            "11,5",
            "11,5"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Nota do cartógrafo",
        "text": "O catálogo é uma simulação geométrica, não uma carta celeste real. Identifique estrelas deslocadas e ordene pelo deslocamento crescente, usando a norma indicada pela conferência de proveniência. Aplique a inscrição e escreva a letra selecionada seguida da magnitude do deslocamento."
      }
    ],
    "fragment": "W8",
    "requires": [
      "L1",
      "M1"
    ],
    "check": "04cbe836b4c7c878",
    "research": {
      "name": "Catálogo estelar de Ptolomeu — Universidade de Michigan",
      "url": "https://www.early-astronomy-um.org/ancient_ptolemy.php",
      "q": "Na descrição das colunas do catálogo de estrelas, qual número indica as estrelas menos brilhantes na escala de magnitude de Ptolomeu?",
      "method": "O catálogo histórico usa magnitude de brilho; a tabela do recinto usa magnitude de deslocamento. Se a escala histórica termina em número par, use a norma euclidiana; se ímpar, use a soma das diferenças absolutas. Registre o limite histórico e aplique a norma correta.",
      "note": "A unidade e o critério de uma medida precisam permanecer explícitos.",
      "checks": [
        "330ca5890fd95f7d",
        "655529f526e1e74b",
        "4d0a838b8618fb6d"
      ]
    }
  },
  {
    "id": "C3",
    "title": "Ordinary Recordings",
    "inscription": "KAI MIR; ETH #3 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Converta os seis tempos para decimal. Nos quadros correspondentes, selecione episódios com número primo e aplique a inscrição aos objetos.\nInscrição esperada: Objeto selecionado + seu instante em segundos, na fita original."
      },
      {
        "type": "frames",
        "title": "Seis registros domésticos — storyboard",
        "frames": [
          [
            4,
            "01 / copo"
          ],
          [
            9,
            "02 / chave"
          ],
          [
            14,
            "03 / livro"
          ],
          [
            19,
            "04 / janela"
          ],
          [
            24,
            "05 / lâmpada"
          ],
          [
            29,
            "06 / caixa"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Índice",
        "text": "Os tempos são #4, #13, #22, #31, #40, #45. Converta de base 6. A Custódia guarda apenas os eventos cujo número de episódio é primo. Aplique a inscrição à lista dos objetos restantes. Inscreva o objeto e o segundo em decimal. O ordinal primo refere-se ao número do episódio (01 a 06), não ao segundo em que aparece. Após selecionar o objeto, conserve seu segundo original."
      }
    ],
    "fragment": "X1",
    "requires": [
      "L1",
      "C1"
    ],
    "check": "3fee33df268d2d5b"
  },
  {
    "id": "C4",
    "title": "O viajante lunar",
    "inscription": "ORA MIR; ETH 1 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique o autor real da obra, confirme o epíteto do narrador e calcule as horas de chegada. Aplique a inscrição à sequência cronológica.\nInscrição esperada: Sobrenome do autor + letra do segmento + hora de chegada (HHMM).\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Ficha bibliográfica",
        "text": "1638. Um viajante chamado Domingo Gonsales sobe em direção à Lua com auxílio de aves. Identifique a obra; o diário a seguir é fictício."
      },
      {
        "type": "table",
        "title": "Diário de viagem",
        "rows": [
          [
            "segmento",
            "distância",
            "velocidade",
            "hora de partida"
          ],
          [
            "A",
            "90",
            "30",
            "06:00"
          ],
          [
            "B",
            "120",
            "40",
            "10:00"
          ],
          [
            "C",
            "144",
            "36",
            "14:00"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "As unidades são km e km/h. Calcule os horários de chegada; ordene pelo tempo de chegada crescente. Aplique a inscrição. Registre o segmento e o horário de chegada. Anteponha o sobrenome do autor real da obra, não o nome do narrador."
      },
      {
        "type": "link",
        "title": "Ficha de biblioteca",
        "url": "https://catalog.folger.edu/record/68197"
      }
    ],
    "fragment": "L7",
    "requires": [
      "L1"
    ],
    "check": "adebf32f1e85a469",
    "research": {
      "name": "The Man in the Moone — edição de 1638",
      "url": "https://catalog.folger.edu/record/68197",
      "extra": "https://sf-encyclopedia.com/entry/godwin_francis",
      "q": "Na ficha da edição original, o narrador Domingo Gonsales recebe um epíteto inglês depois do nome. Transcreva esse epíteto, sem o artigo inicial se preferir.",
      "method": "O nome impresso do narrador não é a autoria real. Identifique o autor e calcule a chegada a partir da tabela do recinto.",
      "note": "A identidade apresentada por uma voz não basta para identificar seu autor.",
      "checks": [
        "e10b9749a6cdf97b",
        "8a4637a2ec6e9b76"
      ]
    }
  },
  {
    "id": "C5",
    "title": "O episódio inexistente",
    "inscription": "ORA MIR; ETH 2 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Encontre o episódio ausente reconstruindo as duas sequências quadráticas. Aplique a inscrição ao par e calcule também a soma.\nInscrição esperada: Elemento selecionado, soma das duas medidas."
      },
      {
        "type": "table",
        "title": "Fichário de episódios",
        "rows": [
          [
            "episódio",
            "duração (segundos)",
            "índice editorial"
          ],
          [
            "1",
            35,
            11
          ],
          [
            "2",
            42,
            17
          ],
          [
            "3",
            51,
            25
          ],
          [
            "5",
            75,
            47
          ],
          [
            "6",
            90,
            61
          ]
        ]
      },
      {
        "type": "text",
        "title": "Controle",
        "text": "Cada coluna numérica é um polinômio de grau dois no número do episódio. Calcule os dados ausentes do episódio 4, formando (duração, índice). Aplique a inscrição e informe o elemento selecionado e a soma dos dois valores."
      }
    ],
    "fragment": "B6",
    "requires": [
      "L1",
      "C3"
    ],
    "check": "dd8257ada337d661"
  },
  {
    "id": "C6",
    "title": "O mapa de duas épocas",
    "inscription": "KAI MIR; KAI 1 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Compare os mapas históricos e descubra o nome omitido. Use os marcos comuns dos mapas fictícios para obter a transformação e a posição do arquivo.\nInscrição esperada: Coordenada selecionada, fator de escala.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "table",
        "title": "Mapa de referência A — fictício",
        "rows": [
          [
            "marco",
            "x",
            "y"
          ],
          [
            "torre",
            0,
            0
          ],
          [
            "ponte",
            4,
            0
          ],
          [
            "poço",
            0,
            3
          ],
          [
            "arquivo",
            5,
            6
          ]
        ]
      },
      {
        "type": "table",
        "title": "Mapa B — fictício",
        "rows": [
          [
            "marco",
            "u",
            "v"
          ],
          [
            "torre",
            10,
            20
          ],
          [
            "ponte",
            18,
            20
          ],
          [
            "poço",
            10,
            26
          ],
          [
            "arquivo",
            "?",
            "?"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "Mapas usam a mesma orientação e uma escala uniforme. Calcule a posição do arquivo no mapa B; aplique MIR ao par (u,v) e selecione a primeira coordenada. Inscreva essa coordenada e o fator de escala."
      }
    ],
    "fragment": "A9",
    "requires": [
      "L1",
      "M1"
    ],
    "check": "3b4b644651a758ec",
    "research": {
      "name": "Waldseemüller — mapas de 1507 e 1516",
      "url": "https://www.loc.gov/exhibits/exploring-the-early-americas/documenting-new-knowledge.html",
      "extra": "https://www.loc.gov/exhibits/exploring-the-early-americas/interactives/waldseemuller-maps/worldmap1507/index.html",
      "q": "Qual nome geográfico registrado no mapa de 1507 deixa de aparecer no mapa de 1516, segundo a comparação da Library of Congress?",
      "method": "Uma alteração de legenda não prova alteração do território. Nos mapas sintéticos, reconstrua a coordenada pela escala dos marcos comuns, não pelos nomes.",
      "note": "Uma versão revisada pode omitir um nome sem eliminar a realidade anterior.",
      "checks": [
        "23d262eba27d63eb"
      ]
    }
  },
  {
    "id": "C7",
    "title": "O cinema esquecido",
    "inscription": "KAI MIR; ETH 1 VEK",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Identifique a produtora do filme e consulte a descrição da sequência final. Compare os quadros das duas versões do ensaio e aplique a inscrição.\nInscrição esperada: Produtora original + objeto selecionado + ano do filme.\nConfirme também a observação no campo separado de proveniência."
      },
      {
        "type": "text",
        "title": "Ficha de cinema",
        "text": "1908. Filme mudo sobre uma mão artificial que age por conta própria. Identifique a obra. O material abaixo é um storyboard autoral de comparação, não os fotogramas históricos."
      },
      {
        "type": "frames",
        "title": "Versão A",
        "frames": [
          [
            3,
            "luva"
          ],
          [
            8,
            "anel"
          ],
          [
            13,
            "bengala"
          ],
          [
            18,
            "relógio"
          ]
        ]
      },
      {
        "type": "frames",
        "title": "Versão B",
        "frames": [
          [
            3,
            "luva"
          ],
          [
            8,
            "chave"
          ],
          [
            13,
            "bengala"
          ],
          [
            18,
            "caixa"
          ]
        ]
      },
      {
        "type": "text",
        "title": "Registro",
        "text": "Use somente os quadros em que os objetos diferem. Ordene pelo instante em segundos, do menor ao maior. Leia os objetos da versão B, aplique a inscrição e registre o último objeto divergente acompanhado do ano da obra. Anteponha o nome da produtora original do filme histórico."
      },
      {
        "type": "link",
        "title": "Catálogo de preservação cinematográfica",
        "url": "https://www.filmpreservation.org/preserved-films/screening-room/t1-the-thieving-hand-1908"
      }
    ],
    "fragment": "F3",
    "requires": [
      "L1",
      "C1"
    ],
    "check": "11307c15ff51d0a3",
    "research": {
      "name": "The Thieving Hand — cópia sobrevivente de 1908",
      "url": "https://www.filmpreservation.org/preserved-films/screening-room/t1-the-thieving-hand-1908",
      "q": "Na sequência final descrita pela fundação de preservação (a cópia sobrevivente perdeu os últimos fotogramas), em que lugar o braço artificial retorna ao dono anterior? Veja o filme e consulte a descrição de preservação.",
      "method": "O filme separa o agente aparente do objeto que age. Compare as versões A e B do storyboard do recinto; não atribua a diferença ao personagem sem examinar os quadros.",
      "note": "A presença de um instrumento numa cena não identifica quem o controla.",
      "checks": [
        "5feafa53a15661c1",
        "693004aec02dc39c",
        "e8d1a21786d1c3cf",
        "da4c3ec493cb7ae8",
        "7edc2096a4afa56a",
        "55a0c4ce5ff02f90",
        "f67ee571c3512bcd",
        "5121db90802cd5e6",
        "bbba4aca679b0822",
        "1619582d9f2f2763",
        "3b1d9a29e7cad545",
        "b6fa41a9dbc29507",
        "2f2278fbcb1d6c87"
      ],
      "extra": "https://www.co.silentera.com/PSFL/data/T/ThievingHand1908.html"
    }
  },
  {
    "id": "C8",
    "title": "A cronologia adulterada",
    "inscription": "ORA MIR",
    "blocks": [
      {
        "type": "text",
        "title": "PROTOCOLO DE RESTITUIÇÃO",
        "text": "Reconstrua a cronologia única pelas relações de precedência. Aplique a inscrição e consulte o dossiê.\nInscrição esperada: Sete fragmentos completos com letra e número."
      },
      {
        "type": "text",
        "title": "Ata de sete registros",
        "text": "Use as letras dos fragmentos deste canal. Z antecede W; X vem imediatamente depois de W; L antecede B; A vem imediatamente depois de B; F encerra; X antecede L; Z abre."
      },
      {
        "type": "text",
        "title": "Inscrição",
        "text": "Organize a cronologia sem lacunas e aplique MIR. Registre os sete fragmentos completos, com letras e números, na sequência resultante."
      },
      {
        "type": "text",
        "title": "Protocolo de autenticação do arquivo",
        "text": "As letras identificam a posição de cada fragmento, mas não autenticam o registro. Consulte os sete fragmentos conquistados no dossiê e escreva cada identificador completo na ordem calculada."
      }
    ],
    "fragment": "C-ORBITAL",
    "requires": [
      "C1",
      "C2",
      "C3",
      "C4",
      "C5",
      "C6",
      "C7"
    ],
    "check": "c59f0313cc19c52d"
  }
];
