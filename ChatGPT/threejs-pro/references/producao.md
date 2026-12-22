# Produção

## Renderização

Dimensione câmera e renderer pelo contêiner. Atualize aspect e projectionMatrix no resize. Limite pixelRatio conforme medições. Use saída sRGB e tone mapping coerentes com a cadeia de passes. Mantenha os addons na mesma versão do pacote three.

## Desempenho

Meça tempo de quadro e draw calls em dispositivos representativos. Use instancing para objetos repetidos, reduza resolução de efeitos e sombras e carregue modelos sob demanda. Considere LOD e compressão de geometria e texturas quando o tamanho justificar. Evite alocações por quadro e renderização contínua de cenas estáticas. Pause quando a aba estiver oculta.

## Acessibilidade e ciclo de vida

Respeite prefers-reduced-motion, ofereça controle de animação quando necessário e mantenha conteúdo e controles em HTML acessível. Disponibilize imagem ou conteúdo equivalente quando a GPU falhar. Na desmontagem, remova eventos e observers, pare o loop e descarte geometrias, materiais, texturas, targets e renderer que pertencem à cena. Compartilhamento de recursos exige gestão de propriedade.

## Verificação

Teste resize, toque, teclado, redução de movimento, perda de contexto e retorno de aba. Examine erros de shader e carregamento. Para WebGPU, aguarde inicialização e verifique o backend e os recursos disponíveis. A compatibilidade de materiais GLSL personalizados com WebGPU exige adaptação.
