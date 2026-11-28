# Veille sur un identifiant CVE PUBLIC, sans aucune donnée du SI.
# Trois sources publiques interrogées en lecture seule (Internet nécessaire) :
#   1. NVD (NIST)       : enrichissement (CVSS, CPE) — partiel depuis avril 2026
#   2. CVE.org (CVE Services) : enregistrement officiel et score fourni par la CNA
#   3. EUVD (ENISA)     : base européenne, identifiant EUVD, EPSS, exploitation connue
# Aucune source n'est indispensable : une source en échec est signalée, pas bloquante.
# Ce résultat ne démontre PAS qu'un actif de l'établissement est vulnérable.
param([string]$CveId = 'CVE-2021-44228')
if ($CveId -notmatch '^CVE-[0-9]{4}-[0-9]{4,}$') { throw 'Identifiant CVE invalide' }

$result = [ordered]@{
  id           = $CveId
  retrievedUtc = (Get-Date).ToUniversalTime().ToString('o')
  sources      = [ordered]@{}
  references   = @()
  limits       = 'Signal public uniquement : vérifier la présence du produit, la version exacte et l''avis éditeur.'
}
$refs = New-Object System.Collections.Generic.List[string]

# 1. NVD
try {
  $nvd = Invoke-RestMethod -Uri ('https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=' + $CveId) -Method Get -TimeoutSec 30
  if ($nvd.totalResults -ne 1) { throw 'Fiche absente ou ambiguë' }
  $v = $nvd.vulnerabilities[0].cve
  $hasMetrics = $null -ne $v.metrics -and @($v.metrics.PSObject.Properties).Count -gt 0
  $result.sources.nvd = [ordered]@{
    status     = 'ok'
    vulnStatus = $v.vulnStatus
    published  = $v.published
    modified   = $v.lastModified
    enrichment = $(if ($hasMetrics) { 'métriques présentes' } else { 'non enrichie par la NVD : utiliser la CNA, l''EUVD et l''éditeur' })
  }
  foreach ($r in @($v.references)) { if ($r.url) { $refs.Add([string]$r.url) } }
} catch { $result.sources.nvd = [ordered]@{ status = 'échec'; detail = $_.Exception.Message } }

# 2. CVE.org (CVE Services)
try {
  $cve = Invoke-RestMethod -Uri ('https://cveawg.mitre.org/api/cve/' + $CveId) -Method Get -TimeoutSec 30
  $cna = $cve.containers.cna
  $score = $null
  foreach ($m in @($cna.metrics)) {
    foreach ($k in 'cvssV4_0','cvssV3_1','cvssV3_0') { if ($m.$k -and -not $score) { $score = [ordered]@{ version = $k; baseScore = $m.$k.baseScore } } }
  }
  $result.sources.cveorg = [ordered]@{
    status    = 'ok'
    state     = $cve.cveMetadata.state
    assigner  = $cve.cveMetadata.assignerShortName
    cnaScore  = $score
  }
  foreach ($r in @($cna.references)) { if ($r.url) { $refs.Add([string]$r.url) } }
} catch { $result.sources.cveorg = [ordered]@{ status = 'échec'; detail = $_.Exception.Message } }

# 3. EUVD (ENISA)
try {
  $eu = Invoke-RestMethod -Uri ('https://euvdservices.enisa.europa.eu/api/search?text=' + $CveId + '&size=5') -Method Get -TimeoutSec 30
  $item = @($eu.items) | Where-Object { $_.aliases -match [regex]::Escape($CveId) } | Select-Object -First 1
  if (-not $item) { throw 'Aucune entrée EUVD associée à cet identifiant' }
  $result.sources.euvd = [ordered]@{
    status    = 'ok'
    euvdId    = $item.id
    baseScore = $item.baseScore
    epss      = $item.epss
    updated   = $item.dateUpdated
  }
} catch { $result.sources.euvd = [ordered]@{ status = 'échec'; detail = $_.Exception.Message } }

$result.references = @($refs | Select-Object -Unique)
$ok = @($result.sources.Values | Where-Object { $_.status -eq 'ok' }).Count
if ($ok -eq 0) { Write-Error 'Aucune source publique disponible : consulter les sites manuellement (CERT-FR, éditeur).' }
[pscustomobject]$result | ConvertTo-Json -Depth 6
