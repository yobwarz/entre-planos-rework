# 🌀 Entre Planos (Rework)

**Entre Planos** é um projeto de RPG para aventuras compartilhadas, exploração entre planos e construção colaborativa de cenários. Este repositório reúne seu módulo de conteúdo para **Foundry Virtual Tabletop**, utilizado com o sistema **Dungeons & Dragons 5e**.

A proposta é permitir que diferentes mesas participem de um mesmo universo narrativo, com diretrizes comuns para progressão, gestão de guildas e consequências das aventuras.

## Requisitos

| Componente | Compatibilidade declarada |
|---|---|
| Foundry VTT | Versão 13, a partir da build 13.347 |
| Build verificada no manifesto | 13.351 |
| Sistema D&D 5e (`dnd5e`) | 5.3.0 a 5.3.99 |

Instale o sistema D&D 5e antes de ativar o módulo. Os requisitos correspondem ao manifesto da versão publicada; outras versões podem exigir ajustes.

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

Após ativar o módulo, abra a aba **Compêndios** para consultar o conteúdo. O pacote também inclui imagens de espécies e arquivos de apresentação das descrições.

O módulo disponibiliza conteúdo para uso em mundos D&D 5e. Não instala um mundo de campanha nem substitui o sistema de jogo.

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

Entre Planos utiliza como base estrutural Dungeons & Dragons, Quinta Edição, com referência às regras de 2024. A proposta de adaptação de cenários e integração entre planos tem como inspiração os suplementos **Plane Shift**, de **James Wyatt**. A organização de aventuras compartilhadas também toma como referência a **Adventurers League**.

Dungeons & Dragons e os materiais de terceiros citados pertencem aos respectivos titulares. Os créditos não implicam vínculo ou endosso.

## Aviso de conteúdo de fã

Entre Planos é um conteúdo de fã não oficial. Não foi aprovado nem apoiado pela Wizards of the Coast. Porções do material utilizado são propriedade da Wizards of the Coast. © Wizards of the Coast LLC.

Os direitos sobre os materiais de terceiros permanecem com seus respectivos titulares.
