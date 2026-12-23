# Three.js Pro

Skill para orientar o ChatGPT e CLaude Code na criação e no aprimoramento de experiências web 3D com Three.js. Reúne critérios de direção de arte, animação, renderização, interação e desempenho, além de uma demonstração interativa.

## ChatGPT

## O que a skill faz

Ao receber um pedido de projeto 3D, a skill orienta o assistente a examinar o projeto existente, escolher técnicas compatíveis com a versão instalada e implementar uma cena com composição e movimento coerentes. Também orienta a verificar o resultado em diferentes tamanhos de tela e a considerar acessibilidade.

As instruções ajudam a produzir código e decisões de projeto. A qualidade final depende dos recursos disponíveis, da execução e dos testes no navegador. A skill não instala Three.js automaticamente no seu computador e não contém uma implementação de todos os efeitos possíveis.

## Características e funcionalidades

### Direção visual e materiais

- Planejamento de câmera, enquadramento, paleta e iluminação para apresentar produtos e ambientes.
- Materiais físicos com metalness, roughness, clearcoat, transmissão e iridescência, conforme o efeito desejado.
- Iluminação de estúdio, sombras e mapas de ambiente para reflexos. Materiais brilhantes se beneficiam de um ambiente adequado.

### Animação

- Rotação e deslocamento contínuos com tempo de quadro, para reduzir diferenças entre taxas de atualização.
- Transições suaves por interpolação e controle do ritmo.
- Orientação para modelos glTF com clipes e AnimationMixer.
- Ondas procedurais e partículas para fundos e efeitos de energia.
- Interação com câmera orbital e orientação para seleção com Raycaster.

### Efeitos e renderização

- Bloom e outros efeitos de pós-processamento, com atenção à ordem dos passes e à conversão de cor.
- Shaders GLSL para materiais personalizados no WebGL.
- Orientação para avaliar WebGPU, TSL e materiais por nós quando a versão e os dispositivos permitirem.
- Recomendações para instancing, limites de resolução, redução de chamadas de desenho e descarte de recursos.

O catálogo em references/efeitos.md apresenta famílias de técnicas. Efeitos como oclusão ambiente, reflexos de espaço de tela e profundidade de campo exigem escolha e validação específicas. As APIs mudam entre versões.

### Acessibilidade e compatibilidade

A skill recomenda respeitar a preferência de movimento reduzido, oferecer controles acessíveis e disponibilizar conteúdo alternativo quando a renderização 3D falhar. Para aplicações reais, teste também toque, redimensionamento, perda de contexto e retorno de abas suspensas.

## Instalação no ChatGPT

1. Baixe o arquivo threejs-pro.zip.
2. No ChatGPT, abra **Plugins** e selecione a aba **Skills**.
3. Selecione **Add** e depois **Upload from your computer**.
4. Escolha o arquivo conforme o formato aceito pela interface e conclua o envio.
5. Aguarde a análise. Se aparecer **Needs Review**, examine o conteúdo e siga as opções disponíveis.
6. Confira se a skill aparece entre as instaladas.

A disponibilidade depende do produto, do plano e das permissões do workspace. Se a interface exigir arquivos descompactados, extraia o ZIP e preserve a pasta threejs-pro com SKILL.md e seus recursos. Se a opção de envio não aparecer, consulte o administrador do workspace ou a documentação oficial.

Se sua conta não oferecer instalação de skills, você pode anexar SKILL.md e os arquivos relevantes de references/ a uma conversa e pedir que o assistente siga essas instruções. O uso em conversas futuras dependerá dos recursos do produto.

## Como utilizar

Depois de instalar, faça um pedido em linguagem natural. Você pode mencionar o nome threejs-pro para indicar a skill.

### Exemplo de página de produto

> Use threejs-pro para criar uma página de apresentação de um relógio de luxo. Quero um modelo 3D com iluminação de estúdio, materiais metálicos, câmera orbital e animação suave. Inclua uma versão para celular e respeite movimento reduzido. Se não houver modelo disponível, use uma geometria demonstrativa e indique onde substituir o arquivo.

### Exemplo de fundo animado

> Use threejs-pro para criar um fundo de ondas procedurais em uma landing page. Use uma paleta azul e verde, mantenha o texto legível e ofereça uma alternativa estática quando a GPU não estiver disponível.

### Exemplo de aprimoramento

> Use threejs-pro para revisar minha cena Three.js existente. Identifique gargalos, preserve a aparência e apresente as medições antes e depois das mudanças.

### Exemplo de animação de modelo

> Use threejs-pro para integrar meu modelo glTF ao projeto. Configure transições entre os clipes disponíveis e um controle de reprodução acessível.

Para obter resultados mais próximos do desejado, informe o framework, o objetivo visual, os dispositivos prioritários e os arquivos de modelos ou texturas disponíveis. Referências visuais e limites de tamanho também ajudam.

## Demonstração interativa

A pasta examples/demo contém um pequeno projeto com Three.js e Vite. Ela pode ser executada localmente para explorar três cenas.

### Pré-requisitos

- Node.js com npm e versão compatível com Vite 5.
- Conexão com a internet para instalar as dependências.
- Navegador com WebGL 2 habilitado e suporte gráfico adequado.

### Executar

1. Extraia o ZIP.
2. Abra um terminal na pasta threejs-pro/examples/demo.
3. Execute os comandos abaixo, um de cada vez.

```sh
npm install
npm run dev
```

4. Abra no navegador o endereço local exibido pelo terminal.
5. Para encerrar o servidor, pressione Ctrl+C no terminal.

### Explorar os efeitos

| Controle | O que mostra |
| --- | --- |
| Material | Uma forma toroidal com material físico, luzes coloridas e bloom. |
| Ondas | Uma superfície cuja altura varia por funções senoidais. |
| Partículas | Pontos luminosos distribuídos em uma formação espacial. |
| Arrastar | Altera a posição orbital da câmera. |
| Pausar / Animar | Interrompe ou retoma a evolução automática da cena. |

O movimento começa pausado quando a preferência de movimento reduzido está ativa. O exemplo usa geometria procedural e não precisa de modelos externos.

### Gerar arquivos de produção

```sh
npm run build
```

Os arquivos gerados ficam em dist/. Para publicar, configure uma hospedagem de arquivos estáticos e verifique os caminhos de implantação. O servidor de desenvolvimento serve para testes locais.

## Organização dos arquivos

```text
threejs-pro/
  SKILL.md                  Instruções principais da skill
  README.md                 Este guia
  references/
    efeitos.md              Técnicas e critérios para efeitos
    producao.md             Desempenho e ciclo de vida
    uso.md                  Guia rápido de utilização
  examples/demo/
    package.json            Dependências e comandos
    index.html              Estrutura da página
    src/main.js             Cena, animação e controles
    src/style.css           Aparência da interface
```

## Personalização

Para adaptar a skill, edite SKILL.md e as referências relacionadas. Mantenha o campo name e a descrição no início de SKILL.md em formato YAML. Se mudar nomes ou caminhos, atualize também os links internos. Ao reenviar, confira as opções de atualização disponíveis no ChatGPT.

Na demonstração, as cores e intensidades das luzes estão em src/main.js. Os parâmetros do material ficam na criação de MeshPhysicalMaterial. O número de partículas é definido por count. A amplitude das ondas aparece na atualização dos vértices. As versões do Three.js e do Vite estão fixadas em package.json.

## Solução de problemas

- **A aba Skills não aparece** — verifique a disponibilidade no seu produto e as permissões do workspace.
- **A skill está em revisão** — examine o estado mostrado pelo ChatGPT e consulte o administrador se necessário.
- **npm install falha** — confira a conexão, o acesso ao registro npm e a instalação do Node.js.
- **A página fica vazia** — abra o endereço fornecido pelo servidor local e consulte o console do navegador. Verifique se WebGL 2 está disponível.
- **A animação fica lenta** — teste em outro dispositivo, reduza a resolução de renderização, a quantidade de partículas ou a intensidade dos efeitos e compare o tempo de quadro.
- **Um import não funciona** — confira a versão instalada e mantenha os addons na mesma versão do pacote three.

## Escopo e validação

A demonstração é um ponto de partida para estudo e adaptação. A sintaxe JavaScript foi verificada na criação do pacote. A instalação das dependências não foi concluída no ambiente de criação por falta de acesso ao registro npm, portanto o resultado visual ainda precisa ser conferido em um navegador.

A biblioteca Three.js evolui continuamente. A skill orienta a consultar a documentação da versão usada para recursos adicionais. Projetos de produção precisam de testes próprios de desempenho, acessibilidade e compatibilidade.

## Documentação oficial

- [Skills no ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- [Instalação do Three.js](https://threejs.org/manual/pages/installation.html)
- [Referência da API Three.js](https://threejs.org/docs/)
- [Exemplos oficiais](https://threejs.org/examples/)
- [WebGPURenderer](https://threejs.org/manual/pages/webgpurenderer.html)
- [Pós-processamento com WebGPU](https://threejs.org/manual/pages/webgpu-postprocessing.html)

## Claude Code

# threejs-pro — Skill de Three.js para o Claude

Skill que ensina o Claude a criar experiências 3D para a web com Three.js em nível profissional: iluminação e materiais realistas, animações suaves, shaders, partículas, pós-processamento e performance.

## O que a skill faz

- Define uma direção de arte (paleta, clima, estilo de movimento) antes de codar.
- Aplica a configuração correta do renderer: gerenciamento de cor, tone mapping, limite de pixel ratio, sombras suaves.
- Usa iluminação por ambiente (PBR) + luzes de recorte, em vez de cenas "chapadas".
- Cria animações com easing e amortecimento independente de FPS.
- Cobre shaders GLSL, partículas na GPU, bloom e passes customizados.
- Inclui acessibilidade (`prefers-reduced-motion`), fallback de WebGL, pausa quando a aba está oculta e descarte de memória.

## Quando ela é ativada

Automaticamente, quando você falar de: Three.js, WebGL, 3D na web, cena 3D, hero 3D para landing page, configurador de produto, partículas, shaders/GLSL, modelos glTF/GLB, scroll com 3D, ou pedir "um efeito 3D" para um site.

Exemplos de pedidos:
- "Crie um hero 3D para a landing page da minha marca de relógios."
- "Faça um fundo de partículas interativo que reaja ao mouse."
- "Quero um site com a câmera percorrendo uma cena enquanto rolo a página."
- "Carregue este arquivo .glb e deixe com aparência de estúdio."

## Estrutura

```
threejs-pro/
├── SKILL.md                              # instruções principais (carregadas quando a skill ativa)
├── README.md                             # esta documentação
├── references/                           # lidas sob demanda
│   ├── scene-and-materials.md            # renderer, luzes, PBR, HDRI, glTF, sombras
│   ├── animation.md                      # easing, damping, scroll, GSAP, AnimationMixer
│   ├── shaders-and-postprocessing.md     # GLSL, partículas, bloom, passes
│   └── performance.md                    # instancing, mobile, qualidade adaptativa, dispose
└── assets/
    ├── templates/base.html               # ponto de partida correto e enxuto
    └── examples/
        ├── 01-product-showcase.html      # vitrine de produto
        ├── 02-particles-shader.html      # partículas GPU + shader
        └── 03-scroll-journey.html        # câmera guiada por scroll
```

## Como instalar

- **Claude.ai:** baixe o arquivo `threejs-pro.skill`, vá em Configurações > Capacidades > Skills e faça o upload (ou use o botão de salvar no cartão do arquivo, se sua organização permitir).
- **Claude Code:** copie a pasta `threejs-pro/` para `~/.claude/skills/` (global) ou `.claude/skills/` (projeto).

## Exemplos incluídos

Abra qualquer `.html` de `assets/examples/` direto no navegador (precisa de internet para carregar o Three.js pelo CDN jsDelivr, versão fixa 0.160.0).

| Exemplo | Técnicas | Onde personalizar |
|---|---|---|
| **01 Product Showcase** | `MeshPhysicalMaterial` (clearcoat), `RoomEnvironment`, sombra suave, bloom, intro de câmera, troca de cor suave | botões `data-color`, `roughness`, `UnrealBloomPass(…, 0.35, …)` |
| **02 Particles Shader** | 60k partículas, GLSL próprio, repulsão pelo mouse, morph esfera ↔ toro com clique | `COUNT`, `uSize`, cores no fragment shader, formas em `sphere`/`torus` |
| **03 Scroll Journey** | câmera em `CatmullRomCurve3`, vidro com transmissão, `InstancedMesh` com 420 formas, scroll suavizado | pontos de `path`/`lookPath`, `N`, paleta, textos das `section` |

## Exemplo de uso do template

```html
<!-- Peça: "use a skill threejs-pro para criar um hero 3D com uma esfera de vidro" -->
```
O Claude parte de `templates/base.html`, troca o conteúdo da seção `Content`, ajusta materiais e luzes, adiciona a animação de entrada e entrega um arquivo único.

## Dicas para obter os melhores resultados

1. Descreva o clima e a paleta ("luxuoso, escuro, dourado e preto").
2. Informe se tem modelo `.glb`; sem modelo, o Claude cria formas procedurais.
3. Diga o alvo (desktop, mobile, ambos) e se o 3D é fundo ou protagonista.
4. Peça iterações: "mais lento e cinematográfico", "menos brilho", "mais partículas".

## Limitações

- Os exemplos foram verificados quanto à sintaxe JavaScript, mas é recomendável abri-los no seu navegador para validar o visual e o desempenho no seu dispositivo.
- Ambientes que só permitem Three.js r128 via cdnjs (como a prévia de artifacts do Claude) não têm `OrbitControls`, `EffectComposer` etc.; use uma página hospedada ou projeto próprio com importmap/Vite.
- Modelos 3D, HDRIs e texturas de marca precisam ser fornecidos por você.
