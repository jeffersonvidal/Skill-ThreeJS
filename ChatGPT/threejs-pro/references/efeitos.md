# Catálogo de efeitos

Use a técnica adequada à cena e ao orçamento de GPU. Consulte os exemplos e a documentação oficiais da versão instalada.

| Família | Técnicas | Aplicações |
|---|---|---|
| Materiais | MeshStandardMaterial, MeshPhysicalMaterial, metalness, roughness, transmission, clearcoat, iridescence | Produtos, vidro, metais |
| Luz | HemisphereLight, DirectionalLight, PointLight, sombras, environment map e PMREM | Estúdio, ambientes e reflexos |
| Movimento | AnimationMixer, clips glTF, keyframes, curvas e interpolação | Personagens, produtos e transições |
| Partículas | Points, BufferGeometry, atributos e shaders; InstancedMesh para objetos repetidos | Poeira, estrelas e fluxos |
| Superfícies | ShaderMaterial com GLSL no WebGL, deslocamento por vértice, ruído e uniforms | Água estilizada, ondas e energia |
| Pós-processamento | EffectComposer, RenderPass, UnrealBloomPass, OutputPass no WebGL | Brilho seletivo e acabamento |
| Interação | Raycaster, OrbitControls, eventos de ponteiro | Seleção, inspeção e manipulação |
| WebGPU | WebGPURenderer, TSL, node materials e RenderPipeline conforme versão | Materiais e passes avançados |

## Escolhas importantes

- Bloom responde à luminância. Ajuste exposição e limiar para evitar brilho generalizado.
- Para vidro físico, configure ambiente e espessura quando aplicável. Transparência pode apresentar problemas de ordenação.
- Ondas em shader exigem normais coerentes com o deslocamento para iluminação convincente.
- Efeitos de tela dependem de profundidade, resolução e disponibilidade do backend. SSAO, SSR, DOF e motion blur exigem implementação e validação específicas.
- Para animações dirigidas por rolagem, normalize o progresso e permita navegação por teclado. Prefira transformações e uniforms para alterações frequentes.

## Fontes

- https://threejs.org/docs/
- https://threejs.org/examples/
- https://threejs.org/manual/
- https://threejs.org/manual/pages/webgpurenderer.html
- https://threejs.org/manual/pages/webgpu-postprocessing.html
