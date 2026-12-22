# Utilização

## ChatGPT

Se a sua conta oferecer Skills, abra Plugins → Skills → Add → Upload from your computer. Selecione o arquivo ZIP fornecido e aguarde a análise. A disponibilidade depende da conta e das configurações do workspace. A interface pode variar.

Peça, por exemplo, “Use threejs-pro para criar uma página de produto com um objeto metálico que responde ao mouse, iluminação de estúdio e suporte a movimento reduzido”.

Também é possível fornecer o conteúdo de SKILL.md e as referências em uma conversa que não ofereça instalação de skills. A persistência entre conversas depende do produto.

## Demonstração

Instale Node.js compatível com Vite 5. Entre em examples/demo e execute:

    npm install
    npm run dev

Abra o endereço local exibido. Use os botões para alternar entre material, ondas e partículas. Arraste para girar a câmera. O botão de pausa controla a animação. Para gerar a versão de produção, execute npm run build.

## Pedidos de exemplo

- Crie um configurador de produto com materiais físicos e câmera orbital.
- Faça uma hero section com ondas procedurais discretas e fallback estático.
- Anime um modelo glTF com AnimationMixer e transições entre clipes.
- Otimize uma cena Three.js para celulares e documente as medições.

A demonstração usa WebGL e depende de conexão para instalar os pacotes. Os efeitos ilustram técnicas que podem ser adaptadas a projetos maiores.

Documentação de instalação de skills: https://help.openai.com/en/articles/20001066-skills-in-chatgpt
