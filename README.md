# Entre Planos (Rework)

**Entre Planos** é um guia de regras para **Aventuras Compartilhadas**, desenvolvido sobre a base de **Dungeons & Dragons (Quinta Edição, 2024)**. O projeto propõe diretrizes para a construção colaborativa de mundos e a gestão de guildas, permitindo que várias mesas joguem em um mesmo universo narrativo.

Inspirado nos suplementos *Plane Shift*, de James Wyatt, o guia oferece ferramentas para adaptar cenários e integrar diferentes planos de existência. A *Adventurers League* é uma referência para as regras comuns de progressão de personagens, uso de recursos e consequências compartilhadas entre aventuras conduzidas por diferentes mestres.

Cada campanha contribui para um mundo persistente. As escolhas de um grupo podem repercutir nas aventuras das outras mesas e mudar o cenário ao longo do tempo.

## Requisitos

| Componente | Compatibilidade declarada |
|---|---|
| Foundry VTT | Versão 13 |
| Build | 13.351 |
| Sistema D&D 5e (`dnd5e`) | 5.3.0 a 5.3.99 |

Instale o sistema D&D 5e antes de ativar o módulo. O manifesto também recomenda **dnd-livro-jogador**, que fornece magias oficiais vinculadas aos avanços das subclasses; sem esse conteúdo, os vínculos correspondentes podem não estar disponíveis. Os requisitos correspondem ao manifesto da versão publicada; outras versões podem exigir ajustes.

## Instalação no Foundry

1. Na tela de configuração do Foundry, abra **Módulos adicionais → Instalar módulo**.
2. Cole o endereço abaixo no campo **URL do manifesto**:

```text
https://raw.githubusercontent.com/yobwarz/entre-planos-rework/entre-planos-rework/module.json
```

3. Clique em **Instalar**.
4. Abra um mundo que utilize o sistema **D&D 5e**.
5. Acesse **Configurações → Gerenciar módulos**, ative **Entre Planos (Rework)** e salve.

Não é necessário instalar o Git para usar o módulo.

## Conteúdo e primeiro uso

A versão publicada contém dois compêndios, organizados na pasta **Entre Planos (Rework)**:

| Compêndio | Identificador | Tipo |
|---|---|---|
| Entre Planos | `magias-expandidas` | Itens |
| Entre Planos (Config) | `config` | Itens |

Após ativar o módulo, abra a aba **Compêndios** para consultar o conteúdo. O pacote reúne conteúdo de magias, espécies, subclasses e características, além de retratos de espécies e arquivos de apresentação das descrições.

O módulo disponibiliza conteúdo para uso em mundos D&D 5e. Não instala um mundo de campanha nem substitui o sistema de jogo.

## O que o módulo inclui

O módulo amplia as opções de criação e desenvolvimento de personagens para campanhas de fantasia e aventuras entre planos. Reúne magias, subclasses, espécies e características, com conteúdo autoral e adaptações de diferentes referências de cenário.

### Conteúdo principal

Na versão **1.4.4**, o compêndio **Entre Planos** reúne **918 documentos**:

| Conteúdo | Quantidade |
|---|---:|
| Subclasses | **57** |
| Magias, incluindo truques | **644** |
| Opções de espécies, incluindo variantes e linhagens | **123** |
| Características e habilidades | **94** |

As magias incluem **92 truques** e **552 magias com nível**, com opções do 1º ao 10º nível. As magias de 10º nível fazem parte das regras expandidas do projeto.

### Subclasses por classe

| Classe | Subclasses |
|---|---:|
| Bárbaro | 6 |
| Bardo | 3 |
| Bruxo | 6 |
| Clérigo | 5 |
| Druida | 2 |
| Feiticeiro | 6 |
| Guerreiro | 10 |
| Ladino | 1 |
| Mago | 5 |
| Monge | 3 |
| Paladino | 8 |
| Patrulheiro | 2 |

### Características de apoio

O compêndio **Entre Planos (Config)** contém **901 características e habilidades** e **5 registros de magia**, que dão suporte à organização e ao funcionamento das opções do projeto. Esses registros são apresentados separadamente do catálogo principal.

As quantidades correspondem aos documentos de cada tipo nos compêndios desta versão. A categoria de espécies inclui variantes e linhagens; os números não representam exclusivamente conteúdo inédito ou inteiramente autoral. Consulte as descrições e referências de cada opção para conhecer suas regras e sua origem.

## Atualizações

Faça backup do mundo antes de atualizar o módulo ou o sistema D&D 5e. Na tela **Módulos adicionais**, use a opção de verificar atualizações e confira os requisitos da nova versão.

Consulte as [Releases](https://github.com/yobwarz/entre-planos-rework/releases) para acessar as versões publicadas. Preserve cópias dos documentos que você personalizou no mundo e confira sua compatibilidade antes de importar conteúdo novamente.

## Organização do repositório

| Caminho | Conteúdo |
|---|---|
| `module.json` | Identificação, compatibilidade, compêndios e links de instalação |
| `packs/` | Bases de dados dos compêndios |
| `assets/` | Imagens e recursos visuais |
| `scripts/` | Funcionalidades de apresentação do módulo |
| `styles/` | Estilos da interface |
| `dist/` | Pacote ZIP utilizado na instalação |
| `README.md` | Documentação do projeto |

Para obter o código com Git:

```bash
git clone --branch entre-planos-rework https://github.com/yobwarz/entre-planos-rework.git
cd entre-planos-rework
```

A branch utilizada pelo manifesto é **`entre-planos-rework`**.

## Problemas e sugestões

Abra uma [Issue](https://github.com/yobwarz/entre-planos-rework/issues) e informe:

- Versões do Foundry, do D&D 5e e do módulo.
- Passos para reproduzir o problema.
- Comportamento esperado e o que aconteceu.
- Mensagem de erro ou captura de tela, quando houver.

Evite incluir dados pessoais ou informações privadas da campanha.

## Autoria e referências

**Projeto e manutenção:** [Yob Warz](https://github.com/yobwarz).

**Apoio ao projeto:** [Patreon](https://www.patreon.com/c/EntrePlanos). Toda contribuição é opcional.

**Contato:** torredomagoy1@gmail.com · **Discord:** yobwarz#2320.

Entre Planos utiliza como base estrutural Dungeons & Dragons, Quinta Edição, com referência às regras de 2024. A proposta de adaptação de cenários e integração entre planos tem como inspiração os suplementos **Plane Shift**, de **James Wyatt**. A organização de aventuras compartilhadas também toma como referência a **Adventurers League**.

Dungeons & Dragons e os materiais de terceiros citados pertencem aos respectivos titulares. Os créditos não implicam vínculo ou endosso.

## Aviso de conteúdo de fã

Entre Planos é um conteúdo de fã não oficial. Não foi aprovado nem apoiado pela Wizards of the Coast. Porções do material utilizado são propriedade da Wizards of the Coast. © Wizards of the Coast LLC.

Os direitos sobre os materiais de terceiros permanecem com seus respectivos titulares.

[Política de Conteúdo de Fãs da Wizards of the Coast](https://company.wizards.com/en/legal/fancontentpolicy)
