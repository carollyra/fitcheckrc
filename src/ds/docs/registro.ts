import { paginaDoComponente } from './PaginaComponente'
import { paginas as geral } from './geral'
import type { ComponenteDoc, GrupoDoc, PaginaDoc } from './tipos'

/* Cada arquivo em ./componentes, ./blocos e ./midia exporta `doc` e entra sozinho na documentação. */
const modulos = import.meta.glob<{ doc: ComponenteDoc }>(['./componentes/*.tsx', './blocos/*.tsx', './midia/*.tsx'], { eager: true })

const semAcento = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const documentados = Object.values(modulos)
  .map((modulo) => paginaDoComponente(modulo.doc))
  .sort((a, b) => semAcento(a.titulo).localeCompare(semAcento(b.titulo)))

export const grupos: GrupoDoc[] = ['Geral', 'Componentes', 'Blocos', 'Mídia']

/** Todas as páginas, na ordem em que aparecem na barra lateral. */
export const paginas: PaginaDoc[] = [...geral, ...grupos.slice(1).flatMap((grupo) => documentados.filter((pagina) => pagina.grupo === grupo))]

export const paginasDoGrupo = (grupo: GrupoDoc, lista: PaginaDoc[] = paginas) => lista.filter((pagina) => pagina.grupo === grupo)
