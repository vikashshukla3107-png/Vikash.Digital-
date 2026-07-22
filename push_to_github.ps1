$gitExe = "C:\Users\vikas\.gemini\antigravity\scratch\git\cmd\git.exe"

Write-Host "Initializing Git Repository..."
& $gitExe init
& $gitExe config user.name "Vikash Shukla"
& $gitExe config user.email "vikashshukla3107@gmail.com"
& $gitExe branch -M main

Write-Host "Setting Remote Origin..."
& $gitExe remote remove origin 2>$null
& $gitExe remote add origin "https://github.com/vikashshukla3107-png/Vikash.Digital-.git"

Write-Host "Staging All Project Files..."
& $gitExe add .

Write-Host "Committing Changes..."
& $gitExe commit -m "Initial commit: Vikash.Digital website with 3D canvas animation (Vercel ready)"

Write-Host "Pushing to GitHub..."
& $gitExe push -u origin main --force
