<div align="center">

# Studio Calê

**Website institucional responsivo com foco em acessibilidade digital**

<img src="assets/studio-cale-cover.png" alt="Apresentação visual do Studio Calê com a página inicial, serviços, painel de acessibilidade e formulário de consulta de disponibilidade." width="100%">

![HTML5](https://img.shields.io/badge/HTML5-393A17?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-393A17?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-D0C45D?style=for-the-badge&logo=javascript&logoColor=393A17)
![WCAG 2.2](https://img.shields.io/badge/WCAG_2.2-Referência-F0EFE2?style=for-the-badge&labelColor=393A17&color=F0EFE2&logoColor=white)

[Sobre](#sobre-o-projeto) · [Funcionalidades](#funcionalidades) · [Acessibilidade](#acessibilidade-digital) · [Implementação](#implementação-técnica) · [Execução](#como-executar)

[![Acessar o site](https://img.shields.io/badge/Live_Demo-Acessar_o_site-393A17?style=for-the-badge&logo=netlify&logoColor=white)](https://studio-cale.netlify.app/)

**Site publicado:** [studio-cale.netlify.app](https://studio-cale.netlify.app/)

</div>

## Sobre o projeto

O Studio Calê é um espaço de beleza e bem-estar localizado no Gonzaga, em Santos (SP). O website foi desenvolvido para fortalecer a presença digital do estabelecimento e reunir, em uma única plataforma, informações que anteriormente estavam concentradas principalmente no Instagram.

A proposta é proporcionar uma experiência de navegação intuitiva, responsiva e personalizável, permitindo que clientes conheçam os serviços, as profissionais, o ambiente e os trabalhos realizados pelo estúdio antes de entrar em contato.

O desenvolvimento buscou equilibrar a identidade visual da marca com usabilidade e acessibilidade digital, considerando diferentes necessidades de navegação sem descaracterizar a experiência visual.

## Funcionalidades

| Recurso | Descrição |
| --- | --- |
| Apresentação institucional | Informações sobre o estúdio, sua proposta e seu ambiente. |
| Serviços e profissionais | Catálogo de serviços de cabelos e unhas e apresentação das especialistas. |
| Galeria de trabalhos | Fotografias incorporadas ao site, com legendas e textos alternativos, sem depender da API do Instagram. |
| Consulta de disponibilidade | Formulário com validação de dados e integração com WhatsApp. |
| Localização e contato | Google Maps, endereço em texto, Instagram e perguntas frequentes. |
| Interface responsiva | Layout adaptável a computadores, tablets e celulares, com menu para telas menores. |
| Personalização da navegação | Painel de preferências de acessibilidade com configurações salvas localmente. |

### Consulta de disponibilidade via WhatsApp

Inicialmente, a proposta era disponibilizar um botão de contato individual para cada profissional. A partir do retorno da proprietária, o fluxo foi reorganizado para centralizar as solicitações no WhatsApp do Studio Calê, facilitando a comunicação e a organização dos atendimentos.

O formulário recebe o nome da cliente, o tipo de atendimento e a data de preferência. O JavaScript valida os campos, configura a data mínima para o dia atual e prepara uma mensagem personalizada, utilizando `encodeURIComponent()` para incluí-la no link do WhatsApp.

A cliente pode revisar e enviar a mensagem diretamente pelo aplicativo. A confirmação da disponibilidade é realizada pelo estabelecimento: o site não efetua reservas automáticas nem mantém um calendário de horários disponíveis.

## Acessibilidade digital

A acessibilidade foi considerada parte da experiência de navegação desde o desenvolvimento da interface, utilizando as [Web Content Accessibility Guidelines (WCAG 2.2)](https://www.w3.org/TR/WCAG22/) como referência.

O painel de acessibilidade permite personalizar a interface de acordo com as preferências de cada pessoa, sem exigir cadastro ou login.

| Recurso | Implementação |
| --- | --- |
| Tamanho do texto | Ampliação de 100% a 200%, em incrementos de 10%. |
| Alto contraste | Alternativa visual com maior contraste entre texto e fundo. |
| Fonte legível | Opção de tipografia alternativa para facilitar a leitura. |
| Adaptação de cores | Paletas alternativas para protanopia, deuteranopia e tritanopia. |
| Movimento reduzido | Controle para desativar animações e respeito a `prefers-reduced-motion`. |
| Navegação por teclado | Foco visível, link para pular ao conteúdo e fechamento de controles com Escape. |
| Semântica e ARIA | Estrutura de títulos, rótulos de formulário, descrições alternativas e estados dos componentes interativos. |
| VLibras | Integração com ferramenta externa de tradução automática para Libras. |
| Persistência de preferências | Armazenamento das configurações no navegador via `localStorage`. |

As opções de adaptação de cores modificam a interface, preservando as fotografias dos trabalhos do estúdio. As configurações podem ser restauradas a qualquer momento.

O projeto aplica práticas de acessibilidade orientadas pelas WCAG 2.2; isso não equivale a uma certificação ou à comprovação de conformidade integral. A arte de capa é uma apresentação visual ilustrativa da interface.

## Design e identidade visual

A interface utiliza a identidade do Studio Calê como ponto de partida: tons de verde-oliva, creme, amarelo suave e laranja, combinados com tipografia expressiva, formas orgânicas e elementos florais da marca.

O layout utiliza seções bem definidas, hierarquia visual e espaços de respiro para facilitar a localização das informações. As fotografias em formato de arco reforçam a identidade visual, enquanto os elementos de navegação se adaptam a diferentes tamanhos de tela.

## Implementação técnica

O projeto foi desenvolvido com tecnologias nativas da web, sem depender de frameworks para sua execução básica.

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica, seções, formulários e organização do conteúdo. |
| CSS3 | Responsividade, identidade visual, paletas, estados de foco e animações. |
| JavaScript | Manipulação do DOM, menu responsivo, validação e integrações. |
| Web Storage API | Persistência de preferências de leitura, cores e movimento. |
| Intersection Observer API | Animações de entrada acionadas pela visibilidade dos elementos. |
| WhatsApp, Google Maps e VLibras | Serviços externos de comunicação, localização e tradução automática para Libras. |
| Git e GitHub | Controle de versão e disponibilização do código-fonte. |

As preferências de acessibilidade são mantidas localmente no navegador. O formulário não grava solicitações em um banco de dados: ele prepara a mensagem que a cliente poderá enviar pelo WhatsApp.

## Como executar

Clone o repositório:

```bash
git clone https://github.com/kemillymotta/studio-cale.git
cd studio-cale
```

Abra o projeto no VS Code e execute o arquivo `index.html` no navegador. Opcionalmente, utilize a extensão Live Server para acompanhar alterações durante o desenvolvimento.

Não é necessária a instalação de dependências para executar a interface básica. As integrações externas dependem de conexão com a internet.

## Desenvolvimento

**[Kemilly Motta](https://github.com/kemillymotta)**

---

<div align="center">

Studio Calê · Identidade visual, experiência de navegação e acessibilidade digital.

</div>
