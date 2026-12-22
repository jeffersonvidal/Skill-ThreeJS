---
name: threejs-pro
description: Cria e aprimora experiências web 3D profissionais com Three.js, incluindo animações, shaders, iluminação, efeitos visuais e otimização. Use em projetos web que peçam cenas ou interações 3D com Three.js.
---

# Three.js Pro

Crie experiências 3D com direção de arte consistente, movimento intencional e desempenho adequado ao dispositivo. Responda no idioma do usuário.

## Fluxo

1. Examine o projeto, a versão instalada, o framework, os recursos disponíveis e os requisitos. Preserve a arquitetura existente. Em projetos novos, escolha uma configuração simples e fixe as versões.
2. Defina composição, paleta, materiais, iluminação, câmera, interação e ritmo. Priorize a legibilidade do conteúdo e a identidade visual.
3. Escolha WebGLRenderer para ampla compatibilidade. Considere WebGPURenderer e TSL quando houver benefício e suporte verificado. Consulte a documentação da versão usada antes de adotar APIs recentes.
4. Implemente a cena e o ciclo de renderização. Use delta de tempo para movimento contínuo, interpolação suave para transições e limites de tempo para evitar saltos após suspensão.
5. Adicione efeitos seletivamente. Verifique espaço de cor, tone mapping e a ordem dos passes. Mantenha a interface acessível e ofereça movimento reduzido.
6. Teste a aplicação em tamanhos variados, confira console e interação e avalie desempenho. Corrija problemas observados e informe limites da validação.

## Referências

- Para selecionar efeitos, shaders e técnicas, consulte [efeitos](references/efeitos.md).
- Para ciclo de vida, compatibilidade e desempenho, consulte [produção](references/producao.md).
- Para uso e execução dos exemplos, consulte [guia](references/uso.md).
- O projeto [demo](examples/demo/) contém exemplos executáveis de materiais, partículas e ondas.

## Limites técnicos

Three.js e seus addons mudam entre versões. Confirme imports e recursos na documentação oficial correspondente. O catálogo de efeitos é aberto e evolui continuamente. Escolha técnicas conforme o objetivo e a capacidade do dispositivo. Evite prometer suporte universal a todos os efeitos.

Ao integrar em aplicações reais, descarte recursos próprios na desmontagem, trate falhas de contexto e ofereça uma alternativa estática quando a renderização 3D não estiver disponível.
