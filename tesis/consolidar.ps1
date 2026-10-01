# Consolida todos los capítulos de tesis/ en TESIS-COMPLETA.md
$ErrorActionPreference = "Stop"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $base "TESIS-COMPLETA.md"
$files = @(
  "00-portada-preliminares.md",
  "01-capitulo1-introduccion-problema.md",
  "02-capitulo2-marco-teorico.md",
  "03-capitulo3-propuesta.md",
  "04-capitulo4-resultados.md",
  "05-capitulo5-conclusiones.md",
  "06-referencias.md",
  "07-anexos.md"
)
$header = @"
# Documento consolidado de tesis

> **Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador  
> **Autores:** Luis Emilio Figueroa Arteaga · Carlos Chile Silva · **Institución:** ULEAM
> **Generado:** $(Get-Date -Format 'yyyy-MM-dd') — consolidación automática de los capítulos en ``tesis/``.  
> Para editar, modifique el archivo de capítulo correspondiente y vuelva a ejecutar ``consolidar.ps1``.

---

"@
Set-Content -Path $out -Value $header -Encoding UTF8
foreach ($f in $files) {
  $path = Join-Path $base $f
  if (-not (Test-Path $path)) { throw "No se encontró: $path" }
  Add-Content -Path $out -Value "`n`n---`n`n<!-- origen: $f -->`n`n" -Encoding UTF8
  Get-Content -Path $path -Encoding UTF8 | Add-Content -Path $out -Encoding UTF8
}
$lines = (Get-Content $out | Measure-Object -Line).Lines
Write-Host "OK: $out ($lines líneas)"
