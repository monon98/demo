# Chrome Session Export Script (Solution 1)
# This script exports Chrome browser session data including cookies and localStorage

# Parse command line arguments
$devMode = $args -contains "--dev" -or $args -contains "-d"

Write-Host "Chrome Session Export Tool - Solution 1" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
if ($devMode) {
    Write-Host "Mode: Development (no auto-cleanup)" -ForegroundColor Cyan
} else {
    Write-Host "Mode: Production (auto-cleanup)" -ForegroundColor Cyan
}

# Configuration
$chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$debugPort = 9222
$tempUserData = "$env:TEMP\chrome-debug-export"

# Use current working directory as output directory
$outputDir = Join-Path $PWD "output"

# Step 1: Check if Chrome is running and close it
Write-Host "`nStep 1: Checking for running Chrome instances..." -ForegroundColor Yellow
$chromeProcess = Get-Process chrome -ErrorAction SilentlyContinue
if ($chromeProcess) {
    Write-Host "Chrome is running. Closing all instances..." -ForegroundColor Red
    Get-Process chrome -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Seconds 3
    Write-Host "All Chrome instances closed." -ForegroundColor Green
} else {
    Write-Host "No Chrome instances found." -ForegroundColor Green
}

# Step 2: Prepare output directory
Write-Host "`nStep 2: Preparing output directory..." -ForegroundColor Yellow
if (Test-Path $outputDir) {
    Remove-Item -Path $outputDir -Recurse -Force
}
New-Item -ItemType Directory -Path $outputDir -Force | Out-Null
Write-Host "Output directory created: $outputDir" -ForegroundColor Cyan

# Step 3: Prepare temporary user data directory
Write-Host "`nStep 3: Preparing temporary user data directory..." -ForegroundColor Yellow
if (Test-Path $tempUserData) {
    Remove-Item -Path $tempUserData -Recurse -Force
}
New-Item -ItemType Directory -Path $tempUserData -Force | Out-Null
Write-Host "Temporary directory created: $tempUserData" -ForegroundColor Cyan

# Step 4: Start Chrome with remote debugging enabled
Write-Host "`nStep 4: Starting Chrome with remote debugging..." -ForegroundColor Yellow
$arguments = @(
    "--remote-debugging-port=$debugPort",
    "--user-data-dir=$tempUserData",
    "--no-first-run",
    "--no-default-browser-check"
)

Write-Host "Chrome arguments: $($arguments -join ' ')" -ForegroundColor DarkCyan

try {
    $chromeProcess = Start-Process $chromePath -ArgumentList $arguments -PassThru
    Write-Host "Chrome started with PID: $($chromeProcess.Id)" -ForegroundColor Green
    
    # Step 5: Wait for Chrome to fully initialize
    Write-Host "`nStep 5: Waiting for Chrome to initialize (10 seconds)..." -ForegroundColor Yellow
    Start-Sleep -Seconds 10
    
    # Step 6: Verify Chrome is listening on the debug port
    Write-Host "`nStep 6: Verifying Chrome remote debugging..." -ForegroundColor Yellow
    $portCheck = netstat -ano | findstr ":$debugPort"
    
    if ($portCheck) {
        Write-Host "SUCCESS: Chrome is listening on port $debugPort" -ForegroundColor Green
        
        # Test remote debugging endpoint
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:$debugPort/json/version" -UseBasicParsing -TimeoutSec 5
            Write-Host "Remote debugging endpoint is accessible." -ForegroundColor Green
        } catch {
            Write-Host "Warning: Could not access remote debugging endpoint, but trying export anyway..." -ForegroundColor Yellow
        }
    } else {
        Write-Host "Warning: Chrome is not listening on port $debugPort" -ForegroundColor Yellow
        Write-Host "Attempting export anyway..." -ForegroundColor Yellow
    }
    
    # Step 7: Important instructions for login
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "IMPORTANT: Login Instructions" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "1. In the Chrome browser that just opened, navigate to your target website" -ForegroundColor Yellow
    Write-Host "2. Login to the website with your credentials" -ForegroundColor Yellow
    Write-Host "3. Make sure you are fully logged in (you should see your account info)" -ForegroundColor Yellow
    Write-Host "4. Navigate to a few pages on the website to ensure all cookies are set" -ForegroundColor Yellow
    Write-Host "5. Close any other Chrome windows you might have opened" -ForegroundColor Yellow
    Write-Host "`nExample: If you want to export GitHub cookies, go to github.com and login" -ForegroundColor DarkCyan
    Write-Host "Example: If you want to export Facebook cookies, go to facebook.com and login" -ForegroundColor DarkCyan
    Write-Host "`n========================================" -ForegroundColor Cyan
    Write-Host "Press any key when you have completed the login..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    
    # Step 8: Export session data
    Write-Host "`nStep 8: Exporting Chrome session data..." -ForegroundColor Cyan
    
    try {
        # Change to output directory before running exporter
        Push-Location $outputDir
        
        try {
            npx browser-storage-exporter -d "http://localhost:$debugPort/json/version"
            
            Write-Host "`n========================================" -ForegroundColor Green
            Write-Host "Session export completed successfully!" -ForegroundColor Green
            Write-Host "========================================" -ForegroundColor Green
            Write-Host "Exported files are located in: $outputDir" -ForegroundColor Cyan
            Write-Host "Typical output files:" -ForegroundColor Cyan
            Write-Host "  - browser-auth-complete.json (cookies and storage)" -ForegroundColor DarkCyan
            
            # Step 9: Verify export content
            Write-Host "`n========================================" -ForegroundColor Cyan
            Write-Host "Verifying Export Content" -ForegroundColor Cyan
            Write-Host "========================================" -ForegroundColor Cyan
            
            if (Test-Path "browser-auth-complete.json") {
                $exportData = Get-Content "browser-auth-complete.json" | ConvertFrom-Json
                $cookieCount = $exportData.cookies.Count
                $originCount = $exportData.origins.Count
                
                Write-Host "Cookies exported: $cookieCount" -ForegroundColor Green
                Write-Host "Origins exported: $originCount" -ForegroundColor Green
                
                if ($cookieCount -gt 0) {
                    Write-Host "`nCookie domains found:" -ForegroundColor Cyan
                    $domains = $exportData.cookies | Select-Object -ExpandProperty domain -Unique
                    foreach ($domain in $domains) {
                        Write-Host "  - $domain" -ForegroundColor DarkCyan
                    }
                }
                
                if ($originCount -gt 0) {
                    Write-Host "`nStorage origins found:" -ForegroundColor Cyan
                    foreach ($origin in $exportData.origins) {
                        Write-Host "  - $($origin.origin)" -ForegroundColor DarkCyan
                    }
                }
                
                if ($cookieCount -eq 0 -and $originCount -eq 0) {
                    Write-Host "`nWARNING: No cookies or storage data found!" -ForegroundColor Red
                    Write-Host "This means you probably didn't login to any website." -ForegroundColor Yellow
                    Write-Host "Please run the script again and make sure to login to your target website." -ForegroundColor Yellow
                }
            }
        } finally {
            # Return to original directory
            Pop-Location
        }
        
    } catch {
        Write-Host "`n========================================" -ForegroundColor Red
        Write-Host "Session export failed!" -ForegroundColor Red
        Write-Host "========================================" -ForegroundColor Red
        Write-Host "Error: $_" -ForegroundColor Red
        Write-Host "`nPossible solutions:" -ForegroundColor Yellow
        Write-Host "1. Ensure Chrome is running with --remote-debugging-port=$debugPort" -ForegroundColor Yellow
        Write-Host "2. Check if browser-storage-exporter is installed: npm install -g browser-storage-exporter" -ForegroundColor Yellow
        Write-Host "3. Try manually starting Chrome with: $chromePath --remote-debugging-port=$debugPort" -ForegroundColor Yellow
        Write-Host "4. Check firewall settings for port $debugPort" -ForegroundColor Yellow
    }
    
} catch {
    Write-Host "`nError starting Chrome: $_" -ForegroundColor Red
    Write-Host "Please ensure Chrome is installed at: $chromePath" -ForegroundColor Yellow
    Write-Host "If Chrome is installed elsewhere, please modify the script." -ForegroundColor Yellow
}

# Step 10: Cleanup information
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Cleanup Information" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

if ($devMode) {
    Write-Host "Development mode: Skipping automatic cleanup" -ForegroundColor Yellow
    Write-Host "Chrome browser will remain running" -ForegroundColor Yellow
    Write-Host "Temporary directory will not be deleted" -ForegroundColor Yellow
    Write-Host "`nYou can manually close Chrome and clean up when done." -ForegroundColor Cyan
} else {
    # Close Chrome browser
    Write-Host "`nClosing Chrome browser..." -ForegroundColor Cyan
    $chromeProcess = Get-Process chrome -ErrorAction SilentlyContinue
    if ($chromeProcess) {
        Write-Host "Found Chrome processes, closing them..." -ForegroundColor Yellow
        Get-Process chrome -ErrorAction SilentlyContinue | Stop-Process -Force
        Start-Sleep -Seconds 2
        Write-Host "Chrome browser closed." -ForegroundColor Green
    } else {
        Write-Host "Chrome browser is not running." -ForegroundColor Yellow
    }
    
    # Clean up temporary user data directory
    Write-Host "`nCleaning up temporary user data directory..." -ForegroundColor Cyan
    if (Test-Path $tempUserData) {
        try {
                Remove-Item -Path $tempUserData -Recurse -Force -ErrorAction Stop
                Write-Host "Temporary directory cleaned: $tempUserData" -ForegroundColor Green
        } catch {
                Write-Host "Warning: Could not remove temporary directory: $tempUserData" -ForegroundColor Yellow
                Write-Host "You can delete it manually if needed." -ForegroundColor Yellow
        }
    } else {
        Write-Host "Temporary directory not found, nothing to clean." -ForegroundColor Yellow
    }
}

Write-Host "`nPress any key to exit..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host "`nScript completed." -ForegroundColor Green