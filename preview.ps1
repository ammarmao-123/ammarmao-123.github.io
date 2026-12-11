# Preview the site on your computer at http://localhost:4000
# Run from this folder:  .\preview.ps1      (press Ctrl+C to stop)
Set-Location $PSScriptRoot
if (-not (Get-Command bundle -ErrorAction SilentlyContinue)) {
  Write-Host "Ruby isn't installed or isn't on PATH. See README.md -> 'Preview on your computer'."
  exit 1
}
bundle install
bundle exec jekyll serve --livereload
