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
