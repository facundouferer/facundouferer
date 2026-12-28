import type { Film } from './types';
import { film as pythonIntroduccion } from './python/introduccion.ts';
import { film as pythonVariablesYTiposDeDatos } from './python/variables-y-tipos-de-datos.ts';
import { film as pythonOperadoresYEntradaDeDatos } from './python/operadores-y-entrada-de-datos.ts';
import { film as pythonCondicionales } from './python/condicionales.ts';
import { film as pythonBucles } from './python/bucles.ts';
import { film as pythonListasYTuplas } from './python/listas-y-tuplas.ts';
import { film as pythonDiccionariosYConjuntos } from './python/diccionarios-y-conjuntos.ts';
import { film as pythonFunciones } from './python/funciones.ts';
import { film as pythonCadenasYComprensiones } from './python/cadenas-y-comprensiones.ts';
import { film as pythonExcepcionesYArchivos } from './python/excepciones-y-archivos.ts';
import { film as pythonModulosYEntornosVirtuales } from './python/modulos-y-entornos-virtuales.ts';
import { film as pythonClasesYObjetos } from './python/clases-y-objetos.ts';
import { film as pythonHerenciaYDataclasses } from './python/herencia-y-dataclasses.ts';
import { film as pythonTipadoYPruebas } from './python/tipado-y-pruebas.ts';
import { film as sqlIntroduccionABasesDeDatos } from './sql/introduccion-a-bases-de-datos.ts';
import { film as sqlCrearTablasYTipos } from './sql/crear-tablas-y-tipos.ts';
import { film as sqlInsertarYConsultarDatos } from './sql/insertar-y-consultar-datos.ts';
import { film as sqlFiltrosConWhere } from './sql/filtros-con-where.ts';
import { film as sqlActualizarYBorrarDatos } from './sql/actualizar-y-borrar-datos.ts';
import { film as sqlFuncionesYExpresiones } from './sql/funciones-y-expresiones.ts';
import { film as sqlAgregacionesYGroupBy } from './sql/agregaciones-y-group-by.ts';
import { film as sqlClavesYRelaciones } from './sql/claves-y-relaciones.ts';
import { film as sqlJoins } from './sql/joins.ts';
import { film as sqlSubconsultasYCte } from './sql/subconsultas-y-cte.ts';
import { film as sqlFuncionesDeVentana } from './sql/funciones-de-ventana.ts';
import { film as sqlNormalizacionYDiseno } from './sql/normalizacion-y-diseno.ts';
import { film as sqlIndicesYRendimiento } from './sql/indices-y-rendimiento.ts';
import { film as sqlTransaccionesVistasYSeguridad } from './sql/transacciones-vistas-y-seguridad.ts';
import { film as typescriptIntroduccionYConfiguracion } from './typescript/introduccion-y-configuracion.ts';
import { film as typescriptTiposBasicosEInferencia } from './typescript/tipos-basicos-e-inferencia.ts';
import { film as typescriptObjetosInterfacesYAlias } from './typescript/objetos-interfaces-y-alias.ts';
import { film as typescriptUnionesYEstrechamiento } from './typescript/uniones-y-estrechamiento.ts';
import { film as typescriptFuncionesTipadas } from './typescript/funciones-tipadas.ts';
import { film as typescriptArreglosTuplasYLiterales } from './typescript/arreglos-tuplas-y-literales.ts';
import { film as typescriptClasesYModificadores } from './typescript/clases-y-modificadores.ts';
import { film as typescriptGenericos } from './typescript/genericos.ts';
import { film as typescriptTiposUtilitarios } from './typescript/tipos-utilitarios.ts';
import { film as typescriptTiposAvanzados } from './typescript/tipos-avanzados.ts';
import { film as typescriptModulosYDeclaraciones } from './typescript/modulos-y-declaraciones.ts';
import { film as typescriptAsincroniaYDatosExternos } from './typescript/asincronia-y-datos-externos.ts';
import { film as csharpIntroduccionACsharpYDotnet } from './csharp/introduccion-a-csharp-y-dotnet.ts';
import { film as csharpVariablesYTipos } from './csharp/variables-y-tipos.ts';
import { film as csharpOperadoresYEntradaDeDatos } from './csharp/operadores-y-entrada-de-datos.ts';
import { film as csharpCondicionalesYSwitch } from './csharp/condicionales-y-switch.ts';
import { film as csharpBucles } from './csharp/bucles.ts';
import { film as csharpMetodos } from './csharp/metodos.ts';
import { film as csharpArreglosYCadenas } from './csharp/arreglos-y-cadenas.ts';
import { film as csharpClasesYObjetos } from './csharp/clases-y-objetos.ts';
import { film as csharpHerenciaEInterfaces } from './csharp/herencia-e-interfaces.ts';
import { film as csharpExcepcionesYNulabilidad } from './csharp/excepciones-y-nulabilidad.ts';
import { film as csharpColeccionesYGenericos } from './csharp/colecciones-y-genericos.ts';
import { film as csharpDelegadosLambdasYLinq } from './csharp/delegados-lambdas-y-linq.ts';
import { film as csharpRecordsYPatternMatching } from './csharp/records-y-pattern-matching.ts';
import { film as csharpArchivosJsonYAsync } from './csharp/archivos-json-y-async.ts';
import { film as cppIntroduccionYCompilacion } from './cpp/introduccion-y-compilacion.ts';
import { film as cppVariablesTiposYEntrada } from './cpp/variables-tipos-y-entrada.ts';
import { film as cppCondicionalesYBucles } from './cpp/condicionales-y-bucles.ts';
import { film as cppFuncionesYReferencias } from './cpp/funciones-y-referencias.ts';
import { film as cppCadenasYVectores } from './cpp/cadenas-y-vectores.ts';
import { film as cppPunterosYMemoria } from './cpp/punteros-y-memoria.ts';
import { film as cppEstructurasYClases } from './cpp/estructuras-y-clases.ts';
import { film as cppConstructoresYRaii } from './cpp/constructores-y-raii.ts';
import { film as cppHerenciaYPolimorfismo } from './cpp/herencia-y-polimorfismo.ts';
import { film as cppPunterosInteligentes } from './cpp/punteros-inteligentes.ts';
import { film as cppCopiaYMovimiento } from './cpp/copia-y-movimiento.ts';
import { film as cppPlantillas } from './cpp/plantillas.ts';
import { film as cppContenedoresYAlgoritmos } from './cpp/contenedores-y-algoritmos.ts';
import { film as cppExcepcionesYArchivos } from './cpp/excepciones-y-archivos.ts';

/** Lesson films drawn by `src/components/films/LessonFilm.astro`, in course order. */
export const films: Film[] = [
	pythonIntroduccion,
	pythonVariablesYTiposDeDatos,
	pythonOperadoresYEntradaDeDatos,
	pythonCondicionales,
	pythonBucles,
	pythonListasYTuplas,
	pythonDiccionariosYConjuntos,
	pythonFunciones,
	pythonCadenasYComprensiones,
	pythonExcepcionesYArchivos,
	pythonModulosYEntornosVirtuales,
	pythonClasesYObjetos,
	pythonHerenciaYDataclasses,
	pythonTipadoYPruebas,
	sqlIntroduccionABasesDeDatos,
	sqlCrearTablasYTipos,
	sqlInsertarYConsultarDatos,
	sqlFiltrosConWhere,
	sqlActualizarYBorrarDatos,
	sqlFuncionesYExpresiones,
	sqlAgregacionesYGroupBy,
	sqlClavesYRelaciones,
	sqlJoins,
	sqlSubconsultasYCte,
	sqlFuncionesDeVentana,
	sqlNormalizacionYDiseno,
	sqlIndicesYRendimiento,
	sqlTransaccionesVistasYSeguridad,
	typescriptIntroduccionYConfiguracion,
	typescriptTiposBasicosEInferencia,
	typescriptObjetosInterfacesYAlias,
	typescriptUnionesYEstrechamiento,
	typescriptFuncionesTipadas,
	typescriptArreglosTuplasYLiterales,
	typescriptClasesYModificadores,
	typescriptGenericos,
	typescriptTiposUtilitarios,
	typescriptTiposAvanzados,
	typescriptModulosYDeclaraciones,
	typescriptAsincroniaYDatosExternos,
	csharpIntroduccionACsharpYDotnet,
	csharpVariablesYTipos,
	csharpOperadoresYEntradaDeDatos,
	csharpCondicionalesYSwitch,
	csharpBucles,
	csharpMetodos,
	csharpArreglosYCadenas,
	csharpClasesYObjetos,
	csharpHerenciaEInterfaces,
	csharpExcepcionesYNulabilidad,
	csharpColeccionesYGenericos,
	csharpDelegadosLambdasYLinq,
	csharpRecordsYPatternMatching,
	csharpArchivosJsonYAsync,
	cppIntroduccionYCompilacion,
	cppVariablesTiposYEntrada,
	cppCondicionalesYBucles,
	cppFuncionesYReferencias,
	cppCadenasYVectores,
	cppPunterosYMemoria,
	cppEstructurasYClases,
	cppConstructoresYRaii,
	cppHerenciaYPolimorfismo,
	cppPunterosInteligentes,
	cppCopiaYMovimiento,
	cppPlantillas,
	cppContenedoresYAlgoritmos,
	cppExcepcionesYArchivos,
];
