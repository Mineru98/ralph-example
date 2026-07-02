<#
Ralph Wiggum - Long-running AI agent loop
Usage: .\ralph.ps1 [--tool amp|claude] [max_iterations]
#>

# Parse arguments
$Tool = "amp"  # Default to amp for backwards compatibility
$MaxIterations = 10

for ($argIndex = 0; $argIndex -lt $args.Count; $argIndex++) {
    $arg = $args[$argIndex]
    if ($arg -eq '--tool') {
        $argIndex++
        $Tool = $args[$argIndex]
    }
    elseif ($arg -like '--tool=*') {
        $Tool = $arg.Substring('--tool='.Length)
    }
    elseif ($arg -match '^[0-9]+$') {
        $MaxIterations = [int]$arg
    }
}

# Validate tool choice
if ($Tool -cne 'amp' -and $Tool -cne 'claude') {
    Write-Host "Error: Invalid tool '$Tool'. Must be 'amp' or 'claude'."
    exit 1
}

$ScriptDir = $PSScriptRoot
$PrdFile = Join-Path $ScriptDir "prd.json"
$ProgressFile = Join-Path $ScriptDir "progress.txt"
$ArchiveDir = Join-Path $ScriptDir "archive"
$LastBranchFile = Join-Path $ScriptDir ".last-branch"

function Get-BranchName {
    param([string]$Path)
    if (-not (Test-Path $Path)) { return "" }
    try {
        $json = Get-Content $Path -Raw | ConvertFrom-Json
        if ($json.branchName) { return $json.branchName }
    } catch {}
    return ""
}

# Archive previous run if branch changed
if ((Test-Path $PrdFile) -and (Test-Path $LastBranchFile)) {
    $CurrentBranch = Get-BranchName $PrdFile
    $LastBranch = Get-Content $LastBranchFile -Raw -ErrorAction SilentlyContinue
    if ($LastBranch) { $LastBranch = $LastBranch.Trim() } else { $LastBranch = "" }

    if ($CurrentBranch -and $LastBranch -and ($CurrentBranch -cne $LastBranch)) {
        $Date = Get-Date -Format "yyyy-MM-dd"
        # Strip "ralph/" prefix from branch name for folder
        $FolderName = $LastBranch -creplace '^ralph/', ''
        $ArchiveFolder = Join-Path $ArchiveDir "$Date-$FolderName"

        Write-Host "Archiving previous run: $LastBranch"
        New-Item -ItemType Directory -Path $ArchiveFolder -Force | Out-Null
        if (Test-Path $PrdFile) { Copy-Item $PrdFile $ArchiveFolder }
        if (Test-Path $ProgressFile) { Copy-Item $ProgressFile $ArchiveFolder }
        Write-Host "   Archived to: $ArchiveFolder"

        # Reset progress file for new run
        Set-Content -Path $ProgressFile -Value "# Ralph Progress Log"
        Add-Content -Path $ProgressFile -Value "Started: $(Get-Date)"
        Add-Content -Path $ProgressFile -Value "---"
    }
}

# Track current branch
if (Test-Path $PrdFile) {
    $CurrentBranch = Get-BranchName $PrdFile
    if ($CurrentBranch) {
        Set-Content -Path $LastBranchFile -Value $CurrentBranch
    }
}

# Initialize progress file if it doesn't exist
if (-not (Test-Path $ProgressFile)) {
    Set-Content -Path $ProgressFile -Value "# Ralph Progress Log"
    Add-Content -Path $ProgressFile -Value "Started: $(Get-Date)"
    Add-Content -Path $ProgressFile -Value "---"
}

Write-Host "Starting Ralph - Tool: $Tool - Max iterations: $MaxIterations"

for ($i = 1; $i -le $MaxIterations; $i++) {
    Write-Host ""
    Write-Host "==============================================================="
    Write-Host "  Ralph Iteration $i of $MaxIterations ($Tool)"
    Write-Host "==============================================================="

    # Run the selected tool with the ralph prompt
    if ($Tool -eq 'amp') {
        Get-Content (Join-Path $ScriptDir "prompt.md") -Raw |
            & amp --dangerously-allow-all 2>&1 |
            Tee-Object -Variable Output |
            Out-Host
    }
    else {
        # Claude Code: use --dangerously-skip-permissions for autonomous operation, --print for output
        Get-Content (Join-Path $ScriptDir "CLAUDE.md") -Raw |
            & claude --dangerously-skip-permissions --print 2>&1 |
            Tee-Object -Variable Output |
            Out-Host
    }

    # Check for completion signal
    if ($Output -cmatch '<promise>COMPLETE</promise>') {
        Write-Host ""
        Write-Host "Ralph completed all tasks!"
        Write-Host "Completed at iteration $i of $MaxIterations"
        exit 0
    }

    Write-Host "Iteration $i complete. Continuing..."
    Start-Sleep -Seconds 2
}

Write-Host ""
Write-Host "Ralph reached max iterations ($MaxIterations) without completing all tasks."
Write-Host "Check $ProgressFile for status."
exit 1
